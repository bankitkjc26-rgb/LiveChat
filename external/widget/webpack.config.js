// eslint-disable-all
const path = require("path");
const webpack = require("webpack");
const TerserPlugin = require("terser-webpack-plugin");
const CssMinimizerPlugin = require("css-minimizer-webpack-plugin");
const Dotenv = require("dotenv-webpack");

module.exports = {
  mode: process.env.NODE_ENV === "development" ? "development" : "production",

  entry: {
    widget: "./external/widget/main.ts",
  },

  output: {
    path: path.resolve(__dirname, "../../public/widget"),
    filename: "tracking.js",
    clean: true,
    // Tối ưu cho browser caching
    publicPath: "/",
    // Giảm size bằng cách remove comments
    pathinfo: false,
  },

  // Tối ưu resolve
  resolve: {
    extensions: [".tsx", ".ts", ".js", ".jsx"],
    alias: {
      // Thay thế React bằng Preact để giảm size (optional)
      // "react": "preact/compat",
      // "react-dom": "preact/compat"
    },
    // Giảm số lượng file cần resolve
    modules: ["node_modules"],
    // Chỉ resolve main field
    mainFields: ["browser", "module", "main"],
  },

  // Tối ưu parsing
  module: {
    // Không parse các file này
    noParse: /jquery|lodash/,
    rules: [
      {
        test: /\.(ts|tsx)$/,
        use: [
          {
            loader: "ts-loader",
            options: {
              transpileOnly: true,
              compilerOptions: {
                target: "es5",
                lib: ["dom", "dom.iterable", "es6"],
                allowJs: true,
                skipLibCheck: true,
                esModuleInterop: true,
                allowSyntheticDefaultImports: true,
                strict: false,
                forceConsistentCasingInFileNames: false,
                module: "esnext",
                moduleResolution: "node",
                resolveJsonModule: true,
                isolatedModules: true,
                noEmit: false,
                declaration: false,
                sourceMap: process.env.NODE_ENV === "development",
                // Tối ưu thêm
                removeComments: true,
              },
            },
          },
        ],
        exclude: /node_modules/,
      },
      {
        test: /\.css$/,
        exclude: /\.module\.css$/,
        use: [
          "style-loader",
          {
            loader: "css-loader",
            options: {
              importLoaders: 1,
              sourceMap: process.env.NODE_ENV === "development",
            },
          },
          "postcss-loader",
        ],
      },
      {
        test: /\.module\.css$/,
        use: [
          "style-loader",
          {
            loader: "css-loader",
            options: {
              modules: {
                localIdentName: "[hash:base64:5]", // Rút ngắn class names
                exportLocalsConvention: "camelCase",
              },
              importLoaders: 1,
              sourceMap: process.env.NODE_ENV === "development",
            },
          },
          "postcss-loader",
        ],
      },
    ],
  },

  plugins: [
    // Load environment variables từ .env files
    new Dotenv({
      path: path.resolve(__dirname, "../../.env"), // chỉ load .env
      systemvars: false, // ❌ không load từ system env
      silent: true, // không in warning nếu thiếu biến
      defaults: false, // ❌ không load .env.example
    }),

    // Loại bỏ các module không sử dụng
    new webpack.IgnorePlugin({
      resourceRegExp: /^\.\/locale$/,
      contextRegExp: /moment$/,
    }),
  ],

  optimization: {
    minimize: process.env.NODE_ENV === "production",
    sideEffects: false,
    usedExports: true,
    providedExports: true,
    // Tree shaking tối ưu
    innerGraph: true,
    // Module concatenation để giảm wrapper overhead
    concatenateModules: process.env.NODE_ENV === "production",

    // Minifiers tối ưu
    minimizer: [
      new TerserPlugin({
        terserOptions: {
          compress: {
            drop_console: false, // Giữ lại console.log
            drop_debugger: true, // Loại bỏ debugger
            pure_funcs: ["console.debug"], // Loại bỏ các function cụ thể
            passes: 2, // Chạy nhiều lần để tối ưu tốt hơn
            unsafe: true, // Tối ưu aggressive hơn
            unsafe_comps: true,
            unsafe_math: true,
            unsafe_proto: true,
            dead_code: true,
            conditionals: true,
            evaluate: true,
            booleans: true,
            loops: true,
            unused: true,
            hoist_funs: true,
            keep_fargs: false,
            hoist_vars: true,
            if_return: true,
            join_vars: true,
            side_effects: false,
          },
          mangle: {
            safari10: true, // Tương thích Safari 10
            properties: {
              regex: /^_/, // Mangle private properties
            },
          },
          format: {
            comments: false, // Loại bỏ comments
            ascii_only: true, // Chỉ sử dụng ASCII
          },
        },
        extractComments: false, // Không tạo file LICENSE riêng
        parallel: true, // Sử dụng multi-threading
      }),
      new CssMinimizerPlugin({
        minimizerOptions: {
          preset: [
            "default",
            {
              discardComments: { removeAll: true }, // Loại bỏ tất cả comments
              normalizeWhitespace: true,
              mergeLonghand: true,
              mergeRules: true,
              discardDuplicates: true,
              discardEmpty: true,
              minifyFontValues: true,
              minifyParams: true,
              minifySelectors: true,
            },
          ],
        },
      }),
    ],

    // Tắt chunk splitting để tạo single bundle
    splitChunks: {
      chunks: "async", // Chỉ split async chunks
      cacheGroups: {
        default: false,
        vendors: false,
      },
    },
  },

  externals: {
    // Đã loại bỏ React dependencies
  },

  performance: {
    maxEntrypointSize: 200000, // 200KB - giảm từ 500KB
    maxAssetSize: 200000,
    hints: "warning", // Hiển thị warning nếu vượt quá
  },

  // Tối ưu cho production
  devtool: process.env.NODE_ENV === "development" ? "eval-source-map" : false,
};
