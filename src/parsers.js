import yaml from 'yaml'

const parse = (data, format) => {
  switch (format) {
    case 'json':
      return JSON.parse(data)
    case 'yml':
    case 'yaml':
      return yaml.parse(data)
    default:
      throw new Error(`Unsupported format: ${format}`)
  }
}

export default parse
