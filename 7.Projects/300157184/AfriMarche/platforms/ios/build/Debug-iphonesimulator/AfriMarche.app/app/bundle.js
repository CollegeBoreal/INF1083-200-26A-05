(() => {
var exports = {};
exports.ids = ["bundle"];
exports.modules = {

/***/ "./app sync recursive .(xml%7Cjs%7Cs%3Fcss)$"
(module, __unused_webpack_exports, __webpack_require__) {

const map = {
	"./app-root.xml": "./app/app-root.xml",
	"./app.css": "./app/app.css",
	"./app.js": "./app/app.js",
	"./cart/cart-page.js": "./app/cart/cart-page.js",
	"./cart/cart-page.xml": "./app/cart/cart-page.xml",
	"./components/kente.xml": "./app/components/kente.xml",
	"./home/home-page.js": "./app/home/home-page.js",
	"./home/home-page.xml": "./app/home/home-page.xml",
	"./product/product-page.js": "./app/product/product-page.js",
	"./product/product-page.xml": "./app/product/product-page.xml",
	"./profile/profile-page.js": "./app/profile/profile-page.js",
	"./profile/profile-page.xml": "./app/profile/profile-page.xml",
	"./services/api-service.js": "./app/services/api-service.js",
	"./services/catalogue-local.js": "./app/services/catalogue-local.js",
	"./services/store-service.js": "./app/services/store-service.js"
};


function webpackContext(req) {
	const id = webpackContextResolve(req);
	return __webpack_require__(id);
}
function webpackContextResolve(req) {
	if(!__webpack_require__.o(map, req)) {
		const e = new Error("Cannot find module '" + req + "'");
		e.code = 'MODULE_NOT_FOUND';
		throw e;
	}
	return map[req];
}
webpackContext.keys = function webpackContextKeys() {
	return Object.keys(map);
};
webpackContext.resolve = webpackContextResolve;
module.exports = webpackContext;
webpackContext.id = "./app sync recursive .(xml%7Cjs%7Cs%3Fcss)$";

/***/ },

/***/ "./app/app.js"
(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _app_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__("./app/app.css");
/* harmony import */ var _nativescript_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__("./node_modules/@nativescript/core/application/application.ios.js");
// Added by app-css-loader

// Point d'entrée : démarre l'application avec les onglets définis dans app-root.xml

_nativescript_core__WEBPACK_IMPORTED_MODULE_1__.Application.run({ moduleName: 'app-root' });


if (true) {
    let hash = __webpack_require__.h();
    let hmrBootEmittedSymbol = Symbol.for('HMRBootEmitted');
    let originalLiveSyncSymbol = Symbol.for('OriginalLiveSync');
    let hmrRuntimeLastLiveSyncSymbol = Symbol.for('HMRRuntimeLastLiveSync');
    const logVerbose = (title, ...info) => {
        if (false) // removed by dead control flow
{}
    };
    const setStatus = (hash, status, message, ...info) => {
        // format is important - CLI expects this exact format
        console.log(`[HMR][${hash}] ${status} | ${message}`);
        if (info === null || info === void 0 ? void 0 : info.length) {
            logVerbose('Additional Info', info);
        }
        // return true if operation was successful
        return status === 'success';
    };
    const applyOptions = {
        ignoreUnaccepted: false,
        ignoreDeclined: false,
        ignoreErrored: false,
        onDeclined(info) {
            setStatus(hash, 'failure', 'A module has been declined.', info);
        },
        onUnaccepted(info) {
            setStatus(hash, 'failure', 'A module has not been accepted.', info);
        },
        onAccepted(info) {
            // console.log('accepted', info)
            logVerbose('Module Accepted', info);
        },
        onDisposed(info) {
            // console.log('disposed', info)
            logVerbose('Module Disposed', info);
        },
        onErrored(info) {
            setStatus(hash, 'failure', 'A module has errored.', info);
        },
    };
    // Important: Keep as function and not fat arrow; at the moment hermes does not support them
    const checkAndApply = async function () {
        hash = __webpack_require__.h();
        const modules = await module.hot.check().catch((error) => {
            return setStatus(hash, 'failure', 'Failed to check.', error.message || error.stack);
        });
        if (!modules) {
            logVerbose('No modules to apply.');
            return false;
        }
        const appliedModules = await module.hot
            .apply(applyOptions)
            .catch((error) => {
            return setStatus(hash, 'failure', 'Failed to apply.', error.message || error.stack);
        });
        if (!appliedModules) {
            logVerbose('No modules applied.');
            return false;
        }
        return setStatus(hash, 'success', 'Successfully applied update.');
    };
    const requireExists = (path) => {
        try {
            global['require'](path);
            return true;
        }
        catch (err) {
            return false;
        }
    };
    const hasUpdate = () => {
        // Prefer platform-agnostic JS hot-update manifests; fall back to JSON
        // if needed. On iOS, the .hot-update.js files are present under the
        // app folder (see platforms/ios <app>/bundle.*.hot-update.js), while on
        // Android the JSON manifests are used by HMR. Checking JS first keeps
        // behavior correct for iOS without regressing Android.
        const candidates = [
            `~/bundle.${__webpack_require__.h()}.hot-update.js`,
            `~/runtime.${__webpack_require__.h()}.hot-update.js`,
            `~/bundle.${__webpack_require__.h()}.hot-update.json`,
            `~/runtime.${__webpack_require__.h()}.hot-update.json`,
        ];
        return candidates.some((path) => requireExists(path));
    };
    if (global.__onLiveSync !== global[hmrRuntimeLastLiveSyncSymbol]) {
        // we store the original liveSync here in case this code runs again
        // which happens when you module.hot.accept() the main file
        global[originalLiveSyncSymbol] = global.__onLiveSync;
    }
    global[hmrRuntimeLastLiveSyncSymbol] = async function () {
        logVerbose('LiveSync');
        if (!hasUpdate()) {
            return false;
        }
        if (!(await checkAndApply())) {
            return false;
        }
        await global[originalLiveSyncSymbol]();
    };
    global.__onLiveSync = global[hmrRuntimeLastLiveSyncSymbol];
    if (!global[hmrBootEmittedSymbol]) {
        global[hmrBootEmittedSymbol] = true;
        setStatus(hash, 'boot', 'HMR Enabled - waiting for changes...');
    }
}


/***/ },

/***/ "./app/app.css"
(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* CSS2JSON */

const ___CSS2JSON_LOADER_EXPORT___ = {"type":"stylesheet","stylesheet":{"rules":[{"type":"comment","comment":"!\n * NativeScript Theme v3.1.0 (https://nativescript.org)\n * Copyright 2016-2016 The Theme Authors\n * Copyright 2016-2019 Progress Software\n * Licensed under Apache 2.0 (https://github.com/NativeScript/theme/blob/master/LICENSE)\n "},{"type":"keyframes","name":"empty","keyframes":[]},{"type":"rule","selectors":[".c-black"],"declarations":[{"type":"declaration","property":"color","value":"#000"}]},{"type":"rule","selectors":[".c-bg-black"],"declarations":[{"type":"declaration","property":"background-color","value":"#000"}]},{"type":"rule","selectors":[".c-white"],"declarations":[{"type":"declaration","property":"color","value":"#fff"}]},{"type":"rule","selectors":[".c-bg-white"],"declarations":[{"type":"declaration","property":"background-color","value":"#fff"}]},{"type":"rule","selectors":[".c-grey"],"declarations":[{"type":"declaration","property":"color","value":"#e0e0e0"}]},{"type":"rule","selectors":[".c-bg-grey"],"declarations":[{"type":"declaration","property":"background-color","value":"#e0e0e0"}]},{"type":"rule","selectors":[".c-grey-light"],"declarations":[{"type":"declaration","property":"color","value":"#bababa"}]},{"type":"rule","selectors":[".c-bg-grey-light"],"declarations":[{"type":"declaration","property":"background-color","value":"#bababa"}]},{"type":"rule","selectors":[".c-charcoal"],"declarations":[{"type":"declaration","property":"color","value":"#303030"}]},{"type":"rule","selectors":[".c-bg-charcoal"],"declarations":[{"type":"declaration","property":"background-color","value":"#303030"}]},{"type":"rule","selectors":[".c-transparent"],"declarations":[{"type":"declaration","property":"color","value":"rgba(0,0,0,0)"}]},{"type":"rule","selectors":[".c-bg-transparent"],"declarations":[{"type":"declaration","property":"background-color","value":"rgba(0,0,0,0)"}]},{"type":"rule","selectors":[".c-aqua"],"declarations":[{"type":"declaration","property":"color","value":"#00caab"}]},{"type":"rule","selectors":[".c-bg-aqua"],"declarations":[{"type":"declaration","property":"background-color","value":"#00caab"}]},{"type":"rule","selectors":[".c-blue"],"declarations":[{"type":"declaration","property":"color","value":"#3a53ff"}]},{"type":"rule","selectors":[".c-bg-blue"],"declarations":[{"type":"declaration","property":"background-color","value":"#3a53ff"}]},{"type":"rule","selectors":[".c-brown"],"declarations":[{"type":"declaration","property":"color","value":"#795548"}]},{"type":"rule","selectors":[".c-bg-brown"],"declarations":[{"type":"declaration","property":"background-color","value":"#795548"}]},{"type":"rule","selectors":[".c-forest"],"declarations":[{"type":"declaration","property":"color","value":"#006968"}]},{"type":"rule","selectors":[".c-bg-forest"],"declarations":[{"type":"declaration","property":"background-color","value":"#006968"}]},{"type":"rule","selectors":[".c-grey-dark"],"declarations":[{"type":"declaration","property":"color","value":"#5c687c"}]},{"type":"rule","selectors":[".c-bg-grey-dark"],"declarations":[{"type":"declaration","property":"background-color","value":"#5c687c"}]},{"type":"rule","selectors":[".c-purple"],"declarations":[{"type":"declaration","property":"color","value":"#8130ff"}]},{"type":"rule","selectors":[".c-bg-purple"],"declarations":[{"type":"declaration","property":"background-color","value":"#8130ff"}]},{"type":"rule","selectors":[".c-lemon"],"declarations":[{"type":"declaration","property":"color","value":"#ffea00"}]},{"type":"rule","selectors":[".c-bg-lemon"],"declarations":[{"type":"declaration","property":"background-color","value":"#ffea00"}]},{"type":"rule","selectors":[".c-lime"],"declarations":[{"type":"declaration","property":"color","value":"#aee406"}]},{"type":"rule","selectors":[".c-bg-lime"],"declarations":[{"type":"declaration","property":"background-color","value":"#aee406"}]},{"type":"rule","selectors":[".c-orange"],"declarations":[{"type":"declaration","property":"color","value":"#f57c00"}]},{"type":"rule","selectors":[".c-bg-orange"],"declarations":[{"type":"declaration","property":"background-color","value":"#f57c00"}]},{"type":"rule","selectors":[".c-ruby"],"declarations":[{"type":"declaration","property":"color","value":"#ff1744"}]},{"type":"rule","selectors":[".c-bg-ruby"],"declarations":[{"type":"declaration","property":"background-color","value":"#ff1744"}]},{"type":"rule","selectors":[".c-sky"],"declarations":[{"type":"declaration","property":"color","value":"#30bcff"}]},{"type":"rule","selectors":[".c-bg-sky"],"declarations":[{"type":"declaration","property":"background-color","value":"#30bcff"}]},{"type":"rule","selectors":[".c-error"],"declarations":[{"type":"declaration","property":"color","value":"#d50000"}]},{"type":"rule","selectors":[".c-bg-error"],"declarations":[{"type":"declaration","property":"background-color","value":"#d50000"}]},{"type":"rule","selectors":[".w-full"],"declarations":[{"type":"declaration","property":"width","value":"100%"}]},{"type":"rule","selectors":[".w-100"],"declarations":[{"type":"declaration","property":"width","value":"100"}]},{"type":"rule","selectors":[".h-full"],"declarations":[{"type":"declaration","property":"height","value":"100%"}]},{"type":"rule","selectors":[".h-100"],"declarations":[{"type":"declaration","property":"height","value":"100"}]},{"type":"rule","selectors":[".m-0"],"declarations":[{"type":"declaration","property":"margin","value":"0"}]},{"type":"rule","selectors":[".m-t-0"],"declarations":[{"type":"declaration","property":"margin-top","value":"0"}]},{"type":"rule","selectors":[".m-r-0"],"declarations":[{"type":"declaration","property":"margin-right","value":"0"}]},{"type":"rule","selectors":[".m-b-0"],"declarations":[{"type":"declaration","property":"margin-bottom","value":"0"}]},{"type":"rule","selectors":[".m-l-0"],"declarations":[{"type":"declaration","property":"margin-left","value":"0"}]},{"type":"rule","selectors":[".m-x-0"],"declarations":[{"type":"declaration","property":"margin-right","value":"0"},{"type":"declaration","property":"margin-left","value":"0"}]},{"type":"rule","selectors":[".m-y-0"],"declarations":[{"type":"declaration","property":"margin-top","value":"0"},{"type":"declaration","property":"margin-bottom","value":"0"}]},{"type":"rule","selectors":[".m-2"],"declarations":[{"type":"declaration","property":"margin","value":"2"}]},{"type":"rule","selectors":[".m-t-2"],"declarations":[{"type":"declaration","property":"margin-top","value":"2"}]},{"type":"rule","selectors":[".m-r-2"],"declarations":[{"type":"declaration","property":"margin-right","value":"2"}]},{"type":"rule","selectors":[".m-b-2"],"declarations":[{"type":"declaration","property":"margin-bottom","value":"2"}]},{"type":"rule","selectors":[".m-l-2"],"declarations":[{"type":"declaration","property":"margin-left","value":"2"}]},{"type":"rule","selectors":[".m-x-2"],"declarations":[{"type":"declaration","property":"margin-right","value":"2"},{"type":"declaration","property":"margin-left","value":"2"}]},{"type":"rule","selectors":[".m-y-2"],"declarations":[{"type":"declaration","property":"margin-top","value":"2"},{"type":"declaration","property":"margin-bottom","value":"2"}]},{"type":"rule","selectors":[".m-4"],"declarations":[{"type":"declaration","property":"margin","value":"4"}]},{"type":"rule","selectors":[".m-t-4"],"declarations":[{"type":"declaration","property":"margin-top","value":"4"}]},{"type":"rule","selectors":[".m-r-4"],"declarations":[{"type":"declaration","property":"margin-right","value":"4"}]},{"type":"rule","selectors":[".m-b-4"],"declarations":[{"type":"declaration","property":"margin-bottom","value":"4"}]},{"type":"rule","selectors":[".m-l-4"],"declarations":[{"type":"declaration","property":"margin-left","value":"4"}]},{"type":"rule","selectors":[".m-x-4"],"declarations":[{"type":"declaration","property":"margin-right","value":"4"},{"type":"declaration","property":"margin-left","value":"4"}]},{"type":"rule","selectors":[".m-y-4"],"declarations":[{"type":"declaration","property":"margin-top","value":"4"},{"type":"declaration","property":"margin-bottom","value":"4"}]},{"type":"rule","selectors":[".m-5"],"declarations":[{"type":"declaration","property":"margin","value":"5"}]},{"type":"rule","selectors":[".m-t-5"],"declarations":[{"type":"declaration","property":"margin-top","value":"5"}]},{"type":"rule","selectors":[".m-r-5"],"declarations":[{"type":"declaration","property":"margin-right","value":"5"}]},{"type":"rule","selectors":[".m-b-5"],"declarations":[{"type":"declaration","property":"margin-bottom","value":"5"}]},{"type":"rule","selectors":[".m-l-5"],"declarations":[{"type":"declaration","property":"margin-left","value":"5"}]},{"type":"rule","selectors":[".m-x-5"],"declarations":[{"type":"declaration","property":"margin-right","value":"5"},{"type":"declaration","property":"margin-left","value":"5"}]},{"type":"rule","selectors":[".m-y-5"],"declarations":[{"type":"declaration","property":"margin-top","value":"5"},{"type":"declaration","property":"margin-bottom","value":"5"}]},{"type":"rule","selectors":[".m-8"],"declarations":[{"type":"declaration","property":"margin","value":"8"}]},{"type":"rule","selectors":[".m-t-8"],"declarations":[{"type":"declaration","property":"margin-top","value":"8"}]},{"type":"rule","selectors":[".m-r-8"],"declarations":[{"type":"declaration","property":"margin-right","value":"8"}]},{"type":"rule","selectors":[".m-b-8"],"declarations":[{"type":"declaration","property":"margin-bottom","value":"8"}]},{"type":"rule","selectors":[".m-l-8"],"declarations":[{"type":"declaration","property":"margin-left","value":"8"}]},{"type":"rule","selectors":[".m-x-8"],"declarations":[{"type":"declaration","property":"margin-right","value":"8"},{"type":"declaration","property":"margin-left","value":"8"}]},{"type":"rule","selectors":[".m-y-8"],"declarations":[{"type":"declaration","property":"margin-top","value":"8"},{"type":"declaration","property":"margin-bottom","value":"8"}]},{"type":"rule","selectors":[".m-10"],"declarations":[{"type":"declaration","property":"margin","value":"10"}]},{"type":"rule","selectors":[".m-t-10"],"declarations":[{"type":"declaration","property":"margin-top","value":"10"}]},{"type":"rule","selectors":[".m-r-10"],"declarations":[{"type":"declaration","property":"margin-right","value":"10"}]},{"type":"rule","selectors":[".m-b-10"],"declarations":[{"type":"declaration","property":"margin-bottom","value":"10"}]},{"type":"rule","selectors":[".m-l-10"],"declarations":[{"type":"declaration","property":"margin-left","value":"10"}]},{"type":"rule","selectors":[".m-x-10"],"declarations":[{"type":"declaration","property":"margin-right","value":"10"},{"type":"declaration","property":"margin-left","value":"10"}]},{"type":"rule","selectors":[".m-y-10"],"declarations":[{"type":"declaration","property":"margin-top","value":"10"},{"type":"declaration","property":"margin-bottom","value":"10"}]},{"type":"rule","selectors":[".m-12"],"declarations":[{"type":"declaration","property":"margin","value":"12"}]},{"type":"rule","selectors":[".m-t-12"],"declarations":[{"type":"declaration","property":"margin-top","value":"12"}]},{"type":"rule","selectors":[".m-r-12"],"declarations":[{"type":"declaration","property":"margin-right","value":"12"}]},{"type":"rule","selectors":[".m-b-12"],"declarations":[{"type":"declaration","property":"margin-bottom","value":"12"}]},{"type":"rule","selectors":[".m-l-12"],"declarations":[{"type":"declaration","property":"margin-left","value":"12"}]},{"type":"rule","selectors":[".m-x-12"],"declarations":[{"type":"declaration","property":"margin-right","value":"12"},{"type":"declaration","property":"margin-left","value":"12"}]},{"type":"rule","selectors":[".m-y-12"],"declarations":[{"type":"declaration","property":"margin-top","value":"12"},{"type":"declaration","property":"margin-bottom","value":"12"}]},{"type":"rule","selectors":[".m-15"],"declarations":[{"type":"declaration","property":"margin","value":"15"}]},{"type":"rule","selectors":[".m-t-15"],"declarations":[{"type":"declaration","property":"margin-top","value":"15"}]},{"type":"rule","selectors":[".m-r-15"],"declarations":[{"type":"declaration","property":"margin-right","value":"15"}]},{"type":"rule","selectors":[".m-b-15"],"declarations":[{"type":"declaration","property":"margin-bottom","value":"15"}]},{"type":"rule","selectors":[".m-l-15"],"declarations":[{"type":"declaration","property":"margin-left","value":"15"}]},{"type":"rule","selectors":[".m-x-15"],"declarations":[{"type":"declaration","property":"margin-right","value":"15"},{"type":"declaration","property":"margin-left","value":"15"}]},{"type":"rule","selectors":[".m-y-15"],"declarations":[{"type":"declaration","property":"margin-top","value":"15"},{"type":"declaration","property":"margin-bottom","value":"15"}]},{"type":"rule","selectors":[".m-16"],"declarations":[{"type":"declaration","property":"margin","value":"16"}]},{"type":"rule","selectors":[".m-t-16"],"declarations":[{"type":"declaration","property":"margin-top","value":"16"}]},{"type":"rule","selectors":[".m-r-16"],"declarations":[{"type":"declaration","property":"margin-right","value":"16"}]},{"type":"rule","selectors":[".m-b-16"],"declarations":[{"type":"declaration","property":"margin-bottom","value":"16"}]},{"type":"rule","selectors":[".m-l-16"],"declarations":[{"type":"declaration","property":"margin-left","value":"16"}]},{"type":"rule","selectors":[".m-x-16"],"declarations":[{"type":"declaration","property":"margin-right","value":"16"},{"type":"declaration","property":"margin-left","value":"16"}]},{"type":"rule","selectors":[".m-y-16"],"declarations":[{"type":"declaration","property":"margin-top","value":"16"},{"type":"declaration","property":"margin-bottom","value":"16"}]},{"type":"rule","selectors":[".m-20"],"declarations":[{"type":"declaration","property":"margin","value":"20"}]},{"type":"rule","selectors":[".m-t-20"],"declarations":[{"type":"declaration","property":"margin-top","value":"20"}]},{"type":"rule","selectors":[".m-r-20"],"declarations":[{"type":"declaration","property":"margin-right","value":"20"}]},{"type":"rule","selectors":[".m-b-20"],"declarations":[{"type":"declaration","property":"margin-bottom","value":"20"}]},{"type":"rule","selectors":[".m-l-20"],"declarations":[{"type":"declaration","property":"margin-left","value":"20"}]},{"type":"rule","selectors":[".m-x-20"],"declarations":[{"type":"declaration","property":"margin-right","value":"20"},{"type":"declaration","property":"margin-left","value":"20"}]},{"type":"rule","selectors":[".m-y-20"],"declarations":[{"type":"declaration","property":"margin-top","value":"20"},{"type":"declaration","property":"margin-bottom","value":"20"}]},{"type":"rule","selectors":[".m-24"],"declarations":[{"type":"declaration","property":"margin","value":"24"}]},{"type":"rule","selectors":[".m-t-24"],"declarations":[{"type":"declaration","property":"margin-top","value":"24"}]},{"type":"rule","selectors":[".m-r-24"],"declarations":[{"type":"declaration","property":"margin-right","value":"24"}]},{"type":"rule","selectors":[".m-b-24"],"declarations":[{"type":"declaration","property":"margin-bottom","value":"24"}]},{"type":"rule","selectors":[".m-l-24"],"declarations":[{"type":"declaration","property":"margin-left","value":"24"}]},{"type":"rule","selectors":[".m-x-24"],"declarations":[{"type":"declaration","property":"margin-right","value":"24"},{"type":"declaration","property":"margin-left","value":"24"}]},{"type":"rule","selectors":[".m-y-24"],"declarations":[{"type":"declaration","property":"margin-top","value":"24"},{"type":"declaration","property":"margin-bottom","value":"24"}]},{"type":"rule","selectors":[".m-25"],"declarations":[{"type":"declaration","property":"margin","value":"25"}]},{"type":"rule","selectors":[".m-t-25"],"declarations":[{"type":"declaration","property":"margin-top","value":"25"}]},{"type":"rule","selectors":[".m-r-25"],"declarations":[{"type":"declaration","property":"margin-right","value":"25"}]},{"type":"rule","selectors":[".m-b-25"],"declarations":[{"type":"declaration","property":"margin-bottom","value":"25"}]},{"type":"rule","selectors":[".m-l-25"],"declarations":[{"type":"declaration","property":"margin-left","value":"25"}]},{"type":"rule","selectors":[".m-x-25"],"declarations":[{"type":"declaration","property":"margin-right","value":"25"},{"type":"declaration","property":"margin-left","value":"25"}]},{"type":"rule","selectors":[".m-y-25"],"declarations":[{"type":"declaration","property":"margin-top","value":"25"},{"type":"declaration","property":"margin-bottom","value":"25"}]},{"type":"rule","selectors":[".m-28"],"declarations":[{"type":"declaration","property":"margin","value":"28"}]},{"type":"rule","selectors":[".m-t-28"],"declarations":[{"type":"declaration","property":"margin-top","value":"28"}]},{"type":"rule","selectors":[".m-r-28"],"declarations":[{"type":"declaration","property":"margin-right","value":"28"}]},{"type":"rule","selectors":[".m-b-28"],"declarations":[{"type":"declaration","property":"margin-bottom","value":"28"}]},{"type":"rule","selectors":[".m-l-28"],"declarations":[{"type":"declaration","property":"margin-left","value":"28"}]},{"type":"rule","selectors":[".m-x-28"],"declarations":[{"type":"declaration","property":"margin-right","value":"28"},{"type":"declaration","property":"margin-left","value":"28"}]},{"type":"rule","selectors":[".m-y-28"],"declarations":[{"type":"declaration","property":"margin-top","value":"28"},{"type":"declaration","property":"margin-bottom","value":"28"}]},{"type":"rule","selectors":[".m-30"],"declarations":[{"type":"declaration","property":"margin","value":"30"}]},{"type":"rule","selectors":[".m-t-30"],"declarations":[{"type":"declaration","property":"margin-top","value":"30"}]},{"type":"rule","selectors":[".m-r-30"],"declarations":[{"type":"declaration","property":"margin-right","value":"30"}]},{"type":"rule","selectors":[".m-b-30"],"declarations":[{"type":"declaration","property":"margin-bottom","value":"30"}]},{"type":"rule","selectors":[".m-l-30"],"declarations":[{"type":"declaration","property":"margin-left","value":"30"}]},{"type":"rule","selectors":[".m-x-30"],"declarations":[{"type":"declaration","property":"margin-right","value":"30"},{"type":"declaration","property":"margin-left","value":"30"}]},{"type":"rule","selectors":[".m-y-30"],"declarations":[{"type":"declaration","property":"margin-top","value":"30"},{"type":"declaration","property":"margin-bottom","value":"30"}]},{"type":"rule","selectors":[".p-0"],"declarations":[{"type":"declaration","property":"padding","value":"0"}]},{"type":"rule","selectors":[".p-t-0"],"declarations":[{"type":"declaration","property":"padding-top","value":"0"}]},{"type":"rule","selectors":[".p-r-0"],"declarations":[{"type":"declaration","property":"padding-right","value":"0"}]},{"type":"rule","selectors":[".p-b-0"],"declarations":[{"type":"declaration","property":"padding-bottom","value":"0"}]},{"type":"rule","selectors":[".p-l-0"],"declarations":[{"type":"declaration","property":"padding-left","value":"0"}]},{"type":"rule","selectors":[".p-x-0"],"declarations":[{"type":"declaration","property":"padding-right","value":"0"},{"type":"declaration","property":"padding-left","value":"0"}]},{"type":"rule","selectors":[".p-y-0"],"declarations":[{"type":"declaration","property":"padding-top","value":"0"},{"type":"declaration","property":"padding-bottom","value":"0"}]},{"type":"rule","selectors":[".p-2"],"declarations":[{"type":"declaration","property":"padding","value":"2"}]},{"type":"rule","selectors":[".p-t-2"],"declarations":[{"type":"declaration","property":"padding-top","value":"2"}]},{"type":"rule","selectors":[".p-r-2"],"declarations":[{"type":"declaration","property":"padding-right","value":"2"}]},{"type":"rule","selectors":[".p-b-2"],"declarations":[{"type":"declaration","property":"padding-bottom","value":"2"}]},{"type":"rule","selectors":[".p-l-2"],"declarations":[{"type":"declaration","property":"padding-left","value":"2"}]},{"type":"rule","selectors":[".p-x-2"],"declarations":[{"type":"declaration","property":"padding-right","value":"2"},{"type":"declaration","property":"padding-left","value":"2"}]},{"type":"rule","selectors":[".p-y-2"],"declarations":[{"type":"declaration","property":"padding-top","value":"2"},{"type":"declaration","property":"padding-bottom","value":"2"}]},{"type":"rule","selectors":[".p-4"],"declarations":[{"type":"declaration","property":"padding","value":"4"}]},{"type":"rule","selectors":[".p-t-4"],"declarations":[{"type":"declaration","property":"padding-top","value":"4"}]},{"type":"rule","selectors":[".p-r-4"],"declarations":[{"type":"declaration","property":"padding-right","value":"4"}]},{"type":"rule","selectors":[".p-b-4"],"declarations":[{"type":"declaration","property":"padding-bottom","value":"4"}]},{"type":"rule","selectors":[".p-l-4"],"declarations":[{"type":"declaration","property":"padding-left","value":"4"}]},{"type":"rule","selectors":[".p-x-4"],"declarations":[{"type":"declaration","property":"padding-right","value":"4"},{"type":"declaration","property":"padding-left","value":"4"}]},{"type":"rule","selectors":[".p-y-4"],"declarations":[{"type":"declaration","property":"padding-top","value":"4"},{"type":"declaration","property":"padding-bottom","value":"4"}]},{"type":"rule","selectors":[".p-5"],"declarations":[{"type":"declaration","property":"padding","value":"5"}]},{"type":"rule","selectors":[".p-t-5"],"declarations":[{"type":"declaration","property":"padding-top","value":"5"}]},{"type":"rule","selectors":[".p-r-5"],"declarations":[{"type":"declaration","property":"padding-right","value":"5"}]},{"type":"rule","selectors":[".p-b-5"],"declarations":[{"type":"declaration","property":"padding-bottom","value":"5"}]},{"type":"rule","selectors":[".p-l-5"],"declarations":[{"type":"declaration","property":"padding-left","value":"5"}]},{"type":"rule","selectors":[".p-x-5"],"declarations":[{"type":"declaration","property":"padding-right","value":"5"},{"type":"declaration","property":"padding-left","value":"5"}]},{"type":"rule","selectors":[".p-y-5"],"declarations":[{"type":"declaration","property":"padding-top","value":"5"},{"type":"declaration","property":"padding-bottom","value":"5"}]},{"type":"rule","selectors":[".p-8"],"declarations":[{"type":"declaration","property":"padding","value":"8"}]},{"type":"rule","selectors":[".p-t-8"],"declarations":[{"type":"declaration","property":"padding-top","value":"8"}]},{"type":"rule","selectors":[".p-r-8"],"declarations":[{"type":"declaration","property":"padding-right","value":"8"}]},{"type":"rule","selectors":[".p-b-8"],"declarations":[{"type":"declaration","property":"padding-bottom","value":"8"}]},{"type":"rule","selectors":[".p-l-8"],"declarations":[{"type":"declaration","property":"padding-left","value":"8"}]},{"type":"rule","selectors":[".p-x-8"],"declarations":[{"type":"declaration","property":"padding-right","value":"8"},{"type":"declaration","property":"padding-left","value":"8"}]},{"type":"rule","selectors":[".p-y-8"],"declarations":[{"type":"declaration","property":"padding-top","value":"8"},{"type":"declaration","property":"padding-bottom","value":"8"}]},{"type":"rule","selectors":[".p-10"],"declarations":[{"type":"declaration","property":"padding","value":"10"}]},{"type":"rule","selectors":[".p-t-10"],"declarations":[{"type":"declaration","property":"padding-top","value":"10"}]},{"type":"rule","selectors":[".p-r-10"],"declarations":[{"type":"declaration","property":"padding-right","value":"10"}]},{"type":"rule","selectors":[".p-b-10"],"declarations":[{"type":"declaration","property":"padding-bottom","value":"10"}]},{"type":"rule","selectors":[".p-l-10"],"declarations":[{"type":"declaration","property":"padding-left","value":"10"}]},{"type":"rule","selectors":[".p-x-10"],"declarations":[{"type":"declaration","property":"padding-right","value":"10"},{"type":"declaration","property":"padding-left","value":"10"}]},{"type":"rule","selectors":[".p-y-10"],"declarations":[{"type":"declaration","property":"padding-top","value":"10"},{"type":"declaration","property":"padding-bottom","value":"10"}]},{"type":"rule","selectors":[".p-12"],"declarations":[{"type":"declaration","property":"padding","value":"12"}]},{"type":"rule","selectors":[".p-t-12"],"declarations":[{"type":"declaration","property":"padding-top","value":"12"}]},{"type":"rule","selectors":[".p-r-12"],"declarations":[{"type":"declaration","property":"padding-right","value":"12"}]},{"type":"rule","selectors":[".p-b-12"],"declarations":[{"type":"declaration","property":"padding-bottom","value":"12"}]},{"type":"rule","selectors":[".p-l-12"],"declarations":[{"type":"declaration","property":"padding-left","value":"12"}]},{"type":"rule","selectors":[".p-x-12"],"declarations":[{"type":"declaration","property":"padding-right","value":"12"},{"type":"declaration","property":"padding-left","value":"12"}]},{"type":"rule","selectors":[".p-y-12"],"declarations":[{"type":"declaration","property":"padding-top","value":"12"},{"type":"declaration","property":"padding-bottom","value":"12"}]},{"type":"rule","selectors":[".p-15"],"declarations":[{"type":"declaration","property":"padding","value":"15"}]},{"type":"rule","selectors":[".p-t-15"],"declarations":[{"type":"declaration","property":"padding-top","value":"15"}]},{"type":"rule","selectors":[".p-r-15"],"declarations":[{"type":"declaration","property":"padding-right","value":"15"}]},{"type":"rule","selectors":[".p-b-15"],"declarations":[{"type":"declaration","property":"padding-bottom","value":"15"}]},{"type":"rule","selectors":[".p-l-15"],"declarations":[{"type":"declaration","property":"padding-left","value":"15"}]},{"type":"rule","selectors":[".p-x-15"],"declarations":[{"type":"declaration","property":"padding-right","value":"15"},{"type":"declaration","property":"padding-left","value":"15"}]},{"type":"rule","selectors":[".p-y-15"],"declarations":[{"type":"declaration","property":"padding-top","value":"15"},{"type":"declaration","property":"padding-bottom","value":"15"}]},{"type":"rule","selectors":[".p-16"],"declarations":[{"type":"declaration","property":"padding","value":"16"}]},{"type":"rule","selectors":[".p-t-16"],"declarations":[{"type":"declaration","property":"padding-top","value":"16"}]},{"type":"rule","selectors":[".p-r-16"],"declarations":[{"type":"declaration","property":"padding-right","value":"16"}]},{"type":"rule","selectors":[".p-b-16"],"declarations":[{"type":"declaration","property":"padding-bottom","value":"16"}]},{"type":"rule","selectors":[".p-l-16"],"declarations":[{"type":"declaration","property":"padding-left","value":"16"}]},{"type":"rule","selectors":[".p-x-16"],"declarations":[{"type":"declaration","property":"padding-right","value":"16"},{"type":"declaration","property":"padding-left","value":"16"}]},{"type":"rule","selectors":[".p-y-16"],"declarations":[{"type":"declaration","property":"padding-top","value":"16"},{"type":"declaration","property":"padding-bottom","value":"16"}]},{"type":"rule","selectors":[".p-20"],"declarations":[{"type":"declaration","property":"padding","value":"20"}]},{"type":"rule","selectors":[".p-t-20"],"declarations":[{"type":"declaration","property":"padding-top","value":"20"}]},{"type":"rule","selectors":[".p-r-20"],"declarations":[{"type":"declaration","property":"padding-right","value":"20"}]},{"type":"rule","selectors":[".p-b-20"],"declarations":[{"type":"declaration","property":"padding-bottom","value":"20"}]},{"type":"rule","selectors":[".p-l-20"],"declarations":[{"type":"declaration","property":"padding-left","value":"20"}]},{"type":"rule","selectors":[".p-x-20"],"declarations":[{"type":"declaration","property":"padding-right","value":"20"},{"type":"declaration","property":"padding-left","value":"20"}]},{"type":"rule","selectors":[".p-y-20"],"declarations":[{"type":"declaration","property":"padding-top","value":"20"},{"type":"declaration","property":"padding-bottom","value":"20"}]},{"type":"rule","selectors":[".p-24"],"declarations":[{"type":"declaration","property":"padding","value":"24"}]},{"type":"rule","selectors":[".p-t-24"],"declarations":[{"type":"declaration","property":"padding-top","value":"24"}]},{"type":"rule","selectors":[".p-r-24"],"declarations":[{"type":"declaration","property":"padding-right","value":"24"}]},{"type":"rule","selectors":[".p-b-24"],"declarations":[{"type":"declaration","property":"padding-bottom","value":"24"}]},{"type":"rule","selectors":[".p-l-24"],"declarations":[{"type":"declaration","property":"padding-left","value":"24"}]},{"type":"rule","selectors":[".p-x-24"],"declarations":[{"type":"declaration","property":"padding-right","value":"24"},{"type":"declaration","property":"padding-left","value":"24"}]},{"type":"rule","selectors":[".p-y-24"],"declarations":[{"type":"declaration","property":"padding-top","value":"24"},{"type":"declaration","property":"padding-bottom","value":"24"}]},{"type":"rule","selectors":[".p-25"],"declarations":[{"type":"declaration","property":"padding","value":"25"}]},{"type":"rule","selectors":[".p-t-25"],"declarations":[{"type":"declaration","property":"padding-top","value":"25"}]},{"type":"rule","selectors":[".p-r-25"],"declarations":[{"type":"declaration","property":"padding-right","value":"25"}]},{"type":"rule","selectors":[".p-b-25"],"declarations":[{"type":"declaration","property":"padding-bottom","value":"25"}]},{"type":"rule","selectors":[".p-l-25"],"declarations":[{"type":"declaration","property":"padding-left","value":"25"}]},{"type":"rule","selectors":[".p-x-25"],"declarations":[{"type":"declaration","property":"padding-right","value":"25"},{"type":"declaration","property":"padding-left","value":"25"}]},{"type":"rule","selectors":[".p-y-25"],"declarations":[{"type":"declaration","property":"padding-top","value":"25"},{"type":"declaration","property":"padding-bottom","value":"25"}]},{"type":"rule","selectors":[".p-28"],"declarations":[{"type":"declaration","property":"padding","value":"28"}]},{"type":"rule","selectors":[".p-t-28"],"declarations":[{"type":"declaration","property":"padding-top","value":"28"}]},{"type":"rule","selectors":[".p-r-28"],"declarations":[{"type":"declaration","property":"padding-right","value":"28"}]},{"type":"rule","selectors":[".p-b-28"],"declarations":[{"type":"declaration","property":"padding-bottom","value":"28"}]},{"type":"rule","selectors":[".p-l-28"],"declarations":[{"type":"declaration","property":"padding-left","value":"28"}]},{"type":"rule","selectors":[".p-x-28"],"declarations":[{"type":"declaration","property":"padding-right","value":"28"},{"type":"declaration","property":"padding-left","value":"28"}]},{"type":"rule","selectors":[".p-y-28"],"declarations":[{"type":"declaration","property":"padding-top","value":"28"},{"type":"declaration","property":"padding-bottom","value":"28"}]},{"type":"rule","selectors":[".p-30"],"declarations":[{"type":"declaration","property":"padding","value":"30"}]},{"type":"rule","selectors":[".p-t-30"],"declarations":[{"type":"declaration","property":"padding-top","value":"30"}]},{"type":"rule","selectors":[".p-r-30"],"declarations":[{"type":"declaration","property":"padding-right","value":"30"}]},{"type":"rule","selectors":[".p-b-30"],"declarations":[{"type":"declaration","property":"padding-bottom","value":"30"}]},{"type":"rule","selectors":[".p-l-30"],"declarations":[{"type":"declaration","property":"padding-left","value":"30"}]},{"type":"rule","selectors":[".p-x-30"],"declarations":[{"type":"declaration","property":"padding-right","value":"30"},{"type":"declaration","property":"padding-left","value":"30"}]},{"type":"rule","selectors":[".p-y-30"],"declarations":[{"type":"declaration","property":"padding-top","value":"30"},{"type":"declaration","property":"padding-bottom","value":"30"}]},{"type":"rule","selectors":[".text-left"],"declarations":[{"type":"declaration","property":"text-align","value":"left"}]},{"type":"rule","selectors":[".text-right"],"declarations":[{"type":"declaration","property":"text-align","value":"right"}]},{"type":"rule","selectors":[".text-center"],"declarations":[{"type":"declaration","property":"text-align","value":"center"}]},{"type":"rule","selectors":[".text-lowercase"],"declarations":[{"type":"declaration","property":"text-transform","value":"lowercase"}]},{"type":"rule","selectors":[".text-uppercase"],"declarations":[{"type":"declaration","property":"text-transform","value":"uppercase"}]},{"type":"rule","selectors":[".text-capitalize"],"declarations":[{"type":"declaration","property":"text-transform","value":"capitalize"}]},{"type":"rule","selectors":[".font-weight-normal"],"declarations":[{"type":"declaration","property":"font-weight","value":"normal"}]},{"type":"rule","selectors":[".font-weight-bold"],"declarations":[{"type":"declaration","property":"font-weight","value":"bold"}]},{"type":"rule","selectors":[".font-italic"],"declarations":[{"type":"declaration","property":"font-style","value":"italic"}]},{"type":"rule","selectors":[".t-10"],"declarations":[{"type":"declaration","property":"font-size","value":"10"}]},{"type":"rule","selectors":[".t-12"],"declarations":[{"type":"declaration","property":"font-size","value":"12"}]},{"type":"rule","selectors":[".t-14"],"declarations":[{"type":"declaration","property":"font-size","value":"14"}]},{"type":"rule","selectors":[".t-15"],"declarations":[{"type":"declaration","property":"font-size","value":"15"}]},{"type":"rule","selectors":[".t-16"],"declarations":[{"type":"declaration","property":"font-size","value":"16"}]},{"type":"rule","selectors":[".t-17"],"declarations":[{"type":"declaration","property":"font-size","value":"17"}]},{"type":"rule","selectors":[".t-18"],"declarations":[{"type":"declaration","property":"font-size","value":"18"}]},{"type":"rule","selectors":[".t-19"],"declarations":[{"type":"declaration","property":"font-size","value":"19"}]},{"type":"rule","selectors":[".t-20"],"declarations":[{"type":"declaration","property":"font-size","value":"20"}]},{"type":"rule","selectors":[".t-25"],"declarations":[{"type":"declaration","property":"font-size","value":"25"}]},{"type":"rule","selectors":[".t-30"],"declarations":[{"type":"declaration","property":"font-size","value":"30"}]},{"type":"rule","selectors":[".t-36"],"declarations":[{"type":"declaration","property":"font-size","value":"36"}]},{"type":"rule","selectors":[".h1",".h2",".h3",".h4",".h5",".h6"],"declarations":[{"type":"declaration","property":"margin-bottom","value":"4"},{"type":"declaration","property":"font-weight","value":"normal"}]},{"type":"rule","selectors":[".h1",".h2",".h3",".h4",".h5",".h6"],"declarations":[{"type":"declaration","property":"color","value":"#262626"}]},{"type":"rule","selectors":[".ns-dark .h1",".ns-dark .h2",".ns-dark .h3",".ns-dark .h4",".ns-dark .h5",".ns-dark .h6"],"declarations":[{"type":"declaration","property":"color","value":"#fff"}]},{"type":"rule","selectors":[".body",".body2",".footnote"],"declarations":[{"type":"declaration","property":"font-weight","value":"normal"}]},{"type":"rule","selectors":[".body",".body2",".footnote"],"declarations":[{"type":"declaration","property":"color","value":"#000"}]},{"type":"rule","selectors":[".ns-dark .body",".ns-dark .body2",".ns-dark .footnote"],"declarations":[{"type":"declaration","property":"color","value":"#b3b3b3"}]},{"type":"rule","selectors":[".h1"],"declarations":[{"type":"declaration","property":"font-size","value":"32"}]},{"type":"rule","selectors":[".h2"],"declarations":[{"type":"declaration","property":"font-size","value":"22"}]},{"type":"rule","selectors":[".h3"],"declarations":[{"type":"declaration","property":"font-size","value":"15"}]},{"type":"rule","selectors":[".h4"],"declarations":[{"type":"declaration","property":"font-size","value":"12"}]},{"type":"rule","selectors":[".h5"],"declarations":[{"type":"declaration","property":"font-size","value":"11"}]},{"type":"rule","selectors":[".h6"],"declarations":[{"type":"declaration","property":"font-size","value":"10"}]},{"type":"rule","selectors":[".body"],"declarations":[{"type":"declaration","property":"font-size","value":"14"}]},{"type":"rule","selectors":[".body2"],"declarations":[{"type":"declaration","property":"font-size","value":"17"}]},{"type":"rule","selectors":[".footnote"],"declarations":[{"type":"declaration","property":"font-size","value":"13"}]},{"type":"rule","selectors":[".img-thumbnail"],"declarations":[{"type":"declaration","property":"border-radius","value":"0"}]},{"type":"rule","selectors":[".invisible"],"declarations":[{"type":"declaration","property":"visibility","value":"collapse"}]},{"type":"rule","selectors":[".pull-left"],"declarations":[{"type":"declaration","property":"horizontal-align","value":"left"}]},{"type":"rule","selectors":[".pull-right"],"declarations":[{"type":"declaration","property":"horizontal-align","value":"right"}]},{"type":"rule","selectors":[".m-x-auto"],"declarations":[{"type":"declaration","property":"horizontal-align","value":"center"}]},{"type":"rule","selectors":[".m-y-auto"],"declarations":[{"type":"declaration","property":"vertical-align","value":"center"}]},{"type":"rule","selectors":[".ns-modal",".ns-root"],"declarations":[{"type":"declaration","property":"font-family","value":"sans-serif"},{"type":"declaration","property":"font-size","value":"12"}]},{"type":"rule","selectors":[".ns-modal",".ns-root"],"declarations":[{"type":"declaration","property":"background-color","value":"#fff"}]},{"type":"rule","selectors":[".ns-modal",".ns-root"],"declarations":[{"type":"declaration","property":"color","value":"#262626"}]},{"type":"rule","selectors":[".ns-dark.ns-modal",".ns-dark.ns-root"],"declarations":[{"type":"declaration","property":"background-color","value":"#303030"}]},{"type":"rule","selectors":[".ns-dark.ns-modal",".ns-dark.ns-root"],"declarations":[{"type":"declaration","property":"color","value":"#fff"}]},{"type":"rule","selectors":[".-hidden",".hidden"],"declarations":[{"type":"declaration","property":"visibility","value":"collapsed"}]},{"type":"rule","selectors":[".-rounded",".rounded"],"declarations":[{"type":"declaration","property":"border-radius","value":"4"}]},{"type":"rule","selectors":[".-circle"],"declarations":[{"type":"declaration","property":"border-radius","value":"50%"}]},{"type":"rule","selectors":[".hr"],"declarations":[{"type":"declaration","property":"height","value":"1"},{"type":"declaration","property":"width","value":"100%"},{"type":"declaration","property":"margin","value":"9 0 10"},{"type":"declaration","property":"border-width","value":"0 0 1"},{"type":"declaration","property":"border-style","value":"solid"}]},{"type":"rule","selectors":[".text-muted"],"declarations":[{"type":"declaration","property":"color","value":"#ace4ff"}]},{"type":"rule","selectors":[".ns-dark .text-muted"],"declarations":[{"type":"declaration","property":"color","value":"#446f83"}]},{"type":"rule","selectors":["Label>*","Label>*>*","Button>*","Button>*>*","TextField>*","TextField>*>*","TextView>*","TextView>*>*"],"declarations":[{"type":"declaration","property":"background-color","value":"rgba(0,0,0,0)"}]},{"type":"rule","selectors":["ListView","RadListView"],"declarations":[{"type":"declaration","property":"min-height","value":"100"}]},{"type":"rule","selectors":["Image"],"declarations":[{"type":"declaration","property":"min-height","value":"20"}]},{"type":"rule","selectors":[".nt-icon"],"declarations":[{"type":"declaration","property":"font-size","value":"14"}]},{"type":"rule","selectors":["Button",".nt-button"],"declarations":[{"type":"declaration","property":"text-transform","value":"none"},{"type":"declaration","property":"border-color","value":"rgba(0,0,0,0)"},{"type":"declaration","property":"min-width","value":"64"},{"type":"declaration","property":"height","value":"52"},{"type":"declaration","property":"padding","value":"0 5 0 5"},{"type":"declaration","property":"font-size","value":"14"},{"type":"declaration","property":"margin","value":"8 16 8 16"}]},{"type":"rule","selectors":[".ns-ios Button",".ns-ios .nt-button"],"declarations":[{"type":"declaration","property":"height","value":"40"},{"type":"declaration","property":"border-width","value":"0"}]},{"type":"rule","selectors":[".ns-android Button",".ns-android .nt-button"],"declarations":[{"type":"declaration","property":"margin","value":"4 12"}]},{"type":"rule","selectors":["Button.-outline",".nt-button.-outline"],"declarations":[{"type":"declaration","property":"height","value":"40"},{"type":"declaration","property":"border-width","value":"1"}]},{"type":"rule","selectors":[".ns-android Button.-outline",".ns-android .nt-button.-outline"],"declarations":[{"type":"declaration","property":"margin","value":"8 16"}]},{"type":"rule","selectors":["Button.-rounded-sm","Button.-rounded-lg",".nt-button.-rounded-sm",".nt-button.-rounded-lg"],"declarations":[{"type":"declaration","property":"height","value":"40"},{"type":"declaration","property":"border-radius","value":"4"}]},{"type":"rule","selectors":[".ns-android Button.-rounded-sm",".ns-android Button.-rounded-lg",".ns-android .nt-button.-rounded-sm",".ns-android .nt-button.-rounded-lg"],"declarations":[{"type":"declaration","property":"margin","value":"8 16"}]},{"type":"rule","selectors":["Button.-rounded-lg",".nt-button.-rounded-lg"],"declarations":[{"type":"declaration","property":"border-radius","value":"50%"}]},{"type":"rule","selectors":["Button[isEnabled=false]",".nt-button[isEnabled=false]"],"declarations":[{"type":"declaration","property":"opacity","value":".5"}]},{"type":"rule","selectors":["Button.-simple",".nt-button.-simple"],"declarations":[{"type":"declaration","property":"android-elevation","value":"0"},{"type":"declaration","property":"android-dynamic-elevation-offset","value":"0"}]},{"type":"rule","selectors":[".ns-root Button.-aqua",".ns-root .nt-button.-aqua"],"declarations":[{"type":"declaration","property":"border-color","value":"#00caab"}]},{"type":"rule","selectors":[".ns-root Button.-aqua",".ns-root .nt-button.-aqua"],"declarations":[{"type":"declaration","property":"color","value":"#00caab"}]},{"type":"rule","selectors":[".ns-dark.ns-root Button.-aqua",".ns-dark.ns-root .nt-button.-aqua"],"declarations":[{"type":"declaration","property":"border-color","value":"#00caab"}]},{"type":"rule","selectors":[".ns-dark.ns-root Button.-aqua",".ns-dark.ns-root .nt-button.-aqua"],"declarations":[{"type":"declaration","property":"color","value":"#00caab"}]},{"type":"rule","selectors":[".ns-root Button.-aqua.-primary",".ns-root .nt-button.-aqua.-primary"],"declarations":[{"type":"declaration","property":"color","value":"#fdffff"}]},{"type":"rule","selectors":[".ns-root Button.-aqua.-primary",".ns-root .nt-button.-aqua.-primary"],"declarations":[{"type":"declaration","property":"background-color","value":"#00caab"}]},{"type":"rule","selectors":[".ns-dark.ns-root Button.-aqua.-primary",".ns-dark.ns-root .nt-button.-aqua.-primary"],"declarations":[{"type":"declaration","property":"color","value":"#fdffff"}]},{"type":"rule","selectors":[".ns-dark.ns-root Button.-aqua.-primary",".ns-dark.ns-root .nt-button.-aqua.-primary"],"declarations":[{"type":"declaration","property":"background-color","value":"#00caab"}]},{"type":"rule","selectors":[".ns-root Button.-blue",".ns-root .nt-button.-blue"],"declarations":[{"type":"declaration","property":"border-color","value":"#3a53ff"}]},{"type":"rule","selectors":[".ns-root Button.-blue",".ns-root .nt-button.-blue"],"declarations":[{"type":"declaration","property":"color","value":"#3a53ff"}]},{"type":"rule","selectors":[".ns-dark.ns-root Button.-blue",".ns-dark.ns-root .nt-button.-blue"],"declarations":[{"type":"declaration","property":"border-color","value":"#3a53ff"}]},{"type":"rule","selectors":[".ns-dark.ns-root Button.-blue",".ns-dark.ns-root .nt-button.-blue"],"declarations":[{"type":"declaration","property":"color","value":"#3a53ff"}]},{"type":"rule","selectors":[".ns-root Button.-blue.-primary",".ns-root .nt-button.-blue.-primary"],"declarations":[{"type":"declaration","property":"color","value":"#fff"}]},{"type":"rule","selectors":[".ns-root Button.-blue.-primary",".ns-root .nt-button.-blue.-primary"],"declarations":[{"type":"declaration","property":"background-color","value":"#3a53ff"}]},{"type":"rule","selectors":[".ns-dark.ns-root Button.-blue.-primary",".ns-dark.ns-root .nt-button.-blue.-primary"],"declarations":[{"type":"declaration","property":"color","value":"#fff"}]},{"type":"rule","selectors":[".ns-dark.ns-root Button.-blue.-primary",".ns-dark.ns-root .nt-button.-blue.-primary"],"declarations":[{"type":"declaration","property":"background-color","value":"#3a53ff"}]},{"type":"rule","selectors":[".ns-root Button.-brown",".ns-root .nt-button.-brown"],"declarations":[{"type":"declaration","property":"border-color","value":"#795548"}]},{"type":"rule","selectors":[".ns-root Button.-brown",".ns-root .nt-button.-brown"],"declarations":[{"type":"declaration","property":"color","value":"#795548"}]},{"type":"rule","selectors":[".ns-dark.ns-root Button.-brown",".ns-dark.ns-root .nt-button.-brown"],"declarations":[{"type":"declaration","property":"border-color","value":"#795548"}]},{"type":"rule","selectors":[".ns-dark.ns-root Button.-brown",".ns-dark.ns-root .nt-button.-brown"],"declarations":[{"type":"declaration","property":"color","value":"#795548"}]},{"type":"rule","selectors":[".ns-root Button.-brown.-primary",".ns-root .nt-button.-brown.-primary"],"declarations":[{"type":"declaration","property":"color","value":"#fbf9f8"}]},{"type":"rule","selectors":[".ns-root Button.-brown.-primary",".ns-root .nt-button.-brown.-primary"],"declarations":[{"type":"declaration","property":"background-color","value":"#795548"}]},{"type":"rule","selectors":[".ns-dark.ns-root Button.-brown.-primary",".ns-dark.ns-root .nt-button.-brown.-primary"],"declarations":[{"type":"declaration","property":"color","value":"#fbf9f8"}]},{"type":"rule","selectors":[".ns-dark.ns-root Button.-brown.-primary",".ns-dark.ns-root .nt-button.-brown.-primary"],"declarations":[{"type":"declaration","property":"background-color","value":"#795548"}]},{"type":"rule","selectors":[".ns-root Button.-forest",".ns-root .nt-button.-forest"],"declarations":[{"type":"declaration","property":"border-color","value":"#006968"}]},{"type":"rule","selectors":[".ns-root Button.-forest",".ns-root .nt-button.-forest"],"declarations":[{"type":"declaration","property":"color","value":"#006968"}]},{"type":"rule","selectors":[".ns-dark.ns-root Button.-forest",".ns-dark.ns-root .nt-button.-forest"],"declarations":[{"type":"declaration","property":"border-color","value":"#006968"}]},{"type":"rule","selectors":[".ns-dark.ns-root Button.-forest",".ns-dark.ns-root .nt-button.-forest"],"declarations":[{"type":"declaration","property":"color","value":"#006968"}]},{"type":"rule","selectors":[".ns-root Button.-forest.-primary",".ns-root .nt-button.-forest.-primary"],"declarations":[{"type":"declaration","property":"color","value":"#9cfffe"}]},{"type":"rule","selectors":[".ns-root Button.-forest.-primary",".ns-root .nt-button.-forest.-primary"],"declarations":[{"type":"declaration","property":"background-color","value":"#006968"}]},{"type":"rule","selectors":[".ns-dark.ns-root Button.-forest.-primary",".ns-dark.ns-root .nt-button.-forest.-primary"],"declarations":[{"type":"declaration","property":"color","value":"#9cfffe"}]},{"type":"rule","selectors":[".ns-dark.ns-root Button.-forest.-primary",".ns-dark.ns-root .nt-button.-forest.-primary"],"declarations":[{"type":"declaration","property":"background-color","value":"#006968"}]},{"type":"rule","selectors":[".ns-root Button.-grey",".ns-root .nt-button.-grey"],"declarations":[{"type":"declaration","property":"border-color","value":"#5c687c"}]},{"type":"rule","selectors":[".ns-root Button.-grey",".ns-root .nt-button.-grey"],"declarations":[{"type":"declaration","property":"color","value":"#5c687c"}]},{"type":"rule","selectors":[".ns-dark.ns-root Button.-grey",".ns-dark.ns-root .nt-button.-grey"],"declarations":[{"type":"declaration","property":"border-color","value":"#5c687c"}]},{"type":"rule","selectors":[".ns-dark.ns-root Button.-grey",".ns-dark.ns-root .nt-button.-grey"],"declarations":[{"type":"declaration","property":"color","value":"#5c687c"}]},{"type":"rule","selectors":[".ns-root Button.-grey.-primary",".ns-root .nt-button.-grey.-primary"],"declarations":[{"type":"declaration","property":"color","value":"#fff"}]},{"type":"rule","selectors":[".ns-root Button.-grey.-primary",".ns-root .nt-button.-grey.-primary"],"declarations":[{"type":"declaration","property":"background-color","value":"#5c687c"}]},{"type":"rule","selectors":[".ns-dark.ns-root Button.-grey.-primary",".ns-dark.ns-root .nt-button.-grey.-primary"],"declarations":[{"type":"declaration","property":"color","value":"#fff"}]},{"type":"rule","selectors":[".ns-dark.ns-root Button.-grey.-primary",".ns-dark.ns-root .nt-button.-grey.-primary"],"declarations":[{"type":"declaration","property":"background-color","value":"#5c687c"}]},{"type":"rule","selectors":[".ns-root Button.-lemon",".ns-root .nt-button.-lemon"],"declarations":[{"type":"declaration","property":"border-color","value":"#ffea00"}]},{"type":"rule","selectors":[".ns-root Button.-lemon",".ns-root .nt-button.-lemon"],"declarations":[{"type":"declaration","property":"color","value":"#ffea00"}]},{"type":"rule","selectors":[".ns-dark.ns-root Button.-lemon",".ns-dark.ns-root .nt-button.-lemon"],"declarations":[{"type":"declaration","property":"border-color","value":"#ffea00"}]},{"type":"rule","selectors":[".ns-dark.ns-root Button.-lemon",".ns-dark.ns-root .nt-button.-lemon"],"declarations":[{"type":"declaration","property":"color","value":"#ffea00"}]},{"type":"rule","selectors":[".ns-root Button.-lemon.-primary",".ns-root .nt-button.-lemon.-primary"],"declarations":[{"type":"declaration","property":"color","value":"#000"}]},{"type":"rule","selectors":[".ns-root Button.-lemon.-primary",".ns-root .nt-button.-lemon.-primary"],"declarations":[{"type":"declaration","property":"background-color","value":"#ffea00"}]},{"type":"rule","selectors":[".ns-dark.ns-root Button.-lemon.-primary",".ns-dark.ns-root .nt-button.-lemon.-primary"],"declarations":[{"type":"declaration","property":"color","value":"#000"}]},{"type":"rule","selectors":[".ns-dark.ns-root Button.-lemon.-primary",".ns-dark.ns-root .nt-button.-lemon.-primary"],"declarations":[{"type":"declaration","property":"background-color","value":"#ffea00"}]},{"type":"rule","selectors":[".ns-root Button.-lime",".ns-root .nt-button.-lime"],"declarations":[{"type":"declaration","property":"border-color","value":"#aee406"}]},{"type":"rule","selectors":[".ns-root Button.-lime",".ns-root .nt-button.-lime"],"declarations":[{"type":"declaration","property":"color","value":"#aee406"}]},{"type":"rule","selectors":[".ns-dark.ns-root Button.-lime",".ns-dark.ns-root .nt-button.-lime"],"declarations":[{"type":"declaration","property":"border-color","value":"#aee406"}]},{"type":"rule","selectors":[".ns-dark.ns-root Button.-lime",".ns-dark.ns-root .nt-button.-lime"],"declarations":[{"type":"declaration","property":"color","value":"#aee406"}]},{"type":"rule","selectors":[".ns-root Button.-lime.-primary",".ns-root .nt-button.-lime.-primary"],"declarations":[{"type":"declaration","property":"color","value":"#000"}]},{"type":"rule","selectors":[".ns-root Button.-lime.-primary",".ns-root .nt-button.-lime.-primary"],"declarations":[{"type":"declaration","property":"background-color","value":"#aee406"}]},{"type":"rule","selectors":[".ns-dark.ns-root Button.-lime.-primary",".ns-dark.ns-root .nt-button.-lime.-primary"],"declarations":[{"type":"declaration","property":"color","value":"#000"}]},{"type":"rule","selectors":[".ns-dark.ns-root Button.-lime.-primary",".ns-dark.ns-root .nt-button.-lime.-primary"],"declarations":[{"type":"declaration","property":"background-color","value":"#aee406"}]},{"type":"rule","selectors":[".ns-root Button.-orange",".ns-root .nt-button.-orange"],"declarations":[{"type":"declaration","property":"border-color","value":"#f57c00"}]},{"type":"rule","selectors":[".ns-root Button.-orange",".ns-root .nt-button.-orange"],"declarations":[{"type":"declaration","property":"color","value":"#f57c00"}]},{"type":"rule","selectors":[".ns-dark.ns-root Button.-orange",".ns-dark.ns-root .nt-button.-orange"],"declarations":[{"type":"declaration","property":"border-color","value":"#f57c00"}]},{"type":"rule","selectors":[".ns-dark.ns-root Button.-orange",".ns-dark.ns-root .nt-button.-orange"],"declarations":[{"type":"declaration","property":"color","value":"#f57c00"}]},{"type":"rule","selectors":[".ns-root Button.-orange.-primary",".ns-root .nt-button.-orange.-primary"],"declarations":[{"type":"declaration","property":"color","value":"#000"}]},{"type":"rule","selectors":[".ns-root Button.-orange.-primary",".ns-root .nt-button.-orange.-primary"],"declarations":[{"type":"declaration","property":"background-color","value":"#f57c00"}]},{"type":"rule","selectors":[".ns-dark.ns-root Button.-orange.-primary",".ns-dark.ns-root .nt-button.-orange.-primary"],"declarations":[{"type":"declaration","property":"color","value":"#000"}]},{"type":"rule","selectors":[".ns-dark.ns-root Button.-orange.-primary",".ns-dark.ns-root .nt-button.-orange.-primary"],"declarations":[{"type":"declaration","property":"background-color","value":"#f57c00"}]},{"type":"rule","selectors":[".ns-root Button.-purple",".ns-root .nt-button.-purple"],"declarations":[{"type":"declaration","property":"border-color","value":"#8130ff"}]},{"type":"rule","selectors":[".ns-root Button.-purple",".ns-root .nt-button.-purple"],"declarations":[{"type":"declaration","property":"color","value":"#8130ff"}]},{"type":"rule","selectors":[".ns-dark.ns-root Button.-purple",".ns-dark.ns-root .nt-button.-purple"],"declarations":[{"type":"declaration","property":"border-color","value":"#8130ff"}]},{"type":"rule","selectors":[".ns-dark.ns-root Button.-purple",".ns-dark.ns-root .nt-button.-purple"],"declarations":[{"type":"declaration","property":"color","value":"#8130ff"}]},{"type":"rule","selectors":[".ns-root Button.-purple.-primary",".ns-root .nt-button.-purple.-primary"],"declarations":[{"type":"declaration","property":"color","value":"#fff"}]},{"type":"rule","selectors":[".ns-root Button.-purple.-primary",".ns-root .nt-button.-purple.-primary"],"declarations":[{"type":"declaration","property":"background-color","value":"#8130ff"}]},{"type":"rule","selectors":[".ns-dark.ns-root Button.-purple.-primary",".ns-dark.ns-root .nt-button.-purple.-primary"],"declarations":[{"type":"declaration","property":"color","value":"#fff"}]},{"type":"rule","selectors":[".ns-dark.ns-root Button.-purple.-primary",".ns-dark.ns-root .nt-button.-purple.-primary"],"declarations":[{"type":"declaration","property":"background-color","value":"#8130ff"}]},{"type":"rule","selectors":[".ns-root Button.-ruby",".ns-root .nt-button.-ruby"],"declarations":[{"type":"declaration","property":"border-color","value":"#ff1744"}]},{"type":"rule","selectors":[".ns-root Button.-ruby",".ns-root .nt-button.-ruby"],"declarations":[{"type":"declaration","property":"color","value":"#ff1744"}]},{"type":"rule","selectors":[".ns-dark.ns-root Button.-ruby",".ns-dark.ns-root .nt-button.-ruby"],"declarations":[{"type":"declaration","property":"border-color","value":"#ff1744"}]},{"type":"rule","selectors":[".ns-dark.ns-root Button.-ruby",".ns-dark.ns-root .nt-button.-ruby"],"declarations":[{"type":"declaration","property":"color","value":"#ff1744"}]},{"type":"rule","selectors":[".ns-root Button.-ruby.-primary",".ns-root .nt-button.-ruby.-primary"],"declarations":[{"type":"declaration","property":"color","value":"#fff"}]},{"type":"rule","selectors":[".ns-root Button.-ruby.-primary",".ns-root .nt-button.-ruby.-primary"],"declarations":[{"type":"declaration","property":"background-color","value":"#ff1744"}]},{"type":"rule","selectors":[".ns-dark.ns-root Button.-ruby.-primary",".ns-dark.ns-root .nt-button.-ruby.-primary"],"declarations":[{"type":"declaration","property":"color","value":"#fff"}]},{"type":"rule","selectors":[".ns-dark.ns-root Button.-ruby.-primary",".ns-dark.ns-root .nt-button.-ruby.-primary"],"declarations":[{"type":"declaration","property":"background-color","value":"#ff1744"}]},{"type":"rule","selectors":[".ns-root Button.-sky",".ns-root .nt-button.-sky"],"declarations":[{"type":"declaration","property":"border-color","value":"#30bcff"}]},{"type":"rule","selectors":[".ns-root Button.-sky",".ns-root .nt-button.-sky"],"declarations":[{"type":"declaration","property":"color","value":"#30bcff"}]},{"type":"rule","selectors":[".ns-dark.ns-root Button.-sky",".ns-dark.ns-root .nt-button.-sky"],"declarations":[{"type":"declaration","property":"border-color","value":"#30bcff"}]},{"type":"rule","selectors":[".ns-dark.ns-root Button.-sky",".ns-dark.ns-root .nt-button.-sky"],"declarations":[{"type":"declaration","property":"color","value":"#30bcff"}]},{"type":"rule","selectors":[".ns-root Button.-sky.-primary",".ns-root .nt-button.-sky.-primary"],"declarations":[{"type":"declaration","property":"color","value":"#fff"}]},{"type":"rule","selectors":[".ns-root Button.-sky.-primary",".ns-root .nt-button.-sky.-primary"],"declarations":[{"type":"declaration","property":"background-color","value":"#30bcff"}]},{"type":"rule","selectors":[".ns-dark.ns-root Button.-sky.-primary",".ns-dark.ns-root .nt-button.-sky.-primary"],"declarations":[{"type":"declaration","property":"color","value":"#fff"}]},{"type":"rule","selectors":[".ns-dark.ns-root Button.-sky.-primary",".ns-dark.ns-root .nt-button.-sky.-primary"],"declarations":[{"type":"declaration","property":"background-color","value":"#30bcff"}]},{"type":"rule","selectors":["Frame",".nt-frame"],"declarations":[{"type":"declaration","property":"background-color","value":"#fff"}]},{"type":"rule","selectors":[".ns-dark Frame",".ns-dark .nt-frame"],"declarations":[{"type":"declaration","property":"background-color","value":"#303030"}]},{"type":"rule","selectors":["Page",".nt-page"],"declarations":[{"type":"declaration","property":"color","value":"#262626"}]},{"type":"rule","selectors":["Page",".nt-page"],"declarations":[{"type":"declaration","property":"background-color","value":"#fff"}]},{"type":"rule","selectors":[".ns-dark Page",".ns-dark .nt-page"],"declarations":[{"type":"declaration","property":"color","value":"#fff"}]},{"type":"rule","selectors":[".ns-dark Page",".ns-dark .nt-page"],"declarations":[{"type":"declaration","property":"background-color","value":"#303030"}]},{"type":"rule","selectors":["ActivityIndicator",".nt-activity-indicator"],"declarations":[{"type":"declaration","property":"width","value":"30"},{"type":"declaration","property":"height","value":"30"}]},{"type":"rule","selectors":["Slider",".nt-slider"],"declarations":[{"type":"declaration","property":"margin","value":"20 16"}]},{"type":"rule","selectors":[".ns-ios Slider",".ns-ios .nt-slider"],"declarations":[{"type":"declaration","property":"margin","value":"10 15"}]},{"type":"rule","selectors":["Slider[isEnabled=false]",".nt-slider[isEnabled=false]"],"declarations":[{"type":"declaration","property":"background-color","value":"#e0e0e0"},{"type":"declaration","property":"color","value":"#e0e0e0"}]},{"type":"rule","selectors":[".ns-android Switch",".ns-android .nt-switch"],"declarations":[{"type":"declaration","property":"margin","value":"14 16"}]},{"type":"rule","selectors":[".ns-android Switch[isEnabled=false]",".ns-android .nt-switch[isEnabled=false]"],"declarations":[{"type":"declaration","property":"color","value":"#e6e6e6"}]},{"type":"rule","selectors":[".ns-dark.ns-android Switch[isEnabled=false]",".ns-dark.ns-android .nt-switch[isEnabled=false]"],"declarations":[{"type":"declaration","property":"color","value":"#4a4a4a"}]},{"type":"rule","selectors":[".ns-ios Switch",".ns-ios .nt-switch"],"declarations":[{"type":"declaration","property":"margin","value":"8 15"}]},{"type":"rule","selectors":[".ns-ios Switch[isEnabled=false]",".ns-ios .nt-switch[isEnabled=false]"],"declarations":[{"type":"declaration","property":"background-color","value":"rgba(48,188,255,.4)"}]},{"type":"rule","selectors":[".ns-dark.ns-ios Switch[isEnabled=false]",".ns-dark.ns-ios .nt-switch[isEnabled=false]"],"declarations":[{"type":"declaration","property":"background-color","value":"rgba(99,205,255,.4)"}]},{"type":"rule","selectors":["TabView",".nt-tab-view"],"declarations":[{"type":"declaration","property":"tab-text-font-size","value":"14"},{"type":"declaration","property":"text-transform","value":"capitalize"}]},{"type":"rule","selectors":["BottomNavigation",".nt-bottom-navigation"],"declarations":[{"type":"declaration","property":"font-size","value":"10"}]},{"type":"rule","selectors":["ListView","RadListView",".nt-list-view"],"declarations":[{"type":"declaration","property":"background-color","value":"rgba(0,0,0,0)"}]},{"type":"rule","selectors":["ListView StackLayout","RadListView StackLayout",".nt-list-view StackLayout"],"declarations":[{"type":"declaration","property":"padding","value":"8"}]},{"type":"rule","selectors":["ListView>*","RadListView>*",".nt-list-view>*"],"declarations":[{"type":"declaration","property":"background-color","value":"rgba(0,0,0,0)"},{"type":"declaration","property":"padding","value":"8"},{"type":"declaration","property":"margin","value":"0"}]},{"type":"rule","selectors":["ListView>* Label","RadListView>* Label",".nt-list-view>* Label"],"declarations":[{"type":"declaration","property":"padding","value":"5"},{"type":"declaration","property":"vertical-align","value":"center"}]},{"type":"rule","selectors":["ListView .thumb","ListView .-thumb","RadListView .thumb","RadListView .-thumb",".nt-list-view .thumb",".nt-list-view .-thumb"],"declarations":[{"type":"declaration","property":"stretch","value":"fill"},{"type":"declaration","property":"width","value":"40"},{"type":"declaration","property":"height","value":"40"},{"type":"declaration","property":"min-height","value":"0"},{"type":"declaration","property":"margin-right","value":"16"}]},{"type":"rule","selectors":["ListView.-single-col-cards Image","RadListView.-single-col-cards Image",".nt-list-view.-single-col-cards Image"],"declarations":[{"type":"declaration","property":"width","value":"100%"},{"type":"declaration","property":"height","value":"200"}]},{"type":"rule","selectors":["ListView.-two-col-cards Image","RadListView.-two-col-cards Image",".nt-list-view.-two-col-cards Image"],"declarations":[{"type":"declaration","property":"height","value":"100"}]},{"type":"rule","selectors":[".ns-ios ListView.-two-col-cards>StackLayout",".ns-ios RadListView.-two-col-cards>StackLayout",".ns-ios .nt-list-view.-two-col-cards>StackLayout"],"declarations":[{"type":"declaration","property":"width","value":"50%"}]},{"type":"rule","selectors":[".ns-ios ListView.-two-col-cards>StackLayout Image",".ns-ios RadListView.-two-col-cards>StackLayout Image",".ns-ios .nt-list-view.-two-col-cards>StackLayout Image"],"declarations":[{"type":"declaration","property":"horizontal-align","value":"left"},{"type":"declaration","property":"width","value":"100%"}]},{"type":"rule","selectors":["ListView.-two-lines-image Image","ListView.-single-line-image Image","RadListView.-two-lines-image Image","RadListView.-single-line-image Image",".nt-list-view.-two-lines-image Image",".nt-list-view.-single-line-image Image"],"declarations":[{"type":"declaration","property":"width","value":"60"},{"type":"declaration","property":"height","value":"60"},{"type":"declaration","property":"margin-right","value":"10"},{"type":"declaration","property":"margin-bottom","value":"0"}]},{"type":"rule","selectors":["ListView .-separator","RadListView .-separator",".nt-list-view .-separator"],"declarations":[{"type":"declaration","property":"border-bottom-width","value":"1"}]},{"type":"rule","selectors":["ListView .nt-list-view__delete","RadListView .nt-list-view__delete",".nt-list-view .nt-list-view__delete"],"declarations":[{"type":"declaration","property":"padding","value":"0 10"}]},{"type":"rule","selectors":[".ns-ios ListView .nt-list-view__delete",".ns-ios RadListView .nt-list-view__delete",".ns-ios .nt-list-view .nt-list-view__delete"],"declarations":[{"type":"declaration","property":"padding","value":"0 10 0 25"}]},{"type":"rule","selectors":["ListView .nt-list-view__delete>Label","RadListView .nt-list-view__delete>Label",".nt-list-view .nt-list-view__delete>Label"],"declarations":[{"type":"declaration","property":"horizontal-align","value":"center"},{"type":"declaration","property":"vertical-align","value":"center"},{"type":"declaration","property":"text-transform","value":"capitalize"}]},{"type":"rule","selectors":["ListView .nt-icon","RadListView .nt-icon",".nt-list-view .nt-icon"],"declarations":[{"type":"declaration","property":"font-size","value":"16"},{"type":"declaration","property":"width","value":"56"},{"type":"declaration","property":"height","value":"100%"},{"type":"declaration","property":"text-align","value":"center"}]},{"type":"rule","selectors":["RadListView>StackLayout"],"declarations":[{"type":"declaration","property":"padding","value":"0"}]},{"type":"rule","selectors":["RadListView>*>*"],"declarations":[{"type":"declaration","property":"background-color","value":"rgba(0,0,0,0)"}]},{"type":"rule","selectors":["RadSideDrawer .nt-drawer__header",".nt-drawer .nt-drawer__header"],"declarations":[{"type":"declaration","property":"width","value":"100%"},{"type":"declaration","property":"vertical-align","value":"top"},{"type":"declaration","property":"padding","value":"35 0"}]},{"type":"rule","selectors":["RadSideDrawer .nt-drawer__header Label",".nt-drawer .nt-drawer__header Label"],"declarations":[{"type":"declaration","property":"padding","value":"0"}]},{"type":"rule","selectors":["RadSideDrawer .nt-drawer__header>Label",".nt-drawer .nt-drawer__header>Label"],"declarations":[{"type":"declaration","property":"font-size","value":"18"}]},{"type":"rule","selectors":["RadSideDrawer .nt-drawer__header-image",".nt-drawer .nt-drawer__header-image"],"declarations":[{"type":"declaration","property":"height","value":"74"},{"type":"declaration","property":"width","value":"74"},{"type":"declaration","property":"border-radius","value":"50%"}]},{"type":"rule","selectors":["RadSideDrawer .nt-drawer__header-footnote",".nt-drawer .nt-drawer__header-footnote"],"declarations":[{"type":"declaration","property":"opacity","value":".5"}]},{"type":"rule","selectors":["RadSideDrawer .nt-drawer__header>Label","RadSideDrawer .nt-drawer__header-image",".nt-drawer .nt-drawer__header>Label",".nt-drawer .nt-drawer__header-image"],"declarations":[{"type":"declaration","property":"margin-left","value":"15"},{"type":"declaration","property":"margin-right","value":"15"},{"type":"declaration","property":"horizontal-align","value":"center"},{"type":"declaration","property":"text-align","value":"center"}]},{"type":"rule","selectors":["RadSideDrawer .nt-drawer__header.-left>Label","RadSideDrawer .nt-drawer__header.-left .nt-drawer__header-image",".nt-drawer .nt-drawer__header.-left>Label",".nt-drawer .nt-drawer__header.-left .nt-drawer__header-image"],"declarations":[{"type":"declaration","property":"horizontal-align","value":"left"}]},{"type":"rule","selectors":["RadSideDrawer .nt-drawer__list-item",".nt-drawer .nt-drawer__list-item"],"declarations":[{"type":"declaration","property":"padding-left","value":"15"},{"type":"declaration","property":"height","value":"48"},{"type":"declaration","property":"horizontal-align","value":"left"},{"type":"declaration","property":"width","value":"100%"},{"type":"declaration","property":"orientation","value":"horizontal"}]},{"type":"rule","selectors":["RadSideDrawer .nt-drawer__list-item Label",".nt-drawer .nt-drawer__list-item Label"],"declarations":[{"type":"declaration","property":"vertical-align","value":"center"}]},{"type":"rule","selectors":["RadSideDrawer .nt-drawer__list-item .nt-icon",".nt-drawer .nt-drawer__list-item .nt-icon"],"declarations":[{"type":"declaration","property":"font-size","value":"12"},{"type":"declaration","property":"width","value":"30"}]},{"type":"rule","selectors":["RadSideDrawer.ns-dark .nt-drawer__header",".nt-drawer.ns-dark .nt-drawer__header"],"declarations":[{"type":"declaration","property":"background-color","value":"#1e1e1e"}]},{"type":"rule","selectors":["RadSideDrawer.ns-dark .nt-drawer__header Label",".nt-drawer.ns-dark .nt-drawer__header Label"],"declarations":[{"type":"declaration","property":"color","value":"#fff"}]},{"type":"rule","selectors":["Form",".nt-form"],"declarations":[{"type":"declaration","property":"padding","value":"16 0 10"}]},{"type":"rule","selectors":["Form .-center",".nt-form .-center"],"declarations":[{"type":"declaration","property":"horizontal-align","value":"center"}]},{"type":"rule","selectors":["Form .nt-form__or-separator",".nt-form .nt-form__or-separator"],"declarations":[{"type":"declaration","property":"margin","value":"20 0"}]},{"type":"rule","selectors":["Form .nt-form__logo",".nt-form .nt-form__logo"],"declarations":[{"type":"declaration","property":"margin","value":"20 0"},{"type":"declaration","property":"width","value":"50%"}]},{"type":"rule","selectors":["Form .nt-form__validation-message",".nt-form .nt-form__validation-message"],"declarations":[{"type":"declaration","property":"margin","value":"1 0 0"},{"type":"declaration","property":"padding","value":"0"},{"type":"declaration","property":"height","value":"19"}]},{"type":"rule","selectors":["Form .nt-form__footer",".nt-form .nt-form__footer"],"declarations":[{"type":"declaration","property":"padding","value":"0"},{"type":"declaration","property":"horizontal-align","value":"center"}]},{"type":"rule","selectors":["Form .nt-form__footer Button",".nt-form .nt-form__footer Button"],"declarations":[{"type":"declaration","property":"width","value":"50%"},{"type":"declaration","property":"margin","value":"5"}]},{"type":"rule","selectors":[".nt-input.ng-invalid.ng-dirty","TextView.ng-invalid.ng-dirty","TextField.ng-invalid.ng-dirty","PickerField.ng-invalid.ng-dirty","DatePickerField.ng-invalid.ng-dirty","TimePickerField.ng-invalid.ng-dirty","RadAutoCompleteTextView.ng-invalid.ng-dirty"],"declarations":[{"type":"declaration","property":"border-color","value":"#d50000"}]},{"type":"rule","selectors":[".nt-input","TextView","TextField","PickerField","DatePickerField","TimePickerField","DateTimePickerFields","DataFormEditorCore","RadAutoCompleteTextView"],"declarations":[{"type":"declaration","property":"border-width","value":"0 0 1"},{"type":"declaration","property":"border-radius","value":"0"},{"type":"declaration","property":"background-color","value":"rgba(0,0,0,0)"},{"type":"declaration","property":"font-size","value":"12"},{"type":"declaration","property":"padding","value":"8 0 4"},{"type":"declaration","property":"margin","value":"5 16"}]},{"type":"rule","selectors":[".-rounded-sm",".-rounded-lg",".-border"],"declarations":[{"type":"declaration","property":"border-width","value":"1"},{"type":"declaration","property":"padding","value":"12 14"}]},{"type":"rule","selectors":[".-rounded-sm"],"declarations":[{"type":"declaration","property":"border-radius","value":"4"}]},{"type":"rule","selectors":[".-rounded-lg"],"declarations":[{"type":"declaration","property":"border-radius","value":"50%"}]},{"type":"rule","selectors":["[isEnabled=false]"],"declarations":[{"type":"declaration","property":"opacity","value":".5"}]},{"type":"rule","selectors":["TextView[editable=false]"],"declarations":[{"type":"declaration","property":"border-width","value":"0"}]},{"type":"rule","selectors":["Label","DataFormEditorLabel"],"declarations":[{"type":"declaration","property":"padding","value":"2 0"}]},{"type":"rule","selectors":["TextView"],"declarations":[{"type":"declaration","property":"min-height","value":"100"}]},{"type":"rule","selectors":["RadAutoCompleteTextView[displayMode=Tokens]"],"declarations":[{"type":"declaration","property":"padding","value":"4 0 8"}]},{"type":"rule","selectors":["RadAutoCompleteTextView Token"],"declarations":[{"type":"declaration","property":"border-radius","value":"50%"}]},{"type":"rule","selectors":[".ns-android TokenClearButton"],"declarations":[{"type":"declaration","property":"width","value":"18"},{"type":"declaration","property":"height","value":"18"},{"type":"declaration","property":"border-radius","value":"50%"},{"type":"declaration","property":"opacity","value":".6"}]},{"type":"rule","selectors":["PickerField","DatePickerField","TimePickerField","DateTimePickerFields","DataFormEditorCore","RadAutoCompleteTextView"],"declarations":[{"type":"declaration","property":"background-repeat","value":"no-repeat"},{"type":"declaration","property":"background-position","value":"right center"}]},{"type":"rule","selectors":[".ns-ios PickerField",".ns-ios DatePickerField",".ns-ios TimePickerField",".ns-ios DateTimePickerFields",".ns-ios DataFormEditorCore",".ns-ios RadAutoCompleteTextView"],"declarations":[{"type":"declaration","property":"background-size","value":"28 16"}]},{"type":"rule","selectors":["PropertyEditor[type=Date] DataFormEditorCore","DatePickerField"],"declarations":[{"type":"declaration","property":"background-image","value":"url(\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFQAAAAwBAMAAAB9IEC+AAAAD1BMVEVHcEwAAAAAAAAAAAAAAADTrAj/AAAABHRSTlMAwBAgU5DCQwAAAFdJREFUSMdjYCAVuLi4oDHop5RJxAUDOCpgVcroggUIYFXKgk2pMw6lChhudXHAoZSBVkrRw26EKcUC6Kt0NAoGkVIWaFSNKh25Sgd7QURCZURCFUcLAAC2I2hEECBYPgAAAABJRU5ErkJggg==\")"}]},{"type":"rule","selectors":["PropertyEditor[type=Time] DataFormEditorCore","TimePickerField"],"declarations":[{"type":"declaration","property":"background-image","value":"url(\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFQAAAAwBAMAAAB9IEC+AAAALVBMVEVHcEwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACttl6nAAAADnRSTlMAYOBAwCAQ0FCAcPCwoEZwdhsAAAE2SURBVEjHY2AYLIB1Td27d89PBRBWyQhUCALPBQiq1HsHBY8IqGX1e/fuyWRjY0sQjd8N3e/eKSaAGGxC797twGs9UCWMDVSLzwly794mwNhs9949xK2SA8UgoBUNOJVGo5oj924rTqV+EEP53sGMfYLbU28ZkJUy3MPpMaZ3aqhKk94p4PS/AKpSRpxhUPeIAVUpg95zHJEKMwOhVO4d9sjlevcMXWneuwVYlfK8c0BXyvLuAI4AmICulPNdAValfO8M0JVyvHtArFJmqiqFACopbSBWKTsssBAAV2DBowABcEUBPGIRAFfEsmImOVzJBZ4IEQBXIoQnbaQc9JBAhoED3BkGlg3hAHc2hGVuhNYn1CgySCiISCjeSCk0SSiKIQX8DGPjTsIFPAnVBimVESlV3IABAKDkz5jHIcToAAAAAElFTkSuQmCC\")"}]},{"type":"rule","selectors":["DateTimePickerFields"],"declarations":[{"type":"declaration","property":"padding","value":"0"},{"type":"declaration","property":"background-image","value":"url(\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKgAAAAwBAMAAAB3UCypAAAALVBMVEVHcEwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACttl6nAAAADnRSTlMAQGDgwBAg0FCAcPCwoM9Ie+kAAAGcSURBVEjH5Ze/TsMwEMZD2pQWVRUZu0VijxASa8UTVJXYUXYWniDqilhgY+QBmBEjMw9RtTQlU79nICRyrDjxxYkdqYhviYe7X87/7s6WlQqAMDCgPwF15igpWhAOg9cQiD8DCtpHha7k9naYmcQeAZ1UQb/lzBmz2XoUdFFaU2ykc08WK3py3envNyCgVgPoA3CRLrhzBrybgdoJk40TqkdCxRMmg/rY5wfDWeHLBHRYCC4Je2kAeluMzcebAeg8C5S52Ij0oTb2RZeVbKsaQHu4LLpc47zBjdpI9t4rQm3Z/jeAhltxcrNYFzpgcXGoj0BzTU+wE11u8KIJHbOMyF36+NCE9vAouowk268OneBUdBlibR56dPDQTAcMXbaBZtZrCfSYHSmuEe40oeNyO6By+Glofk25VK4pDR2UE51KQqGheerjkqc+ZagvVg8iSStDWTnJRZQTZSgrfLmUCl8NlJVo/hOVEl0HbdVM1EFbtT110E4atG5ayUZNrzI0bc+fXfe+rj2v0E7zIdHJk6eTx5nluCUF1j/RDxQQPw3i9N+zAAAAAElFTkSuQmCC\")"}]},{"type":"rule","selectors":[".ns-ios DateTimePickerFields"],"declarations":[{"type":"declaration","property":"background-size","value":"56 16"}]},{"type":"rule","selectors":["DateTimePickerFields .input","DateTimePickerFields DatePickerField","DateTimePickerFields TimePickerField"],"declarations":[{"type":"declaration","property":"background-image","value":"none"},{"type":"declaration","property":"border-width","value":"0"},{"type":"declaration","property":"margin","value":"0"}]},{"type":"rule","selectors":[".ns-dark DateTimePickerFields .input",".ns-dark DateTimePickerFields DatePickerField",".ns-dark DateTimePickerFields TimePickerField"],"declarations":[{"type":"declaration","property":"background-image","value":"none"},{"type":"declaration","property":"background-color","value":"rgba(0,0,0,0)"}]},{"type":"rule","selectors":["DateTimePickerFields TimePickerField"],"declarations":[{"type":"declaration","property":"margin-left","value":"-30"}]},{"type":"rule","selectors":["PickerField"],"declarations":[{"type":"declaration","property":"background-image","value":"url(\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFQAAAAwBAMAAAB9IEC+AAAAGFBMVEVHcEwAAAAAAAAAAAAAAAAAAAAAAAAAAABoAtTLAAAAB3RSTlMAoPAw0BAgCEJU4wAAAEpJREFUSMdjYBgFgwUwChCtVLyQaEPLy4k1Nqm8nFhjmdWJN9Zo1NghZiwJSol3wKihA2ooCZk7hPj0x+pOdEHEEEJ88TYKBgoAAAC5JRg49rIWAAAAAElFTkSuQmCC\")"}]},{"type":"rule","selectors":["PickerPage.input"],"declarations":[{"type":"declaration","property":"padding","value":"0"},{"type":"declaration","property":"margin","value":"0"}]},{"type":"rule","selectors":["PickerPage ListView"],"declarations":[{"type":"declaration","property":"separator-color","value":"rgba(0,0,0,0)"}]},{"type":"rule","selectors":["PickerPage ListView>*"],"declarations":[{"type":"declaration","property":"height","value":"48"},{"type":"declaration","property":"margin-top","value":"0"},{"type":"declaration","property":"padding","value":"10 12"},{"type":"declaration","property":"border-bottom-width","value":"1px"}]},{"type":"rule","selectors":[".ns-dark PickerField"],"declarations":[{"type":"declaration","property":"background-image","value":"url(\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFQAAAAwBAMAAAB9IEC+AAAABGdBTUEAALGPC/xhBQAAAAFzUkdCAK7OHOkAAAAYUExURUdwTP///////////////////////////x1LVb4AAAAHdFJOUwCg8DDQECAIQlTjAAAASklEQVRIx2NgGAWDBTAKEK1UvJBoQ8vLiTU2qbycWGOZ1Yk31mjU2CFmLAlKiXfAqKEDaigJmTuE+PTH6k50QcQQQnzxNgoGCgAAALklGDj2shYAAAAASUVORK5CYII=\")"}]},{"type":"rule","selectors":[".ns-dark DatePickerField"],"declarations":[{"type":"declaration","property":"background-image","value":"url(\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFQAAAAwBAMAAAB9IEC+AAAABGdBTUEAALGPC/xhBQAAAAFzUkdCAK7OHOkAAAAPUExURUdwTP///////////////xPgMRoAAAAEdFJOUwDAECBTkMJDAAAAV0lEQVRIx2NgIBW4uLigMeinlEnEBQM4KmBVyuiCBQhgVcqCTakzDqUKGG51ccChlIFWStHDboQpxQLoq3Q0CgaRUhZoVI0qHblKB3tBREJlREIVRwsAALYjaEQQIFg+AAAAAElFTkSuQmCC\")"}]},{"type":"rule","selectors":[".ns-dark TimePickerField"],"declarations":[{"type":"declaration","property":"background-image","value":"url(\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFQAAAAwBAMAAAB9IEC+AAAABGdBTUEAALGPC/xhBQAAAAFzUkdCAK7OHOkAAAAtUExURUdwTP///////////////////////////////////////////////////////81e3QIAAAAOdFJOUwBg4EDAIBDQUHDwsKCA4isvJAAAATZJREFUSMdjYBgsgHV23bt3z3cGEFbJCFQIAs8FCKrUewcFjwioZfV79+7JZWNjWxCN3w1d794pJoAYbELv3q3Aaz1QJYwNVIvPCXLv3iTA2Gzn3j3ErZIDxSCgFQ04lUahmiP3bilOpX4QQ/newYx9gttTbxiQlTKcw+kxpndqqEqT3ing9L8AqlJGnGFQ94gBVSmD3nMckQozA6FU7h32yOV89wxdad67CViVcr9zQFfK8m4DjgC4gK6U910BVqV87wzQlXK8e0CsUmaqKoUAKiltIFYpOyywEABXYMGjAAFwRQE8YhEAV8SyYiY5XMkFnggRAFcihCdtpBz0kECGgQPcGQaWDeEAdzaEZW6E1ifUKDJIKIhIKN5IKTRJKIohBfwNY+NewgU8CdUGKZURKVXcgAEAq1LPmF1qDewAAAAASUVORK5CYII=\")"}]},{"type":"rule","selectors":[".ns-dark DateTimePickerFields"],"declarations":[{"type":"declaration","property":"background-image","value":"url(\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKgAAAAwBAMAAAB3UCypAAAABGdBTUEAALGPC/xhBQAAAAFzUkdCAK7OHOkAAAAtUExURUdwTP///////////////////////////////////////////////////////81e3QIAAAAOdFJOUwBAYODAECDQUHDwsKCAaxMi1gAAAZxJREFUSMfll89Kw0AQxmPa1EppMQ9QCHgPIngtPkEpeJecPfkEoWdB8O5dPHr1JYrePLY2NZfyPYMxYbNkk51sshuo+F2yh5lfZv/NzFpWKgDCwID+BNSZo6RoQTgMnkIgfgsoaB8VupLb22FmEnsEdFIF/ZYzZ8xm61HQRWlNsZHOPVms6MN1p7/fgIBaDaD3wEW64M4Z8GIGaidMNk6oHgkVT5gM6mOfHwxnhS8T0GEhuCTspQHobTE2H88GoPMsUOZiI9KH2tgXXVayrWoA7eGy6HKN8wY3aiPZe68ItWX73wAabsXJzWJd6IDFxaE+As01PcFOdLnBoyZ0xDIid+njVRPaw7voMpZsvzp0glPRZYi1eejRwUMzHTB02QaaWa8l0GN2pLjGuNOEjsrtgMrhp6H5NeVSuaY0dFBOdCoJhYbmqY9LnvqUob5YPYgkrQxl5SQXUU6Uoazw5VIqfDVQVqL5T1RKdB20VTNRB23V9tRBO2nQumklGzW9ytC0Pf903Ye69rxCO82HRCdPnk4eZ5bjlhRY/0Q/Hn4/DfXSncYAAAAASUVORK5CYII=\")"}]},{"type":"rule","selectors":[".ns-dark PickerField",".ns-dark DatePickerField",".ns-dark TimePickerField",".ns-dark DateTimePickerFields",".ns-dark RadAutoCompleteTextView"],"declarations":[{"type":"declaration","property":"class","value":"ns-dark"}]},{"type":"rule","selectors":["RadDataForm PropertyEditor"],"declarations":[{"type":"declaration","property":"padding","value":"5 0 0"}]},{"type":"rule","selectors":["FlexboxLayout.nt-input","GridLayout.nt-input","StackLayout.nt-input"],"declarations":[{"type":"declaration","property":"border-width","value":"0"},{"type":"declaration","property":"border-radius","value":"0"},{"type":"declaration","property":"padding","value":"0"}]},{"type":"rule","selectors":["DataFormEditorLabel",".nt-input>.nt-label",".nt-input>Label"],"declarations":[{"type":"declaration","property":"font-size","value":"12"},{"type":"declaration","property":"color","value":"#bababa"}]},{"type":"rule","selectors":["DataFormEditorLabel",".nt-input>.nt-label",".nt-input>.nt-input",".nt-input>Label",".nt-input>TextView",".nt-input>TextField",".nt-input>PickerField",".nt-input>DatePickerField",".nt-input>TimePickerField",".nt-input>DateTimePickerFields",".nt-input>RadAutoCompleteTextView"],"declarations":[{"type":"declaration","property":"margin","value":"0"}]},{"type":"rule","selectors":[".nt-input.-sides"],"declarations":[{"type":"declaration","property":"margin-bottom","value":"10"}]},{"type":"rule","selectors":[".nt-input>.nt-icon"],"declarations":[{"type":"declaration","property":"font-size","value":"16"},{"type":"declaration","property":"vertical-align","value":"center"},{"type":"declaration","property":"horizontal-align","value":"right"},{"type":"declaration","property":"margin","value":"-15 10 0 0"}]},{"type":"rule","selectors":["ActionBar",".nt-action-bar"],"declarations":[{"type":"declaration","property":"font-size","value":"14"}]},{"type":"rule","selectors":[".ns-ios ActionBar",".ns-ios .nt-action-bar"],"declarations":[{"type":"declaration","property":"margin-left","value":"20"},{"type":"declaration","property":"vertical-align","value":"stretch"},{"type":"declaration","property":"horizontal-align","value":"stretch"}]},{"type":"rule","selectors":[".ns-landscape.ns-ios ActionBar",".ns-landscape.ns-ios .nt-action-bar"],"declarations":[{"type":"declaration","property":"margin-left","value":"100"},{"type":"declaration","property":"padding","value":"0 5"}]},{"type":"rule","selectors":["ActionBar Label","ActionBar Button","ActionBar .nt-action-bar__item",".nt-action-bar Label",".nt-action-bar Button",".nt-action-bar .nt-action-bar__item"],"declarations":[{"type":"declaration","property":"android-elevation","value":"0"},{"type":"declaration","property":"font-size","value":"12"},{"type":"declaration","property":"padding","value":"12 10 12 0"},{"type":"declaration","property":"margin","value":"0"},{"type":"declaration","property":"min-width","value":"0"},{"type":"declaration","property":"width","value":"auto"},{"type":"declaration","property":"border-width","value":"0"},{"type":"declaration","property":"text-transform","value":"none"},{"type":"declaration","property":"font-weight","value":"normal"}]},{"type":"rule","selectors":["ActionBar Label:active","ActionBar Button:active","ActionBar .nt-action-bar__item:active",".nt-action-bar Label:active",".nt-action-bar Button:active",".nt-action-bar .nt-action-bar__item:active"],"declarations":[{"type":"declaration","property":"opacity","value":".7"}]},{"type":"rule","selectors":["ActionBar>Label",".nt-action-bar>Label"],"declarations":[{"type":"declaration","property":"font-weight","value":"bold"},{"type":"declaration","property":"font-size","value":"14"}]},{"type":"rule","selectors":[".ns-statusbar-transparent Page>ActionBar",".ns-statusbar-transparent Page>.nt-action-bar"],"declarations":[{"type":"declaration","property":"padding-top","value":"24"}]},{"type":"rule","selectors":[".ns-android__19.ns-statusbar-transparent Page>ActionBar",".ns-modal.ns-statusbar-transparent Page>ActionBar",".ns-android__19.ns-statusbar-transparent Page>.nt-action-bar",".ns-modal.ns-statusbar-transparent Page>.nt-action-bar"],"declarations":[{"type":"declaration","property":"padding-top","value":"0"}]},{"type":"rule","selectors":[".ns-android ActionBar Button",".ns-android ActionBar .nt-button",".ns-android .nt-action-bar Button",".ns-android .nt-action-bar .nt-button"],"declarations":[{"type":"declaration","property":"padding","value":"0 6"}]},{"type":"rule","selectors":[".ns-android ActionBar>Label",".ns-android .nt-action-bar>Label"],"declarations":[{"type":"declaration","property":"width","value":"100%"}]},{"type":"rule","selectors":["ActionBar>Label","ActionBar>GridLayout Label",".nt-action-bar>Label",".nt-action-bar>GridLayout Label"],"declarations":[{"type":"declaration","property":"font-size","value":"14"},{"type":"declaration","property":"vertical-align","value":"center"},{"type":"declaration","property":"text-align","value":"center"}]},{"type":"rule","selectors":["ActionBar>GridLayout",".nt-action-bar>GridLayout"],"declarations":[{"type":"declaration","property":"width","value":"100%"},{"type":"declaration","property":"height","value":"100%"}]},{"type":"rule","selectors":["ActionBar>GridLayout>StackLayout",".nt-action-bar>GridLayout>StackLayout"],"declarations":[{"type":"declaration","property":"padding","value":"0"},{"type":"declaration","property":"horizontal-align","value":"left"}]},{"type":"rule","selectors":["ActionBar>GridLayout Button",".nt-action-bar>GridLayout Button"],"declarations":[{"type":"declaration","property":"padding","value":"12 10"},{"type":"declaration","property":"horizontal-align","value":"left"}]},{"type":"rule","selectors":["ActionBar>GridLayout [col=\"2\"]",".nt-action-bar>GridLayout [col=\"2\"]"],"declarations":[{"type":"declaration","property":"horizontal-align","value":"right"}]},{"type":"rule","selectors":[".ns-android ActionBar>GridLayout",".ns-android .nt-action-bar>GridLayout"],"declarations":[{"type":"declaration","property":"padding","value":"0 4"}]},{"type":"rule","selectors":[".ns-android ActionBar>GridLayout Button",".ns-android .nt-action-bar>GridLayout Button"],"declarations":[{"type":"declaration","property":"padding","value":"12 16"},{"type":"declaration","property":"margin","value":"0"}]},{"type":"comment","comment":" Palette kente "},{"type":"rule","selectors":[".k-vert"],"declarations":[{"type":"declaration","property":"background-color","value":"#1F4D3A"}]},{"type":"rule","selectors":[".k-or"],"declarations":[{"type":"declaration","property":"background-color","value":"#E0A526"}]},{"type":"rule","selectors":[".k-rouge"],"declarations":[{"type":"declaration","property":"background-color","value":"#B23A2B"}]},{"type":"rule","selectors":[".k-noir"],"declarations":[{"type":"declaration","property":"background-color","value":"#2B2B2B"}]},{"type":"rule","selectors":["Page"],"declarations":[{"type":"declaration","property":"background-color","value":"#FFF8EC"}]},{"type":"comment","comment":" En-têtes "},{"type":"rule","selectors":[".entete"],"declarations":[{"type":"declaration","property":"background-color","value":"#1F4D3A"},{"type":"declaration","property":"padding","value":"16 16 12 16"}]},{"type":"rule","selectors":[".logo"],"declarations":[{"type":"declaration","property":"font-size","value":"24"},{"type":"declaration","property":"font-weight","value":"bold"},{"type":"declaration","property":"color","value":"#FFFFFF"}]},{"type":"rule","selectors":[".logo-or"],"declarations":[{"type":"declaration","property":"color","value":"#E0A526"}]},{"type":"rule","selectors":[".slogan"],"declarations":[{"type":"declaration","property":"font-size","value":"12"},{"type":"declaration","property":"color","value":"#CFE3D8"},{"type":"declaration","property":"margin-bottom","value":"10"}]},{"type":"rule","selectors":[".entete-titre"],"declarations":[{"type":"declaration","property":"font-size","value":"20"},{"type":"declaration","property":"font-weight","value":"bold"},{"type":"declaration","property":"color","value":"#FFFFFF"},{"type":"declaration","property":"text-align","value":"center"}]},{"type":"rule","selectors":[".recherche"],"declarations":[{"type":"declaration","property":"background-color","value":"#FFFFFF"},{"type":"declaration","property":"border-radius","value":"20"},{"type":"declaration","property":"padding","value":"8 16"},{"type":"declaration","property":"font-size","value":"14"},{"type":"declaration","property":"color","value":"#2B2B2B"},{"type":"declaration","property":"placeholder-color","value":"#999999"}]},{"type":"comment","comment":" Accueil "},{"type":"rule","selectors":[".banniere"],"declarations":[{"type":"declaration","property":"background-color","value":"#E0A526"},{"type":"declaration","property":"border-radius","value":"14"},{"type":"declaration","property":"margin","value":"14 14 4 14"},{"type":"declaration","property":"padding","value":"14"}]},{"type":"rule","selectors":[".banniere-titre"],"declarations":[{"type":"declaration","property":"font-size","value":"18"},{"type":"declaration","property":"font-weight","value":"bold"},{"type":"declaration","property":"color","value":"#2B2B2B"}]},{"type":"rule","selectors":[".banniere-texte"],"declarations":[{"type":"declaration","property":"font-size","value":"13"},{"type":"declaration","property":"color","value":"#2B2B2B"}]},{"type":"rule","selectors":[".btn-decouvrir"],"declarations":[{"type":"declaration","property":"background-color","value":"#1F4D3A"},{"type":"declaration","property":"color","value":"#FFFFFF"},{"type":"declaration","property":"font-size","value":"12"},{"type":"declaration","property":"border-radius","value":"12"},{"type":"declaration","property":"height","value":"30"},{"type":"declaration","property":"width","value":"110"},{"type":"declaration","property":"horizontal-align","value":"left"},{"type":"declaration","property":"margin-top","value":"8"}]},{"type":"rule","selectors":[".section"],"declarations":[{"type":"declaration","property":"font-size","value":"16"},{"type":"declaration","property":"font-weight","value":"bold"},{"type":"declaration","property":"color","value":"#1F4D3A"},{"type":"declaration","property":"margin","value":"14 14 6 14"}]},{"type":"rule","selectors":[".cat-rond"],"declarations":[{"type":"declaration","property":"width","value":"50"},{"type":"declaration","property":"height","value":"50"},{"type":"declaration","property":"border-radius","value":"25"},{"type":"declaration","property":"font-size","value":"22"},{"type":"declaration","property":"text-align","value":"center"},{"type":"declaration","property":"color","value":"#FFFFFF"}]},{"type":"rule","selectors":[".cat-actif"],"declarations":[{"type":"declaration","property":"border-width","value":"3"},{"type":"declaration","property":"border-color","value":"#E0A526"}]},{"type":"rule","selectors":[".cat-nom"],"declarations":[{"type":"declaration","property":"font-size","value":"11"},{"type":"declaration","property":"color","value":"#2B2B2B"},{"type":"declaration","property":"text-align","value":"center"},{"type":"declaration","property":"margin-top","value":"4"}]},{"type":"comment","comment":" Cartes produit (grille) "},{"type":"rule","selectors":[".carte"],"declarations":[{"type":"declaration","property":"background-color","value":"#FFFFFF"},{"type":"declaration","property":"border-radius","value":"14"},{"type":"declaration","property":"margin","value":"6"},{"type":"declaration","property":"padding","value":"6"},{"type":"declaration","property":"border-width","value":"1"},{"type":"declaration","property":"border-color","value":"#EEEEEE"}]},{"type":"rule","selectors":[".vignette"],"declarations":[{"type":"declaration","property":"height","value":"90"},{"type":"declaration","property":"border-radius","value":"10"}]},{"type":"rule","selectors":[".vignette-emoji"],"declarations":[{"type":"declaration","property":"font-size","value":"40"},{"type":"declaration","property":"text-align","value":"center"},{"type":"declaration","property":"vertical-align","value":"center"}]},{"type":"rule","selectors":[".nom"],"declarations":[{"type":"declaration","property":"font-size","value":"14"},{"type":"declaration","property":"font-weight","value":"bold"},{"type":"declaration","property":"color","value":"#2B2B2B"},{"type":"declaration","property":"margin-top","value":"6"}]},{"type":"rule","selectors":[".pays"],"declarations":[{"type":"declaration","property":"font-size","value":"11"},{"type":"declaration","property":"color","value":"#777777"}]},{"type":"rule","selectors":[".prix"],"declarations":[{"type":"declaration","property":"font-size","value":"15"},{"type":"declaration","property":"font-weight","value":"bold"},{"type":"declaration","property":"color","value":"#1F4D3A"}]},{"type":"rule","selectors":[".btn-plus"],"declarations":[{"type":"declaration","property":"width","value":"32"},{"type":"declaration","property":"height","value":"32"},{"type":"declaration","property":"border-radius","value":"16"},{"type":"declaration","property":"background-color","value":"#E0A526"},{"type":"declaration","property":"color","value":"#FFFFFF"},{"type":"declaration","property":"font-size","value":"18"},{"type":"declaration","property":"padding","value":"0"}]},{"type":"rule","selectors":[".vide"],"declarations":[{"type":"declaration","property":"color","value":"#8A8A8A"},{"type":"declaration","property":"text-align","value":"center"},{"type":"declaration","property":"margin","value":"40 20"}]},{"type":"comment","comment":" Fiche produit "},{"type":"rule","selectors":[".photo-produit"],"declarations":[{"type":"declaration","property":"height","value":"260"}]},{"type":"rule","selectors":[".photo-emoji"],"declarations":[{"type":"declaration","property":"font-size","value":"110"},{"type":"declaration","property":"text-align","value":"center"},{"type":"declaration","property":"vertical-align","value":"center"}]},{"type":"rule","selectors":[".rond-blanc"],"declarations":[{"type":"declaration","property":"width","value":"40"},{"type":"declaration","property":"height","value":"40"},{"type":"declaration","property":"border-radius","value":"20"},{"type":"declaration","property":"background-color","value":"#FFFFFF"},{"type":"declaration","property":"color","value":"#2B2B2B"},{"type":"declaration","property":"font-size","value":"18"},{"type":"declaration","property":"padding","value":"0"}]},{"type":"rule","selectors":[".fiche"],"declarations":[{"type":"declaration","property":"background-color","value":"#FFF8EC"},{"type":"declaration","property":"border-radius","value":"22 22 0 0"},{"type":"declaration","property":"margin-top","value":"-24"},{"type":"declaration","property":"padding","value":"18"}]},{"type":"rule","selectors":[".badge"],"declarations":[{"type":"declaration","property":"background-color","value":"#1F4D3A"},{"type":"declaration","property":"color","value":"#FFFFFF"},{"type":"declaration","property":"font-size","value":"12"},{"type":"declaration","property":"border-radius","value":"12"},{"type":"declaration","property":"padding","value":"4 12"},{"type":"declaration","property":"horizontal-align","value":"left"}]},{"type":"rule","selectors":[".fiche-nom"],"declarations":[{"type":"declaration","property":"font-size","value":"24"},{"type":"declaration","property":"font-weight","value":"bold"},{"type":"declaration","property":"color","value":"#2B2B2B"},{"type":"declaration","property":"margin-top","value":"10"}]},{"type":"rule","selectors":[".etoiles"],"declarations":[{"type":"declaration","property":"font-size","value":"14"},{"type":"declaration","property":"color","value":"#E0A526"}]},{"type":"rule","selectors":[".avis"],"declarations":[{"type":"declaration","property":"font-size","value":"13"},{"type":"declaration","property":"color","value":"#777777"}]},{"type":"rule","selectors":[".description"],"declarations":[{"type":"declaration","property":"font-size","value":"14"},{"type":"declaration","property":"color","value":"#555555"},{"type":"declaration","property":"margin","value":"10 0"}]},{"type":"rule","selectors":[".chip"],"declarations":[{"type":"declaration","property":"border-radius","value":"16"},{"type":"declaration","property":"border-width","value":"1"},{"type":"declaration","property":"border-color","value":"#1F4D3A"},{"type":"declaration","property":"color","value":"#1F4D3A"},{"type":"declaration","property":"background-color","value":"#FFFFFF"},{"type":"declaration","property":"font-size","value":"13"},{"type":"declaration","property":"height","value":"34"},{"type":"declaration","property":"margin-right","value":"8"},{"type":"declaration","property":"padding","value":"0 16"}]},{"type":"rule","selectors":[".chip-actif"],"declarations":[{"type":"declaration","property":"background-color","value":"#1F4D3A"},{"type":"declaration","property":"color","value":"#FFFFFF"}]},{"type":"rule","selectors":[".barre-bas"],"declarations":[{"type":"declaration","property":"background-color","value":"#FFFFFF"},{"type":"declaration","property":"border-top-width","value":"1"},{"type":"declaration","property":"border-color","value":"#DDDDDD"},{"type":"declaration","property":"padding","value":"10 16"}]},{"type":"rule","selectors":[".prix-label"],"declarations":[{"type":"declaration","property":"font-size","value":"12"},{"type":"declaration","property":"color","value":"#777777"}]},{"type":"rule","selectors":[".prix-grand"],"declarations":[{"type":"declaration","property":"font-size","value":"24"},{"type":"declaration","property":"font-weight","value":"bold"},{"type":"declaration","property":"color","value":"#1F4D3A"}]},{"type":"rule","selectors":[".btn-or"],"declarations":[{"type":"declaration","property":"background-color","value":"#E0A526"},{"type":"declaration","property":"color","value":"#2B2B2B"},{"type":"declaration","property":"font-weight","value":"bold"},{"type":"declaration","property":"font-size","value":"15"},{"type":"declaration","property":"border-radius","value":"24"},{"type":"declaration","property":"height","value":"48"}]},{"type":"rule","selectors":[".qte-btn"],"declarations":[{"type":"declaration","property":"width","value":"36"},{"type":"declaration","property":"height","value":"36"},{"type":"declaration","property":"border-radius","value":"18"},{"type":"declaration","property":"background-color","value":"#FFF8EC"},{"type":"declaration","property":"border-width","value":"1"},{"type":"declaration","property":"border-color","value":"#DDDDDD"},{"type":"declaration","property":"font-size","value":"16"},{"type":"declaration","property":"padding","value":"0"},{"type":"declaration","property":"color","value":"#2B2B2B"}]},{"type":"comment","comment":" Panier "},{"type":"rule","selectors":[".ligne"],"declarations":[{"type":"declaration","property":"background-color","value":"#FFFFFF"},{"type":"declaration","property":"border-radius","value":"12"},{"type":"declaration","property":"margin","value":"6 12"},{"type":"declaration","property":"padding","value":"8"},{"type":"declaration","property":"border-width","value":"1"},{"type":"declaration","property":"border-color","value":"#EEEEEE"}]},{"type":"rule","selectors":[".mini-vignette"],"declarations":[{"type":"declaration","property":"width","value":"60"},{"type":"declaration","property":"height","value":"60"},{"type":"declaration","property":"border-radius","value":"10"},{"type":"declaration","property":"font-size","value":"28"},{"type":"declaration","property":"text-align","value":"center"},{"type":"declaration","property":"vertical-align","value":"center"}]},{"type":"rule","selectors":[".recap"],"declarations":[{"type":"declaration","property":"background-color","value":"#FFFFFF"},{"type":"declaration","property":"border-radius","value":"12"},{"type":"declaration","property":"margin","value":"8 12"},{"type":"declaration","property":"padding","value":"12"},{"type":"declaration","property":"border-width","value":"1"},{"type":"declaration","property":"border-color","value":"#EEEEEE"}]},{"type":"rule","selectors":[".recap-label"],"declarations":[{"type":"declaration","property":"font-size","value":"13"},{"type":"declaration","property":"color","value":"#555555"}]},{"type":"rule","selectors":[".recap-total"],"declarations":[{"type":"declaration","property":"font-size","value":"18"},{"type":"declaration","property":"font-weight","value":"bold"},{"type":"declaration","property":"color","value":"#2B2B2B"}]},{"type":"rule","selectors":[".recap-total-prix"],"declarations":[{"type":"declaration","property":"font-size","value":"18"},{"type":"declaration","property":"font-weight","value":"bold"},{"type":"declaration","property":"color","value":"#1F4D3A"}]},{"type":"rule","selectors":[".vert"],"declarations":[{"type":"declaration","property":"color","value":"#1F4D3A"}]},{"type":"comment","comment":" Profil "},{"type":"rule","selectors":[".avatar"],"declarations":[{"type":"declaration","property":"width","value":"84"},{"type":"declaration","property":"height","value":"84"},{"type":"declaration","property":"border-radius","value":"42"},{"type":"declaration","property":"background-color","value":"#FFF8EC"},{"type":"declaration","property":"border-width","value":"3"},{"type":"declaration","property":"border-color","value":"#E0A526"},{"type":"declaration","property":"font-size","value":"30"},{"type":"declaration","property":"font-weight","value":"bold"},{"type":"declaration","property":"color","value":"#1F4D3A"},{"type":"declaration","property":"text-align","value":"center"},{"type":"declaration","property":"vertical-align","value":"center"},{"type":"declaration","property":"horizontal-align","value":"center"}]},{"type":"rule","selectors":[".profil-nom"],"declarations":[{"type":"declaration","property":"font-size","value":"18"},{"type":"declaration","property":"font-weight","value":"bold"},{"type":"declaration","property":"color","value":"#FFFFFF"},{"type":"declaration","property":"text-align","value":"center"},{"type":"declaration","property":"margin-top","value":"8"}]},{"type":"rule","selectors":[".profil-courriel"],"declarations":[{"type":"declaration","property":"font-size","value":"12"},{"type":"declaration","property":"color","value":"#CFE3D8"},{"type":"declaration","property":"text-align","value":"center"}]},{"type":"rule","selectors":[".menu"],"declarations":[{"type":"declaration","property":"background-color","value":"#FFFFFF"},{"type":"declaration","property":"border-radius","value":"12"},{"type":"declaration","property":"margin","value":"6 12"},{"type":"declaration","property":"padding","value":"12"},{"type":"declaration","property":"border-width","value":"1"},{"type":"declaration","property":"border-color","value":"#EEEEEE"}]},{"type":"rule","selectors":[".menu-rond"],"declarations":[{"type":"declaration","property":"width","value":"36"},{"type":"declaration","property":"height","value":"36"},{"type":"declaration","property":"border-radius","value":"18"},{"type":"declaration","property":"font-size","value":"16"},{"type":"declaration","property":"text-align","value":"center"},{"type":"declaration","property":"vertical-align","value":"center"}]},{"type":"rule","selectors":[".menu-titre"],"declarations":[{"type":"declaration","property":"font-size","value":"15"},{"type":"declaration","property":"font-weight","value":"bold"},{"type":"declaration","property":"color","value":"#2B2B2B"}]},{"type":"rule","selectors":[".menu-sous"],"declarations":[{"type":"declaration","property":"font-size","value":"12"},{"type":"declaration","property":"color","value":"#777777"}]},{"type":"rule","selectors":[".chevron"],"declarations":[{"type":"declaration","property":"font-size","value":"22"},{"type":"declaration","property":"color","value":"#AAAAAA"},{"type":"declaration","property":"vertical-align","value":"center"}]},{"type":"rule","selectors":[".toast"],"declarations":[{"type":"declaration","property":"background-color","value":"#2B2B2B"},{"type":"declaration","property":"color","value":"#FFFFFF"},{"type":"declaration","property":"border-radius","value":"20"},{"type":"declaration","property":"padding","value":"10 18"},{"type":"declaration","property":"margin","value":"16"},{"type":"declaration","property":"horizontal-align","value":"center"},{"type":"declaration","property":"font-size","value":"14"}]},{"type":"comment","comment":" État des API "},{"type":"rule","selectors":[".etat-api"],"declarations":[{"type":"declaration","property":"background-color","value":"#EAF3EE"},{"type":"declaration","property":"border-radius","value":"10"},{"type":"declaration","property":"margin","value":"12 14 0 14"},{"type":"declaration","property":"padding","value":"8 12"}]},{"type":"rule","selectors":[".etat-api-texte"],"declarations":[{"type":"declaration","property":"font-size","value":"12"},{"type":"declaration","property":"color","value":"#1F4D3A"}]},{"type":"rule","selectors":[".etat-api-lien"],"declarations":[{"type":"declaration","property":"font-size","value":"12"},{"type":"declaration","property":"font-weight","value":"bold"},{"type":"declaration","property":"color","value":"#B23A2B"},{"type":"declaration","property":"margin-left","value":"8"}]},{"type":"rule","selectors":[".prix-local"],"declarations":[{"type":"declaration","property":"font-size","value":"13"},{"type":"declaration","property":"color","value":"#1F4D3A"},{"type":"declaration","property":"background-color","value":"#EAF3EE"},{"type":"declaration","property":"border-radius","value":"8"},{"type":"declaration","property":"padding","value":"6 10"},{"type":"declaration","property":"margin-bottom","value":"10"},{"type":"declaration","property":"horizontal-align","value":"left"}]},{"type":"comment","comment":" Garder les textes tels quels (sans majuscule automatique à chaque mot) "},{"type":"rule","selectors":["Label","Button","TextField","Span"],"declarations":[{"type":"declaration","property":"text-transform","value":"none"}]}],"parsingErrors":[]}}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS2JSON_LOADER_EXPORT___);
const { addTaggedAdditionalCSS } = __webpack_require__("./node_modules/@nativescript/core/ui/styling/style-scope.js");
addTaggedAdditionalCSS(___CSS2JSON_LOADER_EXPORT___, "/Users/valiha/Developer/boreal/INF1083-200-26A-05/7.Projects/300157184/AfriMarche/app/app.css")
if(true) {
	module.hot.accept()
	module.hot.dispose(() => {
		const { removeTaggedAdditionalCSS } = __webpack_require__("./node_modules/@nativescript/core/ui/styling/style-scope.js");
		removeTaggedAdditionalCSS("/Users/valiha/Developer/boreal/INF1083-200-26A-05/7.Projects/300157184/AfriMarche/app/app.css")
	})
}

/***/ },

/***/ "./app/cart/cart-page.js"
(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   onCommander: () => (/* binding */ onCommander),
/* harmony export */   onMoins: () => (/* binding */ onMoins),
/* harmony export */   onNavigatingTo: () => (/* binding */ onNavigatingTo),
/* harmony export */   onPlus: () => (/* binding */ onPlus)
/* harmony export */ });
/* harmony import */ var _nativescript_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__("./node_modules/@nativescript/core/application-settings/index.ios.js");
/* harmony import */ var _nativescript_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__("./node_modules/@nativescript/core/ui/dialogs/index.ios.js");
/* harmony import */ var _nativescript_local_notifications__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__("./node_modules/@nativescript/local-notifications/index.ios.js");
/* harmony import */ var _services_store_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__("./app/services/store-service.js");
// Onglet 2 - Panier : quantités, total et commande (avec notification)



function onNavigatingTo(args) {
    args.object.bindingContext = _services_store_service__WEBPACK_IMPORTED_MODULE_3__.store;
}
function index(args) {
    const ligne = args.object.bindingContext;
    return _services_store_service__WEBPACK_IMPORTED_MODULE_3__.store.panier.findIndex((l) => l.cle === ligne.cle);
}
function onPlus(args) {
    const i = index(args);
    _services_store_service__WEBPACK_IMPORTED_MODULE_3__.store.changerQuantite(i, _services_store_service__WEBPACK_IMPORTED_MODULE_3__.store.panier.getItem(i).quantite + 1);
}
function onMoins(args) {
    const i = index(args);
    _services_store_service__WEBPACK_IMPORTED_MODULE_3__.store.changerQuantite(i, _services_store_service__WEBPACK_IMPORTED_MODULE_3__.store.panier.getItem(i).quantite - 1);
}
async function onCommander() {
    const adresse = _nativescript_core__WEBPACK_IMPORTED_MODULE_0__.getString('adresse', '');
    if (!adresse) {
        await _nativescript_core__WEBPACK_IMPORTED_MODULE_1__.Dialogs.alert("Ajoute d'abord ton adresse de livraison dans l'onglet Profil.");
        return;
    }
    const ok = await _nativescript_core__WEBPACK_IMPORTED_MODULE_1__.Dialogs.confirm({
        title: 'Confirmer la commande',
        message: `Total : ${_services_store_service__WEBPACK_IMPORTED_MODULE_3__.store.total}\nLivraison : ${adresse}`,
        okButtonText: 'Commander',
        cancelButtonText: 'Annuler',
    });
    if (!ok)
        return;
    const commande = _services_store_service__WEBPACK_IMPORTED_MODULE_3__.store.commander();
    if (await _nativescript_local_notifications__WEBPACK_IMPORTED_MODULE_2__.LocalNotifications.requestPermission()) {
        await _nativescript_local_notifications__WEBPACK_IMPORTED_MODULE_2__.LocalNotifications.schedule([{
                id: Date.now() % 100000,
                title: 'AfriMarché 🌍',
                body: `Merci ! Ta commande de ${commande.total} est confirmée.`,
                at: new Date(Date.now() + 2000),
            }]);
    }
}

/* NATIVESCRIPT-HOT-LOADER */
if(module.hot?.accept) {
	module.hot.accept()
}

/***/ },

