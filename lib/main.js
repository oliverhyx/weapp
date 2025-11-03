//#region import
const {
  setConfig,
  resetConfig,
  getConfig,
} = require('./config');
const Base = require('./class/Base');
const Auth = require('./class/Auth');
//#endregion

module.exports = {
  Base,
  setConfig,
  resetConfig,
  getConfig,
  Auth,
};

