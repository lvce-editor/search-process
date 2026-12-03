import { beforeEach, expect, jest, test } from '@jest/globals'
import { Readable } from 'node:stream'
import { VError } from '../src/parts/VError/VError.ts'

beforeEach(() => {
  jest.resetAllMocks()
})

jest.unstable_mockModule('node:child_process', () => {
  return {
    spawn: jest.fn(),
  }
})

jest.unstable_mockModule('../src/parts/ActualRipGrepPath/ActualRipGrepPath.ts', () => {
  return {
    ripGrepPath: '/test/bin/rg',
  }
})

jest.unstable_mockModule('../src/parts/ExecRipGrep/ExecRipGrep.ts', () => {
  return {
    execRipGrep: jest.fn(),
  }
})

const NodeChildProcess = await import('node:child_process')
const RipGrep = await import('../src/parts/RipGrep/RipGrep.ts')
const ExecRipGrep = await import('../src/parts/ExecRipGrep/ExecRipGrep.ts')

test('spawn - success', () => {
  const mockChildProcess = {
    kill: jest.fn(),
    off: jest.fn(),
    on: jest.fn(),
    once: jest.fn(),
    stderr: new Readable({ read(): void {} }),
    stdout: new Readable({ read(): void {} }),
  }
  jest.mocked(NodeChildProcess.spawn).mockReturnValue(mockChildProcess as unknown as ReturnType<typeof NodeChildProcess.spawn>)

  const result = RipGrep.spawn(['-i', 'test'], { cwd: '/test' })

  expect(NodeChildProcess.spawn).toHaveBeenCalledWith('/test/bin/rg', ['-i', 'test'], { cwd: '/test' })
  expect(result.stdout).toBe(mockChildProcess.stdout)
  expect(result.stderr).toBe(mockChildProcess.stderr)
  expect(result.kill).toBeDefined()
  expect(result.on).toBeDefined()
  expect(result.off).toBeDefined()
  expect(result.once).toBeDefined()
})

test('spawn - error', () => {
  const error = new Error('spawn error')
  jest.mocked(NodeChildProcess.spawn).mockImplementation(() => {
    throw error
  })

  expect(() => RipGrep.spawn(['-i', 'test'], { cwd: '/test' })).toThrow(new VError(error, 'Failed to spawn ripgrep'))
})

test('exec', async () => {
  const mockResult = { stderr: '', stdout: 'test output' }
  jest.mocked(ExecRipGrep.execRipGrep).mockResolvedValue(mockResult)

  const result = await RipGrep.exec(['-i', 'test'], { cwd: '/test' })

  expect(ExecRipGrep.execRipGrep).toHaveBeenCalledWith(['-i', 'test'], { cwd: '/test' })
  expect(result).toBe(mockResult)
})
