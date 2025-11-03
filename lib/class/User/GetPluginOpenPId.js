const Base = require('../Base');

/**
 * 微信小程序用户信息相关功能
 * @public {function} getPluginOpenPId - 获取插件用户openpid
 */
class GetPluginOpenPId extends Base {
	constructor() {
		super();
	}

	/**
	 * 获取插件用户openpid
	 * @description 通过 wx.pluginLogin 接口获得插件用户标志凭证 code 后传到开发者服务器，开发者服务器调用此接口换取插件用户的唯一标识 openpid。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/user-info/basic-info/getPluginOpenPId.html
	 * @param {string} code - 通过 wx.pluginLogin 获得的插件用户标志凭证 code，有效时间为5分钟，一个 code 只能获取一次 openpid
	 * @returns {Promise<Object>} 包含插件用户openpid的对象
	 * 返回说明：
	 * - 成功时返回：
	 *   {
	 *     "errcode": 0,
	 *     "errmsg": "ok",
	 *     "openpid": "GACo74wkDIkDzEhkwRwgjGt1pqlk"
	 *   }
	 * - 失败时返回示例：
	 *   {
	 *     "errcode": 1007,
	 *     "errmsg": "openpid数据不存在"
	 *   }
	 * 
	 * 注意事项：
	 * 1. code 有效时间为5分钟，一个 code 只能获取一次 openpid
	 * 2. 需要在小程序端先调用 wx.pluginLogin 获取 code
	 * 3. 接口调用需要使用 access_token
	 * 
	 * @throws {Error} 当必填参数缺失或参数格式错误时抛出错误
	 * @example
	 * // 使用示例
	 * const user = new User.GetPluginOpenPId();
	 * try {
	 *   const result = await user.getPluginOpenPId('前端通过wx.pluginLogin获取的code');
	 *   if (result.errcode === 0) {
	 *     console.log('openpid:', result.openpid);
	 *   } else {
	 *     console.log('获取失败:', result.errmsg);
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 */
	async getPluginOpenPId(code) {
		// 参数验证
		if (!code) {
			throw new Error('code不能为空');
		}

		if (typeof code !== 'string') {
			throw new Error('code必须是字符串');
		}

		// 构建请求URL
		const url = 'https://api.weixin.qq.com/wxa/getpluginopenpid';

		// 发送请求，使用Base的curl方法自动处理access_token
		const result = await this.curl(url, 'POST', {
			code: code
		});

		return result;
	}
}

module.exports = GetPluginOpenPId;

