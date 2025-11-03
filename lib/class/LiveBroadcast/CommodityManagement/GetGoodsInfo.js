const Base = require('../../Base');

/**
 * 微信小程序直播 - 获取商品列表
 * @public {function} getGoodsInfo - 获取商品列表
 */
class GetGoodsInfo extends Base {
	constructor() {
		super();
	}

	/**
	 * 获取商品列表
	 * @description 获取商品列表。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/livebroadcast/commodity-management/getGoodsInfo.html
	 * @param {Object} [params] - 查询参数对象
	 * @param {number} [params.offset] - 偏移量，从0开始
	 * @param {number} [params.limit] - 每页数量，最大100
	 * @param {number} [params.status] - 商品状态，2：未审核，3：审核中，4：审核通过，5：审核拒绝
	 * @returns {Promise<Object>} 包含商品列表的对象
	 * @example
	 * // 使用示例
	 * const commodity = new LiveBroadcast.CommodityManagement.GetGoodsInfo();
	 * try {
	 *   const result = await commodity.getGoodsInfo({
	 *     offset: 0,
	 *     limit: 20
	 *   });
	 *   if (result.errcode === 0) {
	 *     console.log('商品列表:', result.goods);
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 */
	async getGoodsInfo(params = {}) {
		const url = 'https://api.weixin.qq.com/wxaapi/broadcast/goods/getapproved';
		return await this.curl(url, 'POST', params);
	}
}

module.exports = GetGoodsInfo;

