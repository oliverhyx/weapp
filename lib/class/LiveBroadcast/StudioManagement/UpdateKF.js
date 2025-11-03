const Base = require('../../Base');

/**
 * 微信小程序直播 - 客服功能管理
 * @public {function} updateKF - 客服功能管理
 */
class UpdateKF extends Base {
	constructor() {
		super();
	}

	/**
	 * 客服功能管理
	 * @description 设置直播间客服功能开关。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/livebroadcast/studio-management/updateKF.html
	 * @param {Object} params - 参数对象
	 * @param {number} params.roomId - 直播间ID
	 * @param {number} params.closeKf - 是否关闭客服，1：关闭，0：开启
	 * @returns {Promise<Object>} 操作结果
	 */
	async updateKF(params) {
		if (!params) throw new Error('params不能为空');
		if (!params.roomId) throw new Error('params.roomId不能为空');
		if (params.closeKf === undefined) throw new Error('params.closeKf不能为空');

		const url = 'https://api.weixin.qq.com/wxaapi/broadcast/room/updatekf';
		return await this.curl(url, 'POST', params);
	}
}

module.exports = UpdateKF;

