# Aim:
* To do web automation on [The Internet App](https://the-internet.herokuapp.com/login)
* Login page is only going to be considered

# Prerequisites:
* Install `nvm` with the following command. `curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash`. See https://github.com/nvm-sh/nvm?tab=readme-ov-file#installing-and-updating
* git

# Steps:
* Create a folder `playwright-practice`. `mkdir playwright-practice`
* Go to that folder. `cd playwright-practice`
* Create `.nvmrc` file with the Node LTS (find it in node website). `echo 'v22' > .nvmrc`
* Do `nvm install`. 
* `npm init -y`
* `git init`
* Put the first commit.
* Install required packages (browser installation will be very slow). `npm install --save-dev typescript @playwright/test @cucumber/cucumber ts-node cucumber-html-reporter`
* Add `node_modules` and other folders to `.gitignore` file. `echo -e 'node_modules/\n.idea/\ntraces/\nreports/' > .gitignore`
* Commit again.
* Init typescript. `npx tsc --init`. In `tsconfig.json` set the following

```
{
  "compilerOptions": {
    "target": "es2020",
    "module": "commonjs",
    "moduleResolution": "node",
    "esModuleInterop": true,
    "forceConsistentCasingInFileNames": true,
    "strict": true,
    "skipLibCheck": true
  }
}
```
* Create the below folder structure. 

```
playwright-practice/
├── features/
│   └── login.feature
├── src/
│   ├── pages/
│   │   └── LoginPage.ts
│   └── steps/
│       └── loginSteps.ts
├── cucumber.js
├── package.json
└── tsconfig.json
```

```
mkdir -p features src/pages src/steps && \
touch features/login.feature \
      src/pages/LoginPage.ts \
      src/steps/loginSteps.ts \
      cucumber.js
```

```
.
├── cucumber.js
├── features
│    └── login.feature
├── package.json
├── package-lock.json
├── src
│    ├── pages
│    │   └── LoginPage.ts
│    └── steps
│        └── loginSteps.ts
└── tsconfig.json
```
* add this to `cucumber.js`
```
module.exports = {
  default: {
    requireModule: ['ts-node/register'],
    require: ['src/steps/**/*.ts', 'src/model/**/*.ts'],    
    paths: ['features/**/*.feature'],
  },
};
```
* Set `test` in `scripts` as following in `package.json` file
```
"scripts": {
"test": "cucumber-js"
}
```
* check if `npm test` compiles.
```
> playwright-bdd@1.0.0 test
> cucumber-js


0 scenarios
0 steps
0m00.000s (executing steps: 0m00.000s)
```
* Install browser. `npm install --save-dev --verbose @playwright/browser-chromium`
* Add login.feature
* Add constants
* Add Page
* Add world
* Add steps
* For tracing `npx playwright show-trace traces/filename.zip`
* For reports, create `report-generator.js`
```
const reporter = require('cucumber-html-reporter');

const options = {
    theme: 'bootstrap',
    jsonFile: 'reports/cucumber-report.json',
    output: 'reports/cucumber-report.html',
    reportSuiteAsScenarios: true,
    scenarioTimestamp: true,
    launchReport: true,
    metadata: {
        "App Version": "1.0.0",
        "Test Environment": "STAGING",
        "Browser": "Chromium",
        "Platform": "Ubuntu 24.04",
    }
};

reporter.generate(options);
```