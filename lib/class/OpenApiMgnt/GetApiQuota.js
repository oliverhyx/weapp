const Base = require('../Base');

/**
 * 微信小程序OpenAPI管理 - 查询API调用额度
 * @public {function} getApiQuota - 查询API调用额度
 */
class GetApiQuota extends Base {
	constructor() {
		super();
	}

	/**
	 * 查询API调用额度
	 * @description 查询指定API的调用额度。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/openApi-mgnt/getApiQuota.html
	 * @param {Object} params - 参数对象
	 * @param {string} params.cgi_path - API的请求地址，例如"/cgi-bin/message/custom/send"
	 * @returns {Promise<Object>} 包含调用额度的对象
	 * 返回说明：
	 * - 成功时返回：
	 *   {
	 *     "errcode": 0,
	 *     "errmsg": "ok",
	 *     "quota": {
	 *       "daily_limit": 10000,
	 *       "used": 1024,
	 *       "remain": 8976
	 *     }
	 *   }
	 * 
	 * 注意事项：
	 * 1. 接口调用需要使用 access_token
	 * 2. cgi_path需要是完整的API路径
	 * 
	 * @throws {Error} 当必填参数缺失或参数格式错误时抛出错误
	 * @example
	 * // 使用示例
	 * const openApiMgnt = new OpenApiMgnt.GetApiQuota();
	 * try {
	 *   const result = await openApiMgnt.getApiQuota({
	 *     cgi_path: "/cgi-bin/message/custom/send"
	 *   });
	 *   if (result.errcode === 0) {
	 *     console.log('每日限额:', result.quota.daily_limit);
	 *     console.log('已使用:', result.quota.used);
	 *     console.log('剩余:', result.quota.remain);
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 */
	async getApiQuota(params) {
		// 参数验证
		if (!params) {
			throw new Error('params不能为空');
		}

		if (typeof params !== 'object' || Array.isArray(params)) {
			throw new Error('params必须是对象');
		}

		if (!params.cgi_path) {
			throw new Error('params.cgi_path不能为空');
		}

		if (typeof params.cgi_path !== 'string') {
			throw new Error('params.cgi_path必须是字符串');
		}

		// 构建请求URL
		const url = 'https://api.weixin.qq.com/cgi-bin/openapi/quota/get';

		// 发送请求，使用Base的curl方法自动处理access_token
		const result = await this.curl(url, 'POST', params);

		return result;
	}
}

module.exports = GetApiQuota;

