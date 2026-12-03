interface FilePath {
  readonly text: string
}

export interface RipGrepLineData {
  readonly line_number: number
  readonly lines: Readonly<{ bytes?: string; text?: string }>
  readonly path: FilePath
  readonly submatches?: readonly Submatch[]
}

interface Submatch {
  readonly end: number
  readonly start: number
}

export interface RipGrepMatchData extends RipGrepLineData {
  readonly submatches: readonly Submatch[]
}

export type RipGrepStats = Readonly<Record<string, unknown>>

export type RipGrepOutput =
  | Readonly<{ data: Readonly<{ path: FilePath }>; type: 'begin' | 'end' }>
  | Readonly<{ data: RipGrepLineData; type: 'context' }>
  | Readonly<{ data: RipGrepMatchData; type: 'match' }>
  | Readonly<{ data: RipGrepStats; type: 'summary' }>
