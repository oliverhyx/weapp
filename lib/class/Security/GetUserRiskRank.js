const Base = require('../Base');

/**
 * 微信小程序安全相关功能 - 获取用户安全等级
 * @public {function} getUserRiskRank - 获取用户安全等级
 */
class GetUserRiskRank extends Base {
	constructor() {
		super();
	}

	/**
	 * 获取用户安全等级
	 * @description 根据用户上报的各类信息，判断用户是否有安全风险，获取用户的安全等级，无需用户确认授权。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/sec-center/safety-control-capability/getUserRiskRank.html
	 * @param {string} openid - 用户的openid
	 * @param {number} [scene=1] - 场景值，0：注册，1：营销作弊；如果不填写scene字段，默认值为1
	 * @param {string} [appid] - 小程序appid，可填可不填，不填的话会取当前实例的appid；如果调用接口报错openid与appid不匹配，请传入正确的appid
	 * @returns {Promise<Object>} 包含用户安全等级的对象
	 * 返回说明：
	 * - 成功时返回：
	 *   {
	 *     "errcode": 0,
	 *     "errmsg": "ok",
	 *     "risk_rank": 0
	 *   }
	 * - risk_rank 说明：
	 *   - 0：风险等级0，安全可靠
	 *   - 1：风险等级1，轻度风险
	 *   - 2：风险等级2，中度风险
	 *   - 3：风险等级3，重度风险
	 *   - 4：风险等级4，极度风险
	 * 
	 * 注意事项：
	 * 1. scene场景值：0-注册，1-营销作弊；如果不填写，默认值为1
	 * 2. 接口调用需要使用 access_token
	 * 3. 如果返回错误码43104（appid与openid不匹配），请传入正确的appid参数
	 * 4. 需要用户访问记录，用户未在近两小时访问小程序会返回错误码 61010
	 * 5. 建议在用户进行重要操作前调用此接口，评估用户风险等级
	 * 
	 * @throws {Error} 当必填参数缺失或参数格式错误时抛出错误
	 * @example
	 * // 使用示例1：获取注册场景的用户安全等级
	 * const security = new Security.GetUserRiskRank();
	 * try {
	 *   const result = await security.getUserRiskRank('openid123', 0);
	 *   if (result.errcode === 0) {
	 *     const riskLevel = result.risk_rank;
	 *     console.log('用户风险等级:', riskLevel);
	 *     if (riskLevel === 0) {
	 *       console.log('安全可靠');
	 *     } else if (riskLevel <= 2) {
	 *       console.log('轻度到中度风险，建议谨慎处理');
	 *     } else {
	 *       console.log('重度风险，建议拒绝或人工审核');
	 *     }
	 *   } else {
	 *     console.log('获取失败:', result.errmsg);
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 * 
	 * // 使用示例2：营销作弊场景检测（默认场景）
	 * const result = await security.getUserRiskRank('openid123');
	 * 
	 * // 使用示例3：指定appid
	 * const result = await security.getUserRiskRank('openid123', 1, 'wxappid123456');
	 */
	async getUserRiskRank(openid, scene = 1, appid) {
		// 参数验证
		if (!openid) {
			throw new Error('openid不能为空');
		}

		if (typeof openid !== 'string') {
			throw new Error('openid必须是字符串');
		}

		if (scene !== undefined && ![0, 1].includes(scene)) {
			throw new Error('scene场景值错误，0-注册，1-营销作弊');
		}

		// 构建请求URL
		const url = 'https://api.weixin.qq.com/wxa/getuserriskrank';

		// 构建请求参数
		const params = {
			openid: openid,
			scene: scene || 1
		};

		// 如果指定了appid，使用指定的appid，否则使用实例的appid
		if (appid) {
			params.appid = appid;
		} else {
			params.appid = this.appid;
		}

		// 发送请求，使用Base的curl方法自动处理access_token
		const result = await this.curl(url, 'POST', params);

		return result;
	}
}

module.exports = GetUserRiskRank;

