import { readdirSync, readFileSync } from 'node:fs'
import { extname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const CLIENT_ROOT = fileURLToPath(new URL('..', import.meta.url))
const SKIPPED_DIRECTORIES = new Set(['node_modules', 'dist'])
const FORBIDDEN_EXTENSION = '.js'
const STRING_LITERAL_PATTERN = /(['"`])(?:\\.|(?!\1).)*\1/g
const EMPTY_STRING = '""'
const COMMENT_MARKERS = {
  '.jsx': ['//', '/*'],
  '.mjs': ['//', '/*'],
  '.css': ['/*'],
  '.html': ['<!--'],
}

function collectFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    if (SKIPPED_DIRECTORIES.has(entry.name)) return []
    const fullPath = join(directory, entry.name)
    return entry.isDirectory() ? collectFiles(fullPath) : [fullPath]
  })
}

function hasComment(line, markers) {
  const code = line.replace(STRING_LITERAL_PATTERN, EMPTY_STRING)
  return markers.some((marker) => code.includes(marker))
}

function findProblems(filePath) {
  const extension = extname(filePath)
  const location = relative(CLIENT_ROOT, filePath)
  if (extension === FORBIDDEN_EXTENSION) return [`${location}:1 .js file`]
  const markers = COMMENT_MARKERS[extension]
  if (!markers) return []
  return readFileSync(filePath, 'utf8')
    .split(/\r?\n/)
    .flatMap((line, index) => (hasComment(line, markers) ? [`${location}:${index + 1} comment`] : []))
}

const problems = collectFiles(CLIENT_ROOT).flatMap(findProblems)

if (problems.length > 0) {
  console.error(problems.join('\n'))
  process.exit(1)
}
