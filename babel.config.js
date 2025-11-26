module.exports = {
  presets: [
    [
      '@babel/preset-env',
      {
        // Automatically determine target browsers based on browserslist
        useBuiltIns: 'usage',
        corejs: 3,
        modules: false, // Keep ES modules for Webpack tree-shaking
        targets: {
          browsers: [
            '> 0.25%',
            'not dead',
            'not ie 11'
          ]
        }
      }
    ],
    [
      '@babel/preset-typescript',
      {
        isTSX: true,
        allExtensions: true
      }
    ]
  ],
  plugins: [
    // Add any additional Babel plugins here if needed
  ],
  env: {
    development: {
      // Development-specific configuration
      compact: false
    },
    production: {
      // Production-specific configuration
      compact: true
    }
  }
};
