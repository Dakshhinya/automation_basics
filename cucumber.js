module.exports = {
  default: {
    requireModule: ['ts-node/register'],
    require: ['src/steps/**/*.ts', 'src/model/**/*.ts'],    
    paths: ['features/**/*.feature'],
  },
};