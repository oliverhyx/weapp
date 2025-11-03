const Base = require('../Base');

/**
 * 微信小程序消息相关功能 - 修改动态消息
 * @public {function} setUpdatableMsg - 修改动态消息
 */
class SetUpdatableMsg extends Base {
	constructor() {
		super();
	}

	/**
	 * 修改动态消息
	 * @description 修改被分享的动态消息。详见动态消息。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/mp-message-management/updatable-message/setUpdatableMsg.html
	 * @param {string} activity_id - 动态消息的 ID，通过 createActivityId 接口获取
	 * @param {number} target_state - 动态消息修改后的状态，0：未开始，1：已开始
	 * @param {Object} template_info - 动态消息对应的模板信息
	 * @param {Array<Object>} template_info.parameter_list - 模板参数列表
	 * @param {string} template_info.parameter_list[].name - 参数名
	 * @param {string} template_info.parameter_list[].value - 参数值
	 * @returns {Promise<Object>} 包含修改结果的对象
	 * 返回说明：
	 * - 成功时返回：
	 *   {
	 *     "errcode": 0,
	 *     "errmsg": "ok"
	 *   }
	 * 
	 * 注意事项：
	 * 1. 接口调用需要使用 access_token
	 * 2. activity_id 必须是有效的，且未过期
	 * 3. target_state：0表示未开始，1表示已开始
	 * 4. template_info.parameter_list 中的参数需要匹配对应的模板格式
	 * 
	 * @throws {Error} 当必填参数缺失或参数格式错误时抛出错误
	 * @example
	 * // 使用示例
	 * const message = new Message.SetUpdatableMsg();
	 * try {
	 *   const result = await message.setUpdatableMsg(
	 *     'activity_id_from_create',
	 *     1, // 已开始
	 *     {
	 *       parameter_list: [
	 *         { name: 'member_count', value: '5' },
	 *         { name: 'room_limit', value: '10' }
	 *       ]
	 *     }
	 *   );
	 *   if (result.errcode === 0) {
	 *     console.log('动态消息修改成功');
	 *   } else {
	 *     console.log('修改失败:', result.errmsg);
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 */
	async setUpdatableMsg(activity_id, target_state, template_info) {
		// 参数验证
		if (!activity_id) {
			throw new Error('activity_id不能为空');
		}

		if (typeof activity_id !== 'string') {
			throw new Error('activity_id必须是字符串');
		}

		if (target_state === undefined || target_state === null) {
			throw new Error('target_state不能为空');
		}

		if (typeof target_state !== 'number' || ![0, 1].includes(target_state)) {
			throw new Error('target_state必须是0或1（0：未开始，1：已开始）');
		}

		if (!template_info) {
			throw new Error('template_info不能为空');
		}

		if (typeof template_info !== 'object' || !Array.isArray(template_info.parameter_list)) {
			throw new Error('template_info必须是包含parameter_list数组的对象');
		}

		// 构建请求URL
		const url = 'https://api.weixin.qq.com/cgi-bin/message/wxopen/updatablemsg/send';

		// 构建请求参数
		const params = {
			activity_id: activity_id,
			target_state: target_state,
			template_info: template_info
		};

		// 发送请求，使用Base的curl方法自动处理access_token
		const result = await this.curl(url, 'POST', params);

		return result;
	}
}

module.exports = SetUpdatableMsg;
