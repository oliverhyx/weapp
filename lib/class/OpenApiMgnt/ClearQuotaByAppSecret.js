const Base = require('../Base');

/**
 * 微信小程序OpenAPI管理 - 使用AppSecret重置API调用次数
 * @public {function} clearQuotaByAppSecret - 使用AppSecret重置API调用次数
 */
class ClearQuotaByAppSecret extends Base {
	constructor() {
		super();
	}

	/**
	 * 使用AppSecret重置API调用次数
	 * @description 使用AppSecret重置API调用次数，无需access_token。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/openApi-mgnt/clearQuotaByAppSecret.html
	 * @param {Object} params - 参数对象
	 * @param {string} params.appid - 小程序的AppID
	 * @param {string} params.appsecret - 小程序的AppSecret
	 * @returns {Promise<Object>} 包含重置结果的对象
	 * 返回说明：
	 * - 成功时返回：
	 *   {
	 *     "errcode": 0,
	 *     "errmsg": "ok"
	 *   }
	 * 
	 * 注意事项：
	 * 1. 此接口不需要access_token，使用AppSecret进行认证
	 * 2. 每个账号每月共10次清零操作机会
	 * 3. 清零生效一次即用掉一次机会
	 * 
	 * @throws {Error} 当必填参数缺失或参数格式错误时抛出错误
	 * @example
	 * // 使用示例
	 * const openApiMgnt = new OpenApiMgnt.ClearQuotaByAppSecret();
	 * try {
	 *   const result = await openApiMgnt.clearQuotaByAppSecret({
	 *     appid: "wx448f04719cd48f69",
	 *     appsecret: "your_app_secret"
	 *   });
	 *   if (result.errcode === 0) {
	 *     console.log('重置成功');
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 */
	async clearQuotaByAppSecret(params) {
		// 参数验证
		if (!params) {
			throw new Error('params不能为空');
		}

		if (typeof params !== 'object' || Array.isArray(params)) {
			throw new Error('params必须是对象');
		}

		if (!params.appid) {
			throw new Error('params.appid不能为空');
		}

		if (typeof params.appid !== 'string') {
			throw new Error('params.appid必须是字符串');
		}

		if (!params.appsecret) {
			throw new Error('params.appsecret不能为空');
		}

		if (typeof params.appsecret !== 'string') {
			throw new Error('params.appsecret必须是字符串');
		}

		// 构建请求URL（此接口不需要access_token）
		const url = 'https://api.weixin.qq.com/cgi-bin/clear_quota/v2';

		// 直接发送请求，不使用Base的curl方法（因为不需要access_token）
		return new Promise((resolve, reject) => {
			const request = require('request');
			request({
				url: url,
				method: 'POST',
				json: true,
				body: params,
				headers: {
					'Content-Type': 'application/json',
					'Accept': '*/*'
				}
			}, (error, response, body) => {
				if (error) {
					reject(error);
				} else {
					resolve(body);
				}
			});
		});
	}
}

module.exports = ClearQuotaByAppSecret;

