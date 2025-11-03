const Base = require('../Base');

/**
 * 微信小程序NFC Scheme相关功能
 * @public {function} generateNFCScheme - 获取NFC的小程序scheme
 */
class GenerateNFCScheme extends Base {
	constructor() {
		super();
	}

	/**
	 * 获取NFC的小程序scheme
	 * @description 获取用于 NFC 功能的小程序 scheme 码。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/qrcode-link/url-scheme/generateNFCScheme.html
	 * @param {Object} jump_wxa - 跳转到的目标小程序信息
	 * @param {string} jump_wxa.path - 通过 scheme 码进入的小程序页面路径，必须是已经发布的小程序存在的页面，不可携带 query。path 为空时会跳转小程序主页
	 * @param {string} [jump_wxa.query] - 通过 scheme 码进入小程序时的 query，最大128个字符，只支持数字，大小写英文以及部分特殊字符：!#$&'()*+,/:;=?@-._~%
	 * @param {string} [jump_wxa.env_version] - 要打开的小程序版本。正式版为 "release"，体验版为 "trial"，开发版为 "develop"，默认为正式版
	 * @param {string} model_id - NFC 设备的设备型号 ID，由厂商在微信注册设备型号时分配
	 * @param {string} sn - 设备的序列号，由厂商分配，同一型号下的序列号必须唯一
	 * @returns {Promise<Object>} 包含NFC scheme码的对象
	 * 返回说明：
	 * - 成功时返回：
	 *   {
	 *     "errcode": 0,
	 *     "errmsg": "ok",
	 *     "openlink": "weixin://dl/business/?t=xxxxx"
	 *   }
	 * - 失败时返回示例：
	 *   {
	 *     "errcode": 40001,
	 *     "errmsg": "invalid access_token"
	 *   }
	 * 
	 * 注意事项：
	 * 1. 此接口专门用于 NFC 功能，需要配合 NFC 设备使用
	 * 2. model_id 和 sn 由厂商在微信注册设备型号时分配
	 * 3. path 必须是已经发布的小程序存在的页面，不可携带 query
	 * 4. query 最大128个字符
	 * 
	 * @throws {Error} 当必填参数缺失或参数格式错误时抛出错误
	 * @example
	 * // 使用示例
	 * const nfcScheme = new QRCodeLink.GenerateNFCScheme();
	 * try {
	 *   const result = await nfcScheme.generateNFCScheme({
	 *     path: 'pages/index/index',
	 *     query: 'id=123'
	 *   }, 'model_id_123', 'sn_456');
	 *   if (result.errcode === 0) {
	 *     console.log('NFC scheme码:', result.openlink);
	 *   } else {
	 *     console.log('生成失败:', result.errmsg);
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 */
	async generateNFCScheme(jump_wxa, model_id, sn) {
		// 参数验证
		if (!jump_wxa || typeof jump_wxa !== 'object') {
			throw new Error('jump_wxa不能为空且必须是对象');
		}

		if (!model_id) {
			throw new Error('model_id不能为空');
		}

		if (typeof model_id !== 'string') {
			throw new Error('model_id必须是字符串');
		}

		if (!sn) {
			throw new Error('sn不能为空');
		}

		if (typeof sn !== 'string') {
			throw new Error('sn必须是字符串');
		}

		if (jump_wxa.query && jump_wxa.query.length > 128) {
			throw new Error('query最大长度为128个字符');
		}

		// 构建请求URL
		const url = 'https://api.weixin.qq.com/wxa/generatenfcscheme';

		// 构建请求参数
		const params = {
			jump_wxa: jump_wxa,
			model_id: model_id,
			sn: sn
		};

		// 发送请求，使用Base的curl方法自动处理access_token
		const result = await this.curl(url, 'POST', params);

		return result;
	}
}

module.exports = GenerateNFCScheme;

