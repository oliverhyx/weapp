const Base = require('../../Base');

/**
 * 微信小程序直播 - 直播间商品排序
 * @public {function} sortGoods - 直播间商品排序
 */
class SortGoods extends Base {
	constructor() {
		super();
	}

	/**
	 * 直播间商品排序
	 * @description 对直播间商品进行排序。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/livebroadcast/studio-management/sortGoods.html
	 * @param {Object} params - 参数对象
	 * @param {number} params.roomId - 直播间ID
	 * @param {Array<number>} params.goodsIds - 商品ID数组，按顺序排列
	 * @returns {Promise<Object>} 排序结果
	 */
	async sortGoods(params) {
		if (!params) throw new Error('params不能为空');
		if (!params.roomId) throw new Error('params.roomId不能为空');
		if (!Array.isArray(params.goodsIds)) throw new Error('params.goodsIds必须是数组');

		const url = 'https://api.weixin.qq.com/wxaapi/broadcast/goods/sort';
		return await this.curl(url, 'POST', params);
	}
}

module.exports = SortGoods;

