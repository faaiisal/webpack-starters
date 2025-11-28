const path = require('path');

module.exports = {
    entry: './src/index.js',
    output: {
        filename: 'main.js',
        path: path.resolve(__dirname, 'dist'),
        clean: true,
    },
    mode: 'development',
    module: {
        rules: [{
            test: /\.(scss|css)$/, // any .css file
            use: ['style-loader', 'css-loader', 'sass-loader'],
        }, ],
    },
    devServer: {
        static: {
            directory: path.join(__dirname, 'dist'),
        },
        compress: true,
        port: 3000, // change port
        hot: true,
        open: true
    },

};