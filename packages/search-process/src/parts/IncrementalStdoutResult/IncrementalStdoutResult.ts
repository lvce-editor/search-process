import type { RipGrepStats } from '../RipGrepOutput/RipGrepOutput.ts'
export interface IncremetalStdoutResult {
  readonly limitHit: boolean
  readonly stats: RipGrepStats
}
