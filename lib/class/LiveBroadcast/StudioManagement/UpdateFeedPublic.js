const Base = require('../../Base');

/**
 * 微信小程序直播 - 官方收录管理
 * @public {function} updateFeedPublic - 官方收录管理
 */
class UpdateFeedPublic extends Base {
	constructor() {
		super();
	}

	/**
	 * 官方收录管理
	 * @description 设置直播间是否官方收录。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/livebroadcast/studio-management/updateFeedPublic.html
	 * @param {Object} params - 参数对象
	 * @param {number} params.roomId - 直播间ID
	 * @param {number} params.isFeedsPublic - 是否官方收录，1：开启，0：关闭
	 * @returns {Promise<Object>} 操作结果
	 */
	async updateFeedPublic(params) {
		if (!params) throw new Error('params不能为空');
		if (!params.roomId) throw new Error('params.roomId不能为空');
		if (params.isFeedsPublic === undefined) throw new Error('params.isFeedsPublic不能为空');

		const url = 'https://api.weixin.qq.com/wxaapi/broadcast/room/updatefeedpublic';
		return await this.curl(url, 'POST', params);
	}
}

module.exports = UpdateFeedPublic;

