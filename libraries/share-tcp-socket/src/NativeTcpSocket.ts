import type { CodegenTypes, TurboModule } from "react-native";
import { TurboModuleRegistry } from "react-native";

export interface HostName extends String {}

export enum SocketQualityOfService {
 Normal = 0,
 LowLatency = 1,
}

export enum SocketProtectionLevel {
 PlainSocket = 0,
 /** @deprecated on Windows 8.1 and later */
 Ssl = 1,
 SslAllowNullEncryption = 2,
 BluetoothEncryptionAllowNullAuthentication = 3,
 BluetoothEncryptionWithAuthentication = 4,
 Ssl3AllowWeakEncryption = 5,
 Tls10 = 6,
 Tls11 = 7,
 Tls12 = 8,
 Unspecified = 9,
 Tls13 = 10,
}

export enum InputStreamOptions {
 None = 0,
 Partial = 1,
 ReadAhead = 2,
}

export enum AsyncStatus {
 Started = 0,
 Completed = 1,
 Canceled = 2,
 Error = 3,
}

export interface StreamSocketControl {
 keepAlive: boolean;
 minProtectionLevel: SocketProtectionLevel;
 noDelay: boolean;
 qualityOfService: SocketQualityOfService;
 serializeConnectionAttempts: boolean;
}

export interface StreamSocketInformation {
 localAddress: HostName;
 localPort: string;
 protectionLevel: SocketProtectionLevel;
 remoteAddress: HostName;
 remotePort: string;
 remoteServiceName: string;
}

export interface AsyncInfo<T> {
 id: CodegenTypes.Int32;
 progress: CodegenTypes.Int32;
 status: AsyncStatus;
 errorCode: string;
 completed: boolean;
 getResults: () => T;
 cancel: () => void;
 close: () => void;
}

export interface SendingData extends AsyncInfo<CodegenTypes.Int32> {
 bytesWritten: CodegenTypes.Int32;
}

export interface ReceivingData extends AsyncInfo<ArrayBuffer> {
 data: ArrayBuffer;
}
export interface OutputStream {
 writeAsync: (buffer: ArrayBuffer) => Promise<void>;

 readonly onSendingData: CodegenTypes.EventEmitter<SendingData>;
}

export interface InputStream {
 readAsync: (buffer: ArrayBuffer, count: CodegenTypes.Int32, options: InputStreamOptions) => Promise<void>;
 readonly onReceivingData: CodegenTypes.EventEmitter<ReceivingData>;
}

export type StreamSocket = {
 connectAsync: (remoteHostname: HostName, remotePort: number) => Promise<void>;
 inputStream: InputStream;
 outputStream: OutputStream;
 close: () => void;
 control: StreamSocketControl;
 information: StreamSocketInformation;
}

export type StreamSocketListener = {
 /** Binds the specified hostname and port to the stream socket listener asynchronously. */
 bindEndpointAsync: (hostname: HostName, port: number) => Promise<void>;

 readonly onConnectionReceived: CodegenTypes.EventEmitter<StreamSocket>;
}

export interface Spec extends TurboModule {
 /** Access the stream socket instance. */
 streamSocket: StreamSocket;
 /** Access the stream socket listener instance. */
 streamSocketListener: StreamSocketListener;
}

export default TurboModuleRegistry.getEnforcing<Spec>("TcpSocket");