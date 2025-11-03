const Base = require('../../Base');

/**
 * 微信小程序直播 - 添加管理直播间小助手
 * @public {function} addveAssistant - 添加管理直播间小助手
 */
class AddveAssistant extends Base {
	constructor() {
		super();
	}

	/**
	 * 添加管理直播间小助手
	 * @description 添加管理直播间小助手。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/livebroadcast/studio-management/addveAssistant.html
	 * @param {Object} params - 参数对象
	 * @param {number} params.roomId - 直播间ID
	 * @param {Array<Object>} params.users - 小助手列表
	 * @param {string} params.users[].username - 小助手微信号
	 * @param {string} [params.users[].nickname] - 小助手昵称
	 * @returns {Promise<Object>} 添加结果
	 */
	async addveAssistant(params) {
		if (!params) throw new Error('params不能为空');
		if (!params.roomId) throw new Error('params.roomId不能为空');
		if (!Array.isArray(params.users)) throw new Error('params.users必须是数组');

		const url = 'https://api.weixin.qq.com/wxaapi/broadcast/room/addassistant';
		return await this.curl(url, 'POST', params);
	}
}

module.exports = AddveAssistant;

