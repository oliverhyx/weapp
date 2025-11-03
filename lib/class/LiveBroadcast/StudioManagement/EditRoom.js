const Base = require('../../Base');

/**
 * 微信小程序直播 - 编辑直播间
 * @public {function} editRoom - 编辑直播间
 */
class EditRoom extends Base {
	constructor() {
		super();
	}

	/**
	 * 编辑直播间
	 * @description 编辑直播间信息。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/livebroadcast/studio-management/editRoom.html
	 * @param {Object} params - 直播间参数对象
	 * @param {number} params.id - 直播间ID
	 * @param {string} [params.name] - 直播间名称
	 * @param {string} [params.coverImg] - 直播间封面图
	 * @param {number} [params.startTime] - 直播间开始时间
	 * @param {number} [params.endTime] - 直播间结束时间
	 * @param {string} [params.anchorName] - 主播昵称
	 * @param {string} [params.anchorWechat] - 主播微信号
	 * @param {string} [params.shareImg] - 分享图
	 * @param {string} [params.feedsImg] - 直播间背景图
	 * @param {number} [params.isFeedsPublic] - 是否开启官方收录
	 * @param {number} [params.type] - 直播间类型
	 * @param {number} [params.closeLike] - 是否关闭点赞
	 * @param {number} [params.closeGoods] - 是否关闭商品货架
	 * @param {number} [params.closeComment] - 是否关闭评论
	 * @param {number} [params.closeReplay] - 是否关闭回放
	 * @param {number} [params.closeShare] - 是否关闭分享
	 * @param {number} [params.closeKf] - 是否关闭客服
	 * @returns {Promise<Object>} 编辑结果
	 */
	async editRoom(params) {
		if (!params) throw new Error('params不能为空');
		if (params.id === undefined) throw new Error('params.id不能为空');

		const url = 'https://api.weixin.qq.com/wxaapi/broadcast/room/editroom';
		return await this.curl(url, 'POST', params);
	}
}

module.exports = EditRoom;

