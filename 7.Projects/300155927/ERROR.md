```
Successfully transferred bundle.js on device 2C1C5BC8-6773-4C8A-9DA8-41E934BC9DF2.
Successfully transferred package.json on device 2C1C5BC8-6773-4C8A-9DA8-41E934BC9DF2.
Successfully transferred runtime.js on device 2C1C5BC8-6773-4C8A-9DA8-41E934BC9DF2.
Successfully transferred tns_modules on device 2C1C5BC8-6773-4C8A-9DA8-41E934BC9DF2.
Successfully transferred inspector_modules.js on device 2C1C5BC8-6773-4C8A-9DA8-41E934BC9DF2.
Successfully transferred vendor.js on device 2C1C5BC8-6773-4C8A-9DA8-41E934BC9DF2.
Restarting application on device 2C1C5BC8-6773-4C8A-9DA8-41E934BC9DF2...
Error while trying to start application ca.collegeboreal.investly on device 2C1C5BC8-6773-4C8A-9DA8-41E934BC9DF2. Error is: Command xcrun with arguments simctl launch 2C1C5BC8-6773-4C8A-9DA8-41E934BC9DF2 ca.collegeboreal.investly failed with exit code 3. Error output:
 An error was encountered processing the command (domain=NSPOSIXErrorDomain, code=3):
Simulator device failed to launch ca.collegeboreal.investly.
No such process
Underlying error (domain=NSPOSIXErrorDomain, code=3):
	Application launch for 'ca.collegeboreal.investly' did not return a process handle nor launch error.
	No such process

Unable to start application ca.collegeboreal.investly on device 2C1C5BC8-6773-4C8A-9DA8-41E934BC9DF2. Try starting it manually.
Successfully synced application ca.collegeboreal.investly on device 2C1C5BC8-6773-4C8A-9DA8-41E934BC9DF2.
  ***** Fatal JavaScript exception - application has been terminated. *****
  NativeScript encountered a fatal error:
  Error calling module function
  ```
  ReferenceError: UIContentSizeCategoryExtraSmall is not defined
  File: (file: app/webpack:/investly/webpack/bootstrap:33:0)
  StackTrace:
  	./node_modules/@nativescript/core/accessibility/font-scale.ios.js(file: app/webpack:/investly/node_modules/@nativescript/core/accessibility/font-scale.ios.js:30:0)
  	at __webpack_require__(file: app/webpack:/investly/webpack/bootstrap:30:0)
  	at fn(file: app/webpack:/investly/webpack/runtime/hot%20module%20replacement:65:0)
  	at ./node_modules/@nativescript/core/accessibility/accessibility-css-helper.js(file:///app/vendor.js:382:69)
  	at __webpack_require__(file: app/webpack:/investly/webpack/bootstrap:30:0)
  	at fn(file: app/webpack:/investly/webpack/runtime/hot%20module%20replacement:65:0)
  	at ./node_modules/@nativescript/core/application/application-common.js(file:///app/vendor.js:1644:97)
  	at __webpack_require__(file: app/webpack:/investly/webpack/bootstrap:30:0)
  	at fn(file: app/webpack:/investly/webpack/runtime/hot%20module%20replacement:65:0)
  	at ./node_modules/@nativescript/core/application/application.ios.js(file:///app/vendor.js:2140:77)
  	at __webpack_require__(file: app/webpack:/investly/webpack/bootstrap:30:0)
  	at fn(file: app/webpack:/investly/webpack/runtime/hot%20module%20replacement:65:0)
  	at ./node_modules/@nativescript/core/file-system/in<…>

