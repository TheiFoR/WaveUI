import { X509Certificate } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createServer as createHttpServer } from 'node:http'
import { createServer as createHttpsServer } from 'node:https'
import { homedir, networkInterfaces } from 'node:os'
import { join } from 'node:path'
import { styleText } from 'node:util'
import { createCA, createCert } from 'mkcert'
import { renderUnicodeCompact } from 'uqr'

const localHost = '127.0.0.1'
const httpsPort = 5274

/** Share the preview on private IPv4 networks, skipping Windows virtual switches. */
function getLanAddresses() {
  return Object.entries(networkInterfaces())
    .filter(([name]) => !name.startsWith('vEthernet'))
    .flatMap(([, addresses]) => addresses ?? [])
    .filter(({ family, internal }) => family === 'IPv4' && !internal)
    .map(({ address }) => address)
    .filter(address => /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(address))
}

/** Keep the signing key outside Vite's workspace. Only the public certificate goes to the phone. */
async function getLocalCA() {
  const directory = join(homedir(), '.wave-ui')
  const certPath = join(directory, 'wave-ui-ca.crt')
  const keyPath = join(directory, 'wave-ui-ca.key')

  if (existsSync(certPath) && existsSync(keyPath)) {
    const cert = readFileSync(certPath, 'utf8')
    if (Date.parse(new X509Certificate(cert).validTo) > Date.now())
      return { cert, key: readFileSync(keyPath, 'utf8') }
  }

  const ca = await createCA({
    organization: 'Wave UI Local Development',
    countryCode: 'XX',
    state: 'Local',
    locality: 'Local',
    validity: 365,
  })
  mkdirSync(directory, { recursive: true, mode: 0o700 })
  writeFileSync(keyPath, ca.key, { mode: 0o600 })
  writeFileSync(certPath, ca.cert)
  return ca
}

/** Use one Vite instance for HTTP, HTTPS and live updates on every address. */
export async function configureDevServer({ httpServer, middlewares, config }) {
  if (!httpServer) return

  const addresses = getLanAddresses()
  const tls = await createCert({
    ca: await getLocalCA(),
    domains: ['localhost', localHost, ...addresses],
    validity: 30,
  })

  // Wait for Vite to release the previous listeners during a config restart.
  httpServer.once('listening', () => {
    const httpPort = httpServer.address().port
    for (const host of [localHost, ...addresses]) {
      if (host !== localHost)
        listen(createHttpServer(middlewares), 'http', host, httpPort)
      listen(createHttpsServer(tls, middlewares), 'https', host, httpsPort)
    }
  })

  /** Forward WebSocket upgrades to Vite so HMR follows the page's protocol and port. */
  function listen(server, protocol, host, port) {
    const url = `${protocol}://${host}:${port}/ui-pack`
    server.on('upgrade', (...args) => httpServer.emit('upgrade', ...args))
    server.on('error', error => config.logger.error(`${url} — ${error.message}`))
    httpServer.once('close', () => server.close())
    server.listen(port, host, () => {
      config.logger.info(`  ➜  Wave UI: ${url}`)

      // A phone needs the computer's LAN address, since loopback points to the phone itself.
      if (protocol === 'https' && host !== localHost) {
        const qr = renderUnicodeCompact(url, { border: 4 })
        config.logger.info(styleText(['whiteBright', 'bgBlack'], qr))
      }
    })
  }
}
