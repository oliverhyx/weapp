const Base = require('../Base');

/**
 * 微信小程序OpenAPI管理 - 重置API调用次数
 * @public {function} clearQuota - 重置API调用次数
 */
class ClearQuota extends Base {
	constructor() {
		super();
	}

	/**
	 * 重置API调用次数
	 * @description 本接口用于清空公众号/小程序/第三方平台等接口的每日调用接口次数。每个账号每月共10次清零操作机会，清零生效一次即用掉一次机会。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/openApi-mgnt/clearQuota.html
	 * @param {Object} params - 参数对象
	 * @param {string} params.appid - 要被清空的账号的appid
	 * @returns {Promise<Object>} 包含重置结果的对象
	 * 返回说明：
	 * - 成功时返回：
	 *   {
	 *     "errcode": 0,
	 *     "errmsg": "ok"
	 *   }
	 * 
	 * 注意事项：
	 * 1. 接口调用需要使用 access_token
	 * 2. 如果要清空小程序的接口的quota，则需要用小程序的access_token
	 * 3. 每个账号每月共10次清零操作机会
	 * 4. 清零生效一次即用掉一次机会
	 * 
	 * @throws {Error} 当必填参数缺失或参数格式错误时抛出错误
	 * @example
	 * // 使用示例
	 * const openApiMgnt = new OpenApiMgnt.ClearQuota();
	 * try {
	 *   const result = await openApiMgnt.clearQuota({
	 *     appid: "wx448f04719cd48f69"
	 *   });
	 *   if (result.errcode === 0) {
	 *     console.log('重置成功');
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 */
	async clearQuota(params) {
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

		// 构建请求URL
		const url = 'https://api.weixin.qq.com/cgi-bin/clear_quota';

		// 发送请求，使用Base的curl方法自动处理access_token
		const result = await this.curl(url, 'POST', params);

		return result;
	}
}

module.exports = ClearQuota;