/***/ "./app/home/home-page.js"
(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   onAjoutRapide: () => (/* binding */ onAjoutRapide),
/* harmony export */   onCategorieTap: () => (/* binding */ onCategorieTap),
/* harmony export */   onNavigatingTo: () => (/* binding */ onNavigatingTo),
/* harmony export */   onProduitTap: () => (/* binding */ onProduitTap)
/* harmony export */ });
/* harmony import */ var _nativescript_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__("./node_modules/@nativescript/core/data/observable/index.js");
/* harmony import */ var _services_store_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__("./app/services/store-service.js");
// Onglet 1 - Accueil : catalogue chargé depuis l'API, recherche, bannière, catégories et grille de produits


class AccueilViewModel extends _nativescript_core__WEBPACK_IMPORTED_MODULE_0__.Observable {
    constructor() {
        super();
        this.recherche = '';
        this.categorie = ''; // '' = toutes
        this.produits = [];
        this.categories = [];
        this.titreListe = 'Populaires';
        this.message = '';
        this.on(_nativescript_core__WEBPACK_IMPORTED_MODULE_0__.Observable.propertyChangeEvent, (e) => {
            if (e.propertyName === 'recherche' || e.propertyName === 'categorie')
                this.filtrer();
        });
        // l'API a répondu (ou a échoué) : on met à jour la liste et le bandeau d'état
        _services_store_service__WEBPACK_IMPORTED_MODULE_1__.store.on(_nativescript_core__WEBPACK_IMPORTED_MODULE_0__.Observable.propertyChangeEvent, (e) => {
            if (e.propertyName === 'produits' || e.propertyName === 'etatCatalogue') this.filtrer();
        });
        this.filtrer();
    }
    filtrer() {
        const etat = _services_store_service__WEBPACK_IMPORTED_MODULE_1__.store.etatCatalogue;
        this.set('chargement', etat === 'chargement');
        this.set('etatApi', {
            chargement: 'Chargement du catalogue depuis l\'API…',
            api: `🌐 Catalogue à jour (API AfriMarché · ${_services_store_service__WEBPACK_IMPORTED_MODULE_1__.store.produits.length} produits)`,
            cache: '⚠️ Hors ligne : dernier catalogue téléchargé',
            local: '⚠️ API injoignable : catalogue local',
        }[etat]);
        this.set('apiEnErreur', etat === 'cache' || etat === 'local');
        const q = this.recherche.trim().toLowerCase();
        const liste = _services_store_service__WEBPACK_IMPORTED_MODULE_1__.store.produits.filter((p) => (!this.categorie || p.categorie === this.categorie) &&
            (!q || p.nom.toLowerCase().includes(q) || p.pays.toLowerCase().includes(q)));
        this.set('produits', liste);
        this.set('categories', _services_store_service__WEBPACK_IMPORTED_MODULE_1__.CATEGORIES.map((c, index) => ({ ...c, index, actif: c.nom === this.categorie })));
        this.set('titreListe', q ? `Résultats pour « ${this.recherche.trim()} »` : this.categorie || 'Populaires');
    }
    afficherMessage(texte) {
        this.set('message', texte);
        clearTimeout(this.minuterie);
        this.minuterie = setTimeout(() => this.set('message', ''), 1800);
    }
    onDecouvrir() { this.set('categorie', ''); this.set('recherche', 'Ghana'); }
    onToutVoir() { this.set('categorie', ''); }
    onReessayer() { _services_store_service__WEBPACK_IMPORTED_MODULE_1__.store.charger(); }
}
const vm = new AccueilViewModel();
function onNavigatingTo(args) {
    args.object.bindingContext = vm;
}
function onCategorieTap(args) {
    const nom = args.object.bindingContext.nom;
    vm.set('categorie', vm.categorie === nom ? '' : nom);
}
function onProduitTap(args) {
    const view = args.object;
    view.page.frame.navigate({ moduleName: 'product/product-page', context: view.bindingContext, animated: true });
}
function onAjoutRapide(args) {
    const produit = args.object.bindingContext;
    _services_store_service__WEBPACK_IMPORTED_MODULE_1__.store.ajouter(produit);
    vm.afficherMessage(`✔ ${produit.nom} ajouté au panier`);
}

