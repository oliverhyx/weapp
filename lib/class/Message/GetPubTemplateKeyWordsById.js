const Base = require('../Base');

/**
 * 微信小程序消息相关功能 - 订阅消息获取关键词列表
 * @public {function} getPubTemplateKeyWordsById - 获取订阅消息关键词列表
 */
class GetPubTemplateKeyWordsById extends Base {
	constructor() {
		super();
	}

	/**
	 * 获取订阅消息关键词列表
	 * @description 获取模板标题下的关键词列表。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/mp-message-management/subscribe-message/getPubTemplateKeyWordsById.html
	 * @param {string} tid - 模板标题 ID，可通过 getPubTemplateTitleList 接口获取
	 * @returns {Promise<Object>} 包含关键词列表的对象
	 * 返回说明：
	 * - 成功时返回：
	 *   {
	 *     "errcode": 0,
	 *     "errmsg": "ok",
	 *     "data": [
	 *       {
	 *         "kid": 1,
	 *         "name": "关键词名称",
	 *         "example": "示例内容",
	 *         "rule": "规则说明"
	 *       }
	 *     ]
	 *   }
	 * 
	 * 注意事项：
	 * 1. 接口调用需要使用 access_token
	 * 2. tid 必须是有效的模板标题ID
	 * 3. 关键词列表用于组合模板时选择合适的关键词
	 * 
	 * @throws {Error} 当必填参数缺失或参数格式错误时抛出错误
	 * @example
	 * // 使用示例
	 * const message = new Message.GetPubTemplateKeyWordsById();
	 * try {
	 *   const result = await message.getPubTemplateKeyWordsById('template_title_id');
	 *   if (result.errcode === 0) {
	 *     console.log('关键词列表:', result.data);
	 *   } else {
	 *     console.log('获取失败:', result.errmsg);
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 */
	async getPubTemplateKeyWordsById(tid) {
		// 参数验证
		if (!tid) {
			throw new Error('tid不能为空');
		}

		if (typeof tid !== 'string') {
			throw new Error('tid必须是字符串');
		}

		// 构建请求URL
		const url = 'https://api.weixin.qq.com/wxaapi/newtmpl/getpubtemplatekeywords';

		// 构建请求参数
		const params = {
			tid: tid
		};

		// 发送请求，使用Base的curl方法自动处理access_token
		const result = await this.curl(url, 'GET', params);

		return result;
	}
}

module.exports = GetPubTemplateKeyWordsById;
