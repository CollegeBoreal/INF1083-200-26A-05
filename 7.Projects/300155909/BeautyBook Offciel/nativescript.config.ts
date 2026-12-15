
import { NativeScriptConfig } from "@nativescript/core";

export default {
  id: "com.lelegancebeauty.beautybook",
  appPath: "src",
  appResourcesPath: "App_Resources",
  android: {
    v8Flags: "--expose_gc"
  },
  ios: {
    infoPlist: {
      NSAppTransportSecurity: {
        NSAllowsArbitraryLoads: true
      }
    }
  }
} as NativeScriptConfig;
