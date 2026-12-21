#pragma once

#include "pch.h"
#include "resource.h"

#if __has_include("codegen/NativeFilePickerDataTypes.g.h")
  #include "codegen/NativeFilePickerDataTypes.g.h"
#endif
// Note: The following lines use Mustache template syntax which will be processed during
// project generation to produce standard C++ code. If existing codegen spec files are found,
// use the actual filename; otherwise use conditional includes.
#if __has_include("codegen/NativeFilePickerSpec.g.h")
  #include "codegen/NativeFilePickerSpec.g.h"
#endif

#include "NativeModules.h"

namespace winrt::FilePicker
{

// See https://microsoft.github.io/react-native-windows/docs/native-platform for help writing native modules

REACT_MODULE(FilePicker)
struct FilePicker
{
  // Note: Mustache template syntax below will be processed during project generation
  // to produce standard C++ code based on detected codegen files.
#if __has_include("codegen/NativeFilePickerSpec.g.h")
  using ModuleSpec = FilePickerCodegen::FilePickerSpec;
#endif

  REACT_INIT(Initialize)
  void Initialize(React::ReactContext const &reactContext) noexcept;

  REACT_METHOD(openPicker)
  void openPicker(::React::ReactPromise<std::vector<std::string>> &&result) noexcept;

private:
  React::ReactContext m_context;
};

} // namespace winrt::FilePicker