const Base = require('../../Base');

/**
 * 微信小程序直播 - 发送直播开始事件
 * @public {function} pushMessage - 发送直播开始事件
 */
class PushMessage extends Base {
	constructor() {
		super();
	}

	/**
	 * 发送直播开始事件
	 * @description 向订阅用户发送直播开始的事件通知。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/livebroadcast/subscribe-management/pushMessage.html
	 * @param {Object} params - 推送参数对象
	 * @param {number} params.roomId - 直播间ID
	 * @returns {Promise<Object>} 包含推送结果的对象
	 * @throws {Error} 当必填参数缺失时抛出错误
	 * @example
	 * // 使用示例
	 * const subscribe = new LiveBroadcast.SubscribeManagement.PushMessage();
	 * try {
	 *   const result = await subscribe.pushMessage({
	 *     roomId: 123456
	 *   });
	 *   if (result.errcode === 0) {
	 *     console.log('推送成功');
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 */
	async pushMessage(params) {
		if (!params) throw new Error('params不能为空');
		if (!params.roomId) throw new Error('params.roomId不能为空');

		const url = 'https://api.weixin.qq.com/wxaapi/broadcast/subscribe/pushmessage';
		return await this.curl(url, 'POST', params);
	}
}

module.exports = PushMessage;

