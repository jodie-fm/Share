#include "pch.h"

#include "FilePicker.h"

#include <shobjidl_core.h>

namespace winrt::FilePicker
{

// See https://microsoft.github.io/react-native-windows/docs/native-platform for help writing native modules

void FilePicker::Initialize(React::ReactContext const &reactContext) noexcept {
  m_context = reactContext;
}

void FilePicker::openPicker(::React::ReactPromise<std::vector<std::string>> &&result) noexcept {
  auto hwnd = reinterpret_cast<HWND>(winrt::Microsoft::ReactNative::ReactCoreInjection::GetTopLevelWindowId(m_context.Properties().Handle()));
  m_context.UIDispatcher().Post([result, hwnd]()->winrt::fire_and_forget {
    auto promise = result;
    try {
      winrt::Windows::Storage::Pickers::FileOpenPicker picker;
      picker.as<::IInitializeWithWindow>()->Initialize(hwnd);
      picker.ViewMode(winrt::Windows::Storage::Pickers::PickerViewMode::List);
      picker.SuggestedStartLocation(winrt::Windows::Storage::Pickers::PickerLocationId::DocumentsLibrary);
      picker.FileTypeFilter().Append(L"*");
      winrt::Windows::Foundation::Collections::IVectorView<winrt::Windows::Storage::StorageFile> files = co_await picker.PickMultipleFilesAsync();
      std::vector<std::string> pickedFiles;

      if (files.Size() > 0) {
        for (winrt::Windows::Storage::StorageFile const& file : files)
        {
            pickedFiles.push_back(winrt::to_string(file.Path() + L"\\" + file.Name()));
        }
      }
      promise.Resolve(pickedFiles);
    } catch (const std::exception &e) {
      promise.Reject(e.what());
    }
  });
}

} // namespace winrt::FilePicker