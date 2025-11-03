const Base = require('../Base');

/**
 * 微信小程序用户信息相关功能
 * @public {function} getPaidUnionid - 支付后获取unionid
 */
class GetPaidUnionid extends Base {
	constructor() {
		super();
	}

	/**
	 * 支付后获取unionid
	 * @description 用户在小程序内完成支付后，开发者可通过此接口获取用户的unionid。注意：只有小程序绑定了微信开放平台账号后，才可以通过此接口获取unionid。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/user-info/basic-info/getPaidUnionid.html
	 * @param {string} openid - 用户的openid，支付用户唯一标识
	 * @param {string} [transaction_id] - 微信支付订单号（可选，二选一）
	 * @param {string} [mch_id] - 微信支付分配的商户号（可选，与transaction_id配合使用）
	 * @param {string} [out_trade_no] - 微信支付商户订单号（可选，二选一，与mch_id配合使用）
	 * @returns {Promise<Object>} 包含用户unionid的对象
	 * 返回说明：
	 * - 成功时返回：
	 *   {
	 *     "unionid": "o6_bmjrPTlm6_2sgVt7hMZOPfL2M"
	 *   }
	 * - 失败时返回示例：
	 *   {
	 *     "errcode": 40003,
	 *     "errmsg": "invalid openid"
	 *   }
	 * 
	 * 注意事项：
	 * 1. 只有小程序绑定了微信开放平台账号后，才可以通过此接口获取unionid
	 * 2. transaction_id 和 out_trade_no 二选一，transaction_id 优先级更高
	 * 3. 如果使用 out_trade_no，必须同时提供 mch_id
	 * 4. 接口调用需要使用 access_token
	 * 
	 * @throws {Error} 当必填参数缺失或参数格式错误时抛出错误
	 * @example
	 * // 使用示例1：使用微信支付订单号
	 * const user = new User.GetPaidUnionid();
	 * try {
	 *   const result = await user.getPaidUnionid('用户的openid', '4200001234567890123456789012');
	 *   if (result.unionid) {
	 *     console.log('unionid:', result.unionid);
	 *   } else {
	 *     console.log('获取失败:', result.errmsg);
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 * 
	 * // 使用示例2：使用商户订单号
	 * const result = await user.getPaidUnionid('用户的openid', null, '商户号', '商户订单号');
	 */
	async getPaidUnionid(openid, transaction_id, mch_id, out_trade_no) {
		// 参数验证
		if (!openid) {
			throw new Error('openid不能为空');
		}

		if (typeof openid !== 'string') {
			throw new Error('openid必须是字符串');
		}

		// 验证 transaction_id 和 out_trade_no 至少提供一个
		if (!transaction_id && !out_trade_no) {
			throw new Error('transaction_id 和 out_trade_no 至少需要提供一个');
		}

		// 如果使用 out_trade_no，必须提供 mch_id
		if (out_trade_no && !mch_id) {
			throw new Error('使用 out_trade_no 时必须提供 mch_id');
		}

		// 构建请求URL
		const url = 'https://api.weixin.qq.com/wxa/getpaidunionid';

		// 构建请求参数
		const params = {
			openid: openid
		};

		// transaction_id 优先级更高，如果提供了 transaction_id，优先使用它
		if (transaction_id) {
			params.transaction_id = transaction_id;
		} else if (out_trade_no) {
			// 如果使用 out_trade_no，必须提供 mch_id（已在前面验证）
			params.out_trade_no = out_trade_no;
			params.mch_id = mch_id;
		}

		// 发送请求，使用Base的curl方法自动处理access_token
		const result = await this.curl(url, 'GET', params);

		return result;
	}
}

module.exports = GetPaidUnionid;

