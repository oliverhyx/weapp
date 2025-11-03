const Base = require('../../Base');

/**
 * 微信小程序直播 - 创建直播间
 * @public {function} createRoom - 创建直播间
 */
class CreateRoom extends Base {
	constructor() {
		super();
	}

	/**
	 * 创建直播间
	 * @description 创建直播间。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/livebroadcast/studio-management/createRoom.html
	 * @param {Object} params - 直播间参数对象
	 * @param {string} params.name - 直播间名称
	 * @param {string} params.coverImg - 直播间封面图，填入mediaID（mediaID获取参考新增临时素材）
	 * @param {number} params.startTime - 直播间开始时间，时间戳
	 * @param {number} params.endTime - 直播间结束时间，时间戳
	 * @param {string} params.anchorName - 主播昵称
	 * @param {string} params.anchorWechat - 主播微信号
	 * @param {string} [params.shareImg] - 分享图，填入mediaID
	 * @param {string} [params.feedsImg] - 直播间背景图，填入mediaID
	 * @param {number} [params.isFeedsPublic] - 是否开启官方收录，1 开启，0 关闭
	 * @param {number} [params.type] - 直播间类型，1：推流，0：手机直播
	 * @param {number} [params.closeLike] - 是否关闭点赞，0：开启，1：关闭
	 * @param {number} [params.closeGoods] - 是否关闭商品货架，0：开启，1：关闭
	 * @param {number} [params.closeComment] - 是否关闭评论，0：开启，1：关闭
	 * @param {number} [params.closeReplay] - 是否关闭回放，0：开启，1：关闭
	 * @param {number} [params.closeShare] - 是否关闭分享，0：开启，1：关闭
	 * @param {number} [params.closeKf] - 是否关闭客服，0：开启，1：关闭
	 * @returns {Promise<Object>} 包含直播间ID的对象
	 * @throws {Error} 当必填参数缺失时抛出错误
	 */
	async createRoom(params) {
		if (!params) throw new Error('params不能为空');
		if (!params.name) throw new Error('params.name不能为空');
		if (!params.coverImg) throw new Error('params.coverImg不能为空');
		if (!params.startTime) throw new Error('params.startTime不能为空');
		if (!params.endTime) throw new Error('params.endTime不能为空');
		if (!params.anchorName) throw new Error('params.anchorName不能为空');
		if (!params.anchorWechat) throw new Error('params.anchorWechat不能为空');

		const url = 'https://api.weixin.qq.com/wxaapi/broadcast/room/create';
		return await this.curl(url, 'POST', params);
	}
}

module.exports = CreateRoom;

