const Base = require('../Base');
const request = require('request');

/**
 * 微信小程序码相关功能
 * @public {function} getUnlimitedQRCode - 获取不限制的小程序码
 */
class GetUnlimitedQRCode extends Base {
	constructor() {
		super();
	}

	/**
	 * 获取不限制的小程序码
	 * @description 该接口用于获取小程序码，适用于需要的码数量极多的业务场景。通过该接口生成的小程序码，永久有效，数量暂无限制。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/qrcode-link/qr-code/getUnlimitedQRCode.html
	 * @param {string} scene - 最大32个可见字符，只支持数字，大小写英文以及部分特殊字符：!#$&'()*+,/:;=?@-._~，其它字符请自行编码为合法字符（因不支持%，中文无法使用 urlencode 处理，请使用其他编码方式）
	 * @param {string} [page] - 必须是已经发布的小程序存在的页面（否则报错），例如 "pages/index/index" ,根路径前不要加加 "/",不能携带参数（参数请放在scene字段里），如果不填写这个字段，默认跳主页面
	 * @param {number} [width=430] - 二维码的宽度，单位 px。最小 280px，最大 1280px
	 * @param {boolean} [auto_color=false] - 自动配置线条颜色，如果颜色依然是黑色，则说明不建议配置主色调
	 * @param {Object} [line_color] - auto_color 为 false 时生效，使用 rgb 设置颜色 例如 {"r":"xxx","g":"xxx","b":"xxx"} 十进制表示，默认值 {"r":0,"g":0,"b":0}
	 * @param {boolean} [is_hyaline=false] - 是否需要透明底色，为 true 时，生成透明底色的小程序码
	 * @param {string} [env_version='release'] - 要打开的小程序版本。正式版为 "release"，体验版为 "trial"，开发版为 "develop"。默认是正式版
	 * @param {boolean} [check_path=true] - 检查 page 是否存在，为 true 时 page 必须是已经发布的小程序存在的页面（否则报错）；为 false 时允许小程序未发布或者 page 不存在， 但 page 有数量上限（60000个）请谨慎使用
	 * @returns {Promise<Buffer|Object>} 成功时返回图片 Buffer，失败时返回包含错误信息的对象
	 * 返回说明：
	 * - 成功时返回：图片 Buffer
	 * - 失败时返回示例：
	 *   {
	 *     "errcode": 40001,
	 *     "errmsg": "invalid access_token"
	 *   }
	 * 
	 * 注意事项：
	 * 1. 如果调用成功，会直接返回图片二进制内容，如果请求失败，会返回 JSON 格式的数据
	 * 2. POST 参数需要转成 JSON 字符串，不支持 form 表单提交
	 * 3. scene 参数最大32个可见字符
	 * 4. check_path 为 false 时，page 有数量上限（60000个）
	 * 
	 * @throws {Error} 当必填参数缺失或参数格式错误时抛出错误
	 * @example
	 * // 使用示例1：基本用法
	 * const qrcode = new QRCodeLink.GetUnlimitedQRCode();
	 * try {
	 *   const result = await qrcode.getUnlimitedQRCode('scene_value_123', 'pages/index/index', 430);
	 *   if (Buffer.isBuffer(result)) {
	 *     fs.writeFileSync('qrcode.png', result);
	 *     console.log('小程序码生成成功');
	 *   } else {
	 *     console.log('生成失败:', result.errmsg);
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 */
	async getUnlimitedQRCode(scene, page, width = 430, auto_color = false, line_color, is_hyaline = false, env_version = 'release', check_path = true) {
		// 参数验证
		if (!scene) {
			throw new Error('scene不能为空');
		}

		if (typeof scene !== 'string') {
			throw new Error('scene必须是字符串');
		}

		if (scene.length > 32) {
			throw new Error('scene最大长度为32个字符');
		}

		if (width && (width < 280 || width > 1280)) {
			throw new Error('width必须在280到1280之间');
		}

		// 构建请求URL
		const url = 'https://api.weixin.qq.com/wxa/getwxacodeunlimit';

		// 构建请求参数
		const params = {
			scene: scene,
			width: width,
			auto_color: auto_color,
			is_hyaline: is_hyaline,
			env_version: env_version,
			check_path: check_path
		};

		if (page) {
			params.page = page;
		}

		if (line_color && typeof line_color === 'object') {
			params.line_color = line_color;
		}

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

module.exports = GetUnlimitedQRCode;