/* NATIVESCRIPT-HOT-LOADER */
if(module.hot?.accept) {
	module.hot.accept()
}

/***/ },

/***/ "./app/product/product-page.js"
(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   onFormatTap: () => (/* binding */ onFormatTap),
/* harmony export */   onNavigatingTo: () => (/* binding */ onNavigatingTo)
/* harmony export */ });
/* harmony import */ var _nativescript_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__("./node_modules/@nativescript/core/data/observable/index.js");
/* harmony import */ var _nativescript_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__("./node_modules/@nativescript/core/ui/frame/index.ios.js");
/* harmony import */ var _nativescript_social_share__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__("./node_modules/@nativescript/social-share/index.ios.js");
/* harmony import */ var _services_store_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__("./app/services/store-service.js");
// Fiche produit : format, quantité, favori, partage et ajout au panier



class ProduitViewModel extends _nativescript_core__WEBPACK_IMPORTED_MODULE_0__.Observable {
    constructor(produit) {
        super();
        this.produit = produit;
        this.quantite = 1;
        this.formats = [];
        this.prixTexte = '';
        this.message = '';
        this.etoiles = (0,_services_store_service__WEBPACK_IMPORTED_MODULE_3__.etoiles)(produit.note);
        this.favori = _services_store_service__WEBPACK_IMPORTED_MODULE_3__.store.estFavori(produit.id);
        this.choisirFormat(produit.formats[0]);
        // si les taux arrivent après l'ouverture de la fiche
        _services_store_service__WEBPACK_IMPORTED_MODULE_3__.store.on(_nativescript_core__WEBPACK_IMPORTED_MODULE_0__.Observable.propertyChangeEvent, (e) => { if (e.propertyName === 'etatTaux') this.majPrix(); });
    }
    choisirFormat(f) {
        this.set('format', f);
        this.set('formats', this.produit.formats.map((x) => ({ label: x.label, actif: x.label === f.label, format: x })));
        this.majPrix();
    }
    majPrix() {
        const montant = this.format.prix * this.quantite;
        this.set('prixTexte', (0,_services_store_service__WEBPACK_IMPORTED_MODULE_3__.formatPrix)(montant));
        // Prix converti dans la monnaie du pays d'origine (API de taux de change)
        const local = this.produit.devise && this.produit.devise !== 'CAD' ? _services_store_service__WEBPACK_IMPORTED_MODULE_3__.store.texteConverti(montant, this.produit.devise) : '';
        this.set('prixLocal', local ? `≈ ${local} au pays d'origine (${this.produit.nomDevise})` : '');
    }
    onPlus() { this.set('quantite', this.quantite + 1); this.majPrix(); }
    onMoins() {
        if (this.quantite > 1) {
            this.set('quantite', this.quantite - 1);
            this.majPrix();
        }
    }
    onRetour() { _nativescript_core__WEBPACK_IMPORTED_MODULE_1__.Frame.topmost().goBack(); }
    onFavori() { this.set('favori', _services_store_service__WEBPACK_IMPORTED_MODULE_3__.store.basculerFavori(this.produit.id)); }
    onAjouter() {
        _services_store_service__WEBPACK_IMPORTED_MODULE_3__.store.ajouter(this.produit, this.format, this.quantite);
        this.set('message', `✔ ${this.quantite} × ${this.produit.nom} (${this.format.label}) ajouté au panier`);
        clearTimeout(this.minuterie);
        this.minuterie = setTimeout(() => this.set('message', ''), 2000);
        this.set('quantite', 1);
        this.majPrix();
    }
    onPartager() {
        ;(0,_nativescript_social_share__WEBPACK_IMPORTED_MODULE_2__.shareText)(`Découvre « ${this.produit.nom} » (${this.produit.pays}) à ${this.produit.prixTexte} sur AfriMarché 🌍`, 'Partager le produit');
    }
}
let vm;
function onNavigatingTo(args) {
    const page = args.object;
    if (args.isBackNavigation)
        return;
    vm = new ProduitViewModel(page.navigationContext);
    page.bindingContext = vm;
}
function onFormatTap(args) {
    vm.choisirFormat(args.object.bindingContext.format);
}

