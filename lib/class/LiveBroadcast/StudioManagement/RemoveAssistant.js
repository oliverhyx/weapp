const Base = require('../../Base');

/**
 * 微信小程序直播 - 删除直播间小助手
 * @public {function} removeAssistant - 删除直播间小助手
 */
class RemoveAssistant extends Base {
	constructor() {
		super();
	}

	/**
	 * 删除直播间小助手
	 * @description 删除直播间小助手。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/livebroadcast/studio-management/removeAssistant.html
	 * @param {Object} params - 参数对象
	 * @param {number} params.roomId - 直播间ID
	 * @param {string} params.username - 小助手微信号
	 * @returns {Promise<Object>} 删除结果
	 */
	async removeAssistant(params) {
		if (!params) throw new Error('params不能为空');
		if (!params.roomId) throw new Error('params.roomId不能为空');
		if (!params.username) throw new Error('params.username不能为空');

		const url = 'https://api.weixin.qq.com/wxaapi/broadcast/room/removeassistant';
		return await this.curl(url, 'POST', params);
	}
}

module.exports = RemoveAssistant;

