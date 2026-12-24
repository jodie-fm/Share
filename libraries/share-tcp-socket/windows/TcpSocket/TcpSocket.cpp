#include "pch.h"

#include "TcpSocket.h"

namespace winrt::TcpSocket
{

// See https://microsoft.github.io/react-native-windows/docs/native-platform for help writing native modules

void TcpSocket::Initialize(React::ReactContext const &reactContext) noexcept {
  m_context = reactContext;
}

double TcpSocket::multiply(double a, double b) noexcept {
  return a * b;
}

} // namespace winrt::TcpSocket