const Base = require('../Base');

/**
 * 微信小程序消息相关功能 - 订阅消息删除模板
 * @public {function} deleteMessageTemplate - 删除订阅消息模板
 */
class DeleteMessageTemplate extends Base {
	constructor() {
		super();
	}

	/**
	 * 删除订阅消息模板
	 * @description 删除帐号下的个人模板。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/mp-message-management/subscribe-message/deleteMessageTemplate.html
	 * @param {string} priTmplId - 要删除的模板 ID
	 * @returns {Promise<Object>} 包含删除结果的对象
	 * 返回说明：
	 * - 成功时返回：
	 *   {
	 *     "errcode": 0,
	 *     "errmsg": "ok"
	 *   }
	 * 
	 * 注意事项：
	 * 1. 接口调用需要使用 access_token
	 * 2. priTmplId 必须是帐号下已存在的个人模板ID
	 * 3. 删除后无法恢复，请谨慎操作
	 * 
	 * @throws {Error} 当必填参数缺失或参数格式错误时抛出错误
	 * @example
	 * // 使用示例
	 * const message = new Message.DeleteMessageTemplate();
	 * try {
	 *   const result = await message.deleteMessageTemplate('template_id_123');
	 *   if (result.errcode === 0) {
	 *     console.log('模板删除成功');
	 *   } else {
	 *     console.log('删除失败:', result.errmsg);
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 */
	async deleteMessageTemplate(priTmplId) {
		// 参数验证
		if (!priTmplId) {
			throw new Error('priTmplId不能为空');
		}

		if (typeof priTmplId !== 'string') {
			throw new Error('priTmplId必须是字符串');
		}

		// 构建请求URL
		const url = 'https://api.weixin.qq.com/wxaapi/newtmpl/deltemplate';

		// 构建请求参数
		const params = {
			priTmplId: priTmplId
		};

		// 发送请求，使用Base的curl方法自动处理access_token
		const result = await this.curl(url, 'POST', params);

		return result;
	}
}

module.exports = DeleteMessageTemplate;
