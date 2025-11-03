const Base = require('../../Base');

/**
 * 微信小程序直播 - 获取商品的信息与审核状态
 * @public {function} getGoodsAuditInfo - 获取商品的信息与审核状态
 */
class GetGoodsAuditInfo extends Base {
	constructor() {
		super();
	}

	/**
	 * 获取商品的信息与审核状态
	 * @description 获取商品的信息与审核状态。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/livebroadcast/commodity-management/getGoodsAuditInfo.html
	 * @param {Object} params - 商品参数对象
	 * @param {number} params.goodsId - 商品ID
	 * @returns {Promise<Object>} 包含商品信息和审核状态的对象
	 * @throws {Error} 当必填参数缺失时抛出错误
	 * @example
	 * // 使用示例
	 * const commodity = new LiveBroadcast.CommodityManagement.GetGoodsAuditInfo();
	 * try {
	 *   const result = await commodity.getGoodsAuditInfo({
	 *     goodsId: 123456
	 *   });
	 *   if (result.errcode === 0) {
	 *     console.log('审核状态:', result.auditStatus);
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 */
	async getGoodsAuditInfo(params) {
		if (!params) throw new Error('params不能为空');
		if (!params.goodsId) throw new Error('params.goodsId不能为空');

		const url = 'https://api.weixin.qq.com/wxaapi/broadcast/goods/audit';
		return await this.curl(url, 'POST', params);
	}
}

module.exports = GetGoodsAuditInfo;

