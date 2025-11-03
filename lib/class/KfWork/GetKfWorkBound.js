const Base = require('../Base');

/**
 * 微信小程序微信客服 - 查询绑定情况
 * @public {function} getKfWorkBound - 查询绑定情况
 */
class GetKfWorkBound extends Base {
	constructor() {
		super();
	}

	/**
	 * 查询绑定情况
	 * @description 查询当前小程序与微信客服的绑定情况。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/kf-work/getKfWorkBound.html
	 * @returns {Promise<Object>} 包含绑定情况的对象
	 * 返回说明：
	 * - 成功时返回：
	 *   {
	 *     "errcode": 0,
	 *     "errmsg": "ok",
	 *     "bound": true,
	 *     "kf_list": []
	 *   }
	 * 
	 * 注意事项：
	 * 1. 接口调用需要使用 access_token
	 * 2. bound字段表示是否已绑定
	 * 3. kf_list字段表示绑定的客服列表
	 * 
	 * @throws {Error} 当调用失败时抛出错误
	 * @example
	 * // 使用示例
	 * const kfWork = new KfWork.GetKfWorkBound();
	 * try {
	 *   const result = await kfWork.getKfWorkBound();
	 *   if (result.errcode === 0) {
	 *     console.log('绑定状态:', result.bound);
	 *     console.log('客服列表:', result.kf_list);
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 */
	async getKfWorkBound() {
		// 构建请求URL
		const url = 'https://api.weixin.qq.com/cgi-bin/kfwork/get_bound';

		// 发送请求，使用Base的curl方法自动处理access_token
		const result = await this.curl(url, 'GET', {});

		return result;
	}
}

module.exports = GetKfWorkBound;

