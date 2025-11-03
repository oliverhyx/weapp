//#region 导入依赖
const request = require("request"); // HTTP请求库
const crypto = require("crypto"); // 加密库，用于生成签名
const config = require('../config'); // 配置文件
const path = require('path'); // 路径处理
const fs = require('fs'); // 文件系统操作
//#endregion

/**
 * 微信小程序API基础类
 * 处理access_token的获取和缓存等基础功能
 * @public {function} getAccessToken - 获取access_token
 * @public {function} curl - 发送HTTP请求
 */
class Base {

	constructor() {
		this.appid = config.getConfig('weapp_appid'); // 小程序 AppID
		this.secret = config.getConfig('weapp_secret'); // 小程序 AppSecret
		this.cache_mode = config.getConfig('cache_mode') || 'file'; // 缓存模式，默认为文件缓存
		if (this.cache_mode === 'file') {
			// 设置token存储路径
			this.tokenDir = path.resolve(process.cwd(), '.neuit');
			this.tokenFile = path.join(this.tokenDir, `${this.secret}_access_token.json`);
		}
	}

	//#region 公开方法

	/**
	 * 获取access_token
	 * @description 获取小程序接口调用凭证。access_token有效期为7200秒（2小时），需要定时刷新
	 * @param {string} _url - 请求的URL
	 * @returns {Promise<string>} access_token
	 * @example
	 * // 获取 access_token 示例
	 * const token = await base.getAccessToken('https://api.weixin.qq.com/cgi-bin/user/get');
	 */
	async getAccessToken(_url) {
		// 如果是获取token的接口，直接返回空字符串，避免循环调用
		if (_url === 'https://api.weixin.qq.com/cgi-bin/token') {
			return '';
		}

		if (this.cache_mode === 'file') {
			try {
				const token = await this.getTokenFromFile();
				if (token) {
					return token;
				}
			} catch (error) {
				console.error('读取access_token出错:', error);
			}
			// 如果到这里，说明文件不存在、token已过期或发生错误，需要重新获取
			const newToken = await this.fetchAccessToken();
			return newToken.access_token;
		}
		return '';
	}

	/**
	 * 发送HTTP请求
	 * @description 发送HTTP请求到微信小程序API，自动处理access_token的添加
	 * @param {string} _url - 请求地址
	 * @param {string} _method - 请求方法 (GET/POST)
	 * @param {Object} _params - 请求参数
	 * @returns {Promise<Object>} 响应结果
	 * @example
	 * // GET请求示例
	 * const result = await base.curl('https://api.weixin.qq.com/cgi-bin/user/get', 'GET', { openid: 'xxx' });
	 * 
	 * // POST请求示例
	 * const result = await base.curl('https://api.weixin.qq.com/cgi-bin/message/subscribe/send', 'POST', { touser: 'xxx' });
	 */
	async curl(_url, _method, _params) {
		const data = {
			..._params
		};
		const access_token = await this.getAccessToken(_url); // 获取访问令牌
		const params = this.removeControlProperties(data); // 清理请求参数
		
		return new Promise((resolve, reject) => {
			const options = {
				url: _url,
				method: _method,
				json: true,
				headers: {
					'Content-Type': 'application/json',
					'Accept': '*/*' // 接受所有类型的响应
				}
			};

			const url = _url + '?access_token=' + access_token;

			if (_method.toUpperCase() === 'GET') {
				// GET请求将参数添加到URL查询字符串
				const queryString = new URLSearchParams(params).toString();
				options.url = `${url}${url.includes('?') ? '&' : '?'}${queryString}`;
			} else {
				// POST等其他方法将数据放在body中
				options.url = url;
				options.body = params;
			}

			console.log(`请求：${options.url}`);
			request(options, (error, response, body) => {
				if (error) {
					reject(error);
				} else {
					resolve(body);
				}
			});
		});
	}

	//#endregion

	//#region 内部方法

	/**
	 * 从微信服务器获取新的access_token
	 * @description 调用微信API获取access_token，API地址：https://api.weixin.qq.com/cgi-bin/token
	 * @returns {Promise<Object>} 包含access_token的响应对象
	 * @private
	 */
	async fetchAccessToken() {
		// 直接使用 request 发送请求，避免循环调用
		return new Promise((resolve, reject) => {
			const url = `https://api.weixin.qq.com/cgi-bin/token?grant_type=client_credential&appid=${this.appid}&secret=${this.secret}`;
			
			request({
				url: url,
				method: 'GET',
				json: true
			}, (error, response, body) => {
				if (error) {
					reject(error);
					return;
				}

				if (body.errcode) {
					reject(new Error(`获取access_token失败：${body.errmsg} (错误码: ${body.errcode})`));
					return;
				}

				if (this.cache_mode === 'file' && body.access_token) {
					this.saveTokenToFile(body).then(() => {
						resolve(body);
					}).catch((err) => {
						console.error('保存access_token到文件失败:', err);
						resolve(body); // 即使保存失败也返回token
					});
				} else {
					resolve(body);
				}
			});
		});
	}

	/**
	 * 将token信息保存到文件中
	 * @param {Object} tokenData - 包含access_token的数据对象
	 * @private
	 */
	async saveTokenToFile(tokenData) {
		const data = {
			...tokenData,
			expires_at: Date.now() + (tokenData.expires_in * 1000) // 设置过期时间
		};

		// 确保存储目录存在
		if (!fs.existsSync(this.tokenDir)) {
			fs.mkdirSync(this.tokenDir, {
				recursive: true
			});
		}

		// 写入token文件
		fs.writeFileSync(this.tokenFile, JSON.stringify(data, null, 2), 'utf8');
	}

	/**
	 * 从文件中读取token信息
	 * @returns {Promise<string|null>} 有效的access_token或null
	 * @private
	 */
	async getTokenFromFile() {
		if (fs.existsSync(this.tokenFile)) {
			try {
				const tokenData = JSON.parse(fs.readFileSync(this.tokenFile, 'utf8'));
				console.log(`缓存参数：${JSON.stringify(tokenData)}`);
				// 提前5分钟刷新token，确保token有效
				const refreshTime = tokenData.expires_at - (5 * 60 * 1000);
				if (Date.now() < refreshTime) {
					return tokenData.access_token;
				}
			} catch (error) {
				console.error('读取access_token出错:', error);
			}
		}
		return null;
	}

	/**
	 * 处理请求参数，移除空值属性
	 * @param {Object} obj - 原始参数对象
	 * @returns {Object} 处理后的参数对象
	 * @private
	 */
	removeControlProperties(obj) {
		const result = {};
		for (const key in obj) {
			// 过滤掉值为空字符串、null或undefined的属性
			if (obj[key] !== null && obj[key] !== undefined && obj[key] !== '') {
				result[key] = obj[key];
			}
		}
		return result;
	}
	//#endregion
}

module.exports = Base;

