#pragma once

#include "pch.h"
#include "resource.h"

#if __has_include("codegen/NativeTcpSocketDataTypes.g.h")
  #include "codegen/NativeTcpSocketDataTypes.g.h"
#endif
// Note: The following lines use Mustache template syntax which will be processed during
// project generation to produce standard C++ code. If existing codegen spec files are found,
// use the actual filename; otherwise use conditional includes.
#if __has_include("codegen/NativeTcpSocketSpec.g.h")
  #include "codegen/NativeTcpSocketSpec.g.h"
#endif

#include "NativeModules.h"

namespace winrt::TcpSocket
{

// See https://microsoft.github.io/react-native-windows/docs/native-platform for help writing native modules

REACT_MODULE(TcpSocket)
struct TcpSocket
{
  // Note: Mustache template syntax below will be processed during project generation
  // to produce standard C++ code based on detected codegen files.
#if __has_include("codegen/NativeTcpSocketSpec.g.h")
  using ModuleSpec = TcpSocketCodegen::TcpSocketSpec;
#endif

  REACT_INIT(Initialize)
  void Initialize(React::ReactContext const &reactContext) noexcept;

  REACT_SYNC_METHOD(multiply)
  double multiply(double a, double b) noexcept;

private:
  React::ReactContext m_context;
};

} // namespace winrt::TcpSocket