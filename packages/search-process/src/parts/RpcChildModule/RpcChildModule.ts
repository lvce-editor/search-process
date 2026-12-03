import type { Rpc } from '@lvce-editor/rpc'
import {
  ElectronMessagePortRpcClient,
  ElectronUtilityProcessRpcClient,
  NodeForkedProcessRpcClient,
  NodeWebSocketRpcClient,
  NodeWorkerRpcClient,
} from '@lvce-editor/rpc'
import * as IpcChildType from '../IpcChildType/IpcChildType.ts'

interface RpcFactory {
  (options: Readonly<{ commandMap: Readonly<Record<string, unknown>> }>): Promise<Rpc>
}

export const getModule = (method: number): RpcFactory => {
  switch (method) {
    case IpcChildType.ElectronMessagePort:
      return ElectronMessagePortRpcClient.create as RpcFactory
    case IpcChildType.ElectronUtilityProcess:
      return ElectronUtilityProcessRpcClient.create
    case IpcChildType.NodeForkedProcess:
      return NodeForkedProcessRpcClient.create
    case IpcChildType.NodeWorker:
      return NodeWorkerRpcClient.create
    case IpcChildType.WebSocket:
      return NodeWebSocketRpcClient.create as RpcFactory
    default:
      throw new Error('unexpected ipc type')
  }
}
