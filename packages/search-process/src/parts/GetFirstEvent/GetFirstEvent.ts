import type { BaseChildProcess } from '../BaseChildProcess/BaseChildProcess.ts'
import type { ExitEvent } from '../ExitEvent/ExitEvent.ts'

export const getFirstEvent = (
  eventEmitter: Pick<BaseChildProcess, 'on' | 'off'>,
  eventMap: Readonly<Record<string, number>>,
): Promise<ExitEvent> => {
  const { promise, resolve } = Promise.withResolvers<ExitEvent>()
  const listenerMap: Record<string, (event: unknown) => void> = Object.create(null)
  const cleanup = (value: ExitEvent): void => {
    for (const event of Object.keys(eventMap)) {
      eventEmitter.off(event, listenerMap[event])
    }
    resolve(value)
  }
  for (const [event, type] of Object.entries(eventMap)) {
    const listener = (event: unknown): void => {
      cleanup({ event, type })
    }
    eventEmitter.on(event, listener)
    listenerMap[event] = listener
  }
  return promise
}
