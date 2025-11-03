const Base = require('../../Base');

/**
 * 微信小程序直播 - 查询成员列表
 * @public {function} getRoleList - 查询成员列表
 */
class GetRoleList extends Base {
	constructor() {
		super();
	}

	/**
	 * 查询成员列表
	 * @description 查询直播间成员列表。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/livebroadcast/role-management/getRoleList.html
	 * @param {Object} [params] - 查询参数对象
	 * @param {number} [params.role] - 角色值，1：管理员，2：主播，3：运营者，0：所有角色
	 * @param {number} [params.offset] - 偏移量，从0开始
	 * @param {number} [params.limit] - 每页数量，最大100
	 * @param {string} [params.keyword] - 搜索关键词，可以是微信号或昵称
	 * @returns {Promise<Object>} 包含成员列表的对象
	 * @example
	 * // 使用示例
	 * const role = new LiveBroadcast.RoleManagement.GetRoleList();
	 * try {
	 *   const result = await role.getRoleList({
	 *     role: 1,
	 *     offset: 0,
	 *     limit: 20
	 *   });
	 *   if (result.errcode === 0) {
	 *     console.log('成员列表:', result.list);
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 */
	async getRoleList(params = {}) {
		const url = 'https://api.weixin.qq.com/wxaapi/broadcast/role/getrolelist';
		return await this.curl(url, 'POST', params);
	}
}

module.exports = GetRoleList;

