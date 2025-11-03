const Base = require('../../Base');

/**
 * 微信小程序直播 - 导入商品
 * @public {function} importGoods - 导入商品
 */
class ImportGoods extends Base {
	constructor() {
		super();
	}

	/**
	 * 导入商品
	 * @description 导入商品到直播间。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/livebroadcast/studio-management/importGoods.html
	 * @param {Object} params - 参数对象
	 * @param {number} params.roomId - 直播间ID
	 * @param {Array<number>} params.ids - 商品ID数组
	 * @returns {Promise<Object>} 导入结果
	 */
	async importGoods(params) {
		if (!params) throw new Error('params不能为空');
		if (!params.roomId) throw new Error('params.roomId不能为空');
		if (!Array.isArray(params.ids)) throw new Error('params.ids必须是数组');

		const url = 'https://api.weixin.qq.com/wxaapi/broadcast/room/addgoods';
		return await this.curl(url, 'POST', params);
	}
}

module.exports = ImportGoods;