/* NATIVESCRIPT-HOT-LOADER */
if(module.hot?.accept) {
	module.hot.accept()
}

/***/ },

/***/ "./app/profile/profile-page.js"
(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   onNavigatingTo: () => (/* binding */ onNavigatingTo)
/* harmony export */ });
/* harmony import */ var _nativescript_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__("./node_modules/@nativescript/core/application-settings/index.ios.js");
/* harmony import */ var _nativescript_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__("./node_modules/@nativescript/core/core-types/index.js");
/* harmony import */ var _nativescript_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__("./node_modules/@nativescript/core/data/observable/index.js");
/* harmony import */ var _nativescript_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__("./node_modules/@nativescript/core/ui/dialogs/index.ios.js");
/* harmony import */ var _nativescript_geolocation__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__("./node_modules/@nativescript/geolocation/index.ios.js");
/* harmony import */ var _services_store_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__("./app/services/store-service.js");
/* harmony import */ var _services_api_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__("./app/services/api-service.js");
// Onglet 3 - Profil : nom, courriel, adresse, position GPS, commandes, artisans, favoris




class ProfilViewModel extends _nativescript_core__WEBPACK_IMPORTED_MODULE_2__.Observable {
    constructor() {
        super(...arguments);
        this.nom = _nativescript_core__WEBPACK_IMPORTED_MODULE_0__.getString('nom', '');
        this.courriel = _nativescript_core__WEBPACK_IMPORTED_MODULE_0__.getString('courriel', '');
        this.adresse = _nativescript_core__WEBPACK_IMPORTED_MODULE_0__.getString('adresse', '');
        this.position = '';
        this.initiales = '';
        this.nbCommandes = 0;
        this.nbFavoris = 0;
        this.nbArtisans = _services_store_service__WEBPACK_IMPORTED_MODULE_5__.store.artisans.length;
    }
    rafraichir() {
        const init = this.nom.split(' ').filter(Boolean).map((m) => m[0].toUpperCase()).slice(0, 2).join('');
        this.set('initiales', init || '👤');
        this.set('nbCommandes', _services_store_service__WEBPACK_IMPORTED_MODULE_5__.store.commandes.length);
        this.set('nbFavoris', _services_store_service__WEBPACK_IMPORTED_MODULE_5__.store.favoris.length);
        this.set('nbArtisans', _services_store_service__WEBPACK_IMPORTED_MODULE_5__.store.artisans.length);
        this.set('devise', _services_store_service__WEBPACK_IMPORTED_MODULE_5__.store.devise);
        this.set('etatApis', _services_store_service__WEBPACK_IMPORTED_MODULE_5__.store.etatCatalogue === 'api' && _services_store_service__WEBPACK_IMPORTED_MODULE_5__.store.etatTaux === 'api' ? 'Catalogue et taux de change à jour' : 'Voir l\'état des connexions');
    }
    async onModifierProfil() {
        const n = await _nativescript_core__WEBPACK_IMPORTED_MODULE_3__.Dialogs.prompt({ title: 'Ton nom', defaultText: this.nom, okButtonText: 'Suivant', cancelButtonText: 'Annuler' });
        if (!n.result)
            return;
        const c = await _nativescript_core__WEBPACK_IMPORTED_MODULE_3__.Dialogs.prompt({ title: 'Ton courriel', defaultText: this.courriel, okButtonText: 'Enregistrer', cancelButtonText: 'Annuler', inputType: 'email' });
        this.set('nom', n.text.trim());
        _nativescript_core__WEBPACK_IMPORTED_MODULE_0__.setString('nom', this.nom);
        if (c.result) {
            this.set('courriel', c.text.trim());
            _nativescript_core__WEBPACK_IMPORTED_MODULE_0__.setString('courriel', this.courriel);
        }
        this.rafraichir();
    }
    async onAdresse() {
        const r = await _nativescript_core__WEBPACK_IMPORTED_MODULE_3__.Dialogs.prompt({ title: 'Adresse de livraison', message: 'Rue, ville, code postal', defaultText: this.adresse, okButtonText: 'Enregistrer', cancelButtonText: 'Annuler' });
        if (!r.result)
            return;
        this.set('adresse', r.text.trim());
        _nativescript_core__WEBPACK_IMPORTED_MODULE_0__.setString('adresse', this.adresse);
    }
    async onPosition() {
        try {
            await _nativescript_geolocation__WEBPACK_IMPORTED_MODULE_4__.enableLocationRequest();
            const loc = await _nativescript_geolocation__WEBPACK_IMPORTED_MODULE_4__.getCurrentLocation({ desiredAccuracy: _nativescript_core__WEBPACK_IMPORTED_MODULE_1__.CoreTypes.Accuracy.high, timeout: 15000 });
            const gps = `GPS ${loc.latitude.toFixed(5)}, ${loc.longitude.toFixed(5)}`;
            this.set('position', gps);
            this.set('adresse', this.adresse ? `${this.adresse} (${gps})` : gps);
            _nativescript_core__WEBPACK_IMPORTED_MODULE_0__.setString('adresse', this.adresse);
        }
        catch {
            await _nativescript_core__WEBPACK_IMPORTED_MODULE_3__.Dialogs.alert("Impossible d'obtenir la position. Vérifie les permissions de localisation.");
        }
    }
    onCommandes() {
        const texte = _services_store_service__WEBPACK_IMPORTED_MODULE_5__.store.commandes.length
            ? _services_store_service__WEBPACK_IMPORTED_MODULE_5__.store.commandes.map((c) => `${c.date} · ${c.articles} article(s) · ${c.total}`).join('\n')
            : "Tu n'as pas encore passé de commande.";
        _nativescript_core__WEBPACK_IMPORTED_MODULE_3__.Dialogs.alert({ title: 'Mes commandes', message: texte, okButtonText: 'OK' });
    }
    async onDevise() {
        const r = await _nativescript_core__WEBPACK_IMPORTED_MODULE_3__.Dialogs.action({ title: 'Devise du total du panier', cancelButtonText: 'Annuler', actions: _services_api_service__WEBPACK_IMPORTED_MODULE_6__.DEVISES.map((d) => `${d.code} · ${d.nom}`) });
        const d = _services_api_service__WEBPACK_IMPORTED_MODULE_6__.DEVISES.find((x) => r && r.startsWith(x.code));
        if (!d) return;
        _services_store_service__WEBPACK_IMPORTED_MODULE_5__.store.choisirDevise(d.code);
        this.rafraichir();
    }
    onApi() {
        const etat = { api: 'à jour ✔', cache: 'hors ligne (cache)', local: 'injoignable (catalogue local)', chargement: 'chargement…' };
        _nativescript_core__WEBPACK_IMPORTED_MODULE_3__.Dialogs.alert({
            title: 'API utilisées',
            message: `1) Catalogue AfriMarché : ${etat[_services_store_service__WEBPACK_IMPORTED_MODULE_5__.store.etatCatalogue]}\n${_services_api_service__WEBPACK_IMPORTED_MODULE_6__.API_CATALOGUE}\n\n` +
                `2) Taux de change : ${_services_store_service__WEBPACK_IMPORTED_MODULE_5__.store.etatTaux === 'indisponible' ? 'indisponible' : etat[_services_store_service__WEBPACK_IMPORTED_MODULE_5__.store.etatTaux] || ''}\n${_services_api_service__WEBPACK_IMPORTED_MODULE_6__.API_TAUX}\n${_services_store_service__WEBPACK_IMPORTED_MODULE_5__.store.dateTaux}\n\n${_services_api_service__WEBPACK_IMPORTED_MODULE_6__.ATTRIBUTION_TAUX}`,
            okButtonText: 'OK',
        });
    }
    onArtisans() {
        _nativescript_core__WEBPACK_IMPORTED_MODULE_3__.Dialogs.alert({ title: 'Nos artisans', message: _services_store_service__WEBPACK_IMPORTED_MODULE_5__.store.artisans.join('\n\n'), okButtonText: 'OK' });
    }
    onFavoris() {
        const liste = _services_store_service__WEBPACK_IMPORTED_MODULE_5__.store.produits.filter((p) => _services_store_service__WEBPACK_IMPORTED_MODULE_5__.store.estFavori(p.id)).map((p) => `♥ ${p.nom} (${p.pays})`);
        _nativescript_core__WEBPACK_IMPORTED_MODULE_3__.Dialogs.alert({ title: 'Mes favoris', message: liste.length ? liste.join('\n') : 'Aucun favori pour le moment.', okButtonText: 'OK' });
    }
}
const vm = new ProfilViewModel();
function onNavigatingTo(args) {
    args.object.bindingContext = vm;
    vm.rafraichir();
}

