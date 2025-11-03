const Base = require('../Base');

/**
 * 微信小程序安全相关功能 - 文本内容安全识别
 * @public {function} msgSecCheck - 文本内容安全识别
 */
class MsgSecCheck extends Base {
	constructor() {
		super();
	}

	/**
	 * 文本内容安全识别
	 * @description 检查一段文本是否含有违法违规内容。应用场景举例：用户个人资料违规文字检测、媒体新闻类用户发表文章、评论内容检测、游戏类用户编辑上传的素材(如广播、音视频等)检测等场景。
	 * API文档：https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/sec-center/sec-check/msgSecCheck.html
	 * @param {string} openid - 用户的openid
	 * @param {number} scene - 场景值，1：资料；2：评论；3：论坛；4：社交日志
	 * @param {number} [version=2] - 版本号，2是文本，1是图片，传2不传默认为2（该字段不传或传错则默认使用2.0）
	 * @param {string} content - 需检测的文本内容，文本字数的上限为2500字，需使用UTF-8编码
	 * @returns {Promise<Object>} 包含检测结果的对象
	 * 返回说明：
	 * - 成功时返回：
	 *   {
	 *     "errcode": 0,
	 *     "errmsg": "ok",
	 *     "result": {
	 *       "suggest": "risky",
	 *       "label": 20001
	 *     },
	 *     "detail": [...],
	 *     "trace_id": "60ae120f-371d5872-7941a05b"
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
	 * 1. 文本字数上限为2500字，需使用UTF-8编码
	 * 2. scene场景值：1-资料，2-评论，3-论坛，4-社交日志
	 * 3. version默认为2（文本检测），传1是图片检测（但此接口主要用于文本）
	 * 4. 接口调用需要使用 access_token
	 * 5. 用户访问记录超时（用户未在近两小时访问小程序）会返回错误码 61010
	 * 
	 * @throws {Error} 当必填参数缺失或参数格式错误时抛出错误
	 * @example
	 * // 使用示例1：检测用户资料
	 * const security = new Security.MsgSecCheck();
	 * try {
	 *   const result = await security.msgSecCheck('openid123', 1, 2, 'hello world!');
	 *   if (result.errcode === 0) {
	 *     console.log('检测结果:', result.result.suggest);
	 *     console.log('标签:', result.result.label);
	 *     if (result.result.suggest === 'risky') {
	 *       console.log('内容违规，建议删除');
	 *     } else if (result.result.suggest === 'review') {
	 *       console.log('内容可疑，建议人工审核');
	 *     } else {
	 *       console.log('内容正常，可以发布');
	 *     }
	 *   } else {
	 *     console.log('检测失败:', result.errmsg);
	 *   }
	 * } catch (error) {
	 *   console.error('调用失败:', error.message);
	 * }
	 * 
	 * // 使用示例2：检测评论内容
	 * const result = await security.msgSecCheck('openid123', 2, 2, '这是一条评论内容');
	 */
	async msgSecCheck(openid, scene, version = 2, content) {
		// 参数验证
		if (!openid) {
			throw new Error('openid不能为空');
		}

		if (typeof openid !== 'string') {
			throw new Error('openid必须是字符串');
		}

		if (!scene || ![1, 2, 3, 4].includes(scene)) {
			throw new Error('scene场景值错误，目前支持场景：1-资料，2-评论，3-论坛，4-社交日志');
		}

		if (!content) {
			throw new Error('content不能为空');
		}

		if (typeof content !== 'string') {
			throw new Error('content必须是字符串');
		}

		if (content.length > 2500) {
			throw new Error('content文本字数上限为2500字');
		}

		if (version && ![1, 2].includes(version)) {
			throw new Error('version版本号错误，1-图片，2-文本（默认）');
		}

		// 构建请求URL
		const url = 'https://api.weixin.qq.com/wxa/msg_sec_check';

		// 构建请求参数
		const params = {
			openid: openid,
			scene: scene,
			version: version || 2,
			content: content
		};

		// 发送请求，使用Base的curl方法自动处理access_token
		const result = await this.curl(url, 'POST', params);

		return result;
	}
}

module.exports = MsgSecCheck;

