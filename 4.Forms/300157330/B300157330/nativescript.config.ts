import { NativeScriptConfig } from '@nativescript/core';

export default {
  id: 'ca.boreal.inf1083.forms300157330',
  appPath: 'src',
  appResourcesPath: 'App_Resources',
  android: {
    v8Flags: '--expose_gc',
    markingMode: 'none'
  }
} as NativeScriptConfig;