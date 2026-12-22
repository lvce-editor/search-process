import { beforeEach, expect, jest, test } from '@jest/globals'
import { EventEmitter } from 'node:events'
import { Readable } from 'node:stream'

beforeEach(() => {
  jest.resetAllMocks()
})

jest.unstable_mockModule('../src/parts/RipGrep/RipGrep.ts', () => {
  return {
    exec: jest.fn(() => {
      throw new Error('not implemented')
    }),
    spawn: jest.fn(() => {
      throw new Error('not implemented')
    }),
  }
})

jest.unstable_mockModule('../src/parts/ToTextSearchResult/ToTextSearchResult.ts', () => {
  return {
    toTextSearchResult: jest.fn(() => {
      throw new Error('not implemented')
    }),
  }
})

const TextSearch = await import('../src/parts/TextSearch/TextSearch.ts')
const RipGrep = await import('../src/parts/RipGrep/RipGrep.ts')
const ToTextSearchResult = await import('../src/parts/ToTextSearchResult/ToTextSearchResult.ts')

test('search - no results', async () => {
  jest.mocked(RipGrep.spawn).mockImplementation(() => {
    const emitter = new EventEmitter()
    const stdout = new Readable({
      read(): void {},
    })
    const childProcess = {
      kill(): void {},
      off(event: string, listener: (value: unknown) => void): void {
        emitter.off(event, listener)
      },
      on(event: string, listener: (value: unknown) => void): void {
        emitter.on(event, listener)
      },
      once(event: string, listener: (value: unknown) => void): void {
        emitter.once(event, listener)
      },
      stderr: new Readable({ read(): void {} }),
      stdout,
    }
    setImmediate(() => {
      stdout.push(null)
      emitter.emit('close')
    })
    return childProcess
  })
  expect(await TextSearch.search({ ripGrepArgs: ['document'], searchDir: '/test' })).toStrictEqual({
    limitHit: false,
    results: [],
    stats: expect.any(Object),
  })
})

test('search - one result', async () => {
  jest.mocked(ToTextSearchResult.toTextSearchResult).mockImplementation(() => {
    return [
      {
        end: 23,
        lineNumber: 151,
        start: 20,
        text: 'elect Destination Location" wizard page\n',
        type: 2,
      },
    ]
  })
  jest.mocked(RipGrep.spawn).mockImplementation(() => {
    const emitter = new EventEmitter()
    const stdout = new Readable({
      read(): void {},
    })
    const childProcess = {
      kill(): void {},
      off(event: string, listener: (value: unknown) => void): void {
        emitter.off(event, listener)
      },
      on(event: string, listener: (value: unknown) => void): void {
        emitter.on(event, listener)
      },
      once(event: string, listener: (value: unknown) => void): void {
        emitter.once(event, listener)
      },
      stderr: new Readable({ read(): void {} }),
      stdout,
    }
    setImmediate(() => {
      stdout.push(
        `{"type":"begin","data":{"path":{"text":"./index.html"}}}
{"type":"match","data":{"path":{"text":"./index.html"},"lines":{"text":"<!DOCTYPE html>\\n"},"line_number":1,"absolute_offset":0,"submatches":[{"match":{"text":"DOC"},"start":2,"end":5}]}}
`,
      )
      setImmediate(() => {
        stdout.push(null)
        emitter.emit('close')
      })
    })
    return childProcess
  })
  expect(await TextSearch.search({ ripGrepArgs: ['document'], searchDir: '/test' })).toStrictEqual({
    limitHit: false,
    results: [
      {
        end: 0,
        lineNumber: 0,
        start: 0,
        text: 'index.html',
        type: 1,
      },
      {
        end: 23,
        lineNumber: 151,
        start: 20,
        text: 'elect Destination Location" wizard page\n',
        type: 2,
      },
    ],
    stats: expect.any(Object),
  })
  expect(ToTextSearchResult.toTextSearchResult).toHaveBeenCalledTimes(1)
  expect(ToTextSearchResult.toTextSearchResult).toHaveBeenCalledWith(
    {
      data: {
        absolute_offset: 0,
        line_number: 1,
        lines: {
          text: '<!DOCTYPE html>\n',
        },
        path: {
          text: './index.html',
        },
        submatches: [
          {
            end: 5,
            match: {
              text: 'DOC',
            },
            start: 2,
          },
        ],
      },
      type: 'match',
    },
    26,
    50,
  )
})

test('search - one result split across multiple chunks', async () => {
  jest.mocked(ToTextSearchResult.toTextSearchResult).mockImplementation(() => {
    return [
      {
        end: 23,
        lineNumber: 151,
        start: 20,
        text: 'elect Destination Location" wizard page\n',
        type: 2,
      },
    ]
  })
  jest.mocked(RipGrep.spawn).mockImplementation(() => {
    const emitter = new EventEmitter()
    const stdout = new Readable({
      read(): void {},
    })
    const childProcess = {
      kill(): void {},
      off(event: string, listener: (value: unknown) => void): void {
        emitter.off(event, listener)
      },
      on(event: string, listener: (value: unknown) => void): void {
        emitter.on(event, listener)
      },
      once(event: string, listener: (value: unknown) => void): void {
        emitter.once(event, listener)
      },
      stderr: new Readable({ read(): void {} }),
      stdout,
    }
    setImmediate(() => {
      stdout.push(
        `{"type":"begin","data":{"path":{"text":"./index.html"}}}
{"type":"match","data":{"path":{"text":"`,
      )
      stdout.push(
        `./index.html"},"lines":{"text":"<!DOCTYPE html>\\n"},"line_number":1,"absolute_offset":0,"submatches":[{"match":{"text":"DOC"},"start":2,"end":5}]}}
`,
      )
      stdout.push(null)
      emitter.emit('close')
    })
    return childProcess
  })
  expect(await TextSearch.search({ ripGrepArgs: ['document'], searchDir: '/test' })).toStrictEqual({
    limitHit: false,
    results: [
      {
        end: 0,
        lineNumber: 0,
        start: 0,
        text: 'index.html',
        type: 1,
      },
      {
        end: 23,
        lineNumber: 151,
        start: 20,
        text: 'elect Destination Location" wizard page\n',
        type: 2,
      },
    ],
    stats: expect.any(Object),
  })
  expect(ToTextSearchResult.toTextSearchResult).toHaveBeenCalledTimes(1)
  expect(ToTextSearchResult.toTextSearchResult).toHaveBeenCalledWith(
    {
      data: {
        absolute_offset: 0,
        line_number: 1,
        lines: {
          text: '<!DOCTYPE html>\n',
        },
        path: {
          text: './index.html',
        },
        submatches: [
          {
            end: 5,
            match: {
              text: 'DOC',
            },
            start: 2,
          },
        ],
      },
      type: 'match',
    },
    26,
    50,
  )
})

