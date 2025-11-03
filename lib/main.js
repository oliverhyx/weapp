//#region import
const {
  setConfig,
  resetConfig,
  getConfig,
} = require('./config');
const Base = require('./class/Base');
const Auth = require('./class/Auth');
const User = require('./class/User');
const QRCodeLink = require('./class/QRCodeLink');
const Security = require('./class/Security');
const Message = require('./class/Message');
const OCR = require('./class/OCR');
const ShoppingOrder = require('./class/ShoppingOrder');
const KfWork = require('./class/KfWork');
const RedPacketCover = require('./class/RedPacketCover');
const OpenApiMgnt = require('./class/OpenApiMgnt');
const LiveBroadcast = require('./class/LiveBroadcast');
//#endregion

module.exports = {
  Base,
  setConfig,
  resetConfig,
  getConfig,
  Auth,
  User,
  QRCodeLink,
  Security,
  Message,
  OCR,
  ShoppingOrder,
  KfWork,
  RedPacketCover,
  OpenApiMgnt,
  LiveBroadcast,
};

