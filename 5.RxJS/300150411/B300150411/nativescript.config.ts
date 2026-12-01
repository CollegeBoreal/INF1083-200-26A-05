import { NativeScriptConfig } from '@nativescript/core';

export default {
id: 'ca.collegeboreal.worldexplorer.b300150411',
  appPath: 'src',
  appResourcesPath: 'App_Resources',
  android: {
    v8Flags: '--expose_gc',
    markingMode: 'none'
  }
} as NativeScriptConfig;