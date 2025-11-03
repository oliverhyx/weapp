const Base = require('../../Base');

/**
 * 微信小程序直播 - 设置成员角色
 * @public {function} getRoleListdw - 设置成员角色
 */
class GetRoleListdw extends Base {
	constructor() {
		super();
	}

	/**
	 * 设置成员角色
	 * @description 设置直播间成员的角色。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/livebroadcast/role-management/getRoleListdw.html
	 * @param {Object} params - 角色参数对象
	 * @param {string} params.username - 成员微信号
	 * @param {number} params.role - 角色值，1：管理员，2：主播，3：运营者
	 * @returns {Promise<Object>} 包含设置结果的对象
	 * @throws {Error} 当必填参数缺失时抛出错误
	 * @example
	 * // 使用示例
	 * const role = new LiveBroadcast.RoleManagement.GetRoleListdw();
	 * try {
	 *   const result = await role.getRoleListdw({
	 *     username: "微信号",
	 *     role: 1
	 *   });
	 *   if (result.errcode === 0) {
	 *     console.log('设置成功');
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 */
	async getRoleListdw(params) {
		if (!params) throw new Error('params不能为空');
		if (!params.username) throw new Error('params.username不能为空');
		if (params.role === undefined || params.role === null) throw new Error('params.role不能为空');

		const url = 'https://api.weixin.qq.com/wxaapi/broadcast/role/addrole';
		return await this.curl(url, 'POST', params);
	}
}

module.exports = GetRoleListdw;

