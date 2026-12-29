// Yarn Classic reserves "check". Route only the bare command to our package script.
if (process.argv.length === 3 && process.argv[2] === 'check') {
  process.argv.splice(2, 0, 'run')
}

require('yarn/bin/yarn.js')
