import fs from 'node:fs'
import path from 'node:path'
import _ from 'lodash'
import parse from './src/parsers.js'

const getFileFormat = (filepath) => path.extname(filepath).slice(1)

const readFile = (filepath) => {
  const fullPath = path.resolve(process.cwd(), filepath)
  return fs.readFileSync(fullPath, 'utf-8')
}

const buildDiff = (data1, data2) => {
  const keys = _.sortBy(_.union(Object.keys(data1), Object.keys(data2)))

  const lines = keys.map((key) => {
    const value1 = data1[key]
    const value2 = data2[key]

    if (!_.has(data1, key)) {
      return `  + ${key}: ${value2}`
    }
    if (!_.has(data2, key)) {
      return `  - ${key}: ${value1}`
    }
    if (!_.isEqual(value1, value2)) {
      return `  - ${key}: ${value1}\n  + ${key}: ${value2}`
    }
    return `    ${key}: ${value1}`
  })

  return `{\n${lines.join('\n')}\n}`
}

const genDiff = (filepath1, filepath2, _formatName = 'stylish') => {
  const data1 = parse(readFile(filepath1), getFileFormat(filepath1))
  const data2 = parse(readFile(filepath2), getFileFormat(filepath2))

  return buildDiff(data1, data2)
}

export default genDiff
