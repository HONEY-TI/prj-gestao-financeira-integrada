// Karma configuration file, see link for more information
// https://karma-runner.github.io/1.0/config/configuration-file.html

const { Glob } = require('glob');
const { statSync } = require('node:fs');

// Karma 6 expects synchronous Glob metadata removed by the workspace's glob v13 override.
if (!Object.getOwnPropertyDescriptor(Glob.prototype, 'found')) {
  Object.defineProperty(Glob.prototype, 'found', {
    get() {
      return this.walkSync();
    },
  });
}

if (!Object.getOwnPropertyDescriptor(Glob.prototype, 'statCache')) {
  Object.defineProperty(Glob.prototype, 'statCache', {
    get() {
      return Object.fromEntries(this.walkSync().map((path) => [path, statSync(path)]));
    },
  });
}

module.exports = function (config) {
  const selectedBrowser = process.env.BROWSER || 'Chrome';

  config.set({
    basePath: '',
    frameworks: ['jasmine', '@angular-devkit/build-angular'],
    plugins: [
      require('karma-jasmine'),
      require('karma-chrome-launcher'),
      require('karma-jasmine-html-reporter'),
      require('karma-coverage'),
      require('@angular-devkit/build-angular/plugins/karma')
    ],
    client: {
      jasmine: {
        // you can add configuration options for Jasmine here
        // the possible options are listed at https://jasmine.github.io/api/edge/Configuration.html
        // for example, you can disable the random execution with `random: false`
        // or set a specific seed with `seed: 4321`
      },
      clearContext: false // leave Jasmine Spec Runner output visible in browser
    },
    jasmineHtmlReporter: {
      suppressAll: true // removes the duplicated traces
    },
    coverageReporter: {
      dir: require('path').join(__dirname, './coverage'),
      subdir: '.',
      reporters: [{
          type: 'lcov'
        },
        {
          type: 'clover'
        },
        {
          type: 'json'
        },
        {
          type: 'text-summary'
        }
      ]
    },
    reporters: ['progress', 'kjhtml', 'coverage'],
    port: 9876,
    colors: true,
    logLevel: config.LOG_INFO,
    autoWatch: true,
    browsers: [selectedBrowser],
    debugger: {
      ChromeDebugging: {
        base: 'Chrome',
        protocol: 'inspector',
        host: 'localhost',
        port: 9876
      }
    },
    singleRun: false,
    restartOnFileChange: true
  });
};
