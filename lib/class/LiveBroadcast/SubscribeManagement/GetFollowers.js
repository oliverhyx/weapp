const Base = require('../../Base');

/**
 * 微信小程序直播 - 获取长期订阅用户
 * @public {function} getFollowers - 获取长期订阅用户
 */
class GetFollowers extends Base {
	constructor() {
		super();
	}

	/**
	 * 获取长期订阅用户
	 * @description 获取长期订阅直播间的用户列表。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/livebroadcast/subscribe-management/getFollowers.html
	 * @param {Object} [params] - 查询参数对象
	 * @param {number} [params.roomId] - 直播间ID，不传则获取所有直播间的订阅用户
	 * @param {number} [params.offset] - 偏移量，从0开始
	 * @param {number} [params.limit] - 每页数量，最大100
	 * @returns {Promise<Object>} 包含订阅用户列表的对象
	 * @example
	 * // 使用示例
	 * const subscribe = new LiveBroadcast.SubscribeManagement.GetFollowers();
	 * try {
	 *   const result = await subscribe.getFollowers({
	 *     roomId: 123456,
	 *     offset: 0,
	 *     limit: 20
	 *   });
	 *   if (result.errcode === 0) {
	 *     console.log('订阅用户列表:', result.users);
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 */
	async getFollowers(params = {}) {
		const url = 'https://api.weixin.qq.com/wxaapi/broadcast/subscribe/getfollowers';
		return await this.curl(url, 'POST', params);
	}
}

module.exports = GetFollowers;

