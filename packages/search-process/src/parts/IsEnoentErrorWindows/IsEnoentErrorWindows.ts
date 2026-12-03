export const isEnoentErrorWindows = (error: unknown): boolean | '' | undefined => {
  const candidate = error as Readonly<{ message?: string }> | null | undefined
  const message = candidate?.message
  return message && message.includes('The system cannot find the path specified.')
}
