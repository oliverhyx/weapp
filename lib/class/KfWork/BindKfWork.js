const Base = require('../Base');

/**
 * 微信小程序微信客服 - 绑定微信客服
 * @public {function} bindKfWork - 绑定微信客服
 */
class BindKfWork extends Base {
	constructor() {
		super();
	}

	/**
	 * 绑定微信
	 * @description 将小程序绑定到指定的微信客服账号。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/kf-work/bindKfWork.html
	 * @param {Object} params - 绑定参数对象
	 * @param {string} params.kf_id - 客服账号ID（企业微信客服账号ID）
	 * @returns {Promise<Object>} 包含绑定结果的对象
	 * 返回说明：
	 * - 成功时返回：
	 *   {
	 *     "errcode": 0,
	 *     "errmsg": "ok"
	 *   }
	 * 
	 * 注意事项：
	 * 1. 接口调用需要使用 access_token
	 * 2. kf_id必须是有效的客服账号ID
	 * 
	 * @throws {Error} 当必填参数缺失或参数格式错误时抛出错误
	 * @example
	 * // 使用示例
	 * const kfWork = new KfWork.BindKfWork();
	 * try {
	 *   const result = await kfWork.bindKfWork({
	 *     kf_id: "客服账号ID"
	 *   });
	 *   if (result.errcode === 0) {
	 *     console.log('绑定成功');
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 */
	async bindKfWork(params) {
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
		const url = 'https://api.weixin.qq.com/cgi-bin/kfwork/bind';

		// 发送请求，使用Base的curl方法自动处理access_token
		const result = await this.curl(url, 'POST', params);

		return result;
	}
}

module.exports = BindKfWork;

