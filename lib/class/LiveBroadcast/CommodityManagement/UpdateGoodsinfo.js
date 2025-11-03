const Base = require('../../Base');

/**
 * 微信小程序直播 - 更新商品
 * @public {function} updateGoodsinfo - 更新商品
 */
class UpdateGoodsinfo extends Base {
	constructor() {
		super();
	}

	/**
	 * 更新商品
	 * @description 更新商品信息。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/livebroadcast/commodity-management/updateGoodsinfo.html
	 * @param {Object} params - 商品参数对象
	 * @param {number} params.goodsId - 商品ID
	 * @param {Object} params.goodsInfo - 商品信息对象
	 * @returns {Promise<Object>} 包含更新结果的对象
	 * @throws {Error} 当必填参数缺失时抛出错误
	 * @example
	 * // 使用示例
	 * const commodity = new LiveBroadcast.CommodityManagement.UpdateGoodsinfo();
	 * try {
	 *   const result = await commodity.updateGoodsinfo({
	 *     goodsId: 123456,
	 *     goodsInfo: {
	 *       name: "商品名称",
	 *       priceType: 1,
	 *       price: 99.00
	 *     }
	 *   });
	 *   if (result.errcode === 0) {
	 *     console.log('更新成功');
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 */
	async updateGoodsinfo(params) {
		if (!params) throw new Error('params不能为空');
		if (!params.goodsId) throw new Error('params.goodsId不能为空');
		if (!params.goodsInfo) throw new Error('params.goodsInfo不能为空');

		const url = 'https://api.weixin.qq.com/wxaapi/broadcast/goods/update';
		return await this.curl(url, 'POST', params);
	}
}

module.exports = UpdateGoodsinfo;

