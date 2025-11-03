const Base = require('../../Base');

/**
 * 微信小程序直播 - 回访功能管理
 * @public {function} updateReplay - 回访功能管理
 */
class UpdateReplay extends Base {
	constructor() {
		super();
	}

	/**
	 * 回访功能管理
	 * @description 设置直播间回访功能开关。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/livebroadcast/studio-management/updateReplay.html
	 * @param {Object} params - 参数对象
	 * @param {number} params.roomId - 直播间ID
	 * @param {number} params.closeReplay - 是否关闭回放，1：关闭，0：开启
	 * @returns {Promise<Object>} 操作结果
	 */
	async updateReplay(params) {
		if (!params) throw new Error('params不能为空');
		if (!params.roomId) throw new Error('params.roomId不能为空');
		if (params.closeReplay === undefined) throw new Error('params.closeReplay不能为空');

		const url = 'https://api.weixin.qq.com/wxaapi/broadcast/room/updatereplay';
		return await this.curl(url, 'POST', params);
	}
}

module.exports = UpdateReplay;