/* NATIVESCRIPT-HOT-LOADER */
if(module.hot?.accept) {
	module.hot.accept()
}

/***/ },

/***/ "./app/services/api-service.js"
(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   API_CATALOGUE: () => (/* binding */ API_CATALOGUE),
/* harmony export */   API_TAUX: () => (/* binding */ API_TAUX),
/* harmony export */   ATTRIBUTION_TAUX: () => (/* binding */ ATTRIBUTION_TAUX),
/* harmony export */   DEVISES: () => (/* binding */ DEVISES),
/* harmony export */   PAYS: () => (/* binding */ PAYS),
/* harmony export */   chargerCatalogue: () => (/* binding */ chargerCatalogue),
/* harmony export */   chargerTaux: () => (/* binding */ chargerTaux),
/* harmony export */   formatDevise: () => (/* binding */ formatDevise)
/* harmony export */ });
/* harmony import */ var _nativescript_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__("./node_modules/@nativescript/core/application-settings/index.ios.js");
// Appels aux API web (fetch) :
//  1) API catalogue AfriMarché : liste des produits au format JSON (publiée sur GitHub)
//  2) ExchangeRate-API (open.er-api.com) : taux de change du jour, gratuite et sans clé
// En cas d'échec (pas d'internet, API indisponible), l'application garde ses données locales.


