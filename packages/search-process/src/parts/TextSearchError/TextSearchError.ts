export class TextSearchError extends Error {
  readonly code: string | undefined

  constructor(cause: unknown) {
    super(`ripgrep process error: ${cause}`)
    this.code = (cause as NodeJS.ErrnoException).code
    this.name = 'TextSearchError'
  }
}
