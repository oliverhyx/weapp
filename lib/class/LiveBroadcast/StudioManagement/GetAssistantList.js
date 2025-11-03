const Base = require('../../Base');

/**
 * 微信小程序直播 - 查询直播间小助手
 * @public {function} getAssistantList - 查询直播间小助手
 */
class GetAssistantList extends Base {
	constructor() {
		super();
	}

	/**
	 * 查询直播间小助手
	 * @description 查询直播间小助手列表。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/livebroadcast/studio-management/getAssistantList.html
	 * @param {Object} params - 参数对象
	 * @param {number} params.roomId - 直播间ID
	 * @returns {Promise<Object>} 包含小助手列表的对象
	 */
	async getAssistantList(params) {
		if (!params) throw new Error('params不能为空');
		if (!params.roomId) throw new Error('params.roomId不能为空');

		const url = 'https://api.weixin.qq.com/wxaapi/broadcast/room/getassistantlist';
		return await this.curl(url, 'POST', params);
	}
}

module.exports = GetAssistantList;

