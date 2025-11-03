const Base = require('../../Base');

/**
 * 微信小程序直播 - 添加并提审商品
 * @public {function} addGoods - 添加并提审商品
 */
class AddGoods extends Base {
	constructor() {
		super();
	}

	/**
	 * 添加并提审商品
	 * @description 添加商品到直播间并提交审核。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/livebroadcast/commodity-management/addGoods.html
	 * @param {Object} params - 商品参数对象
	 * @param {Array<Object>} params.goodsInfo - 商品信息数组
	 * @returns {Promise<Object>} 包含商品ID的对象
	 */
	async addGoods(params) {
		if (!params) throw new Error('params不能为空');
		if (!Array.isArray(params.goodsInfo)) throw new Error('params.goodsInfo必须是数组');

		const url = 'https://api.weixin.qq.com/wxaapi/broadcast/goods/add';
		return await this.curl(url, 'POST', params);
	}
}

module.exports = AddGoods;

