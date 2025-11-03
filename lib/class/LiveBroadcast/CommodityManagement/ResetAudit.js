const Base = require('../../Base');

/**
 * 微信小程序直播 - 撤回商品审核
 * @public {function} resetAudit - 撤回商品审核
 */
class ResetAudit extends Base {
	constructor() {
		super();
	}

	/**
	 * 撤回商品审核
	 * @description 撤回已提交的商品审核。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/livebroadcast/commodity-management/resetAudit.html
	 * @param {Object} params - 商品参数对象
	 * @param {number} params.goodsId - 商品ID
	 * @returns {Promise<Object>} 包含撤回结果的对象
	 * @throws {Error} 当必填参数缺失时抛出错误
	 * @example
	 * // 使用示例
	 * const commodity = new LiveBroadcast.CommodityManagement.ResetAudit();
	 * try {
	 *   const result = await commodity.resetAudit({
	 *     goodsId: 123456
	 *   });
	 *   if (result.errcode === 0) {
	 *     console.log('撤回成功');
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 */
	async resetAudit(params) {
		if (!params) throw new Error('params不能为空');
		if (!params.goodsId) throw new Error('params.goodsId不能为空');

		const url = 'https://api.weixin.qq.com/wxaapi/broadcast/goods/resetaudit';
		return await this.curl(url, 'POST', params);
	}
}

module.exports = ResetAudit;

