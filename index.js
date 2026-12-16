import path from 'node:path'
import parse from './src/parsers.js'

const buildDiff = (_data1, _data2) => {
  return ''
}

const genDiff = (filepath1, filepath2, _formatName = 'stylish') => {
  const absolutePath1 = path.resolve(process.cwd(), filepath1)
  const absolutePath2 = path.resolve(process.cwd(), filepath2)

  const data1 = parse(absolutePath1)
  const data2 = parse(absolutePath2)

  return buildDiff(data1, data2)
}

export default genDiff
