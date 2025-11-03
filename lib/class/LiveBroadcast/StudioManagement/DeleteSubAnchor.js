const Base = require('../../Base');

/**
 * 微信小程序直播 - 删除主播副号
 * @public {function} deleteSubAnchor - 删除主播副号
 */
class DeleteSubAnchor extends Base {
	constructor() {
		super();
	}

	/**
	 * 删除主播副号
	 * @description 删除直播间主播副号。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/livebroadcast/studio-management/deleteSubAnchor.html
	 * @param {Object} params - 参数对象
	 * @param {number} params.roomId - 直播间ID
	 * @param {string} params.username - 主播微信号
	 * @returns {Promise<Object>} 删除结果
	 */
	async deleteSubAnchor(params) {
		if (!params) throw new Error('params不能为空');
		if (!params.roomId) throw new Error('params.roomId不能为空');
		if (!params.username) throw new Error('params.username不能为空');

		const url = 'https://api.weixin.qq.com/wxaapi/broadcast/room/deletesubanchor';
		return await this.curl(url, 'POST', params);
	}
}

module.exports = DeleteSubAnchor;

