const Base = require('../Base');

/**
 * 微信小程序Short Link相关功能
 * @public {function} generateShortLink - 获取ShortLink
 */
class GenerateShortLink extends Base {
	constructor() {
		super();
	}

	/**
	 * 获取ShortLink
	 * @description 获取小程序 Short Link，适用于微信内拉起小程序的业务场景。目前只开放给电商类目(具体包含以下一级类目：电商平台、商家自营、跨境电商)。通过该接口，可以选择生成到期失效和永久有效的小程序短链，永久有效的小程序 Short Link 数量限制为 100,000，请谨慎调用。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/qrcode-link/short-link/generateShortLink.html
	 * @param {string} page_url - 通过 Short Link 进入的小程序页面路径，必须是已经发布的小程序存在的页面，可携带 query，最大1024个字符
	 * @param {string} [page_title] - 页面标题，不能包含违法信息，超过20字符会用... 截断
	 * @param {boolean} [is_permanent=false] - 生成的 Short Link 类型，永久有效：true，到期失效：false。默认永久有效
	 * @param {number} [expire_time] - 到期失效的 Short Link 的失效时间，为 Unix 时间戳。生成的到期失效 Short Link 在该时间前有效。最长有效期为30天。is_permanent 为 false 时必填
	 * @returns {Promise<Object>} 包含Short Link的对象
	 * 返回说明：
	 * - 成功时返回：
	 *   {
	 *     "errcode": 0,
	 *     "errmsg": "ok",
	 *     "link": "https://wxa.url.cn/xxxxx"
	 *   }
	 * - 失败时返回示例：
	 *   {
	 *     "errcode": 40001,
	 *     "errmsg": "invalid access_token"
	 *   }
	 * 
	 * 注意事项：
	 * 1. 目前只开放给电商类目（电商平台、商家自营、跨境电商）
	 * 2. 永久有效的小程序 Short Link 数量限制为 100,000
	 * 3. 到期失效的 Short Link 最长有效期为30天
	 * 4. page_url 最大1024个字符
	 * 5. page_title 超过20字符会用... 截断
	 * 
	 * @throws {Error} 当必填参数缺失或参数格式错误时抛出错误
	 * @example
	 * // 使用示例1：生成永久有效的Short Link
	 * const shortLink = new QRCodeLink.GenerateShortLink();
	 * try {
	 *   const result = await shortLink.generateShortLink('pages/index/index?id=123', '页面标题');
	 *   if (result.errcode === 0) {
	 *     console.log('Short Link:', result.link);
	 *   } else {
	 *     console.log('生成失败:', result.errmsg);
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 * 
	 * // 使用示例2：生成到期失效的Short Link
	 * const expireTime = Math.floor(Date.now() / 1000) + 86400; // 24小时后过期
	 * const result = await shortLink.generateShortLink('pages/index/index?id=123', '页面标题', false, expireTime);
	 */
	async generateShortLink(page_url, page_title, is_permanent = false, expire_time) {
		// 参数验证
		if (!page_url) {
			throw new Error('page_url不能为空');
		}

		if (typeof page_url !== 'string') {
			throw new Error('page_url必须是字符串');
		}

		if (page_url.length > 1024) {
			throw new Error('page_url最大长度为1024个字符');
		}

		if (!is_permanent) {
			if (!expire_time) {
				throw new Error('is_permanent为false时，expire_time必填');
			}
			if (typeof expire_time !== 'number') {
				throw new Error('expire_time必须是数字（Unix时间戳）');
			}
			// 检查最长有效期30天
			const maxExpireTime = Math.floor(Date.now() / 1000) + (30 * 24 * 60 * 60);
			if (expire_time > maxExpireTime) {
				throw new Error('expire_time最长有效期为30天');
			}
		}

		// 构建请求URL
		const url = 'https://api.weixin.qq.com/wxa/genwxashortlink';

		// 构建请求参数
		const params = {
			page_url: page_url,
			is_permanent: is_permanent
		};

		if (page_title) {
			params.page_title = page_title;
		}

		if (!is_permanent && expire_time) {
			params.expire_time = expire_time;
		}

		// 发送请求，使用Base的curl方法自动处理access_token
		const result = await this.curl(url, 'POST', params);

		return result;
	}
}

module.exports = GenerateShortLink;

