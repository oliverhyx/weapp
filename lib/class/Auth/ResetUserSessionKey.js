const Base = require('../Base');
const crypto = require('crypto');

/**
 * 微信小程序登录授权相关功能
 * @public {function} resetUserSessionKey - 重置指定的登录态 session_key
 */
class ResetUserSessionKey extends Base {
	constructor() {
		super();
	}

	/**
	 * 重置指定的登录态 session_key
	 * @description 重置指定的登录态 session_key。为了保持 session_key 私密性，接口不明文传入 session_key，而是通过校验登录态签名完成。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/user-login/ResetUserSessionKey.html
	 * @param {string} openid - 用户唯一标识符
	 * @param {string} session_key - 服务器保存的 session_key（用于生成签名，不会明文传输）
	 * @param {string} [sig_method='hmac_sha256'] - 用户登录态签名的哈希方法，目前只支持 hmac_sha256
	 * @returns {Promise<Object>} 重置结果，包含新的 session_key
	 * 返回说明：
	 * - 成功时返回：
	 *   {
	 *     "errcode": 0,
	 *     "errmsg": "ok",
	 *     "openid": "xxxxxxx",
	 *     "session_key": "xxxxxxxx"  // 重置后的用户登录态
	 *   }
	 * - 失败时返回示例：
	 *   {
	 *     "errcode": 87009,
	 *     "errmsg": "invalid signature"
	 *   }
	 * 
	 * 注意事项：
	 * 1. 重置用户session_key后，原有的session_key会失效。请注意接口调用时机，以免影响用户在小程序中的体验
	 * 2. 重置后的session_key会继承原有的session_key的过期时间，重置操作不能为session_key续期
	 * 3. 单个小程序appid请求量频率限制为 60000 次 / 分钟
	 * 4. 不允许频繁重置同一个用户的登录态
	 * 5. 接口通过校验登录态签名完成，不会明文传输 session_key
	 * 
	 * @throws {Error} 当必填参数缺失或参数格式错误时抛出错误
	 * @example
	 * // 使用示例
	 * const auth = new Auth.ResetUserSessionKey();
	 * try {
	 *   const result = await auth.resetUserSessionKey('用户的openid', '服务器保存的session_key');
	 *   if (result.errcode === 0) {
	 *     console.log('重置成功，新的session_key:', result.session_key);
	 *     // 注意：需要更新服务器保存的session_key为新的值
	 *   } else {
	 *     console.log('重置失败:', result.errmsg);
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 */
	async resetUserSessionKey(openid, session_key, sig_method = 'hmac_sha256') {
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
		const url = 'https://api.weixin.qq.com/wxa/resetusersessionkey';

		// 发送请求，使用Base的curl方法自动处理access_token
		const result = await this.curl(url, 'GET', {
			openid: openid,
			signature: signature,
			sig_method: sig_method
		});

		return result;
	}
}

module.exports = ResetUserSessionKey;

