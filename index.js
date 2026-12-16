import fs from 'node:fs'
import path from 'node:path'
import parse from './src/parsers.js'
import buildDiff from './src/buildDiff.js'
import format from './src/formatters/index.js'

const getFileFormat = (filepath) => path.extname(filepath).slice(1)

const readFile = (filepath) => {
  const fullPath = path.resolve(process.cwd(), filepath)
  return fs.readFileSync(fullPath, 'utf-8')
}

const genDiff = (filepath1, filepath2, formatName = 'stylish') => {
  const data1 = parse(readFile(filepath1), getFileFormat(filepath1))
  const data2 = parse(readFile(filepath2), getFileFormat(filepath2))
  const diffTree = buildDiff(data1, data2)

  return format(diffTree, formatName)
}

export default genDiff
