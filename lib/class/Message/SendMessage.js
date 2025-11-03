const Base = require('../Base');

/**
 * 微信小程序消息相关功能 - 订阅消息发送订阅消息
 * @public {function} sendMessage - 发送订阅消息
 */
class SendMessage extends Base {
	constructor() {
		super();
	}

	/**
	 * 发送订阅消息
	 * @description 向用户发送订阅消息。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/mp-message-management/subscribe-message/sendMessage.html
	 * @param {string} touser - 接收者（用户）的 openid
	 * @param {string} template_id - 所需下发的订阅模板id
	 * @param {string} [page] - 点击模板卡片后的跳转页面，仅限本小程序内的页面。支持带参数,（示例index?foo=bar）。该字段不填则模板无跳转
	 * @param {Object} data - 模板内容，格式形如 { "key1": { "value": any }, "key2": { "value": any } }
	 * @param {string} [miniprogram_state] - 跳转小程序类型：developer为开发版；trial为体验版；formal为正式版；默认为正式版
	 * @param {string} [lang] - 进入小程序查看"的语言类型，支持zh_CN(简体中文)、en_US(英文)、zh_HK(繁体中文)、zh_TW(繁体中文)，默认为zh_CN
	 * @returns {Promise<Object>} 包含发送结果的对象
	 * 返回说明：
	 * - 成功时返回：
	 *   {
	 *     "errcode": 0,
	 *     "errmsg": "ok"
	 *   }
	 * 
	 * 注意事项：
	 * 1. 接口调用需要使用 access_token
	 * 2. touser 必须是用户的真实 openid
	 * 3. template_id 必须是有效的个人模板ID
	 * 4. data 中的 key 必须与模板中定义的关键词对应
	 * 5. 用户需要先订阅消息才能收到订阅消息
	 * 
	 * @throws {Error} 当必填参数缺失或参数格式错误时抛出错误
	 * @example
	 * // 使用示例
	 * const message = new Message.SendMessage();
	 * try {
	 *   const result = await message.sendMessage(
	 *     'user_openid',
	 *     'template_id_123',
	 *     'pages/index',
	 *     {
	 *       'thing1': { value: '测试内容1' },
	 *       'thing2': { value: '测试内容2' }
	 *     },
	 *     'formal',
	 *     'zh_CN'
	 *   );
	 *   if (result.errcode === 0) {
	 *     console.log('订阅消息发送成功');
	 *   } else {
	 *     console.log('发送失败:', result.errmsg);
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 */
	async sendMessage(touser, template_id, page, data, miniprogram_state, lang) {
		// 参数验证
		if (!touser) {
			throw new Error('touser不能为空');
		}

		if (typeof touser !== 'string') {
			throw new Error('touser必须是字符串');
		}

		if (!template_id) {
			throw new Error('template_id不能为空');
		}

		if (typeof template_id !== 'string') {
			throw new Error('template_id必须是字符串');
		}

		if (!data) {
			throw new Error('data不能为空');
		}

		if (typeof data !== 'object' || Array.isArray(data)) {
			throw new Error('data必须是对象');
		}

		// 构建请求URL
		const url = 'https://api.weixin.qq.com/cgi-bin/message/subscribe/send';

		// 构建请求参数
		const params = {
			touser: touser,
			template_id: template_id,
			data: data
		};

		if (page) {
			params.page = page;
		}

		if (miniprogram_state) {
			params.miniprogram_state = miniprogram_state;
		}

		if (lang) {
			params.lang = lang;
		}

		// 发送请求，使用Base的curl方法自动处理access_token
		const result = await this.curl(url, 'POST', params);

		return result;
	}
}

module.exports = SendMessage;
