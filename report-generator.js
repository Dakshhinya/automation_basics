
//  Add world
// Add steps
// For tracing `npx playwright show-trace traces/filename.zip`
// For reports, create `report-generator.js`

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
