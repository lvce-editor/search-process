import * as IsEnoentErrorLinux from '../IsEnoentErrorLinux/IsEnoentErrorLinux.ts'
import * as IsEnoentErrorWindows from '../IsEnoentErrorWindows/IsEnoentErrorWindows.ts'

export const isEnoentError = (error: unknown): boolean | '' | undefined => {
  return !!error && (IsEnoentErrorLinux.isEnoentErrorLinux(error) || IsEnoentErrorWindows.isEnoentErrorWindows(error))
}
