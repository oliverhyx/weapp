const Base = require('../Base');

/**
 * 微信小程序消息相关功能 - 创建动态消息的activity_id
 * @public {function} createActivityId - 创建动态消息的activity_id
 */
class CreateActivityId extends Base {
	constructor() {
		super();
	}

	/**
	 * 创建动态消息的activity_id
	 * @description 该接口用于创建被分享动态消息或私密消息的 activity_id。详见动态消息。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/mp-message-management/updatable-message/createActivityId.html
	 * @param {string} [openid] - 为私密消息创建activity_id时，指定分享者为openid用户。其余用户不能用此activity_id分享私密消息。openid与unionid填一个即可。私密消息暂不支持云函数生成activity id。
	 * @param {string} [unionid] - 为私密消息创建activity_id时，指定分享者为unionid用户。其余用户不能用此activity_id分享私密消息。openid与unionid填一个即可。私密消息暂不支持云函数生成activity id。
	 * @returns {Promise<Object>} 包含activity_id的对象
	 * 返回说明：
	 * - 成功时返回：
	 *   {
	 *     "errcode": 0,
	 *     "errmsg": "ok",
	 *     "activity_id": "xxxxxxxxxxxxx",
	 *     "expiration_time": 1600000000
	 *   }
	 * - activity_id：动态消息的 ID
	 * - expiration_time：activity_id 的过期时间戳。默认24小时后过期。
	 * 
	 * 注意事项：
	 * 1. 接口调用需要使用 access_token
	 * 2. 为私密消息创建时，openid与unionid填一个即可
	 * 3. 私密消息暂不支持云函数生成activity id
	 * 4. activity_id 默认24小时后过期
	 * 
	 * @throws {Error} 当参数格式错误时抛出错误
	 * @example
	 * // 使用示例1：创建普通动态消息的activity_id
	 * const message = new Message.CreateActivityId();
	 * try {
	 *   const result = await message.createActivityId();
	 *   if (result.errcode === 0) {
	 *     console.log('activity_id:', result.activity_id);
	 *     console.log('过期时间:', new Date(result.expiration_time * 1000));
	 *   } else {
	 *     console.log('创建失败:', result.errmsg);
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 * 
	 * @example
	 * // 使用示例2：为私密消息创建activity_id
	 * const message = new Message.CreateActivityId();
	 * try {
	 *   const result = await message.createActivityId('user_openid');
	 *   if (result.errcode === 0) {
	 *     console.log('私密消息activity_id:', result.activity_id);
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 */
	async createActivityId(openid, unionid) {
		// 参数验证
		if (openid && typeof openid !== 'string') {
			throw new Error('openid必须是字符串');
		}

		if (unionid && typeof unionid !== 'string') {
			throw new Error('unionid必须是字符串');
		}

		// 构建请求URL
		const url = 'https://api.weixin.qq.com/cgi-bin/message/wxopen/activityid/create';

		// 构建请求参数
		const params = {};
		if (openid) {
			params.openid = openid;
		}
		if (unionid) {
			params.unionid = unionid;
		}

		// 发送请求，使用Base的curl方法自动处理access_token
		// 注意：这是GET请求，但参数通过URL查询字符串传递
		const result = await this.curl(url, 'GET', params);

		return result;
	}
}

module.exports = CreateActivityId;
