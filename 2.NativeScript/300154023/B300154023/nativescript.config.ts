import { NativeScriptConfig } from '@nativescript/core';

export default {
  id: 'org.nativescript.B300154023',
  appPath: 'src',
  appResourcesPath: 'App_Resources',
  android: {
    v8Flags: '--expose_gc',
    markingMode: 'none'
  }
} as NativeScriptConfig;