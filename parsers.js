import fs from 'node:fs'
import path from 'node:path'

const parsers = {
  json: JSON.parse,
  yml: null, 
  yaml: null,
}

const getFormat = (filepath) => path.extname(filepath).slice(1).toLowerCase()

const parse = (filepath) => {
  const format = getFormat(filepath)
  const parser = parsers[format]
  if (!parser) {
    throw new Error(`Unsupported file format: '${format}'`)
  }
  return parser
}

export default (filepath) => {
  const data = fs.readFileSync(filepath, 'utf-8')
  const parser = parse(filepath)
  return parser(data)
}