const API_CATALOGUE =
  'https://raw.githubusercontent.com/CollegeBoreal/INF1083-200-26A-05/main/7.Projects/300157184/api/produits.json';
const API_TAUX = 'https://open.er-api.com/v6/latest/CAD';
const ATTRIBUTION_TAUX = 'Rates By Exchange Rate API — https://www.exchangerate-api.com';

// Monnaie de chaque pays d'origine (code ISO 4217) + drapeau
const PAYS = {
  ET: { drapeau: '🇪🇹', devise: 'ETB', nomDevise: 'birr éthiopien' },
  SN: { drapeau: '🇸🇳', devise: 'XOF', nomDevise: 'franc CFA' },
  ZA: { drapeau: '🇿🇦', devise: 'ZAR', nomDevise: 'rand sud-africain' },
  CI: { drapeau: '🇨🇮', devise: 'XOF', nomDevise: 'franc CFA' },
  BF: { drapeau: '🇧🇫', devise: 'XOF', nomDevise: 'franc CFA' },
  ML: { drapeau: '🇲🇱', devise: 'XOF', nomDevise: 'franc CFA' },
  MA: { drapeau: '🇲🇦', devise: 'MAD', nomDevise: 'dirham marocain' },
  GH: { drapeau: '🇬🇭', devise: 'GHS', nomDevise: 'cedi ghanéen' },
  KE: { drapeau: '🇰🇪', devise: 'KES', nomDevise: 'shilling kényan' },
  ZW: { drapeau: '🇿🇼', devise: 'USD', nomDevise: 'dollar américain' },
};

