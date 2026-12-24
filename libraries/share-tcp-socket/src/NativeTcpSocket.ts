import type { CodegenTypes, TurboModule } from "react-native";
import { TurboModuleRegistry } from "react-native";

export interface HostName extends String {}

export interface StreamSocket {}

export interface StreamSocketListener {
  /** Binds the specified hostname and port to the stream socket listener asynchronously. */
  bindEndpointAsync: (hostname: HostName, port: number) => Promise<void>;

  readonly onConnectionReceived: CodegenTypes.EventEmitter<StreamSocket>;
}

export interface Spec extends TurboModule {
  /** Access the stream socket instance. */
  streamSocket: () => StreamSocket;
  /** Access the stream socket listener instance. */
  streamSocketListener: StreamSocketListener;
}

export default TurboModuleRegistry.getEnforcing<Spec>("TcpSocket");
