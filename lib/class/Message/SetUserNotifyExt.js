const Base = require('../Base');

/**
 * 微信小程序消息相关功能 - 订阅消息更新服务卡片扩展信息
 * @public {function} setUserNotifyExt - 更新服务卡片扩展信息
 */
class SetUserNotifyExt extends Base {
	constructor() {
		super();
	}

	/**
	 * 更新服务卡片扩展信息
	 * @description 更新用户的服务通知卡片的扩展信息。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/mp-message-management/subscribe-message/setUserNotifyExt.html
	 * @param {number} scene - 服务场景值，开发者自定义，用于区分不同的服务场景
	 * @param {string} template_id - 模板 ID
	 * @param {Object} ext_info - 扩展信息，JSON对象格式，用于存储额外的业务信息
	 * @returns {Promise<Object>} 包含更新结果的对象
	 * 返回说明：
	 * - 成功时返回：
	 *   {
	 *     "errcode": 0,
	 *     "errmsg": "ok"
	 *   }
	 * 
	 * 注意事项：
	 * 1. 接口调用需要使用 access_token
	 * 2. scene 用于区分不同的服务场景
	 * 3. template_id 必须是有效的模板ID
	 * 4. ext_info 是JSON对象格式，用于存储额外的业务信息
	 * 
	 * @throws {Error} 当必填参数缺失或参数格式错误时抛出错误
	 * @example
	 * // 使用示例
	 * const message = new Message.SetUserNotifyExt();
	 * try {
	 *   const result = await message.setUserNotifyExt(
	 *     1001, // 场景值
	 *     'template_id_123',
	 *     {
	 *       order_id: '12345',
	 *       custom_data: 'some_data'
	 *     }
	 *   );
	 *   if (result.errcode === 0) {
	 *     console.log('扩展信息更新成功');
	 *   } else {
	 *     console.log('更新失败:', result.errmsg);
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 */
	async setUserNotifyExt(scene, template_id, ext_info) {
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

		if (!ext_info) {
			throw new Error('ext_info不能为空');
		}

		if (typeof ext_info !== 'object' || Array.isArray(ext_info)) {
			throw new Error('ext_info必须是对象');
		}

		// 构建请求URL
		const url = 'https://api.weixin.qq.com/wxaapi/newtmpl/setusernotifyext';

		// 构建请求参数
		const params = {
			scene: scene,
			template_id: template_id,
			ext_info: ext_info
		};

		// 发送请求，使用Base的curl方法自动处理access_token
		const result = await this.curl(url, 'POST', params);

		return result;
	}
}

module.exports = SetUserNotifyExt;
