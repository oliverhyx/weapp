const Base = require('../Base');
const crypto = require('crypto');

/**
 * 微信小程序登录授权相关功能
 * @public {function} checkSessionKey - 校验服务器所保存的登录态 session_key 是否有效
 */
class CheckSessionKey extends Base {
	constructor() {
		super();
	}

	/**
	 * 校验服务器所保存的登录态 session_key 是否有效
	 * @description 校验服务器所保存的登录态 session_key 是否有效。为了保持 session_key 私密性，接口不明文传输 session_key，而是通过校验登录态签名完成。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/user-login/checkSessionKey.html
	 * @param {string} openid - 用户唯一标识符
	 * @param {string} session_key - 服务器保存的 session_key（用于生成签名，不会明文传输）
	 * @param {string} [sig_method='hmac_sha256'] - 用户登录态签名的哈希方法，目前只支持 hmac_sha256
	 * @returns {Promise<Object>} 校验结果
	 * 返回说明：
	 * - 成功时返回：
	 *   {
	 *     "errcode": 0,
	 *     "errmsg": "ok"
	 *   }
	 * - 失败时返回示例：
	 *   {
	 *     "errcode": 87009,
	 *     "errmsg": "invalid signature"
	 *   }
	 * 
	 * 注意事项：
	 * 1. session_key 具有唯一性，在使用小程序时，同一用户在同一时刻仅有一个有效的 session_key
	 * 2. 通过 code2Session 接口获得的用户 session_key 拥有一定的时效性
	 * 3. 除了过期失效外，触发获取临时登录凭证 code 的操作（小程序登录和数据预拉取）也可能会生成新的登录态 session_key，从而使旧的 session_key 被顶替而失效
	 * 4. 接口通过校验登录态签名完成，不会明文传输 session_key
	 * 
	 * @throws {Error} 当必填参数缺失或参数格式错误时抛出错误
	 * @example
	 * // 使用示例
	 * const auth = new Auth.CheckSessionKey();
	 * try {
	 *   const result = await auth.checkSessionKey('用户的openid', '服务器保存的session_key');
	 *   if (result.errcode === 0) {
	 *     console.log('session_key有效');
	 *   } else {
	 *     console.log('session_key无效:', result.errmsg);
	 *     // 需要重新调用 code2Session 获取新的 session_key
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 */
	async checkSessionKey(openid, session_key, sig_method = 'hmac_sha256') {
		// 参数验证
		if (!openid) {
			throw new Error('openid不能为空');
		}

		if (typeof openid !== 'string') {
			throw new Error('openid必须是字符串');
		}

		if (!session_key) {
			throw new Error('session_key不能为空');
		}

		if (typeof session_key !== 'string') {
			throw new Error('session_key必须是字符串');
		}

		if (sig_method !== 'hmac_sha256') {
			throw new Error('sig_method目前只支持 hmac_sha256');
		}

		// 生成签名：用session_key对空字符串签名得到的结果
		// signature = hmac_sha256(session_key, "")
		const signature = crypto
			.createHmac('sha256', session_key)
			.update('')
			.digest('hex');

		// 构建请求URL
		const url = 'https://api.weixin.qq.com/wxa/checksession';

		// 发送请求，使用Base的curl方法自动处理access_token
		const result = await this.curl(url, 'GET', {
			openid: openid,
			signature: signature,
			sig_method: sig_method
		});

		return result;
	}
}

module.exports = CheckSessionKey;

