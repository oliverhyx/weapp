const Base = require('../Base');

/**
 * 微信小程序消息相关功能 - 订阅消息查询服务卡片状态
 * @public {function} getUserNotify - 查询服务卡片状态
 */
class GetUserNotify extends Base {
	constructor() {
		super();
	}

	/**
	 * 查询服务卡片状态
	 * @description 查询用户的服务通知卡片状态。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/mp-message-management/subscribe-message/getUserNotify.html
	 * @param {number} scene - 服务场景值，开发者自定义，用于区分不同的服务场景
	 * @param {string} template_id - 模板 ID
	 * @returns {Promise<Object>} 包含服务卡片状态的对象
	 * 返回说明：
	 * - 成功时返回：
	 *   {
	 *     "errcode": 0,
	 *     "errmsg": "ok",
	 *     "is_active": true,
	 *     "title": "服务通知标题",
	 *     "content": "服务通知内容",
	 *     "url": "https://example.com",
	 *     "ext_info": {}
	 *   }
	 * - is_active：服务卡片是否激活
	 * - title：服务通知标题
	 * - content：服务通知内容
	 * - url：跳转链接
	 * - ext_info：扩展信息
	 * 
	 * 注意事项：
	 * 1. 接口调用需要使用 access_token
	 * 2. scene 用于区分不同的服务场景
	 * 3. template_id 必须是有效的模板ID
	 * 
	 * @throws {Error} 当必填参数缺失或参数格式错误时抛出错误
	 * @example
	 * // 使用示例
	 * const message = new Message.GetUserNotify();
	 * try {
	 *   const result = await message.getUserNotify(
	 *     1001, // 场景值
	 *     'template_id_123'
	 *   );
	 *   if (result.errcode === 0) {
	 *     console.log('服务卡片是否激活:', result.is_active);
	 *     console.log('服务通知标题:', result.title);
	 *     console.log('服务通知内容:', result.content);
	 *     if (result.ext_info) {
	 *       console.log('扩展信息:', result.ext_info);
	 *     }
	 *   } else {
	 *     console.log('查询失败:', result.errmsg);
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 */
	async getUserNotify(scene, template_id) {
		// 参数验证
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

		// 构建请求URL
		const url = 'https://api.weixin.qq.com/wxaapi/newtmpl/getusernotify';

		// 构建请求参数
		const params = {
			scene: scene,
			template_id: template_id
		};

		// 发送请求，使用Base的curl方法自动处理access_token
		const result = await this.curl(url, 'GET', params);

		return result;
	}
}

module.exports = GetUserNotify;
