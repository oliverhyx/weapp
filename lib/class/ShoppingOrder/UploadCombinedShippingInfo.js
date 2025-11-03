const Base = require('../Base');

/**
 * 微信小程序购物订单 - 上传合单物流信息
 * @public {function} uploadCombinedShippingInfo - 上传合单物流信息
 */
class UploadCombinedShippingInfo extends Base {
	constructor() {
		super();
	}

	/**
	 * 上传合单物流信息
	 * @description 上传合单物流信息。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/shopping-order/shopping-detail/uploadCombinedShippingInfo.html
	 * @param {Object} params - 合单物流信息参数对象
	 * @param {string} params.order_key - 订单关键信息
	 * @param {Object} params.delivery_list - 物流信息列表
	 * @returns {Promise<Object>} 包含上传结果的对象
	 * 返回说明：
	 * - 成功时返回：
	 *   {
	 *     "errcode": 0,
	 *     "errmsg": "ok"
	 *   }
	 * 
	 * 注意事项：
	 * 1. 接口调用需要使用 access_token
	 * 2. 合单物流信息需要完整准确
	 * 
	 * @throws {Error} 当必填参数缺失或参数格式错误时抛出错误
	 * @example
	 * // 使用示例
	 * const shoppingOrder = new ShoppingOrder.UploadCombinedShippingInfo();
	 * try {
	 *   const result = await shoppingOrder.uploadCombinedShippingInfo({
	 *     order_key: {
	 *       order_number_type: 1,
	 *       trade_no: "订单号"
	 *     },
	 *     delivery_list: []
	 *   });
	 *   if (result.errcode === 0) {
	 *     console.log('上传成功');
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 */
	async uploadCombinedShippingInfo(params) {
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

		if (!params.delivery_list) {
			throw new Error('params.delivery_list不能为空');
		}

		// 构建请求URL
		const url = 'https://api.weixin.qq.com/channels/ec/order/upload_combined_shipping_info';

		// 发送请求，使用Base的curl方法自动处理access_token
		const result = await this.curl(url, 'POST', params);

		return result;
	}
}

module.exports = UploadCombinedShippingInfo;

