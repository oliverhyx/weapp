const Base = require('../../Base');

/**
 * 微信小程序直播 - 删除直播间商品
 * @public {function} deleteDoods - 删除直播间商品
 */
class DeleteDoods extends Base {
	constructor() {
		super();
	}

	/**
	 * 删除直播间商品
	 * @description 删除直播间商品。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/livebroadcast/studio-management/deleteDoods.html
	 * @param {Object} params - 参数对象
	 * @param {number} params.roomId - 直播间ID
	 * @param {Array<number>} params.goodsIds - 商品ID数组
	 * @returns {Promise<Object>} 删除结果
	 */
	async deleteDoods(params) {
		if (!params) throw new Error('params不能为空');
		if (!params.roomId) throw new Error('params.roomId不能为空');
		if (!Array.isArray(params.goodsIds)) throw new Error('params.goodsIds必须是数组');

		const url = 'https://api.weixin.qq.com/wxaapi/broadcast/goods/deleteInRoom';
		return await this.curl(url, 'POST', params);
	}
}

module.exports = DeleteDoods;

