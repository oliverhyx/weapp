const Base = require('../Base');

/**
 * 微信小程序微信红包封面 - 获取微信红包封面
 * @public {function} getRedPacketCoverUrl - 获取微信红包封面
 */
class GetRedPacketCoverUrl extends Base {
	constructor() {
		super();
	}

	/**
	 * 获取微信红包封面
	 * @description 获取微信红包封面的URL，供用户在发送红包时使用。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/red-packet-cover/getRedPacketCoverUrl.html
	 * @param {Object} params - 获取参数对象
	 * @param {string} params.openid - 用户openid
	 * @param {string} [params.send_id] - 红包封面ID（可选）
	 * @returns {Promise<Object>} 包含红包封面URL的对象
	 * 返回说明：
	 * - 成功时返回：
	 *   {
	 *     "errcode": 0,
	 *     "errmsg": "ok",
	 *     "cover_url": "红包封面URL"
	 *   }
	 * 
	 * 注意事项：
	 * 1. 接口调用需要使用 access_token
	 * 2. openid必须是有效的用户openid
	 * 3. send_id为可选参数，如果提供则返回指定封面的URL
	 * 
	 * @throws {Error} 当必填参数缺失或参数格式错误时抛出错误
	 * @example
	 * // 使用示例1：获取默认红包封面
	 * const redPacketCover = new RedPacketCover.GetRedPacketCoverUrl();
	 * try {
	 *   const result = await redPacketCover.getRedPacketCoverUrl({
	 *     openid: "用户openid"
	 *   });
	 *   if (result.errcode === 0) {
	 *     console.log('红包封面URL:', result.cover_url);
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 * 
	 * // 使用示例2：获取指定红包封面
	 * const result = await redPacketCover.getRedPacketCoverUrl({
	 *   openid: "用户openid",
	 *   send_id: "红包封面ID"
	 * });
	 */
	async getRedPacketCoverUrl(params) {
		// 参数验证
		if (!params) {
			throw new Error('params不能为空');
		}

		if (typeof params !== 'object' || Array.isArray(params)) {
			throw new Error('params必须是对象');
		}

		if (!params.openid) {
			throw new Error('params.openid不能为空');
		}

		if (typeof params.openid !== 'string') {
			throw new Error('params.openid必须是字符串');
		}

		// 构建请求URL
		const url = 'https://api.weixin.qq.com/cgi-bin/redpacketcover/get_cover_url';

		// 发送请求，使用Base的curl方法自动处理access_token
		const result = await this.curl(url, 'POST', params);

		return result;
	}
}

module.exports = GetRedPacketCoverUrl;

