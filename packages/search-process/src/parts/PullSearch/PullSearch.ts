import type { IncrementalTextSearchResult } from '../IncrementalTextSearchResult/IncrementalTextSearchResult.ts'
import type { RipGrepStats } from '../RipGrepOutput/RipGrepOutput.ts'

export interface PullSearchProgress {
  readonly done: boolean
  readonly limitHit: boolean
  readonly resultCount: number
  readonly stats: RipGrepStats
}

export interface PullSearch {
  readonly dispose: () => void
  readonly getNewItems: () => readonly IncrementalTextSearchResult[]
  readonly getProgress: () => PullSearchProgress
}
