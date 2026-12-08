
const webpack = require('@nativescript/webpack');

module.exports = (env) => {
    webpack.init(env);

    const config = webpack.resolveConfig();

    config.plugins = config.plugins.filter(
        plugin =>
            !plugin.constructor.name.includes('ForkTsCheckerWebpackPlugin')
    );

    return config;
};

