const Base = require('../Base');

/**
 * 微信小程序消息相关功能 - 订阅消息获取类目
 * @public {function} getCategory - 获取订阅消息类目
 */
class GetCategory extends Base {
	constructor() {
		super();
	}

	/**
	 * 获取订阅消息类目
	 * @description 获取小程序账号的类目。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/mp-message-management/subscribe-message/getCategory.html
	 * @returns {Promise<Object>} 包含类目列表的对象
	 * 返回说明：
	 * - 成功时返回：
	 *   {
	 *     "errcode": 0,
	 *     "errmsg": "ok",
	 *     "data": [
	 *       {
	 *         "id": 1,
	 *         "name": "类目名称"
	 *       }
	 *     ]
	 *   }
	 * 
	 * 注意事项：
	 * 1. 接口调用需要使用 access_token
	 * 2. 返回的类目列表可用于查询公共模板
	 * 
	 * @example
	 * // 使用示例
	 * const message = new Message.GetCategory();
	 * try {
	 *   const result = await message.getCategory();
	 *   if (result.errcode === 0) {
	 *     console.log('类目列表:', result.data);
	 *   } else {
	 *     console.log('获取失败:', result.errmsg);
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 */
	async getCategory() {
		// 构建请求URL
		const url = 'https://api.weixin.qq.com/wxaapi/newtmpl/getcategory';

		// 发送请求，使用Base的curl方法自动处理access_token
		const result = await this.curl(url, 'GET', {});

		return result;
	}
}

module.exports = GetCategory;
