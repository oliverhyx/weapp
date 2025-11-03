const Base = require('../../Base');

/**
 * 微信小程序直播 - 删除直播间
 * @public {function} deleteRoom - 删除直播间
 */
class DeleteRoom extends Base {
	constructor() {
		super();
	}

	/**
	 * 删除直播间
	 * @description 删除直播间。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/livebroadcast/studio-management/deleteRoom.html
	 * @param {Object} params - 参数对象
	 * @param {number} params.id - 直播间ID
	 * @returns {Promise<Object>} 删除结果
	 */
	async deleteRoom(params) {
		if (!params) throw new Error('params不能为空');
		if (params.id === undefined) throw new Error('params.id不能为空');

		const url = 'https://api.weixin.qq.com/wxaapi/broadcast/room/deleteroom';
		return await this.curl(url, 'POST', params);
	}
}

module.exports = DeleteRoom;

