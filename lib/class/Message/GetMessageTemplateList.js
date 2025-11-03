const Base = require('../Base');

/**
 * 微信小程序消息相关功能 - 订阅消息获取个人模板列表
 * @public {function} getMessageTemplateList - 获取订阅消息个人模板列表
 */
class GetMessageTemplateList extends Base {
	constructor() {
		super();
	}

	/**
	 * 获取订阅消息个人模板列表
	 * @description 获取当前帐号下的个人模板列表。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/mp-message-management/subscribe-message/getMessageTemplateList.html
	 * @returns {Promise<Object>} 包含个人模板列表的对象
	 * 返回说明：
	 * - 成功时返回：
	 *   {
	 *     "errcode": 0,
	 *     "errmsg": "ok",
	 *     "data": [
	 *       {
	 *         "priTmplId": "个人模板ID",
	 *         "title": "模板标题",
	 *         "content": "模板内容",
	 *         "example": "示例内容",
	 *         "type": 2
	 *       }
	 *     ]
	 *   }
	 * 
	 * 注意事项：
	 * 1. 接口调用需要使用 access_token
	 * 2. 返回的是当前帐号下已添加的个人模板列表
	 * 
	 * @example
	 * // 使用示例
	 * const message = new Message.GetMessageTemplateList();
	 * try {
	 *   const result = await message.getMessageTemplateList();
	 *   if (result.errcode === 0) {
	 *     console.log('个人模板数量:', result.data.length);
	 *     console.log('模板列表:', result.data);
	 *   } else {
	 *     console.log('获取失败:', result.errmsg);
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 */
	async getMessageTemplateList() {
		// 构建请求URL
		const url = 'https://api.weixin.qq.com/wxaapi/newtmpl/gettemplate';

		// 发送请求，使用Base的curl方法自动处理access_token
		const result = await this.curl(url, 'GET', {});

		return result;
	}
}

module.exports = GetMessageTemplateList;
