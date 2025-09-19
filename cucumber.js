module.exports = {
    default: {
        requireModule: ['ts-node/register'],
        require: ['src/steps/**/*.ts', 'src/model/**/*.ts', 'src/support/**/*.ts'],
        paths: ['features/**/*.feature'],
        format: [
            'progress-bar',
            'json:reports/cucumber-report.json'
        ]
    },
};