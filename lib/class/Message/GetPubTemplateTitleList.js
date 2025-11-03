const Base = require('../Base');

/**
 * 微信小程序消息相关功能 - 订阅消息获取公共模板标题
 * @public {function} getPubTemplateTitleList - 获取订阅消息公共模板标题列表
 */
class GetPubTemplateTitleList extends Base {
	constructor() {
		super();
	}

	/**
	 * 获取订阅消息公共模板标题列表
	 * @description 获取帐号所属类目下的公共模板标题。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/mp-message-management/subscribe-message/getPubTemplateTitleList.html
	 * @param {string} ids - 类目 ID，可通过 getCategory 接口获取，多个类目用逗号分隔
	 * @param {number} [start=0] - 用于分页，表示从 start 开始。从 0 开始计数
	 * @param {number} [limit=30] - 用于分页，表示拉取 limit 条记录。最大为 30
	 * @returns {Promise<Object>} 包含公共模板标题列表的对象
	 * 返回说明：
	 * - 成功时返回：
	 *   {
	 *     "errcode": 0,
	 *     "errmsg": "ok",
	 *     "count": 10,
	 *     "data": [
	 *       {
	 *         "tid": "模板标题ID",
	 *         "title": "模板标题",
	 *         "type": 2,
	 *         "categoryId": 1
	 *       }
	 *     ]
	 *   }
	 * 
	 * 注意事项：
	 * 1. 接口调用需要使用 access_token
	 * 2. ids 必须是有效的类目ID，可通过 getCategory 接口获取
	 * 3. start 从 0 开始计数，默认为 0
	 * 4. limit 最大为 30，默认为 30
	 * 
	 * @throws {Error} 当必填参数缺失或参数格式错误时抛出错误
	 * @example
	 * // 使用示例1：获取指定类目的公共模板
	 * const message = new Message.GetPubTemplateTitleList();
	 * try {
	 *   const result = await message.getPubTemplateTitleList('1,2', 0, 30);
	 *   if (result.errcode === 0) {
	 *     console.log('公共模板数量:', result.count);
	 *     console.log('模板列表:', result.data);
	 *   } else {
	 *     console.log('获取失败:', result.errmsg);
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 * 
	 * @example
	 * // 使用示例2：使用默认分页参数
	 * const message = new Message.GetPubTemplateTitleList();
	 * try {
	 *   const result = await message.getPubTemplateTitleList('1');
	 *   console.log('模板列表:', result.data);
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 */
	async getPubTemplateTitleList(ids, start = 0, limit = 30) {
		// 参数验证
		if (!ids) {
			throw new Error('ids不能为空');
		}

		if (typeof ids !== 'string') {
			throw new Error('ids必须是字符串');
		}

		if (typeof start !== 'number' || start < 0) {
			throw new Error('start必须是非负整数');
		}

		if (typeof limit !== 'number' || limit < 1 || limit > 30) {
			throw new Error('limit必须是1到30之间的整数');
		}

		// 构建请求URL
		const url = 'https://api.weixin.qq.com/wxaapi/newtmpl/getpubtemplatetitles';

		// 构建请求参数
		const params = {
			ids: ids,
			start: start,
			limit: limit
		};

		// 发送请求，使用Base的curl方法自动处理access_token
		const result = await this.curl(url, 'GET', params);

		return result;
	}
}

module.exports = GetPubTemplateTitleList;
