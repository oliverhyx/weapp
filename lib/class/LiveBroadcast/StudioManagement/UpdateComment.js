const Base = require('../../Base');

/**
 * 微信小程序直播 - 禁言管理
 * @public {function} updateComment - 禁言管理
 */
class UpdateComment extends Base {
	constructor() {
		super();
	}

	/**
	 * 禁言管理
	 * @description 设置直播间禁言状态。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/livebroadcast/studio-management/updateComment.html
	 * @param {Object} params - 参数对象
	 * @param {number} params.roomId - 直播间ID
	 * @param {number} params.banComment - 是否禁言，1：禁言，0：取消禁言
	 * @returns {Promise<Object>} 操作结果
	 */
	async updateComment(params) {
		if (!params) throw new Error('params不能为空');
		if (!params.roomId) throw new Error('params.roomId不能为空');
		if (params.banComment === undefined) throw new Error('params.banComment不能为空');

		const url = 'https://api.weixin.qq.com/wxaapi/broadcast/room/updatecomment';
		return await this.curl(url, 'POST', params);
	}
}

module.exports = UpdateComment;

