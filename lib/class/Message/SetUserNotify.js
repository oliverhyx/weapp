const Base = require('../Base');

/**
 * 微信小程序消息相关功能 - 订阅消息激活与更新服务卡片
 * @public {function} setUserNotify - 激活与更新服务卡片
 */
class SetUserNotify extends Base {
	constructor() {
		super();
	}

	/**
	 * 激活与更新服务卡片
	 * @description 激活或更新用户的服务通知卡片。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/mp-message-management/subscribe-message/setUserNotify.html
	 * @param {number} op_type - 操作类型，0：激活，1：更新
	 * @param {number} scene - 服务场景值，开发者自定义，用于区分不同的服务场景
	 * @param {string} template_id - 模板 ID
	 * @param {string} title - 服务通知标题，最多15个字
	 * @param {string} content - 服务通知内容，最多30个字
	 * @param {string} [url] - 点击服务通知跳转的链接，必须是 HTTPS 协议
	 * @returns {Promise<Object>} 包含操作结果的对象
	 * 返回说明：
	 * - 成功时返回：
	 *   {
	 *     "errcode": 0,
	 *     "errmsg": "ok"
	 *   }
	 * 
	 * 注意事项：
	 * 1. 接口调用需要使用 access_token
	 * 2. op_type：0表示激活，1表示更新
	 * 3. scene 用于区分不同的服务场景
	 * 4. template_id 必须是有效的模板ID
	 * 5. title 最多15个字
	 * 6. content 最多30个字
	 * 7. url 必须是 HTTPS 协议
	 * 
	 * @throws {Error} 当必填参数缺失或参数格式错误时抛出错误
	 * @example
	 * // 使用示例1：激活服务卡片
	 * const message = new Message.SetUserNotify();
	 * try {
	 *   const result = await message.setUserNotify(
	 *     0, // 激活
	 *     1001, // 场景值
	 *     'template_id_123',
	 *     '服务通知标题',
	 *     '服务通知内容',
	 *     'https://example.com'
	 *   );
	 *   if (result.errcode === 0) {
	 *     console.log('服务卡片激活成功');
	 *   } else {
	 *     console.log('激活失败:', result.errmsg);
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 * 
	 * @example
	 * // 使用示例2：更新服务卡片
	 * const message = new Message.SetUserNotify();
	 * try {
	 *   const result = await message.setUserNotify(
	 *     1, // 更新
	 *     1001,
	 *     'template_id_123',
	 *     '更新后的标题',
	 *     '更新后的内容'
	 *   );
	 *   if (result.errcode === 0) {
	 *     console.log('服务卡片更新成功');
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 */
	async setUserNotify(op_type, scene, template_id, title, content, url) {
		// 参数验证
		if (op_type === undefined || op_type === null) {
			throw new Error('op_type不能为空');
		}

		if (typeof op_type !== 'number' || ![0, 1].includes(op_type)) {
			throw new Error('op_type必须是0或1（0：激活，1：更新）');
		}

		if (scene === undefined || scene === null) {
			throw new Error('scene不能为空');
		}

		if (typeof scene !== 'number') {
			throw new Error('scene必须是数字');
		}

		if (!template_id) {
			throw new Error('template_id不能为空');
		}

		if (typeof template_id !== 'string') {
			throw new Error('template_id必须是字符串');
		}

		if (!title) {
			throw new Error('title不能为空');
		}

		if (typeof title !== 'string') {
			throw new Error('title必须是字符串');
		}

		if (title.length > 15) {
			throw new Error('title最多15个字');
		}

		if (!content) {
			throw new Error('content不能为空');
		}

		if (typeof content !== 'string') {
			throw new Error('content必须是字符串');
		}

		if (content.length > 30) {
			throw new Error('content最多30个字');
		}

		if (url && typeof url !== 'string') {
			throw new Error('url必须是字符串');
		}

		if (url && !url.startsWith('https://')) {
			throw new Error('url必须是HTTPS协议');
		}

		// 构建请求URL
		const url_path = 'https://api.weixin.qq.com/wxaapi/newtmpl/setusernotify';

		// 构建请求参数
		const params = {
			op_type: op_type,
			scene: scene,
			template_id: template_id,
			title: title,
			content: content
		};

		if (url) {
			params.url = url;
		}

		// 发送请求，使用Base的curl方法自动处理access_token
		const result = await this.curl(url_path, 'POST', params);

		return result;
	}
}

module.exports = SetUserNotify;
