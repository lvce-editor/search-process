import { test, expect, jest } from '@jest/globals'

const mockResult = {
  stderr: '',
  stdout: 'test output',
}

jest.unstable_mockModule('execa', () => ({
  execa: jest.fn().mockImplementation(async () => mockResult),
}))

const { execa } = await import('execa')

test('exec - should execute command and return stdout and stderr', async () => {
  const { exec } = await import('../src/parts/Exec/Exec.ts')
  const result = await exec('echo', ['hello'], {})
  expect(result).toStrictEqual(mockResult)
  expect(execa).toHaveBeenCalledWith('echo', ['hello'], {})
})

test('exec - should throw if command is not a string', async () => {
  const { exec } = await import('../src/parts/Exec/Exec.ts')
  await expect(exec(123 as unknown as string, [], {})).rejects.toThrow('expected value to be of type string')
})

test('exec - should throw if args is not an array', async () => {
  const { exec } = await import('../src/parts/Exec/Exec.ts')
  await expect(exec('echo', 'not-an-array' as unknown as readonly string[], {})).rejects.toThrow('expected value to be of type array')
})

test('exec - should throw if options is not an object', async () => {
  const { exec } = await import('../src/parts/Exec/Exec.ts')
  await expect(exec('echo', [], 'not-an-object' as unknown as Readonly<{ cwd?: string }>)).rejects.toThrow('expected value to be of type object')
})
