const Base = require('../Base');
const request = require('request');
const fs = require('fs');
const path = require('path');

/**
 * 微信小程序图片处理与文字识别 - 行驶证识别
 * @public {function} vehicleLicenseOCR - 行驶证识别
 */
class VehicleLicenseOCR extends Base {
	constructor() {
		super();
	}

	/**
	 * 行驶证识别
	 * @description 识别行驶证上的关键信息，如车牌号、车辆类型等。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/img-ocr/ocr/vehicleLicenseOCR.html
	 * @param {string|Object} img - 图片路径或对象。如果是字符串，可以是文件路径或图片URL；如果是对象，格式为 { url: string } 或 { path: string } 或 { buffer: Buffer, filename: string }
	 * @returns {Promise<Object>} 包含识别结果的对象
	 * 返回说明：
	 * - 成功时返回包含行驶证信息的对象，包括车牌号、车辆类型等字段
	 * 
	 * 注意事项：
	 * 1. 支持识别行驶证信息
	 * 2. 支持使用img参数实时上传，也支持使用img_url参数传送图片地址
	 * 3. 文件大小限制：小于2M 图片
	 * 
	 * @throws {Error} 当必填参数缺失或参数格式错误时抛出错误
	 * @example
	 * // 使用示例1：通过图片URL
	 * const ocr = new OCR.VehicleLicenseOCR();
	 * try {
	 *   const result = await ocr.vehicleLicenseOCR('https://example.com/license.jpg');
	 *   if (result.errcode === 0) {
	 *     console.log('识别结果:', result);
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 */
	async vehicleLicenseOCR(img) {
		if (!img) {
			throw new Error('img不能为空，可以是图片URL、文件路径或包含buffer的对象');
		}

		const url = 'https://api.weixin.qq.com/cv/ocr/driving';
		const access_token = await this.getAccessToken(url);

		let img_url = null;
		let img_file = null;
		let filename = null;

		if (typeof img === 'string') {
			if (img.startsWith('http://') || img.startsWith('https://')) {
				img_url = img;
			} else {
				if (!fs.existsSync(img)) {
					throw new Error(`图片文件不存在: ${img}`);
				}
				img_file = fs.createReadStream(img);
				filename = path.basename(img);
			}
		} else if (typeof img === 'object') {
			if (img.url) {
				img_url = img.url;
			} else if (img.path) {
				if (!fs.existsSync(img.path)) {
					throw new Error(`图片文件不存在: ${img.path}`);
				}
				img_file = fs.createReadStream(img.path);
				filename = path.basename(img.path);
			} else if (img.buffer) {
				if (!Buffer.isBuffer(img.buffer)) {
					throw new Error('img.buffer必须是Buffer类型');
				}
				img_file = img.buffer;
				filename = img.filename || 'image.jpg';
			} else {
				throw new Error('img对象格式错误，需要包含url、path或buffer字段');
			}
		} else {
			throw new Error('img参数类型错误，必须是字符串（URL或文件路径）或对象');
		}

		const formData = {};
		
		if (img_url) {
			formData.img_url = img_url;
		} else if (img_file) {
			if (Buffer.isBuffer(img_file)) {
				formData.img = {
					value: img_file,
					options: {
						filename: filename,
						contentType: 'image/jpeg'
					}
				};
			} else {
				formData.img = img_file;
			}
		}

		return new Promise((resolve, reject) => {
			const options = {
				url: `${url}?access_token=${access_token}`,
				method: 'POST',
				formData: formData,
				json: true
			};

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
}

module.exports = VehicleLicenseOCR;

