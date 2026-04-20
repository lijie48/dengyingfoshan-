import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync } from 'node:fs'
import path from 'node:path'

const projectRoot = process.cwd()
const publicDir = path.join(projectRoot, 'public')
const safeDir = path.join(publicDir, '__safe_assets__')
const nonAsciiPathPattern = /[^\x20-\x7E]/

function toHex(input) {
  return Buffer.from(input, 'utf8').toString('hex')
}

function walk(directory) {
  const entries = readdirSync(directory, { withFileTypes: true })

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name)

    if (entry.isDirectory()) {
      if (fullPath === safeDir) {
        continue
      }

      walk(fullPath)
      continue
    }

    const relativePath = path.relative(publicDir, fullPath).split(path.sep).join('/')
    if (!nonAsciiPathPattern.test(relativePath)) {
      continue
    }

    const extension = path.extname(relativePath)
    const aliasName = `${toHex(relativePath)}${extension}`
    const destinationPath = path.join(safeDir, aliasName)

    cpSync(fullPath, destinationPath)
  }
}

if (!existsSync(publicDir) || !statSync(publicDir).isDirectory()) {
  process.exit(0)
}

rmSync(safeDir, { recursive: true, force: true })
mkdirSync(safeDir, { recursive: true })
walk(publicDir)
