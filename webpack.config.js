const path = require('path');

module.exports = {
  entry: './frontend/src/index.jsx',
  output: {
    path: path.resolve(__dirname, 'static/js'),
    filename: 'bundle.js',
    publicPath: '/static/js/',
  },
  module: {
    rules: [
      {
        test: /\.jsx?$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-env', '@babel/preset-react'],
          },
        },
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader'],
      },
    ],
  },
  resolve: {
    extensions: ['.js', '.jsx'],
  },
  mode: 'production',
};
