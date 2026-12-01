
```
Built aar for @nativescript/core
Updating runtime package.json with configuration values...
Project successfully prepared (android)
Building project...
Gradle build...
         + setting applicationId
         + couldn't load user-defined configuration from /Users/valiha/Developer/boreal/INF1083-200-26A-05/7.Projects/300156187/B300156187/App_Resources/Android/app.gradle. File doesn't exist.
         + adding nativescript runtime package dependency: nativescript-optimized-with-inspector
         + adding aar plugin dependency: /Users/valiha/Developer/boreal/INF1083-200-26A-05/7.Projects/300156187/B300156187/node_modules/@nativescript/core/platforms/android/core.aar
         + adding aar plugin dependency: /Users/valiha/Developer/boreal/INF1083-200-26A-05/7.Projects/300156187/B300156187/node_modules/@nativescript/core/platforms/android/widgets-release.aar
         + adding aar plugin dependency: /Users/valiha/Developer/boreal/INF1083-200-26A-05/7.Projects/300156187/B300156187/node_modules/@nativescript/core/platforms/android/winter_tc-release.aar
         + adding aar plugin dependency: /Users/valiha/Developer/boreal/INF1083-200-26A-05/7.Projects/300156187/B300156187/node_modules/nativescript-ui-core/platforms/android/TNSCore-release.aar
         + adding aar plugin dependency: /Users/valiha/Developer/boreal/INF1083-200-26A-05/7.Projects/300156187/B300156187/node_modules/nativescript-ui-sidedrawer/platforms/android/TNSSideDrawer-release.aar
Checking the license for package Android SDK Build-Tools 35 in /Users/valiha/Library/Android/sdk/licenses
License for package Android SDK Build-Tools 35 accepted.
Preparing "Install Android SDK Build-Tools 35 v.35.0.0".
"Install Android SDK Build-Tools 35 v.35.0.0" ready.
Installing Android SDK Build-Tools 35 in /Users/valiha/Library/Android/sdk/build-tools/35.0.0
"Install Android SDK Build-Tools 35 v.35.0.0" complete.
"Install Android SDK Build-Tools 35 v.35.0.0" finished.
[=========                              ] 25%                                   
/Users/valiha/Developer/boreal/INF1083-200-26A-05/7.Projects/300156187/B300156187/platforms/android/app/src/main/AndroidManifest.xml Error:
        uses-sdk:minSdkVersion 21 cannot be smaller than version 23 declared in library [com.google.android.gms:play-services-location:21.4.0] /Users/valiha/.gradle/caches/8.14.3/transforms/e0f0df7840e03cc565dadae8ceda9dc0/transformed/jetified-play-services-location-21.4.0/AndroidManifest.xml as the library might be using APIs not available in 21
        Suggestion: use a compatible library with a minSdk of at most 21,
                or increase this project's minSdk version to at least 23,
                or use tools:overrideLibrary="com.google.android.gms.location" to force usage (may lead to runtime failures)

Execution failed for task ':app:processDebugMainManifest'.
Manifest merger failed : uses-sdk:minSdkVersion 21 cannot be smaller than version 23 declared in library [com.google.android.gms:play-services-location:21.4.0] /Users/valiha/.gradle/caches/8.14.3/transforms/e0f0df7840e03cc565dadae8ceda9dc0/transformed/jetified-play-services-location-21.4.0/AndroidManifest.xml as the library might be using APIs not available in 21
        Suggestion: use a compatible library with a minSdk of at most 21,
                or increase this project's minSdk version to at least 23,
                or use tools:overrideLibrary="com.google.android.gms.location" to force usage (may lead to runtime failures)

Unable to apply changes on device: emulator-5554. Error is: Command ./gradlew failed with exit code 1.

```
