const Base = require('../../Base');

/**
 * 微信小程序直播 - 下载商品讲解视频
 * @public {function} downloadGoodsVideo - 下载商品讲解视频
 */
class DownloadGoodsVideo extends Base {
	constructor() {
		super();
	}

	/**
	 * 下载商品讲解视频
	 * @description 下载商品讲解视频。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/livebroadcast/studio-management/downloadGoodsVideo.html
	 * @param {Object} params - 参数对象
	 * @param {number} params.roomId - 直播间ID
	 * @param {number} params.goodsId - 商品ID
	 * @returns {Promise<Object>} 包含视频下载地址的对象
	 */
	async downloadGoodsVideo(params) {
		if (!params) throw new Error('params不能为空');
		if (!params.roomId) throw new Error('params.roomId不能为空');
		if (!params.goodsId) throw new Error('params.goodsId不能为空');

		const url = 'https://api.weixin.qq.com/wxaapi/broadcast/goods/getVideo';
		return await this.curl(url, 'POST', params);
	}
}

module.exports = DownloadGoodsVideo;

