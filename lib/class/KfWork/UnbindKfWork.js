const Base = require('../Base');

/**
 * 微信小程序微信客服 - 解除绑定微信客服
 * @public {function} unbindKfWork - 解除绑定微信客服
 */
class UnbindKfWork extends Base {
	constructor() {
		super();
	}

	/**
	 * 解除绑定微信客服
	 * @description 解除小程序与微信客服的绑定关系。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/kf-work/unbindKfWork.html
	 * @param {Object} params - 解绑参数对象
	 * @param {string} params.kf_id - 客服账号ID（企业微信客服账号ID）
	 * @returns {Promise<Object>} 包含解绑结果的对象
	 * 返回说明：
	 * - 成功时返回：
	 *   {
	 *     "errcode": 0,
	 *     "errmsg": "ok"
	 *   }
	 * 
	 * 注意事项：
	 * 1. 接口调用需要使用 access_token
	 * 2. kf_id必须是已绑定的客服账号ID
	 * 
	 * @throws {Error} 当必填参数缺失或参数格式错误时抛出错误
	 * @example
	 * // 使用示例
	 * const kfWork = new KfWork.UnbindKfWork();
	 * try {
	 *   const result = await kfWork.unbindKfWork({
	 *     kf_id: "客服账号ID"
	 *   });
	 *   if (result.errcode === 0) {
	 *     console.log('解绑成功');
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 */
	async unbindKfWork(params) {
		// 参数验证
		if (!params) {
			throw new Error('params不能为空');
		}

		if (typeof params !== 'object' || Array.isArray(params)) {
			throw new Error('params必须是对象');
		}

		if (!params.kf_id) {
			throw new Error('params.kf_id不能为空');
		}

		if (typeof params.kf_id !== 'string') {
			throw new Error('params.kf_id必须是字符串');
		}

		// 构建请求URL
		const url = 'https://api.weixin.qq.com/cgi-bin/kfwork/unbind';

		// 发送请求，使用Base的curl方法自动处理access_token
		const result = await this.curl(url, 'POST', params);

		return result;
	}
}

module.exports = UnbindKfWork;

