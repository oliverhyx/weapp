const Base = require('../Base');

/**
 * 微信小程序OpenAPI管理 - 查询rid信息
 * @public {function} getRidInfo - 查询rid信息
 */
class GetRidInfo extends Base {
	constructor() {
		super();
	}

	/**
	 * 查询rid信息
	 * @description 查询指定rid的请求信息，便于排查问题。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/openApi-mgnt/getRidInfo.html
	 * @param {Object} params - 参数对象
	 * @param {string} params.rid - 请求的rid
	 * @returns {Promise<Object>} 包含请求信息的对象
	 * 返回说明：
	 * - 成功时返回：
	 *   {
	 *     "errcode": 0,
	 *     "errmsg": "ok",
	 *     "request": {
	 *       "invoke_time": 1615373990,
	 *       "cost_in_ms": 1,
	 *       "request_url": "https://api.weixin.qq.com/cgi-bin/message/custom/send",
	 *       "request_body": "...",
	 *       "response_body": "..."
	 *     }
	 *   }
	 * 
	 * 注意事项：
	 * 1. 接口调用需要使用 access_token
	 * 2. rid是每次API调用的唯一标识
	 * 3. rid信息保留时间有限，建议及时查询
	 * 
	 * @throws {Error} 当必填参数缺失或参数格式错误时抛出错误
	 * @example
	 * // 使用示例
	 * const openApiMgnt = new OpenApiMgnt.GetRidInfo();
	 * try {
	 *   const result = await openApiMgnt.getRidInfo({
	 *     rid: "请求rid"
	 *   });
	 *   if (result.errcode === 0) {
	 *     console.log('请求URL:', result.request.request_url);
	 *     console.log('请求体:', result.request.request_body);
	 *     console.log('响应体:', result.request.response_body);
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 */
	async getRidInfo(params) {
		// 参数验证
		if (!params) {
			throw new Error('params不能为空');
		}

		if (typeof params !== 'object' || Array.isArray(params)) {
			throw new Error('params必须是对象');
		}

		if (!params.rid) {
			throw new Error('params.rid不能为空');
		}

		if (typeof params.rid !== 'string') {
			throw new Error('params.rid必须是字符串');
		}

		// 构建请求URL
		const url = 'https://api.weixin.qq.com/cgi-bin/openapi/rid/get';

		// 发送请求，使用Base的curl方法自动处理access_token
		const result = await this.curl(url, 'POST', params);

		return result;
	}
}

module.exports = GetRidInfo;

