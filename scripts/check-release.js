import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, readdirSync, rmSync, statSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const { name, version } = JSON.parse(readFileSync('library/package.json', 'utf8'))
const archive = `releases/${name}-${version}.tgz`
const temp = mkdtempSync(resolve('releases', '.check-'))

try {
  // Load the packaged files, bypassing the preview's alias to library/src.
  execFileSync('tar', ['-xzf', archive, '-C', temp])
  const root = join(temp, 'package')
  const require = createRequire(join(root, 'package.json'))
  const pkg = require('./package.json')
  assert.equal(pkg.name, name)
  assert.equal(pkg.version, version)

  const allowed = ['dist', 'package.json', 'README.md', 'LICENSE', 'style.css.d.ts']
  for (const file of readdirSync(root)) {
    assert.ok(allowed.includes(file), `Unexpected file: ${file}`)
  }

  const entry = pkg.exports['.']
  const style = pkg.exports['./style.css']
  for (const file of [entry.types, style.types, style.default]) {
    const stats = statSync(join(root, file))
    assert.ok(stats.isFile() && stats.size > 0, `Missing or empty file: ${file}`)
  }

  const esm = await import(pathToFileURL(join(root, entry.import)))
  const cjs = require(name)
  assert.ok(esm.UiButton, 'Missing UiButton export')
  assert.deepEqual(Object.keys(esm).sort(), Object.keys(cjs).sort())
  console.log(`Verified ${archive} (ES modules, CommonJS, CSS and types)`)
} finally {
  rmSync(temp, { recursive: true, force: true })
}
