const Base = require('../Base');

/**
 * 微信小程序安全相关功能 - 多媒体内容安全识别
 * @public {function} mediaCheckAsync - 多媒体内容安全识别
 */
class MediaCheckAsync extends Base {
	constructor() {
		super();
	}

	/**
	 * 多媒体内容安全识别
	 * @description 异步检测图片、音频是否含有违法违规内容。应用场景举例：图片智能鉴黄、涉及拍照和相册图片的检测、实时音频内容违规检测等场景。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/sec-center/sec-check/mediaCheckAsync.html
	 * @param {string} media_url - 要检测的多媒体url，支持图片和音频格式。图片支持格式：jpg, jpeg, png, bmp, gif（取首帧）。音频支持格式：mp3, aac, ac3, wma, flac, vorbis, opus, wav
	 * @param {number} media_type - 媒体类型，1：音频；2：图片
	 * @param {string} [openid] - 用户的openid，可选，需要检验请求来源的场景请填此字段；若不填，则不校验来源
	 * @param {number} [version=2] - 版本号，2：当前版本；3：精简版（不返回违规图片样本）。默认值2
	 * @param {number} [scene=1] - 场景值，1：资料；2：评论；3：论坛；4：社交日志。默认值1
	 * @returns {Promise<Object>} 包含检测结果的对象
	 * 返回说明：
	 * - 成功时返回：
	 *   {
	 *     "errcode": 0,
	 *     "errmsg": "ok",
	 *     "trace_id": "xxxxxxxxxxxxx",
	 *     "result": {
	 *       "suggest": "risky",
	 *       "label": 20002
	 *     }
	 *   }
	 * - result.suggest 说明：
	 *   - risky：内容违规，建议删除
	 *   - pass：内容正常，可以发布
	 *   - review：内容可疑，建议人工审核
	 * - result.label 说明：
	 *   - 100：正常
	 *   - 10001：广告
	 *   - 20001：时政
	 *   - 20002：色情
	 *   - 20003：辱骂
	 *   - 20006：违法犯罪
	 *   - 20008：欺诈
	 *   - 20012：低俗
	 *   - 20013：版权
	 *   - 21000：其他
	 * 
	 * 注意事项：
	 * 1. 本接口是异步接口，检测结果通过 trace_id 查询
	 * 2. 图片支持格式：jpg, jpeg, png, bmp, gif（取首帧）
	 * 3. 音频支持格式：mp3, aac, ac3, wma, flac, vorbis, opus, wav
	 * 4. 图片大小限制：每个图片的base64编码后大小不超过1M，不支持超过500k的图片链接
	 * 5. 音频大小限制：不超过1M，时长不超过1分钟
	 * 6. media_type：1-音频，2-图片
	 * 7. version：2-当前版本，3-精简版（不返回违规图片样本）
	 * 8. scene：1-资料，2-评论，3-论坛，4-社交日志
	 * 9. 接口调用需要使用 access_token
	 * 
	 * @throws {Error} 当必填参数缺失或参数格式错误时抛出错误
	 * @example
	 * // 使用示例1：检测图片
	 * const security = new Security.MediaCheckAsync();
	 * try {
	 *   const result = await security.mediaCheckAsync('https://example.com/image.jpg', 2, 'openid123');
	 *   if (result.errcode === 0) {
	 *     console.log('检测任务ID:', result.trace_id);
	 *     console.log('检测结果:', result.result.suggest);
	 *     // 注意：这是异步接口，需要通过trace_id查询最终结果
	 *   } else {
	 *     console.log('检测失败:', result.errmsg);
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 * 
	 * // 使用示例2：检测音频
	 * const result = await security.mediaCheckAsync('https://example.com/audio.mp3', 1, 'openid123');
	 * 
	 * // 使用示例3：检测评论中的图片
	 * const result = await security.mediaCheckAsync('https://example.com/image.jpg', 2, 'openid123', 2, 2);
	 */
	async mediaCheckAsync(media_url, media_type, openid, version = 2, scene = 1) {
		// 参数验证
		if (!media_url) {
			throw new Error('media_url不能为空');
		}

		if (typeof media_url !== 'string') {
			throw new Error('media_url必须是字符串');
		}

		if (!media_type || ![1, 2].includes(media_type)) {
			throw new Error('media_type媒体类型错误，1-音频，2-图片');
		}

		if (version && ![2, 3].includes(version)) {
			throw new Error('version版本号错误，2-当前版本，3-精简版');
		}

		if (scene && ![1, 2, 3, 4].includes(scene)) {
			throw new Error('scene场景值错误，目前支持场景：1-资料，2-评论，3-论坛，4-社交日志');
		}

		// 构建请求URL
		const url = 'https://api.weixin.qq.com/wxa/media_check_async';

		// 构建请求参数
		const params = {
			media_url: media_url,
			media_type: media_type
		};

		if (openid) {
			params.openid = openid;
		}

		if (version) {
			params.version = version;
		}

		if (scene) {
			params.scene = scene;
		}

		// 发送请求，使用Base的curl方法自动处理access_token
		const result = await this.curl(url, 'POST', params);

		return result;
	}
}

module.exports = MediaCheckAsync;

