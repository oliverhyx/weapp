const Base = require('../Base');

/**
 * 微信小程序URL Link相关功能
 * @public {function} queryUrlLink - 查询加密URLLink
 */
class QueryUrlLink extends Base {
	constructor() {
		super();
	}

	/**
	 * 查询加密URLLink
	 * @description 查询小程序 URL Link，及长期有效 quota。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/qrcode-link/url-link/queryUrlLink.html
	 * @param {string} url_link - 小程序 URL Link
	 * @returns {Promise<Object>} 包含URL Link信息的对象
	 * 返回说明：
	 * - 成功时返回：
	 *   {
	 *     "errcode": 0,
	 *     "errmsg": "ok",
	 *     "url_link_info": {
	 *       "appid": "wx1234567890abcdef",
	 *       "path": "pages/index/index",
	 *       "query": "id=123",
	 *       "create_time": 1234567890,
	 *       "expire_time": 1234567890,
	 *       "env_version": "release"
	 *     },
	 *     "url_link_quota": {
	 *       "long_time_used": 100,
	 *       "long_time_limit": 100000
	 *     }
	 *   }
	 * - 失败时返回示例：
	 *   {
	 *     "errcode": 40001,
	 *     "errmsg": "invalid access_token"
	 *   }
	 * 
	 * 注意事项：
	 * 1. 只能查询通过本接口生成的 URL Link
	 * 2. url_link_quota 返回长期有效 quota 的使用情况
	 * 
	 * @throws {Error} 当必填参数缺失或参数格式错误时抛出错误
	 * @example
	 * // 使用示例
	 * const urlLink = new QRCodeLink.QueryUrlLink();
	 * try {
	 *   const result = await urlLink.queryUrlLink('https://wxaurl.cn/xxxxx');
	 *   if (result.errcode === 0) {
	 *     console.log('URL Link信息:', result.url_link_info);
	 *     console.log('quota信息:', result.url_link_quota);
	 *   } else {
	 *     console.log('查询失败:', result.errmsg);
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 */
	async queryUrlLink(url_link) {
		// 参数验证
		if (!url_link) {
			throw new Error('url_link不能为空');
		}

		if (typeof url_link !== 'string') {
			throw new Error('url_link必须是字符串');
		}

		// 构建请求URL
		const url = 'https://api.weixin.qq.com/wxa/query_urllink';

		// 构建请求参数
		const params = {
			url_link: url_link
		};

		// 发送请求，使用Base的curl方法自动处理access_token
		const result = await this.curl(url, 'POST', params);

		return result;
	}
}

module.exports = QueryUrlLink;

