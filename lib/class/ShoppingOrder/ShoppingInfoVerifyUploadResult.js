const Base = require('../Base');

/**
 * 微信小程序购物订单 - 验证购物订单上传结果
 * @public {function} shoppingInfoVerifyUploadResult - 验证购物订单上传结果
 */
class ShoppingInfoVerifyUploadResult extends Base {
	constructor() {
		super();
	}

	/**
	 * 验证购物订单上传结果
	 * @description 验证购物订单上传结果。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/shopping-order/upload-result/ShoppingInfoVerifyUploadResult.html
	 * @param {Object} params - 验证参数对象
	 * @param {string} params.order_key - 订单关键信息
	 * @returns {Promise<Object>} 包含验证结果的对象
	 * 返回说明：
	 * - 成功时返回：
	 *   {
	 *     "errcode": 0,
	 *     "errmsg": "ok",
	 *     "verify_result": {}
	 *   }
	 * 
	 * 注意事项：
	 * 1. 接口调用需要使用 access_token
	 * 2. 订单关键信息需要准确
	 * 
	 * @throws {Error} 当必填参数缺失或参数格式错误时抛出错误
	 * @example
	 * // 使用示例
	 * const shoppingOrder = new ShoppingOrder.ShoppingInfoVerifyUploadResult();
	 * try {
	 *   const result = await shoppingOrder.shoppingInfoVerifyUploadResult({
	 *     order_key: {
	 *       order_number_type: 1,
	 *       trade_no: "订单号"
	 *     }
	 *   });
	 *   if (result.errcode === 0) {
	 *     console.log('验证结果:', result.verify_result);
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 */
	async shoppingInfoVerifyUploadResult(params) {
		// 参数验证
		if (!params) {
			throw new Error('params不能为空');
		}

		if (typeof params !== 'object' || Array.isArray(params)) {
			throw new Error('params必须是对象');
		}

		if (!params.order_key) {
			throw new Error('params.order_key不能为空');
		}

		// 构建请求URL
		const url = 'https://api.weixin.qq.com/channels/ec/order/shopping_info_verify_upload_result';

		// 发送请求，使用Base的curl方法自动处理access_token
		const result = await this.curl(url, 'POST', params);

		return result;
	}
}

module.exports = ShoppingInfoVerifyUploadResult;

