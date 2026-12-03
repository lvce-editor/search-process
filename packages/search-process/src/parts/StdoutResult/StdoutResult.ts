import type { RipGrepStats } from '../RipGrepOutput/RipGrepOutput.ts'
import type { TextSearchResult } from '../TextSearchResult/TextSearchResult.ts'

export interface StdoutResult {
  readonly limitHit: boolean
  readonly results: readonly TextSearchResult[]
  readonly stats: RipGrepStats
}
