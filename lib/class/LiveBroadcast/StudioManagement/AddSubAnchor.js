const Base = require('../../Base');

/**
 * 微信小程序直播 - 添加主播副号
 * @public {function} addSubAnchor - 添加主播副号
 */
class AddSubAnchor extends Base {
	constructor() {
		super();
	}

	/**
	 * 添加主播副号
	 * @description 添加直播间主播副号。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/livebroadcast/studio-management/addSubAnchor.html
	 * @param {Object} params - 参数对象
	 * @param {number} params.roomId - 直播间ID
	 * @param {string} params.username - 主播微信号
	 * @returns {Promise<Object>} 添加结果
	 */
	async addSubAnchor(params) {
		if (!params) throw new Error('params不能为空');
		if (!params.roomId) throw new Error('params.roomId不能为空');
		if (!params.username) throw new Error('params.username不能为空');

		const url = 'https://api.weixin.qq.com/wxaapi/broadcast/room/addsubanchor';
		return await this.curl(url, 'POST', params);
	}
}

module.exports = AddSubAnchor;

