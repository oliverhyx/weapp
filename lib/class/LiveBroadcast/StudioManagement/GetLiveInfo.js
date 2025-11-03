const Base = require('../../Base');

/**
 * 微信小程序直播 - 获取直播间列表和回放
 * @public {function} getLiveInfo - 获取直播间列表和回放
 */
class GetLiveInfo extends Base {
	constructor() {
		super();
	}

	/**
	 * 获取直播间列表和回放
	 * @description 获取直播间列表和回放。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/livebroadcast/studio-management/getLiveInfo.html
	 * @param {Object} params - 参数对象
	 * @param {number} [params.start=0] - 起始偏移量，默认0
	 * @param {number} [params.limit=10] - 拉取条数，默认10，最大100
	 * @returns {Promise<Object>} 包含直播间列表的对象
	 */
	async getLiveInfo(params = {}) {
		const url = 'https://api.weixin.qq.com/wxa/business/getliveinfo';
		const requestParams = {
			start: params.start || 0,
			limit: params.limit || 10
		};
		return await this.curl(url, 'POST', requestParams);
	}
}

module.exports = GetLiveInfo;

