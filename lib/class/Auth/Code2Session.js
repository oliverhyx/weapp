const Base = require('../Base');
const request = require('request');
const config = require('../../config');

/**
 * 微信小程序登录授权相关功能
 * @public {function} code2Session - 通过code换取openid和session_key
 */
class Code2Session extends Base {
	constructor() {
		super();
	}

	/**
	 * 通过code换取openid和session_key
	 * @description 调用微信接口，通过临时登录凭证code换取用户的openid和session_key
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/user-login/code2Session.html
	 * @param {string} js_code - 小程序端调用wx.login()获取的临时登录凭证code，只能使用一次，5分钟未被使用自动过期
	 * @returns {Promise<Object>} 包含用户登录信息的对象
	 * 返回说明：
	 * - 成功时返回：
	 *   {
	 *     "openid": "OPENID",          // 用户唯一标识
	 *     "session_key": "SESSIONKEY", // 会话密钥
	 *     "unionid": "UNIONID"         // 用户在开放平台的唯一标识符，只有在满足条件时返回
	 *   }
	 * - 出错时返回示例：
	 *   {
	 *     "errcode": 40029,
	 *     "errmsg": "invalid code"
	 *   }
	 * 
	 * 注意事项：
	 * 1. code只能使用一次，5分钟未被使用自动过期
	 * 2. session_key是对用户数据进行加密签名的密钥，不应泄露给客户端
	 * 3. 如果小程序绑定了微信开放平台账号，则unionid字段会在满足条件时返回
	 * 4. 开发者需要保存openid和session_key，用于后续的业务逻辑
	 * 
	 * @throws {Error} 当必填参数缺失或参数格式错误时抛出错误
	 * @example
	 * // 使用示例
	 * const auth = new Auth.Code2Session();
	 * try {
	 *   const result = await auth.code2Session('前端获取的code');
	 *   if (result.errcode) {
	 *     console.error('登录失败:', result.errmsg);
	 *   } else {
	 *     console.log('openid:', result.openid);
	 *     console.log('session_key:', result.session_key);
	 *     // 保存session_key和openid，建立用户会话
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 */
	async code2Session(js_code) {
		// 参数验证
		if (!js_code) {
			throw new Error('js_code不能为空');
		}

		if (typeof js_code !== 'string') {
			throw new Error('js_code必须是字符串');
		}

		// 获取配置
		const appid = this.appid || config.getConfig('appid');
		const secret = this.secret || config.getConfig('secret');

		if (!appid || !secret) {
			throw new Error('appid和secret必须配置');
		}

		// 构建请求URL
		const url = `https://api.weixin.qq.com/sns/jscode2session?appid=${appid}&secret=${secret}&js_code=${js_code}&grant_type=authorization_code`;

		// 发送请求（此接口不需要access_token，直接调用）
		return new Promise((resolve, reject) => {
			request({
				url: url,
				method: 'GET',
				json: true
			}, (error, response, body) => {
				if (error) {
					reject(error);
					return;
				}

				// 微信API返回错误码时，也会返回JSON格式
				if (body.errcode) {
					// 虽然有错误码，但这是API的正常返回，不应该reject，而是resolve让调用方处理
					resolve(body);
					return;
				}

				resolve(body);
			});
		});
	}
}

module.exports = Code2Session;

