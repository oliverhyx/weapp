const Base = require('../Base');

/**
 * 微信小程序消息相关功能 - 订阅消息添加模板
 * @public {function} addMessageTemplate - 添加订阅消息模板
 */
class AddMessageTemplate extends Base {
	constructor() {
		super();
	}

	/**
	 * 添加订阅消息模板
	 * @description 组合模板并添加至帐号下的个人模板库。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/mp-message-management/subscribe-message/addMessageTemplate.html
	 * @param {string} tid - 模板标题 ID，可通过 getPubTemplateTitleList 接口获取
	 * @param {Array<number>} kidList - 模板关键词 ID 列表，可通过 getPubTemplateKeyWordsById 接口获取，最多支持5个关键词
	 * @param {string} [sceneDesc] - 服务场景描述，15个字以内
	 * @returns {Promise<Object>} 包含添加结果的对象
	 * 返回说明：
	 * - 成功时返回：
	 *   {
	 *     "errcode": 0,
	 *     "errmsg": "ok",
	 *     "priTmplId": "个人模板ID"
	 *   }
	 * - priTmplId：个人模板ID，用于发送订阅消息
	 * 
	 * 注意事项：
	 * 1. 接口调用需要使用 access_token
	 * 2. tid 必须是有效的模板标题ID
	 * 3. kidList 最多支持5个关键词
	 * 4. sceneDesc 为可选参数，最多15个字
	 * 5. 添加成功后返回 priTmplId，可用于发送订阅消息
	 * 
	 * @throws {Error} 当必填参数缺失或参数格式错误时抛出错误
	 * @example
	 * // 使用示例
	 * const message = new Message.AddMessageTemplate();
	 * try {
	 *   const result = await message.addMessageTemplate(
	 *     'template_title_id',
	 *     [1, 2, 3],
	 *     '订单通知'
	 *   );
	 *   if (result.errcode === 0) {
	 *     console.log('模板添加成功，个人模板ID:', result.priTmplId);
	 *   } else {
	 *     console.log('添加失败:', result.errmsg);
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 */
	async addMessageTemplate(tid, kidList, sceneDesc) {
		// 参数验证
		if (!tid) {
			throw new Error('tid不能为空');
		}

		if (typeof tid !== 'string') {
			throw new Error('tid必须是字符串');
		}

		if (!kidList) {
			throw new Error('kidList不能为空');
		}

		if (!Array.isArray(kidList)) {
			throw new Error('kidList必须是数组');
		}

		if (kidList.length === 0) {
			throw new Error('kidList不能为空数组');
		}

		if (kidList.length > 5) {
			throw new Error('kidList最多支持5个关键词');
		}

		if (sceneDesc && typeof sceneDesc !== 'string') {
			throw new Error('sceneDesc必须是字符串');
		}

		if (sceneDesc && sceneDesc.length > 15) {
			throw new Error('sceneDesc最多15个字');
		}

		// 构建请求URL
		const url = 'https://api.weixin.qq.com/wxaapi/newtmpl/addtemplate';

		// 构建请求参数
		const params = {
			tid: tid,
			kidList: kidList
		};

		if (sceneDesc) {
			params.sceneDesc = sceneDesc;
		}

		// 发送请求，使用Base的curl方法自动处理access_token
		const result = await this.curl(url, 'POST', params);

		return result;
	}
}

module.exports = AddMessageTemplate;
