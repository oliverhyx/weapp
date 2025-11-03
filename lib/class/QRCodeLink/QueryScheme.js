const Base = require('../Base');

/**
 * 微信小程序Scheme相关功能
 * @public {function} queryScheme - 查询scheme码
 */
class QueryScheme extends Base {
	constructor() {
		super();
	}

	/**
	 * 查询scheme码
	 * @description 查询小程序 scheme 码，及长期有效 quota。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/qrcode-link/url-scheme/queryScheme.html
	 * @param {string} scheme - 小程序 scheme 码
	 * @returns {Promise<Object>} 包含scheme码信息的对象
	 * 返回说明：
	 * - 成功时返回：
	 *   {
	 *     "errcode": 0,
	 *     "errmsg": "ok",
	 *     "scheme_info": {
	 *       "appid": "wx1234567890abcdef",
	 *       "path": "pages/index/index",
	 *       "query": "id=123",
	 *       "create_time": 1234567890,
	 *       "expire_time": 1234567890,
	 *       "env_version": "release"
	 *     },
	 *     "scheme_quota": {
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
	 * 1. 只能查询通过本接口生成的 scheme 码
	 * 2. scheme_quota 返回长期有效 quota 的使用情况
	 * 
	 * @throws {Error} 当必填参数缺失或参数格式错误时抛出错误
	 * @example
	 * // 使用示例
	 * const scheme = new QRCodeLink.QueryScheme();
	 * try {
	 *   const result = await scheme.queryScheme('weixin://dl/business/?t=xxxxx');
	 *   if (result.errcode === 0) {
	 *     console.log('scheme信息:', result.scheme_info);
	 *     console.log('quota信息:', result.scheme_quota);
	 *   } else {
	 *     console.log('查询失败:', result.errmsg);
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 */
	async queryScheme(scheme) {
		// 参数验证
		if (!scheme) {
			throw new Error('scheme不能为空');
		}

		if (typeof scheme !== 'string') {
			throw new Error('scheme必须是字符串');
		}

		// 构建请求URL
		const url = 'https://api.weixin.qq.com/wxa/queryscheme';

		// 构建请求参数
		const params = {
			scheme: scheme
		};

		// 发送请求，使用Base的curl方法自动处理access_token
		const result = await this.curl(url, 'POST', params);

		return result;
	}
}

module.exports = QueryScheme;

