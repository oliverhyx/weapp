const Base = require('../../Base');

/**
 * 微信小程序直播 - 上下架商品
 * @public {function} saleGoods - 上下架商品
 */
class SaleGoods extends Base {
	constructor() {
		super();
	}

	/**
	 * 上下架商品
	 * @description 上下架直播间商品。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/livebroadcast/studio-management/SaleGoods.html
	 * @param {Object} params - 参数对象
	 * @param {number} params.roomId - 直播间ID
	 * @param {number} params.goodsId - 商品ID
	 * @param {number} params.onSale - 是否上架，1：上架，0：下架
	 * @returns {Promise<Object>} 操作结果
	 */
	async saleGoods(params) {
		if (!params) throw new Error('params不能为空');
		if (!params.roomId) throw new Error('params.roomId不能为空');
		if (!params.goodsId) throw new Error('params.goodsId不能为空');
		if (params.onSale === undefined) throw new Error('params.onSale不能为空');

		const url = 'https://api.weixin.qq.com/wxaapi/broadcast/goods/onsale';
		return await this.curl(url, 'POST', params);
	}
}

module.exports = SaleGoods;

