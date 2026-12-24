import TcpSocket from './NativeTcpSocket';

export function multiply(a: number, b: number): number {
  return TcpSocket.multiply(a, b);
}
