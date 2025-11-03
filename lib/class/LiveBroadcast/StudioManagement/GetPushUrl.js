const Base = require('../../Base');

/**
 * 微信小程序直播 - 获取直播间推流地址
 * @public {function} getPushUrl - 获取直播间推流地址
 */
class GetPushUrl extends Base {
	constructor() {
		super();
	}

	/**
	 * 获取直播间推流地址
	 * @description 获取直播间推流地址。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/livebroadcast/studio-management/getPushUrl.html
	 * @param {Object} params - 参数对象
	 * @param {number} params.roomId - 直播间ID
	 * @returns {Promise<Object>} 包含推流地址的对象
	 */
	async getPushUrl(params) {
		if (!params) throw new Error('params不能为空');
		if (!params.roomId) throw new Error('params.roomId不能为空');

		const url = 'https://api.weixin.qq.com/wxaapi/broadcast/room/getpushurl';
		return await this.curl(url, 'POST', params);
	}
}

module.exports = GetPushUrl;

