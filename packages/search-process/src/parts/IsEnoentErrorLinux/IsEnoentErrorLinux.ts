import * as ErrorCodes from '../ErrorCodes/ErrorCodes.ts'

export const isEnoentErrorLinux = (error: unknown): boolean => {
  return (error as NodeJS.ErrnoException).code === ErrorCodes.ENOENT
}
