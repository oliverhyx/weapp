const Base = require('../../Base');

/**
 * 微信小程序直播 - 修改直播间小助手
 * @public {function} modifyAssistant - 修改直播间小助手
 */
class ModifyAssistant extends Base {
	constructor() {
		super();
	}

	/**
	 * 修改直播间小助手
	 * @description 修改直播间小助手信息。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/livebroadcast/studio-management/modifyAssistant.html
	 * @param {Object} params - 参数对象
	 * @param {number} params.roomId - 直播间ID
	 * @param {string} params.username - 小助手微信号
	 * @param {string} [params.nickname] - 小助手昵称
	 * @returns {Promise<Object>} 修改结果
	 */
	async modifyAssistant(params) {
		if (!params) throw new Error('params不能为空');
		if (!params.roomId) throw new Error('params.roomId不能为空');
		if (!params.username) throw new Error('params.username不能为空');

		const url = 'https://api.weixin.qq.com/wxaapi/broadcast/room/modifyassistant';
		return await this.curl(url, 'POST', params);
	}
}

module.exports = ModifyAssistant;

