const Base = require('../Base');

/**
 * 微信小程序URL Link相关功能
 * @public {function} generateUrlLink - 获取加密URLLink
 */
class GenerateUrlLink extends Base {
	constructor() {
		super();
	}

	/**
	 * 获取加密URLLink
	 * @description 获取小程序 URL Link，适用于短信、邮件、网页、微信内等拉起小程序的业务场景。通过该接口，可以选择生成到期失效和永久有效的小程序链接，有数量限制，永久有效的小程序 URL Link 数量限制为 100,000，请谨慎调用。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/qrcode-link/url-link/generateUrlLink.html
	 * @param {string} path - 通过 URL Link 进入的小程序页面路径，必须是已经发布的小程序存在的页面，不可携带 query。path 为空时会跳转小程序主页
	 * @param {string} [query] - 通过 URL Link 进入小程序时的 query，最大128个字符，只支持数字，大小写英文以及部分特殊字符：!#$&'()*+,/:;=?@-._~%
	 * @param {string} [env_version='release'] - 要打开的小程序版本。正式版为 "release"，体验版为 "trial"，开发版为 "develop"，默认为正式版
	 * @param {boolean} [is_expire=false] - 生成的 URL Link 类型，到期失效：true，永久有效：false。默认永久有效
	 * @param {number} [expire_time] - 到期失效的 URL Link 的失效时间，为 Unix 时间戳。生成的到期失效 URL Link 在该时间前有效。最长有效期为1年。is_expire 为 true 时必填
	 * @param {number} [expire_type=0] - 到期失效的 URL Link 的失效类型，失效时间：0，失效间隔天数：1。默认为0
	 * @param {number} [expire_interval] - 到期失效的 URL Link 的失效间隔天数。生成的到期失效 URL Link 在该间隔时间到达前有效。最长间隔天数为365天。expire_type 为 1 时必填
	 * @returns {Promise<Object>} 包含URL Link的对象
	 * 返回说明：
	 * - 成功时返回：
	 *   {
	 *     "errcode": 0,
	 *     "errmsg": "ok",
	 *     "url_link": "https://wxaurl.cn/xxxxx"
	 *   }
	 * - 失败时返回示例：
	 *   {
	 *     "errcode": 40001,
	 *     "errmsg": "invalid access_token"
	 *   }
	 * 
	 * 注意事项：
	 * 1. 永久有效的小程序 URL Link 数量限制为 100,000
	 * 2. 到期失效的 URL Link 最长有效期为1年
	 * 3. path 必须是已经发布的小程序存在的页面，不可携带 query
	 * 4. query 最大128个字符
	 * 
	 * @throws {Error} 当必填参数缺失或参数格式错误时抛出错误
	 * @example
	 * // 使用示例1：生成永久有效的URL Link
	 * const urlLink = new QRCodeLink.GenerateUrlLink();
	 * try {
	 *   const result = await urlLink.generateUrlLink('pages/index/index', 'id=123');
	 *   if (result.errcode === 0) {
	 *     console.log('URL Link:', result.url_link);
	 *   } else {
	 *     console.log('生成失败:', result.errmsg);
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 * 
	 * // 使用示例2：生成到期失效的URL Link
	 * const expireTime = Math.floor(Date.now() / 1000) + 86400; // 24小时后过期
	 * const result = await urlLink.generateUrlLink('pages/index/index', 'id=123', 'release', true, expireTime);
	 */
	async generateUrlLink(path, query, env_version = 'release', is_expire = false, expire_time, expire_type = 0, expire_interval) {
		// 参数验证
		if (query && query.length > 128) {
			throw new Error('query最大长度为128个字符');
		}

		if (is_expire) {
			if (expire_type === 0) {
				if (!expire_time) {
					throw new Error('is_expire为true且expire_type为0时，expire_time必填');
				}
				if (typeof expire_time !== 'number') {
					throw new Error('expire_time必须是数字（Unix时间戳）');
				}
			} else if (expire_type === 1) {
				if (!expire_interval) {
					throw new Error('expire_type为1时，expire_interval必填');
				}
				if (typeof expire_interval !== 'number' || expire_interval < 1 || expire_interval > 365) {
					throw new Error('expire_interval必须是1到365之间的数字');
				}
			}
		}

		// 构建请求URL
		const url = 'https://api.weixin.qq.com/wxa/generate_urllink';

		// 构建请求参数
		const params = {
			path: path || '',
			env_version: env_version,
			is_expire: is_expire
		};

		if (query) {
			params.query = query;
		}

		if (is_expire) {
			params.expire_type = expire_type;
			if (expire_type === 0 && expire_time) {
				params.expire_time = expire_time;
			}
			if (expire_type === 1 && expire_interval) {
				params.expire_interval = expire_interval;
			}
		}

		// 发送请求，使用Base的curl方法自动处理access_token
		const result = await this.curl(url, 'POST', params);

		return result;
	}
}

module.exports = GenerateUrlLink;

