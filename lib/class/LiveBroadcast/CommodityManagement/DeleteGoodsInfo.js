const Base = require('../../Base');

/**
 * 微信小程序直播 - 删除商品
 * @public {function} deleteGoodsInfo - 删除商品
 */
class DeleteGoodsInfo extends Base {
	constructor() {
		super();
	}

	/**
	 * 删除商品
	 * @description 删除商品信息。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/livebroadcast/commodity-management/deleteGoodsInfo.html
	 * @param {Object} params - 商品参数对象
	 * @param {number} params.goodsId - 商品ID
	 * @returns {Promise<Object>} 包含删除结果的对象
	 * @throws {Error} 当必填参数缺失时抛出错误
	 * @example
	 * // 使用示例
	 * const commodity = new LiveBroadcast.CommodityManagement.DeleteGoodsInfo();
	 * try {
	 *   const result = await commodity.deleteGoodsInfo({
	 *     goodsId: 123456
	 *   });
	 *   if (result.errcode === 0) {
	 *     console.log('删除成功');
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 */
	async deleteGoodsInfo(params) {
		if (!params) throw new Error('params不能为空');
		if (!params.goodsId) throw new Error('params.goodsId不能为空');

		const url = 'https://api.weixin.qq.com/wxaapi/broadcast/goods/delete';
		return await this.curl(url, 'POST', params);
	}
}

module.exports = DeleteGoodsInfo;

