import _ from 'lodash'

const spacesCount = 4
const leftShift = 2

const getIndent = (depth) => ' '.repeat(depth * spacesCount - leftShift)
const getBracketIndent = (depth) => ' '.repeat(depth * spacesCount - spacesCount)

const stringify = (value, depth) => {
  if (!_.isPlainObject(value)) {
    return String(value)
  }

  const lines = Object.entries(value).map(([key, val]) => (
    `${getIndent(depth)}  ${key}: ${stringify(val, depth + 1)}`
  ))

  return [
    '{',
    ...lines,
    `${getBracketIndent(depth)}}`,
  ].join('\n')
}

const formatStylish = (tree) => {
  const iter = (nodes, depth) => {
    const lines = nodes.flatMap((node) => {
      switch (node.type) {
        case 'added':
          return `${getIndent(depth)}+ ${node.key}: ${stringify(node.value, depth + 1)}`
        case 'deleted':
          return `${getIndent(depth)}- ${node.key}: ${stringify(node.value, depth + 1)}`
        case 'unchanged':
          return `${getIndent(depth)}  ${node.key}: ${stringify(node.value, depth + 1)}`
        case 'changed':
          return [
            `${getIndent(depth)}- ${node.key}: ${stringify(node.oldValue, depth + 1)}`,
            `${getIndent(depth)}+ ${node.key}: ${stringify(node.newValue, depth + 1)}`,
          ]
        case 'nested':
          return `${getIndent(depth)}  ${node.key}: ${iter(node.children, depth + 1)}`
        default:
          throw new Error(`Unknown node type: ${node.type}`)
      }
    })

    return [
      '{',
      ...lines,
      `${getBracketIndent(depth)}}`,
    ].join('\n')
  }

  return iter(tree, 1)
}

export default formatStylish