// Devises proposées pour afficher le total du panier
const DEVISES = [
  { code: 'CAD', nom: 'Dollar canadien' },
  { code: 'USD', nom: 'Dollar américain' },
  { code: 'EUR', nom: 'Euro' },
  { code: 'XOF', nom: 'Franc CFA (Afrique de l\'Ouest)' },
  { code: 'MAD', nom: 'Dirham marocain' },
  { code: 'GHS', nom: 'Cedi ghanéen' },
];

// GET + JSON avec délai maximal
async function getJSON(url, delaiMs = 8000) {
  const delai = new Promise((_, rejeter) => setTimeout(() => rejeter(new Error('Délai dépassé')), delaiMs));
  const reponse = await Promise.race([fetch(url), delai]);
  if (!reponse.ok) throw new Error(`Erreur HTTP ${reponse.status}`);
  return reponse.json();
}

// 1) Catalogue : { produits, artisans, source: 'api' | 'cache' }
async function chargerCatalogue() {
  try {
    const donnees = await getJSON(API_CATALOGUE);
    if (!Array.isArray(donnees.produits) || !donnees.produits.length) throw new Error('Réponse vide');
    _nativescript_core__WEBPACK_IMPORTED_MODULE_0__.setString('cache.catalogue', JSON.stringify(donnees));
    return { ...donnees, source: 'api' };
  } catch (erreur) {
    const cache = _nativescript_core__WEBPACK_IMPORTED_MODULE_0__.getString('cache.catalogue', '');
    if (cache) return { ...JSON.parse(cache), source: 'cache', erreur: erreur.message };
    throw erreur;
  }
}

// 2) Taux de change (base CAD) : { taux: { USD: 0.7, ... }, date, source }
async function chargerTaux() {
  try {
    const donnees = await getJSON(API_TAUX);
    if (donnees.result !== 'success') throw new Error('Réponse invalide');
    const resultat = { taux: donnees.rates, date: donnees.time_last_update_utc };
    _nativescript_core__WEBPACK_IMPORTED_MODULE_0__.setString('cache.taux', JSON.stringify(resultat));
    return { ...resultat, source: 'api' };
  } catch (erreur) {
    const cache = _nativescript_core__WEBPACK_IMPORTED_MODULE_0__.getString('cache.taux', '');
    if (cache) return { ...JSON.parse(cache), source: 'cache', erreur: erreur.message };
    throw erreur;
  }
}

// Montant dans une autre devise (sans décimales pour les grandes unités comme le FCFA)
function formatDevise(montant, devise) {
  const decimales = montant >= 1000 ? 0 : 2;
  const [ent, dec] = montant.toFixed(decimales).split('.');
  return `${ent.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')}${dec ? ',' + dec : ''} ${devise === 'XOF' ? 'FCFA' : devise}`;
}

/* NATIVESCRIPT-HOT-LOADER */
if(module.hot?.accept) {
	module.hot.accept()
}

/***/ },

/***/ "./app/services/catalogue-local.js"
(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CATALOGUE_LOCAL: () => (/* binding */ CATALOGUE_LOCAL)
/* harmony export */ });
// Catalogue local de secours (copie de api/produits.json) : utilisé si l'API n'est pas joignable
const CATALOGUE_LOCAL = {
  "api": "AfriMarché API",
  "version": "1.0",
  "devise": "CAD",
  "miseAJour": "2026-11-28",
  "description": "Catalogue de produits 100 % africains de l'application AfriMarché (projet INF1083, Collège Boréal).",
  "categories": [
    "Épicerie",
    "Beauté",
    "Artisanat",
    "Mode"
  ],
  "produits": [
    {
      "id": 1,
      "nom": "Café Yirgacheffe",
      "pays": "Éthiopie",
      "codePays": "ET",
      "categorie": "Épicerie",
      "emoji": "☕",
      "note": 5,
      "avis": 48,
      "description": "Arabica en grains, notes florales et citronnées. Coopérative de Gedeo.",
      "formats": [
        {
          "label": "340 g",
          "prix": 18.99
        },
        {
          "label": "1 kg",
          "prix": 49.99
        }
      ]
    },
    {
      "id": 2,
      "nom": "Fleurs de bissap",
      "pays": "Sénégal",
      "codePays": "SN",
      "categorie": "Épicerie",
      "emoji": "🌺",
      "note": 4,
      "avis": 31,
      "description": "Fleurs d'hibiscus séchées pour préparer le jus de bissap.",
      "formats": [
        {
          "label": "200 g",
          "prix": 7.5
        },
        {
          "label": "500 g",
          "prix": 16.0
        }
      ]
    },
    {
      "id": 3,
      "nom": "Thé rooibos",
      "pays": "Afrique du Sud",
      "codePays": "ZA",
      "categorie": "Épicerie",
      "emoji": "🍵",
      "note": 5,
      "avis": 22,
      "description": "Infusion naturelle sans théine, douce et légèrement sucrée.",
      "formats": [
        {
          "label": "40 sachets",
          "prix": 9.25
        }
      ]
    },
    {
      "id": 4,
      "nom": "Attiéké",
      "pays": "Côte d'Ivoire",
      "codePays": "CI",
      "categorie": "Épicerie",
      "emoji": "🍚",
      "note": 4,
      "avis": 17,
      "description": "Semoule de manioc fermenté, prête en 5 minutes.",
      "formats": [
        {
          "label": "500 g",
          "prix": 6.0
        },
        {
          "label": "1 kg",
          "prix": 11.0
        }
      ]
    },
    {
      "id": 5,
      "nom": "Karité brut",
      "pays": "Burkina Faso",
      "codePays": "BF",
      "categorie": "Beauté",
      "emoji": "🧴",
      "note": 5,
      "avis": 64,
      "description": "Beurre de karité non raffiné, produit par une coopérative de femmes.",
      "formats": [
        {
          "label": "250 g",
          "prix": 14.0
        },
        {
          "label": "500 g",
          "prix": 25.0
        }
      ]
    },
    {
      "id": 6,
      "nom": "Huile d'argan",
      "pays": "Maroc",
      "codePays": "MA",
      "categorie": "Beauté",
      "emoji": "💧",
      "note": 5,
      "avis": 40,
      "description": "Huile d'argan pure pressée à froid, pour la peau et les cheveux.",
      "formats": [
        {
          "label": "100 ml",
          "prix": 22.5
        }
      ]
    },
    {
      "id": 7,
      "nom": "Savon noir africain",
      "pays": "Ghana",
      "codePays": "GH",
      "categorie": "Beauté",
      "emoji": "🧼",
      "note": 4,
      "avis": 29,
      "description": "Savon traditionnel à base de cendres de cacao et de plantain.",
      "formats": [
        {
          "label": "1 pain",
          "prix": 8.75
        },
        {
          "label": "3 pains",
          "prix": 22.0
        }
      ]
    },
    {
      "id": 8,
      "nom": "Panier Bolga",
      "pays": "Ghana",
      "codePays": "GH",
      "categorie": "Artisanat",
      "emoji": "🧺",
      "note": 5,
      "avis": 19,
      "description": "Panier tressé à la main en herbe éléphant, anses en cuir.",
      "formats": [
        {
          "label": "Moyen",
          "prix": 45.0
        },
        {
          "label": "Grand",
          "prix": 60.0
        }
      ]
    },
    {
      "id": 9,
      "nom": "Masque sculpté",
      "pays": "Mali",
      "codePays": "ML",
      "categorie": "Artisanat",
      "emoji": "🎭",
      "note": 4,
      "avis": 8,
      "description": "Masque décoratif sculpté à la main par un artisan de Bamako.",
      "formats": [
        {
          "label": "Unique",
          "prix": 65.0
        }
      ]
    },
    {
      "id": 10,
      "nom": "Tissu wax",
      "pays": "Côte d'Ivoire",
      "codePays": "CI",
      "categorie": "Mode",
      "emoji": "🧵",
      "note": 5,
      "avis": 52,
      "description": "Pagne wax 100 % coton, motifs colorés.",
      "formats": [
        {
          "label": "6 yards",
          "prix": 39.99
        },
        {
          "label": "3 yards",
          "prix": 22.0
        }
      ]
    },
    {
      "id": 11,
      "nom": "Écharpe kente",
      "pays": "Ghana",
      "codePays": "GH",
      "categorie": "Mode",
      "emoji": "🧣",
      "note": 5,
      "avis": 26,
      "description": "Étole kente tissée à la main, idéale pour les cérémonies.",
      "formats": [
        {
          "label": "Unique",
          "prix": 29.0
        }
      ]
    },
    {
      "id": 12,
      "nom": "Bracelet maasaï",
      "pays": "Kenya",
      "codePays": "KE",
      "categorie": "Mode",
      "emoji": "📿",
      "note": 4,
      "avis": 34,
      "description": "Bracelet en perles fait main par des artisanes maasaïes.",
      "formats": [
        {
          "label": "Unique",
          "prix": 12.5
        }
      ]
    },
    {
      "id": 13,
      "nom": "Piment berbéré",
      "pays": "Éthiopie",
      "codePays": "ET",
      "categorie": "Épicerie",
      "emoji": "🌶️",
      "note": 5,
      "avis": 15,
      "description": "Mélange d'épices éthiopien pour les ragoûts (wat). Pot de 120 g.",
      "formats": [
        {
          "label": "120 g",
          "prix": 8.5
        }
      ]
    },
    {
      "id": 14,
      "nom": "Sculpture Shona",
      "pays": "Zimbabwe",
      "codePays": "ZW",
      "categorie": "Artisanat",
      "emoji": "🗿",
      "note": 5,
      "avis": 6,
      "description": "Sculpture en serpentine taillée à la main par des artistes shona.",
      "formats": [
        {
          "label": "Petite",
          "prix": 55.0
        },
        {
          "label": "Moyenne",
          "prix": 95.0
        }
      ]
    }
  ],
  "artisans": [
    "Coopérative de Gedeo (Éthiopie) — café",
    "Union des femmes de Léo (Burkina Faso) — karité",
    "Coopérative Tighanimine (Maroc) — argan",
    "Tisserands de Bolgatanga (Ghana) — paniers",
    "Tisserands de Bonwire (Ghana) — kente",
    "Artisanes maasaïes de Narok (Kenya) — perles",
    "Sculpteurs de Tengenenge (Zimbabwe) — pierre"
  ]
};

/* NATIVESCRIPT-HOT-LOADER */
if(module.hot?.accept) {
	module.hot.accept()
}

/***/ },

/***/ "./app/services/store-service.js"
(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CATEGORIES: () => (/* binding */ CATEGORIES),
/* harmony export */   FRAIS_LIVRAISON: () => (/* binding */ FRAIS_LIVRAISON),
/* harmony export */   LIVRAISON_GRATUITE: () => (/* binding */ LIVRAISON_GRATUITE),
/* harmony export */   etoiles: () => (/* binding */ etoiles),
/* harmony export */   formatPrix: () => (/* binding */ formatPrix),
/* harmony export */   store: () => (/* binding */ store)
/* harmony export */ });
/* harmony import */ var _nativescript_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__("./node_modules/@nativescript/core/application-settings/index.ios.js");
/* harmony import */ var _nativescript_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__("./node_modules/@nativescript/core/data/observable-array/index.js");
/* harmony import */ var _nativescript_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__("./node_modules/@nativescript/core/data/observable/index.js");
/* harmony import */ var _api_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__("./app/services/api-service.js");
/* harmony import */ var _catalogue_local__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__("./app/services/catalogue-local.js");
// Données de la boutique : catalogue (chargé depuis l'API), taux de change (API), panier, favoris et commandes




const formatPrix = (n) => `${n.toFixed(2).replace('.', ',')} $`;
const ROUGE = '#B23A2B', OR = '#E0A526', VERT = '#1F4D3A', NOIR = '#2B2B2B';

const CATEGORIES = [
  { nom: 'Épicerie', emoji: '🍲', couleur: ROUGE },
  { nom: 'Beauté', emoji: '🧴', couleur: OR },
  { nom: 'Artisanat', emoji: '🧺', couleur: VERT },
  { nom: 'Mode', emoji: '🧵', couleur: NOIR },
];

const LIVRAISON_GRATUITE = 50;
const FRAIS_LIVRAISON = 7.99;
const etoiles = (note) => '★'.repeat(note) + '☆'.repeat(5 - note);

// Transforme un produit reçu de l'API en objet prêt pour l'affichage
function versProduit(p) {
  const pays = _api_service__WEBPACK_IMPORTED_MODULE_3__.PAYS[p.codePays] || { drapeau: '🌍', devise: '', nomDevise: '' };
  const categorie = CATEGORIES.find((c) => c.nom === p.categorie);
  return {
    ...p,
    couleur: categorie ? categorie.couleur : NOIR,
    drapeau: pays.drapeau,
    devise: pays.devise,
    nomDevise: pays.nomDevise,
    prix: p.formats[0].prix,
    prixTexte: formatPrix(p.formats[0].prix),
  };
}

class StoreService extends _nativescript_core__WEBPACK_IMPORTED_MODULE_2__.Observable {
  constructor() {
    super();
    this.produits = _catalogue_local__WEBPACK_IMPORTED_MODULE_4__.CATALOGUE_LOCAL.produits.map(versProduit);
    this.artisans = _catalogue_local__WEBPACK_IMPORTED_MODULE_4__.CATALOGUE_LOCAL.artisans;
    this.etatCatalogue = 'chargement'; // chargement | api | cache | local
    this.taux = null; // { USD: 0.71, XOF: 430, ... } pour 1 CAD
    this.dateTaux = '';
    this.etatTaux = 'chargement';
    this.devise = _nativescript_core__WEBPACK_IMPORTED_MODULE_0__.getString('devise', 'CAD');

    this.panier = new _nativescript_core__WEBPACK_IMPORTED_MODULE_1__.ObservableArray();
    this.favoris = JSON.parse(_nativescript_core__WEBPACK_IMPORTED_MODULE_0__.getString('favoris', '[]'));
    this.commandes = JSON.parse(_nativescript_core__WEBPACK_IMPORTED_MODULE_0__.getString('commandes', '[]'));
    this.sousTotal = formatPrix(0);
    this.livraison = 'Gratuite';
    this.total = formatPrix(0);
    this.totalConverti = '';
    this.totalNombre = 0;
    this.nbArticles = 0;
    this.restaurerPanier();
    this.charger();
  }

  // Appelle les deux API en parallèle
  async charger() {
    this.set('etatCatalogue', 'chargement');
    const [catalogue, taux] = await Promise.allSettled([(0,_api_service__WEBPACK_IMPORTED_MODULE_3__.chargerCatalogue)(), (0,_api_service__WEBPACK_IMPORTED_MODULE_3__.chargerTaux)()]);

    if (catalogue.status === 'fulfilled') {
      this.set('produits', catalogue.value.produits.map(versProduit));
      this.artisans = catalogue.value.artisans || this.artisans;
      this.set('etatCatalogue', catalogue.value.source);
      this.restaurerPanier();
    } else {
      this.set('etatCatalogue', 'local');
    }

    if (taux.status === 'fulfilled') {
      this.taux = taux.value.taux;
      this.set('dateTaux', taux.value.date || '');
      this.set('etatTaux', taux.value.source);
    } else {
      this.set('etatTaux', 'indisponible');
    }
    this.maj();
  }

  // Conversion d'un montant en CAD vers une autre devise (null si le taux est inconnu)
  convertir(montantCAD, devise) {
    if (devise === 'CAD') return montantCAD;
    if (!this.taux || !this.taux[devise]) return null;
    return montantCAD * this.taux[devise];
  }

  texteConverti(montantCAD, devise) {
    const m = this.convertir(montantCAD, devise);
    return m === null ? '' : (0,_api_service__WEBPACK_IMPORTED_MODULE_3__.formatDevise)(m, devise);
  }

  choisirDevise(code) {
    this.set('devise', code);
    _nativescript_core__WEBPACK_IMPORTED_MODULE_0__.setString('devise', code);
    this.maj();
  }

  restaurerPanier() {
    const sauve = JSON.parse(_nativescript_core__WEBPACK_IMPORTED_MODULE_0__.getString('panier', '[]'));
    this.panier.splice(0);
    sauve.forEach((l) => {
      const prod = this.produits.find((x) => x.id === l.id);
      const f = prod?.formats.find((x) => x.label === l.format);
      if (prod && f) this.panier.push(this.ligne(prod, f, l.quantite));
    });
    this.maj();
  }

  ajouter(produit, format = produit.formats[0], quantite = 1) {
    const cle = `${produit.id}|${format.label}`;
    const i = this.panier.findIndex((l) => l.cle === cle);
    if (i >= 0) this.changerQuantite(i, this.panier.getItem(i).quantite + quantite);
    else { this.panier.push(this.ligne(produit, format, quantite)); this.maj(); }
  }

  changerQuantite(index, quantite) {
    const l = this.panier.getItem(index);
    if (quantite <= 0) this.panier.splice(index, 1);
    else this.panier.setItem(index, this.ligne(l.produit, l.format, quantite));
    this.maj();
  }

  commander() {
    const c = { date: new Date().toLocaleDateString('fr-CA'), total: this.total, articles: this.nbArticles };
    this.commandes.unshift(c);
    _nativescript_core__WEBPACK_IMPORTED_MODULE_0__.setString('commandes', JSON.stringify(this.commandes));
    this.panier.splice(0);
    this.maj();
    return c;
  }

  estFavori(id) { return this.favoris.includes(id); }

  basculerFavori(id) {
    this.favoris = this.estFavori(id) ? this.favoris.filter((x) => x !== id) : [...this.favoris, id];
    _nativescript_core__WEBPACK_IMPORTED_MODULE_0__.setString('favoris', JSON.stringify(this.favoris));
    return this.estFavori(id);
  }

  ligne(produit, format, quantite) {
    return { cle: `${produit.id}|${format.label}`, produit, format, quantite, sousTotal: formatPrix(format.prix * quantite) };
  }

  maj() {
    let st = 0, nb = 0;
    const sauve = [];
    this.panier.forEach((l) => {
      st += l.format.prix * l.quantite;
      nb += l.quantite;
      sauve.push({ id: l.produit.id, format: l.format.label, quantite: l.quantite });
    });
    const frais = st === 0 || st >= LIVRAISON_GRATUITE ? 0 : FRAIS_LIVRAISON;
    this.set('sousTotal', formatPrix(st));
    this.set('livraison', frais ? formatPrix(frais) : 'Gratuite');
    this.set('totalNombre', st + frais);
    this.set('total', formatPrix(st + frais));
    this.set('totalConverti', this.devise !== 'CAD' ? this.texteConverti(st + frais, this.devise) : '');
    this.set('nbArticles', nb);
    _nativescript_core__WEBPACK_IMPORTED_MODULE_0__.setString('panier', JSON.stringify(sauve));
  }
}

const store = new StoreService();

/* NATIVESCRIPT-HOT-LOADER */
if(module.hot?.accept) {
	module.hot.accept()
}

/***/ },

/***/ "./app/app-root.xml"
(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });

