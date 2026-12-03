import type { Options } from 'execa'
import { execa } from 'execa'
import type { ExecResult } from '../ExecRipGrepResult/ExecRipGrepResult.ts'
import * as Assert from '../Assert/Assert.ts'

export const exec = async (
  command: string,
  args: readonly string[],
  options: Readonly<Pick<Options, 'cwd'>>,
): Promise<ExecResult> => {
  Assert.string(command)
  Assert.array(args)
  Assert.object(options)
  const { stderr, stdout } = await execa(command, args, options)
  return {
    stderr,
    stdout,
  }
}
