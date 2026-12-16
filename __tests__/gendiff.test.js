import { readFileSync } from 'node:fs'
import path from 'node:path'
import { expect, test } from 'vitest'
import genDiff from '../index.js'

const getFixturePath = (filename) => path.join(import.meta.dirname, '..', '__fixtures__', filename)
const readFixture = (filename) => readFileSync(getFixturePath(filename), 'utf-8')
  .replace(/\r\n/g, '\n')
  .trim()

test.each([
  ['file1.json', 'file2.json'],
  ['file1.yml', 'file2.yml'],
])('gendiff (%s, %s)', (file1, file2) => {
  const filepath1 = getFixturePath(file1)
  const filepath2 = getFixturePath(file2)

  expect(genDiff(filepath1, filepath2)).toEqual(readFixture('expected_stylish.txt'))
  expect(genDiff(filepath1, filepath2, 'stylish')).toEqual(readFixture('expected_stylish.txt'))
  expect(genDiff(filepath1, filepath2, 'plain')).toEqual(readFixture('expected_plain.txt'))

  const jsonResult = genDiff(filepath1, filepath2, 'json')
  expect(() => JSON.parse(jsonResult)).not.toThrow()
  expect(jsonResult).toEqual(readFixture('expected_json.txt'))
})
