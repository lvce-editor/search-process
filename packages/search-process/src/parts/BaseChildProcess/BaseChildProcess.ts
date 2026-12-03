import type { Readable } from 'node:stream'

export interface BaseChildProcess {
  readonly kill: () => void
  readonly off: (event: string, listener: (value: unknown) => void) => void
  readonly on: (event: string, listener: (value: unknown) => void) => void
  readonly once: (event: string, listener: (value: unknown) => void) => void
  readonly stderr: Readable
  readonly stdout: Readable
}
