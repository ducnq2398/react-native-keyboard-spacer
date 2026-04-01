package com.ducnq2398.reactnativekeyboardspacer

import com.facebook.react.bridge.ReactApplicationContext

class ReactNativeKeyboardSpacerModule(reactContext: ReactApplicationContext) :
  NativeReactNativeKeyboardSpacerSpec(reactContext) {

  override fun multiply(a: Double, b: Double): Double {
    return a * b
  }

  companion object {
    const val NAME = NativeReactNativeKeyboardSpacerSpec.NAME
  }
}
