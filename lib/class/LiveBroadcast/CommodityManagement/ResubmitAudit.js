const Base = require('../../Base');

/**
 * 微信小程序直播 - 重新提交商品审核
 * @public {function} resubmitAudit - 重新提交商品审核
 */
class ResubmitAudit extends Base {
	constructor() {
		super();
	}

	/**
	 * 重新提交商品审核
	 * @description 重新提交商品审核，用于审核被拒绝后重新提交。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/livebroadcast/commodity-management/resubmitAudit.html
	 * @param {Object} params - 商品参数对象
	 * @param {number} params.goodsId - 商品ID
	 * @returns {Promise<Object>} 包含审核结果的对象
	 * @throws {Error} 当必填参数缺失时抛出错误
	 * @example
	 * // 使用示例
	 * const commodity = new LiveBroadcast.CommodityManagement.ResubmitAudit();
	 * try {
	 *   const result = await commodity.resubmitAudit({
	 *     goodsId: 123456
	 *   });
	 *   if (result.errcode === 0) {
	 *     console.log('重新提交成功');
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 */
	async resubmitAudit(params) {
		if (!params) throw new Error('params不能为空');
		if (!params.goodsId) throw new Error('params.goodsId不能为空');

		const url = 'https://api.weixin.qq.com/wxaapi/broadcast/goods/resetaudit';
		return await this.curl(url, 'POST', params);
	}
}

module.exports = ResubmitAudit;