/* XML-NAMESPACE-LOADER */
const ___XML_NAMESPACE_LOADER_EXPORT___ = "<!-- Navigation par onglets (patron : @nativescript/template-tab-navigation-ts) -->\n<TabView androidTabsPosition=\"bottom\" selectedTabTextColor=\"#1F4D3A\" tabTextColor=\"#999999\" tabBackgroundColor=\"#FFFFFF\">\n  <TabViewItem title=\"Accueil\">\n    <Frame defaultPage=\"home/home-page\" />\n  </TabViewItem>\n  <TabViewItem title=\"Panier\">\n    <Frame defaultPage=\"cart/cart-page\" />\n  </TabViewItem>\n  <TabViewItem title=\"Profil\">\n    <Frame defaultPage=\"profile/profile-page\" />\n  </TabViewItem>\n</TabView>\n"
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___XML_NAMESPACE_LOADER_EXPORT___);
if(true) {
	module.hot.accept()
	// module.hot.dispose(() => {})
}

/***/ },

/***/ "./app/cart/cart-page.xml"
(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
global.registerModule(
	'components/kente.xml',
	() => __webpack_require__("./app/components/kente.xml")
)
/* XML-NAMESPACE-LOADER */
const ___XML_NAMESPACE_LOADER_EXPORT___ = "<Page navigatingTo=\"onNavigatingTo\" actionBarHidden=\"true\" xmlns=\"http://schemas.nativescript.org/tns.xsd\" xmlns:c=\"components\">\n  <GridLayout rows=\"auto, auto, *\">\n    <StackLayout row=\"0\" class=\"entete\">\n      <Label text=\"Mon panier\" class=\"entete-titre\" />\n    </StackLayout>\n    <c:kente row=\"1\" />\n\n    <ScrollView row=\"2\">\n      <StackLayout paddingTop=\"6\">\n        <Label text=\"Ton panier est vide. Va faire un tour à l'Accueil 🌍\" class=\"vide\" textWrap=\"true\"\n               visibility=\"{{ nbArticles ? 'collapsed' : 'visible' }}\" />\n\n        <Repeater items=\"{{ panier }}\">\n          <Repeater.itemTemplate>\n            <GridLayout columns=\"auto, *, auto\" class=\"ligne\">\n              <Label col=\"0\" text=\"{{ produit.emoji }}\" class=\"mini-vignette\" backgroundColor=\"{{ produit.couleur }}\" />\n              <StackLayout col=\"1\" marginLeft=\"10\" verticalAlignment=\"center\">\n                <Label text=\"{{ produit.nom }}\" class=\"menu-titre\" textWrap=\"true\" />\n                <Label text=\"{{ produit.pays + ' · ' + format.label }}\" class=\"menu-sous\" />\n                <Label text=\"{{ sousTotal }}\" class=\"prix\" />\n              </StackLayout>\n              <StackLayout col=\"2\" orientation=\"horizontal\" verticalAlignment=\"bottom\">\n                <Button text=\"−\" tap=\"onMoins\" class=\"qte-btn\" />\n                <Label text=\"{{ quantite }}\" width=\"28\" textAlignment=\"center\" verticalAlignment=\"center\" />\n                <Button text=\"+\" tap=\"onPlus\" class=\"qte-btn\" />\n              </StackLayout>\n            </GridLayout>\n          </Repeater.itemTemplate>\n        </Repeater>\n\n        <!-- Récapitulatif -->\n        <StackLayout class=\"recap\" visibility=\"{{ nbArticles ? 'visible' : 'collapsed' }}\">\n          <GridLayout columns=\"*, auto\">\n            <Label col=\"0\" text=\"{{ 'Sous-total (' + nbArticles + ' article(s))' }}\" class=\"recap-label\" />\n            <Label col=\"1\" text=\"{{ sousTotal }}\" class=\"recap-label\" />\n          </GridLayout>\n          <GridLayout columns=\"*, auto\" marginTop=\"6\">\n            <Label col=\"0\" text=\"Livraison\" class=\"recap-label\" />\n            <Label col=\"1\" text=\"{{ livraison }}\" class=\"recap-label vert\" />\n          </GridLayout>\n          <Label text=\"Livraison gratuite dès 50 $\" class=\"menu-sous\" marginTop=\"2\" />\n          <StackLayout height=\"1\" backgroundColor=\"#EEEEEE\" margin=\"10 0\" />\n          <GridLayout columns=\"*, auto\">\n            <Label col=\"0\" text=\"Total\" class=\"recap-total\" />\n            <Label col=\"1\" text=\"{{ total }}\" class=\"recap-total-prix\" />\n          </GridLayout>\n          <!-- Total converti (API de taux de change, devise choisie dans le Profil) -->\n          <Label text=\"{{ totalConverti ? '≈ ' + totalConverti + ' (taux du jour)' : '' }}\" class=\"menu-sous\" horizontalAlignment=\"right\" visibility=\"{{ totalConverti ? 'visible' : 'collapsed' }}\" />\n        </StackLayout>\n\n        <Button text=\"Commander\" tap=\"onCommander\" class=\"btn-or\" margin=\"8 12 20 12\"\n                visibility=\"{{ nbArticles ? 'visible' : 'collapsed' }}\" />\n      </StackLayout>\n    </ScrollView>\n  </GridLayout>\n</Page>\n"
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___XML_NAMESPACE_LOADER_EXPORT___);
if(true) {
	module.hot.accept()
	// module.hot.dispose(() => {})
}

/***/ },

/***/ "./app/components/kente.xml"
(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });

/* XML-NAMESPACE-LOADER */
const ___XML_NAMESPACE_LOADER_EXPORT___ = "<!-- Bande décorative inspirée du tissu kente -->\n<GridLayout columns=\"*,*,*,*,*,*,*,*,*,*,*,*,*,*,*,*,*,*,*,*,*,*,*,*\" height=\"6\">\n  <ContentView col=\"0\" class=\"k-rouge\" />\n  <ContentView col=\"1\" class=\"k-or\" />\n  <ContentView col=\"2\" class=\"k-vert\" />\n  <ContentView col=\"3\" class=\"k-noir\" />\n  <ContentView col=\"4\" class=\"k-rouge\" />\n  <ContentView col=\"5\" class=\"k-or\" />\n  <ContentView col=\"6\" class=\"k-vert\" />\n  <ContentView col=\"7\" class=\"k-noir\" />\n  <ContentView col=\"8\" class=\"k-rouge\" />\n  <ContentView col=\"9\" class=\"k-or\" />\n  <ContentView col=\"10\" class=\"k-vert\" />\n  <ContentView col=\"11\" class=\"k-noir\" />\n  <ContentView col=\"12\" class=\"k-rouge\" />\n  <ContentView col=\"13\" class=\"k-or\" />\n  <ContentView col=\"14\" class=\"k-vert\" />\n  <ContentView col=\"15\" class=\"k-noir\" />\n  <ContentView col=\"16\" class=\"k-rouge\" />\n  <ContentView col=\"17\" class=\"k-or\" />\n  <ContentView col=\"18\" class=\"k-vert\" />\n  <ContentView col=\"19\" class=\"k-noir\" />\n  <ContentView col=\"20\" class=\"k-rouge\" />\n  <ContentView col=\"21\" class=\"k-or\" />\n  <ContentView col=\"22\" class=\"k-vert\" />\n  <ContentView col=\"23\" class=\"k-noir\" />\n</GridLayout>\n"
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___XML_NAMESPACE_LOADER_EXPORT___);
if(true) {
	module.hot.accept()
	// module.hot.dispose(() => {})
}

/***/ },

/***/ "./app/home/home-page.xml"
(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
global.registerModule(
	'components/kente.xml',
	() => __webpack_require__("./app/components/kente.xml")
)
/* XML-NAMESPACE-LOADER */
const ___XML_NAMESPACE_LOADER_EXPORT___ = "<Page navigatingTo=\"onNavigatingTo\" actionBarHidden=\"true\" xmlns=\"http://schemas.nativescript.org/tns.xsd\" xmlns:c=\"components\">\n  <GridLayout rows=\"auto, auto, *\">\n    <!-- En-tête vert : logo, slogan, recherche -->\n    <StackLayout row=\"0\" class=\"entete\">\n      <Label class=\"logo\">\n        <FormattedString>\n          <Span text=\"Afri\" />\n          <Span text=\"Marché\" class=\"logo-or\" />\n        </FormattedString>\n      </Label>\n      <Label text=\"Le meilleur de l'Afrique, livré chez vous\" class=\"slogan\" />\n      <TextField text=\"{{ recherche }}\" hint=\"🔍  Rechercher un produit, un pays…\" class=\"recherche\" returnKeyType=\"search\" />\n    </StackLayout>\n    <c:kente row=\"1\" />\n\n    <ScrollView row=\"2\">\n      <StackLayout>\n        <!-- État de l'API catalogue -->\n        <GridLayout columns=\"auto, *, auto\" class=\"etat-api\">\n          <ActivityIndicator col=\"0\" busy=\"{{ chargement }}\" visibility=\"{{ chargement ? 'visible' : 'collapsed' }}\" width=\"20\" height=\"20\" marginRight=\"8\" color=\"#1F4D3A\" />\n          <Label col=\"1\" text=\"{{ etatApi }}\" class=\"etat-api-texte\" textWrap=\"true\" verticalAlignment=\"center\" />\n          <Label col=\"2\" text=\"Réessayer\" tap=\"{{ onReessayer }}\" class=\"etat-api-lien\" visibility=\"{{ apiEnErreur ? 'visible' : 'collapsed' }}\" verticalAlignment=\"center\" />\n        </GridLayout>\n\n        <!-- Bannière -->\n        <StackLayout class=\"banniere\">\n          <Label text=\"Nouveautés du Ghana\" class=\"banniere-titre\" />\n          <Label text=\"Paniers Bolga et kente tissé main\" class=\"banniere-texte\" />\n          <Button text=\"Découvrir\" tap=\"{{ onDecouvrir }}\" class=\"btn-decouvrir\" />\n        </StackLayout>\n\n        <!-- Catégories -->\n        <GridLayout columns=\"*, auto\">\n          <Label col=\"0\" text=\"Catégories\" class=\"section\" />\n          <Label col=\"1\" text=\"Tout voir\" tap=\"{{ onToutVoir }}\" class=\"section\" fontSize=\"12\" visibility=\"{{ categorie ? 'visible' : 'collapsed' }}\" />\n        </GridLayout>\n        <Repeater items=\"{{ categories }}\">\n          <Repeater.itemsLayout>\n            <WrapLayout orientation=\"horizontal\" />\n          </Repeater.itemsLayout>\n          <Repeater.itemTemplate>\n            <StackLayout width=\"25%\" tap=\"onCategorieTap\">\n              <Label text=\"{{ emoji }}\" class=\"{{ actif ? 'cat-rond cat-actif' : 'cat-rond' }}\" backgroundColor=\"{{ couleur }}\" />\n              <Label text=\"{{ nom }}\" class=\"cat-nom\" />\n            </StackLayout>\n          </Repeater.itemTemplate>\n        </Repeater>\n\n        <!-- Produits -->\n        <Label text=\"{{ titreListe }}\" class=\"section\" />\n        <Repeater items=\"{{ produits }}\" margin=\"0 8 16 8\">\n          <Repeater.itemsLayout>\n            <WrapLayout orientation=\"horizontal\" />\n          </Repeater.itemsLayout>\n          <Repeater.itemTemplate>\n            <StackLayout width=\"50%\">\n              <StackLayout class=\"carte\" tap=\"onProduitTap\">\n                <GridLayout class=\"vignette\" backgroundColor=\"{{ couleur }}\">\n                  <Label text=\"{{ emoji }}\" class=\"vignette-emoji\" />\n                </GridLayout>\n                <Label text=\"{{ nom }}\" class=\"nom\" textWrap=\"true\" />\n                <Label text=\"{{ pays }}\" class=\"pays\" />\n                <GridLayout columns=\"*, auto\" marginTop=\"4\">\n                  <Label col=\"0\" text=\"{{ prixTexte }}\" class=\"prix\" verticalAlignment=\"center\" />\n                  <Button col=\"1\" text=\"+\" tap=\"onAjoutRapide\" class=\"btn-plus\" />\n                </GridLayout>\n              </StackLayout>\n            </StackLayout>\n          </Repeater.itemTemplate>\n        </Repeater>\n        <Label text=\"Aucun produit trouvé.\" class=\"vide\" visibility=\"{{ produits.length ? 'collapsed' : 'visible' }}\" />\n      </StackLayout>\n    </ScrollView>\n    <Label row=\"2\" text=\"{{ message }}\" class=\"toast\" verticalAlignment=\"bottom\" visibility=\"{{ message ? 'visible' : 'collapsed' }}\" />\n  </GridLayout>\n</Page>\n"
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___XML_NAMESPACE_LOADER_EXPORT___);
if(true) {
	module.hot.accept()
	// module.hot.dispose(() => {})
}

/***/ },

/***/ "./app/product/product-page.xml"
(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
global.registerModule(
	'components/kente.xml',
	() => __webpack_require__("./app/components/kente.xml")
)
/* XML-NAMESPACE-LOADER */
const ___XML_NAMESPACE_LOADER_EXPORT___ = "<Page navigatingTo=\"onNavigatingTo\" actionBarHidden=\"true\" xmlns=\"http://schemas.nativescript.org/tns.xsd\" xmlns:c=\"components\">\n  <GridLayout rows=\"*, auto\">\n    <ScrollView row=\"0\">\n      <StackLayout>\n        <!-- Grande photo + boutons ronds -->\n        <GridLayout class=\"photo-produit\" backgroundColor=\"{{ produit.couleur }}\">\n          <Label text=\"{{ produit.emoji }}\" class=\"photo-emoji\" />\n          <GridLayout columns=\"auto, *, auto, auto\" verticalAlignment=\"top\" margin=\"14\">\n            <Button col=\"0\" text=\"‹\" tap=\"{{ onRetour }}\" class=\"rond-blanc\" />\n            <Button col=\"2\" text=\"⤴\" tap=\"{{ onPartager }}\" class=\"rond-blanc\" marginRight=\"8\" />\n            <Button col=\"3\" text=\"{{ favori ? '♥' : '♡' }}\" tap=\"{{ onFavori }}\" class=\"rond-blanc\" color=\"#B23A2B\" />\n          </GridLayout>\n        </GridLayout>\n\n        <!-- Fiche -->\n        <StackLayout class=\"fiche\">\n          <Label text=\"{{ produit.drapeau + '  Origine : ' + produit.pays }}\" class=\"badge\" />\n          <Label text=\"{{ produit.nom }}\" class=\"fiche-nom\" textWrap=\"true\" />\n          <Label>\n            <FormattedString>\n              <Span text=\"{{ etoiles }}\" class=\"etoiles\" />\n              <Span text=\"{{ '  (' + produit.avis + ' avis)' }}\" class=\"avis\" />\n            </FormattedString>\n          </Label>\n          <Label text=\"{{ produit.description }}\" class=\"description\" textWrap=\"true\" />\n          <!-- Conversion avec l'API de taux de change -->\n          <Label text=\"{{ prixLocal }}\" class=\"prix-local\" textWrap=\"true\" visibility=\"{{ prixLocal ? 'visible' : 'collapsed' }}\" />\n          <c:kente />\n\n          <Label text=\"Format\" class=\"menu-titre\" marginTop=\"14\" />\n          <Repeater items=\"{{ formats }}\" marginTop=\"8\">\n            <Repeater.itemsLayout>\n              <WrapLayout orientation=\"horizontal\" />\n            </Repeater.itemsLayout>\n            <Repeater.itemTemplate>\n              <Button text=\"{{ label }}\" tap=\"onFormatTap\" class=\"{{ actif ? 'chip chip-actif' : 'chip' }}\" />\n            </Repeater.itemTemplate>\n          </Repeater>\n\n          <Label text=\"Quantité\" class=\"menu-titre\" marginTop=\"14\" />\n          <StackLayout orientation=\"horizontal\" marginTop=\"8\">\n            <Button text=\"−\" tap=\"{{ onMoins }}\" class=\"qte-btn\" />\n            <Label text=\"{{ quantite }}\" width=\"44\" fontSize=\"18\" textAlignment=\"center\" verticalAlignment=\"center\" />\n            <Button text=\"+\" tap=\"{{ onPlus }}\" class=\"qte-btn\" />\n          </StackLayout>\n        </StackLayout>\n      </StackLayout>\n    </ScrollView>\n\n    <!-- Barre du bas : prix + bouton -->\n    <GridLayout row=\"1\" columns=\"auto, *\" class=\"barre-bas\">\n      <StackLayout col=\"0\" verticalAlignment=\"center\">\n        <Label text=\"Prix\" class=\"prix-label\" />\n        <Label text=\"{{ prixTexte }}\" class=\"prix-grand\" />\n      </StackLayout>\n      <Button col=\"1\" text=\"Ajouter au panier\" tap=\"{{ onAjouter }}\" class=\"btn-or\" marginLeft=\"16\" />\n    </GridLayout>\n    <Label row=\"0\" text=\"{{ message }}\" class=\"toast\" verticalAlignment=\"bottom\" visibility=\"{{ message ? 'visible' : 'collapsed' }}\" />\n  </GridLayout>\n</Page>\n"
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___XML_NAMESPACE_LOADER_EXPORT___);
if(true) {
	module.hot.accept()
	// module.hot.dispose(() => {})
}

/***/ },

/***/ "./app/profile/profile-page.xml"
(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
global.registerModule(
	'components/kente.xml',
	() => __webpack_require__("./app/components/kente.xml")
)
/* XML-NAMESPACE-LOADER */
const ___XML_NAMESPACE_LOADER_EXPORT___ = "<Page navigatingTo=\"onNavigatingTo\" actionBarHidden=\"true\" xmlns=\"http://schemas.nativescript.org/tns.xsd\" xmlns:c=\"components\">\n  <GridLayout rows=\"auto, auto, *\">\n    <!-- En-tête : photo, nom, courriel -->\n    <StackLayout row=\"0\" class=\"entete\" paddingTop=\"24\" tap=\"{{ onModifierProfil }}\">\n      <Label text=\"{{ initiales }}\" class=\"avatar\" />\n      <Label text=\"{{ nom || 'Touche ici pour ajouter ton nom' }}\" class=\"profil-nom\" />\n      <Label text=\"{{ courriel || 'courriel non renseigné' }}\" class=\"profil-courriel\" />\n    </StackLayout>\n    <c:kente row=\"1\" />\n\n    <ScrollView row=\"2\">\n      <StackLayout paddingTop=\"8\">\n        <GridLayout columns=\"auto, *, auto\" class=\"menu\" tap=\"{{ onCommandes }}\">\n          <Label col=\"0\" text=\"📦\" class=\"menu-rond k-rouge\" />\n          <StackLayout col=\"1\" marginLeft=\"12\">\n            <Label text=\"Mes commandes\" class=\"menu-titre\" />\n            <Label text=\"{{ nbCommandes + ' commande(s)' }}\" class=\"menu-sous\" />\n          </StackLayout>\n          <Label col=\"2\" text=\"›\" class=\"chevron\" />\n        </GridLayout>\n\n        <GridLayout columns=\"auto, *, auto\" class=\"menu\" tap=\"{{ onAdresse }}\">\n          <Label col=\"0\" text=\"🏠\" class=\"menu-rond k-or\" />\n          <StackLayout col=\"1\" marginLeft=\"12\">\n            <Label text=\"Adresse de livraison\" class=\"menu-titre\" />\n            <Label text=\"{{ adresse || 'À ajouter' }}\" class=\"menu-sous\" textWrap=\"true\" />\n          </StackLayout>\n          <Label col=\"2\" text=\"›\" class=\"chevron\" />\n        </GridLayout>\n\n        <GridLayout columns=\"auto, *, auto\" class=\"menu\" tap=\"{{ onPosition }}\">\n          <Label col=\"0\" text=\"📍\" class=\"menu-rond k-vert\" />\n          <StackLayout col=\"1\" marginLeft=\"12\">\n            <Label text=\"Utiliser ma position\" class=\"menu-titre\" />\n            <Label text=\"{{ position || 'GPS' }}\" class=\"menu-sous\" textWrap=\"true\" />\n          </StackLayout>\n          <Label col=\"2\" text=\"›\" class=\"chevron\" />\n        </GridLayout>\n\n        <GridLayout columns=\"auto, *, auto\" class=\"menu\" tap=\"{{ onArtisans }}\">\n          <Label col=\"0\" text=\"🤝\" class=\"menu-rond k-noir\" />\n          <StackLayout col=\"1\" marginLeft=\"12\">\n            <Label text=\"Nos artisans\" class=\"menu-titre\" />\n            <Label text=\"{{ nbArtisans + ' coopératives' }}\" class=\"menu-sous\" />\n          </StackLayout>\n          <Label col=\"2\" text=\"›\" class=\"chevron\" />\n        </GridLayout>\n\n        <GridLayout columns=\"auto, *, auto\" class=\"menu\" tap=\"{{ onFavoris }}\">\n          <Label col=\"0\" text=\"♥\" class=\"menu-rond k-rouge\" color=\"#FFFFFF\" />\n          <StackLayout col=\"1\" marginLeft=\"12\">\n            <Label text=\"Mes favoris\" class=\"menu-titre\" />\n            <Label text=\"{{ nbFavoris + ' produit(s)' }}\" class=\"menu-sous\" />\n          </StackLayout>\n          <Label col=\"2\" text=\"›\" class=\"chevron\" />\n        </GridLayout>\n\n        <GridLayout columns=\"auto, *, auto\" class=\"menu\" tap=\"{{ onDevise }}\">\n          <Label col=\"0\" text=\"💱\" class=\"menu-rond k-or\" />\n          <StackLayout col=\"1\" marginLeft=\"12\">\n            <Label text=\"Devise du total\" class=\"menu-titre\" />\n            <Label text=\"{{ devise + ' · taux du jour (API)' }}\" class=\"menu-sous\" />\n          </StackLayout>\n          <Label col=\"2\" text=\"›\" class=\"chevron\" />\n        </GridLayout>\n\n        <GridLayout columns=\"auto, *, auto\" class=\"menu\" tap=\"{{ onApi }}\">\n          <Label col=\"0\" text=\"🌐\" class=\"menu-rond k-vert\" />\n          <StackLayout col=\"1\" marginLeft=\"12\">\n            <Label text=\"API utilisées\" class=\"menu-titre\" />\n            <Label text=\"{{ etatApis }}\" class=\"menu-sous\" />\n          </StackLayout>\n          <Label col=\"2\" text=\"›\" class=\"chevron\" />\n        </GridLayout>\n      </StackLayout>\n    </ScrollView>\n  </GridLayout>\n</Page>\n"
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___XML_NAMESPACE_LOADER_EXPORT___);
if(true) {
	module.hot.accept()
	// module.hot.dispose(() => {})
}

/***/ },

/***/ "~/package.json"
(module) {

"use strict";
module.exports = require("~/package.json");

/***/ }

};
;

// load runtime
var __webpack_require__ = require("./runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(moduleId))
var __webpack_exports__ = __webpack_require__.X(0, ["vendor"], () => (__webpack_exec__("./node_modules/@nativescript/core/globals/index.js"), __webpack_exec__("./node_modules/@nativescript/webpack/dist/stubs/virtual-entry-javascript.js"), __webpack_exec__("./node_modules/@nativescript/core/bundle-entry-points.js"), __webpack_exec__("./app/app.js")));
const __webpack_export_target__ = exports;
for(var __webpack_i__ in __webpack_exports__) __webpack_export_target__[__webpack_i__] = __webpack_exports__[__webpack_i__];
if(__webpack_exports__.__esModule) Object.defineProperty(__webpack_export_target__, "__esModule", { value: true });

})();
//# sourceMappingURL=bundle.js.map