test('search - includes context without counting it as a match', async () => {
  jest.mocked(ToTextSearchResult.toTextSearchResult).mockImplementation(() => {
    return [{ end: 6, lineNumber: 5, start: 0, text: 'needle appears\n', type: 2 }]
  })
  jest.mocked(RipGrep.spawn).mockImplementation(() => {
    const emitter = new EventEmitter()
    const stdout = new Readable({
      read(): void {},
    })
    const childProcess = {
      kill(): void {},
      off(event: string, listener: (value: unknown) => void): void {
        emitter.off(event, listener)
      },
      on(event: string, listener: (value: unknown) => void): void {
        emitter.on(event, listener)
      },
      once(event: string, listener: (value: unknown) => void): void {
        emitter.once(event, listener)
      },
      stderr: new Readable({ read(): void {} }),
      stdout,
    }
    setImmediate(() => {
      stdout.push(
        `{"type":"begin","data":{"path":{"text":"./README.md"}}}
{"type":"context","data":{"path":{"text":"./README.md"},"lines":{"text":"context before\\n"},"line_number":4,"submatches":[]}}
{"type":"match","data":{"path":{"text":"./README.md"},"lines":{"text":"needle appears\\n"},"line_number":5,"submatches":[{"start":0,"end":6}]}}
`,
      )
      stdout.push(null)
      emitter.emit('close')
    })
    return childProcess
  })

  expect(await TextSearch.search({ ripGrepArgs: ['needle'], searchDir: '/test' })).toStrictEqual({
    limitHit: false,
    results: [
      { end: 0, lineNumber: 0, start: 0, text: 'README.md', type: 1 },
      { end: 0, lineNumber: 4, start: 0, text: 'context before\n', type: 3 },
      { end: 6, lineNumber: 5, start: 0, text: 'needle appears\n', type: 2 },
    ],
    stats: expect.any(Object),
  })
})

test('search - error with parsing line', async () => {
  jest.mocked(ToTextSearchResult.toTextSearchResult).mockImplementation(() => {
    throw new TypeError(`Cannot read properties of undefined (reading length)`)
  })
  jest.mocked(RipGrep.spawn).mockImplementation(() => {
    const emitter = new EventEmitter()
    const stdout = new Readable({
      read(): void {},
    })
    const childProcess = {
      kill(): void {},
      off(event: string, listener: (value: unknown) => void): void {
        emitter.off(event, listener)
      },
      on(event: string, listener: (value: unknown) => void): void {
        emitter.on(event, listener)
      },
      once(event: string, listener: (value: unknown) => void): void {
        emitter.once(event, listener)
      },
      stderr: new Readable({ read(): void {} }),
      stdout,
    }
    setImmediate(() => {
      stdout.push(
        `{"type":"begin","data":{"path":{"text":"./index.html"}}}
{"type":"match","data":{"path":{"text":"./index.html"},"lines":{"text":"<!DOCTYPE html>\\n"},"line_number":1,"absolute_offset":0,"submatches":[{"match":{"text":"DOC"},"start":2,"end":5}]}}
`,
      )
      stdout.push(null)
      emitter.emit('close')
    })
    return childProcess
  })
  await expect(TextSearch.search({ ripGrepArgs: ['document'], searchDir: '/test' })).rejects.toThrow(
    new TypeError('Cannot read properties of undefined (reading length)'),
  )
})

test('search - error ripgrep not found', async () => {
  jest.mocked(ToTextSearchResult.toTextSearchResult).mockReturnValue([])
  jest.mocked(RipGrep.spawn).mockImplementation(() => {
    const emitter = new EventEmitter()
    const stdout = new Readable({
      read(): void {},
    })
    const childProcess = {
      kill(): void {},
      off(event: string, listener: (value: unknown) => void): void {
        emitter.off(event, listener)
      },
      on(event: string, listener: (value: unknown) => void): void {
        emitter.on(event, listener)
      },
      once(event: string, listener: (value: unknown) => void): void {
        emitter.once(event, listener)
      },
      stderr: new Readable({ read(): void {} }),
      stdout,
    }
    setImmediate(() => {
      const error = Object.assign(new Error(`spawn /test/bin/rg ENOENT`), { code: 'ENOENT' })
      emitter.emit('error', error)
      stdout.push(null)
    })
    return childProcess
  })
  await expect(TextSearch.search({ ripGrepArgs: ['document'], searchDir: '/test' })).rejects.toThrow(
    new TypeError('ripgrep path not found: Error: spawn /test/bin/rg ENOENT'),
  )
})

test.todo('successful search')

test.todo('ripgrep not found error')

test.todo('text search error')
