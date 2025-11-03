const Base = require('../Base');

/**
 * 微信小程序用户信息相关功能
 * @public {function} checkEncryptedData - 检查加密信息
 */
class CheckEncryptedData extends Base {
	constructor() {
		super();
	}

	/**
	 * 检查加密信息
	 * @description 校验用户数据完整性，验证加密信息是否正确。该接口用于校验敏感数据（如手机号）的加密数据，以确认数据未被篡改。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/user-info/basic-info/checkEncryptedData.html
	 * @param {string} encrypted_msg_hash - 加密数据的hash值，可通过wx.getUserInfo等接口获取
	 * @param {string} [session_key] - 会话密钥，用于生成签名验证（可选，如果不提供则需要通过其他方式验证）
	 * @returns {Promise<Object>} 校验结果
	 * 返回说明：
	 * - 成功时返回：
	 *   {
	 *     "errcode": 0,
	 *     "errmsg": "ok",
	 *     "vaild": true,        // 数据是否有效
	 *     "create_time": 1234567890  // 数据创建时间戳（秒）
	 *   }
	 * - 失败时返回示例：
	 *   {
	 *     "errcode": 87013,
	 *     "errmsg": "invalid encrypted data"
	 *   }
	 * 
	 * 注意事项：
	 * 1. 该接口用于校验用户加密数据的完整性，如手机号、用户信息等
	 * 2. encrypted_msg_hash 是从加密数据中提取的hash值
	 * 3. 接口调用需要使用 access_token
	 * 
	 * @throws {Error} 当必填参数缺失或参数格式错误时抛出错误
	 * @example
	 * // 使用示例
	 * const user = new User.CheckEncryptedData();
	 * try {
	 *   const result = await user.checkEncryptedData('加密数据的hash值');
	 *   if (result.errcode === 0 && result.vaild) {
	 *     console.log('数据有效，创建时间:', result.create_time);
	 *   } else {
	 *     console.log('数据无效:', result.errmsg);
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 */
	async checkEncryptedData(encrypted_msg_hash) {
		// 参数验证
		if (!encrypted_msg_hash) {
			throw new Error('encrypted_msg_hash不能为空');
		}

		if (typeof encrypted_msg_hash !== 'string') {
			throw new Error('encrypted_msg_hash必须是字符串');
		}

		// 构建请求URL
		const url = 'https://api.weixin.qq.com/wxa/business/checkencryptedmsg';

		// 发送请求，使用Base的curl方法自动处理access_token
		const result = await this.curl(url, 'POST', {
			encrypted_msg_hash: encrypted_msg_hash
		});

		return result;
	}
}

module.exports = CheckEncryptedData;

