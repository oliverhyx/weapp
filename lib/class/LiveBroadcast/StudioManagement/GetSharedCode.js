const Base = require('../../Base');

/**
 * 微信小程序直播 - 获取直播间分享二维码
 * @public {function} getSharedCode - 获取直播间分享二维码
 */
class GetSharedCode extends Base {
	constructor() {
		super();
	}

	/**
	 * 获取直播间分享二维码
	 * @description 获取直播间分享二维码。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/livebroadcast/studio-management/getSharedCode.html
	 * @param {Object} params - 参数对象
	 * @param {number} params.roomId - 直播间ID
	 * @param {string} [params.customParams] - 自定义参数
	 * @returns {Promise<Object>} 包含分享二维码的对象
	 */
	async getSharedCode(params) {
		if (!params) throw new Error('params不能为空');
		if (!params.roomId) throw new Error('params.roomId不能为空');

		const url = 'https://api.weixin.qq.com/wxaapi/broadcast/room/getsharedcode';
		return await this.curl(url, 'POST', params);
	}
}

module.exports = GetSharedCode;

