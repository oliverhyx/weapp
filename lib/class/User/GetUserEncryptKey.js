const Base = require('../Base');
const crypto = require('crypto');

/**
 * 微信小程序用户信息相关功能
 * @public {function} getUserEncryptKey - 获取用户encryptKey
 */
class GetUserEncryptKey extends Base {
	constructor() {
		super();
	}

	/**
	 * 获取用户encryptKey
	 * @description 获取用户encryptKey。需要用户授权，用于对敏感数据进行加密传输。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/user-info/internet/getUserEncryptKey.html
	 * @param {string} openid - 用户的openid
	 * @param {string} session_key - 用户的session_key，用于生成签名
	 * @param {string} [sig_method='hmac_sha256'] - 签名的哈希方法，目前只支持 hmac_sha256
	 * @param {number} [version=1] - 版本号，默认为1
	 * @returns {Promise<Object>} 包含用户encryptKey的对象
	 * 返回说明：
	 * - 成功时返回：
	 *   {
	 *     "errcode": 0,
	 *     "errmsg": "ok",
	 *     "key_info_list": [
	 *       {
	 *         "encrypt_key": "xxx",      // 加密的encrypt_key，需要使用session_key解密
	 *         "version": 1,               // 版本号
	 *         "iv": "xxx",                // 初始向量，用于解密
	 *         "create_time": 1234567890   // 创建时间戳（秒）
	 *       }
	 *     ]
	 *   }
	 * - 失败时返回示例：
	 *   {
	 *     "errcode": 87009,
	 *     "errmsg": "invalid signature"
	 *   }
	 * 
	 * 注意事项：
	 * 1. 需要用户授权才能调用此接口
	 * 2. session_key 用于生成签名，不会明文传输
	 * 3. 返回的 encrypt_key 是加密的，需要使用 session_key 和 iv 进行解密
	 * 4. 接口调用需要使用 access_token
	 * 
	 * @throws {Error} 当必填参数缺失或参数格式错误时抛出错误
	 * @example
	 * // 使用示例
	 * const user = new User.GetUserEncryptKey();
	 * try {
	 *   const result = await user.getUserEncryptKey('用户的openid', '服务器保存的session_key');
	 *   if (result.errcode === 0) {
	 *     console.log('encryptKey列表:', result.key_info_list);
	 *     // 注意：返回的 encrypt_key 是加密的，需要使用 session_key 和 iv 进行解密
	 *   } else {
	 *     console.log('获取失败:', result.errmsg);
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 */
	async getUserEncryptKey(openid, session_key, sig_method = 'hmac_sha256', version = 1) {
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
		const url = 'https://api.weixin.qq.com/wxa/business/getuserencryptkey';

		// 发送请求，使用Base的curl方法自动处理access_token
		const result = await this.curl(url, 'POST', {
			openid: openid,
			signature: signature,
			sig_method: sig_method,
			version: version
		});

		return result;
	}
}

module.exports = GetUserEncryptKey;

