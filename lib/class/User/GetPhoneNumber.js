const Base = require('../Base');

/**
 * 微信小程序用户信息相关功能
 * @public {function} getPhoneNumber - 获取手机号
 */
class GetPhoneNumber extends Base {
	constructor() {
		super();
	}

	/**
	 * 获取手机号
	 * @description 通过 code 获取用户手机号。需要用户授权，每个 code 只能使用一次，code 的有效期为5分钟。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/user-info/phone-number/getPhoneNumber.html
	 * @param {string} code - 手机号获取凭证，前端通过 <button open-type="getPhoneNumber"> 获取，有效时间为5分钟
	 * @returns {Promise<Object>} 包含用户手机号信息的对象
	 * 返回说明：
	 * - 成功时返回：
	 *   {
	 *     "errcode": 0,
	 *     "errmsg": "ok",
	 *     "phone_info": {
	 *       "phoneNumber": "13800138000",        // 用户手机号
	 *       "purePhoneNumber": "13800138000",    // 不带区号的手机号
	 *       "countryCode": "86",                 // 区号
	 *       "watermark": {
	 *         "timestamp": 1635158400,
	 *         "appid": "wx1234567890abcdef"
	 *       }
	 *     }
	 *   }
	 * - 失败时返回示例：
	 *   {
	 *     "errcode": 40029,
	 *     "errmsg": "invalid code"
	 *   }
	 * 
	 * 注意事项：
	 * 1. 需要用户授权，前端使用 <button open-type="getPhoneNumber"> 获取 code
	 * 2. code 有效期为5分钟，一个 code 只能使用一次
	 * 3. 接口调用需要使用 access_token
	 * 4. 返回的手机号信息包含水印信息，用于验证数据完整性
	 * 
	 * @throws {Error} 当必填参数缺失或参数格式错误时抛出错误
	 * @example
	 * // 使用示例
	 * const user = new User.GetPhoneNumber();
	 * try {
	 *   const result = await user.getPhoneNumber('前端通过getPhoneNumber获取的code');
	 *   if (result.errcode === 0) {
	 *     console.log('手机号:', result.phone_info.phoneNumber);
	 *     console.log('区号:', result.phone_info.countryCode);
	 *   } else {
	 *     console.log('获取失败:', result.errmsg);
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 */
	async getPhoneNumber(code) {
		// 参数验证
		if (!code) {
			throw new Error('code不能为空');
		}

		if (typeof code !== 'string') {
			throw new Error('code必须是字符串');
		}

		// 构建请求URL
		const url = 'https://api.weixin.qq.com/wxa/business/getuserphonenumber';

		// 发送请求，使用Base的curl方法自动处理access_token
		const result = await this.curl(url, 'POST', {
			code: code
		});

		return result;
	}
}

module.exports = GetPhoneNumber;

