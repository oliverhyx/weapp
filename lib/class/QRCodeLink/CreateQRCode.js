const Base = require('../Base');
const request = require('request');

/**
 * 微信小程序码相关功能
 * @public {function} createQRCode - 获取小程序二维码
 */
class CreateQRCode extends Base {
	constructor() {
		super();
	}

	/**
	 * 获取小程序二维码
	 * @description 该接口用于获取小程序二维码，适用于需要的码数量较少的业务场景。通过该接口生成的小程序二维码，永久有效，有数量限制（与 getQRCode 总共生成的码数量限制为 100,000）。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/qrcode-link/qr-code/createQRCode.html
	 * @param {string} path - 扫码进入的小程序页面路径，最大长度 128 字节，不能为空；对于小游戏，可以只传入 query 部分，来实现传参效果，如：传入 "?foo=bar"，即可在 wx.getLaunchOptionsSync() 中的 query 参数获取到 {foo:"bar"}
	 * @param {number} [width=430] - 二维码的宽度，单位 px。最小 280px，最大 1280px
	 * @returns {Promise<Buffer|Object>} 成功时返回图片 Buffer，失败时返回包含错误信息的对象
	 * 返回说明：
	 * - 成功时返回：图片 Buffer
	 * - 失败时返回示例：
	 *   {
	 *     "errcode": 40159,
	 *     "errmsg": "invalid length for path or thedata is not json string"
	 *   }
	 * 
	 * 注意事项：
	 * 1. 如果调用成功，会直接返回图片二进制内容，如果请求失败，会返回 JSON 格式的数据
	 * 2. POST 参数需要转成 JSON 字符串，不支持 form 表单提交
	 * 3. 与 getQRCode 总共生成的码数量限制为 100,000，请谨慎调用
	 * 4. 已生成码数量参考 HTTP Header 的 Num-Used
	 * 
	 * @throws {Error} 当必填参数缺失或参数格式错误时抛出错误
	 * @example
	 * // 使用示例
	 * const qrcode = new QRCodeLink.CreateQRCode();
	 * try {
	 *   const result = await qrcode.createQRCode('pages/index/index?id=1', 430);
	 *   if (Buffer.isBuffer(result)) {
	 *     fs.writeFileSync('qrcode.png', result);
	 *     console.log('小程序二维码生成成功');
	 *   } else {
	 *     console.log('生成失败:', result.errmsg);
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 */
	async createQRCode(path, width = 430) {
		// 参数验证
		if (!path) {
			throw new Error('path不能为空');
		}

		if (typeof path !== 'string') {
			throw new Error('path必须是字符串');
		}

		if (path.length > 128) {
			throw new Error('path最大长度为128字节');
		}

		if (width && (width < 280 || width > 1280)) {
			throw new Error('width必须在280到1280之间');
		}

		// 构建请求URL
		const url = 'https://api.weixin.qq.com/cgi-bin/wxaapp/createwxaqrcode';

		// 构建请求参数
		const params = {
			path: path,
			width: width
		};

		// 获取 access_token
		const access_token = await this.getAccessToken(url);
		const requestUrl = `${url}?access_token=${access_token}`;

		// 发送请求，此接口返回图片二进制，需要特殊处理
		return new Promise((resolve, reject) => {
			request({
				url: requestUrl,
				method: 'POST',
				body: JSON.stringify(params),
				encoding: null, // 重要：不自动编码，获取原始Buffer
				headers: {
					'Content-Type': 'application/json'
				}
			}, (error, response, body) => {
				if (error) {
					reject(error);
					return;
				}

				// 检查响应类型
				const contentType = response.headers['content-type'] || '';
				
				// 如果是图片，返回Buffer
				if (contentType.includes('image/') || contentType.includes('application/octet-stream')) {
					// 检查是否有Num-Used头
					const numUsed = response.headers['num-used'];
					if (numUsed) {
						console.log(`已生成码数量: ${numUsed}`);
					}
					resolve(body); // body已经是Buffer
				} else {
					// 如果不是图片，尝试解析JSON错误信息
					try {
						const jsonBody = JSON.parse(body.toString());
						if (jsonBody.errcode) {
							resolve(jsonBody); // 返回错误信息
						} else {
							resolve(body); // 返回原始Buffer
						}
					} catch (e) {
						resolve(body); // 解析失败，返回原始Buffer
					}
				}
			});
		});
	}
}

module.exports = CreateQRCode;

