const Base = require('../../Base');

/**
 * 微信小程序直播 - 修改主播副号
 * @public {function} modifySubAnchor - 修改主播副号
 */
class ModifySubAnchor extends Base {
	constructor() {
		super();
	}

	/**
	 * 修改主播副号
	 * @description 修改直播间主播副号信息。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/livebroadcast/studio-management/modifySubAnchor.html
	 * @param {Object} params - 参数对象
	 * @param {number} params.roomId - 直播间ID
	 * @param {string} params.username - 主播微信号
	 * @returns {Promise<Object>} 修改结果
	 */
	async modifySubAnchor(params) {
		if (!params) throw new Error('params不能为空');
		if (!params.roomId) throw new Error('params.roomId不能为空');
		if (!params.username) throw new Error('params.username不能为空');

		const url = 'https://api.weixin.qq.com/wxaapi/broadcast/room/modifysubanchor';
		return await this.curl(url, 'POST', params);
	}
}

module.exports = ModifySubAnchor;

