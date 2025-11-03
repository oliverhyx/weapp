const Base = require('../../Base');

/**
 * 微信小程序直播 - 获取主播副号
 * @public {function} getSubAnchor - 获取主播副号
 */
class GetSubAnchor extends Base {
	constructor() {
		super();
	}

	/**
	 * 获取主播副号
	 * @description 获取直播间主播副号列表。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/livebroadcast/studio-management/getSubAnchor.html
	 * @param {Object} params - 参数对象
	 * @param {number} params.roomId - 直播间ID
	 * @returns {Promise<Object>} 包含主播副号列表的对象
	 */
	async getSubAnchor(params) {
		if (!params) throw new Error('params不能为空');
		if (!params.roomId) throw new Error('params.roomId不能为空');

		const url = 'https://api.weixin.qq.com/wxaapi/broadcast/room/getsubanchor';
		return await this.curl(url, 'POST', params);
	}
}

module.exports = GetSubAnchor;

