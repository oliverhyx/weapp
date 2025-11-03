const Base = require('../../Base');

/**
 * 微信小程序直播 - 推送商品
 * @public {function} pushGoods - 推送商品
 */
class PushGoods extends Base {
	constructor() {
		super();
	}

	/**
	 * 推送商品
	 * @description 推送商品到直播间。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/livebroadcast/studio-management/pushGoods.html
	 * @param {Object} params - 参数对象
	 * @param {number} params.roomId - 直播间ID
	 * @param {number} params.goodsId - 商品ID
	 * @returns {Promise<Object>} 推送结果
	 */
	async pushGoods(params) {
		if (!params) throw new Error('params不能为空');
		if (!params.roomId) throw new Error('params.roomId不能为空');
		if (!params.goodsId) throw new Error('params.goodsId不能为空');

		const url = 'https://api.weixin.qq.com/wxaapi/broadcast/goods/push';
		return await this.curl(url, 'POST', params);
	}
}

module.exports = PushGoods;

