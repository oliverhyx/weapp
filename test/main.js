const {
    Base,
    Auth,
    User,
    QRCodeLink,
    Security,
    Message,
    OCR,
    ShoppingOrder,
    KfWork,
    RedPacketCover,
    OpenApiMgnt,
    LiveBroadcast,
    setConfig
} = require('../lib/main');

/**
 * 解析命令行参数
 * @param {Array<string>} args - 命令行参数数组
 * @returns {Object} 解析后的参数对象
 */
function parseArgs(args) {
    if (args.length < 2) {
        return null;
    }

    const [moduleClass, method, ...params] = args;
    
    // 解析模块.类的格式，支持嵌套模块，如 LiveBroadcast.StudioManagement.CreateRoom
    const parts = moduleClass.split('.');
    if (parts.length < 2) {
        throw new Error(`错误的模块类格式: ${moduleClass}，正确格式: <模块>.<类>，例如: Auth.Code2Session 或 LiveBroadcast.StudioManagement.CreateRoom`);
    }
    
    // 如果只有两部分，是普通模块
    if (parts.length === 2) {
        const [moduleName, className] = parts;
        return {
            moduleName,
            className,
            method,
            params: parseParams(params)
        };
    }
    
    // 如果是嵌套模块（如 LiveBroadcast.StudioManagement.CreateRoom）
    // 将除最后一部分外的所有部分作为模块名
    const moduleName = parts[0];
    const subModule = parts.slice(1, -1).join('.');
    const className = parts[parts.length - 1];
    
    return {
        moduleName,
        subModule,
        className,
        method,
        params: parseParams(params)
    };
}

/**
 * 解析参数，支持字符串、数字、JSON对象
 * @param {Array<string>} params - 原始参数数组
 * @returns {Array} 解析后的参数数组
 */
function parseParams(params) {
    return params.map(param => {
        // 尝试解析为JSON
        if (param.trim().startsWith('{') || param.trim().startsWith('[')) {
            try {
                return JSON.parse(param);
            } catch (e) {
                // 如果解析失败，返回原始字符串
            }
        }
        
        // 尝试解析为数字
        if (/^-?\d+$/.test(param)) {
            return parseInt(param, 10);
        }
        
        // 尝试解析为浮点数
        if (/^-?\d+\.\d+$/.test(param)) {
            return parseFloat(param);
        }
        
        // 布尔值
        if (param.toLowerCase() === 'true') {
            return true;
        }
        if (param.toLowerCase() === 'false') {
            return false;
        }
        
        // 默认返回字符串
        return param;
    });
}

/**
 * 获取类实例
 * @param {string} moduleName - 模块名
 * @param {string} className - 类名
 * @returns {Object} 类实例
 */
function getClassInstance(moduleName, className, subModule) {
    const modules = {
        Base: { Base },  // Base 作为模块对象，包含 Base 类
        Auth,
        User,
        QRCodeLink,
        Security,
        Message,
        OCR,
        ShoppingOrder,
        KfWork,
        RedPacketCover,
        OpenApiMgnt,
        LiveBroadcast
    };

    const module = modules[moduleName];
    if (!module) {
        throw new Error(`未知的模块: ${moduleName}。可用模块: ${Object.keys(modules).join(', ')}`);
    }

    // 如果有子模块（嵌套模块），需要先获取子模块
    let targetModule = module;
    if (subModule) {
        const subModuleParts = subModule.split('.');
        let current = module;
        for (const part of subModuleParts) {
            if (!current[part]) {
                throw new Error(`模块 ${moduleName} 中没有子模块 ${part}。可用子模块: ${Object.keys(current).join(', ')}`);
            }
            current = current[part];
        }
        targetModule = current;
    }

    const Class = targetModule[className];
    if (!Class) {
        throw new Error(`${subModule ? `模块 ${moduleName}.${subModule}` : `模块 ${moduleName}`} 中没有类 ${className}。可用类: ${Object.keys(targetModule).join(', ')}`);
    }

    return new Class();
}

/**
 * 打印帮助信息
 */
function printHelp() {
    console.log(`
用法: node test/main.js <模块>.<类> <方法> [参数...]

示例:
  # 测试获取 access_token
  node test/main.js Base.Base getAccessToken https://api.weixin.qq.com/cgi-bin/user/get

  # 测试通过code换取openid和session_key
  node test/main.js Auth.Code2Session code2Session code123456789

  # 测试校验登录态session_key是否有效
  node test/main.js Auth.CheckSessionKey checkSessionKey openid123 session_key123

  # 测试重置登录态session_key
  node test/main.js Auth.ResetUserSessionKey resetUserSessionKey openid123 session_key123

  # 测试获取插件用户openpid
  node test/main.js User.GetPluginOpenPId getPluginOpenPId code123456789

  # 测试检查加密信息
  node test/main.js User.CheckEncryptedData checkEncryptedData encrypted_msg_hash123

  # 测试支付后获取unionid
  node test/main.js User.GetPaidUnionid getPaidUnionid openid123 transaction_id123

  # 测试获取用户encryptKey
  node test/main.js User.GetUserEncryptKey getUserEncryptKey openid123 session_key123

  # 测试获取手机号
  node test/main.js User.GetPhoneNumber getPhoneNumber code123456789

  # 测试获取小程序码（返回图片Buffer）
  node test/main.js QRCodeLink.GetQRCode getQRCode 'pages/index/index?id=1' 430

  # 测试获取不限制的小程序码（返回图片Buffer）
  node test/main.js QRCodeLink.GetUnlimitedQRCode getUnlimitedQRCode 'scene_value' 'pages/index/index' 430

  # 测试获取小程序二维码（返回图片Buffer）
  node test/main.js QRCodeLink.CreateQRCode createQRCode 'pages/index/index' 430

  # 测试获取加密Scheme码（注意：第一个参数是对象，需要用引号包裹JSON）
  node test/main.js QRCodeLink.GenerateScheme generateScheme '{"path":"pages/index/index","query":"id=123"}' false

  # 测试查询scheme码
  node test/main.js QRCodeLink.QueryScheme queryScheme 'weixin://dl/business/?t=xxxxx'

  # 测试获取NFC的小程序scheme
  node test/main.js QRCodeLink.GenerateNFCScheme generateNFCScheme '{"path":"pages/index/index"}' 'model_id_123' 'sn_456'

  # 测试获取加密URLLink
  node test/main.js QRCodeLink.GenerateUrlLink generateUrlLink 'pages/index/index' 'id=123'

  # 测试查询加密URLLink
  node test/main.js QRCodeLink.QueryUrlLink queryUrlLink 'https://wxaurl.cn/xxxxx'

  # 测试获取ShortLink
  node test/main.js QRCodeLink.GenerateShortLink generateShortLink 'pages/index/index?id=123' '页面标题'

  # 测试文本内容安全识别
  node test/main.js Security.MsgSecCheck msgSecCheck 'openid123' 1 2 'hello world!'

  # 测试多媒体内容安全识别
  node test/main.js Security.MediaCheckAsync mediaCheckAsync 'https://example.com/image.jpg' 2 'openid123'

  # 测试获取用户安全等级
  node test/main.js Security.GetUserRiskRank getUserRiskRank 'openid123' 1

  # 测试创建动态消息的activity_id
  node test/main.js Message.CreateActivityId createActivityId

  # 测试创建私密消息的activity_id
  node test/main.js Message.CreateActivityId createActivityId 'openid123'

  # 测试修改动态消息
  node test/main.js Message.SetUpdatableMsg setUpdatableMsg 'activity_id' 1 '{"parameter_list":[{"name":"member_count","value":"5"}]}'

  # 测试修改小程序聊天工具的动态卡片消息
  node test/main.js Message.SetChatToolMsg setChatToolMsg 'msgid' 1 '{"parameter_list":[{"name":"member_count","value":"5"}]}'

  # 测试删除订阅消息模板
  node test/main.js Message.DeleteMessageTemplate deleteMessageTemplate 'template_id'

  # 测试获取订阅消息类目
  node test/main.js Message.GetCategory getCategory

  # 测试获取订阅消息关键词列表
  node test/main.js Message.GetPubTemplateKeyWordsById getPubTemplateKeyWordsById 'template_title_id'

  # 测试获取订阅消息公共模板标题
  node test/main.js Message.GetPubTemplateTitleList getPubTemplateTitleList '1,2' 0 30

  # 测试获取订阅消息个人模板列表
  node test/main.js Message.GetMessageTemplateList getMessageTemplateList

  # 测试发送订阅消息
  node test/main.js Message.SendMessage sendMessage 'openid123' 'template_id' 'pages/index' '{"thing1":{"value":"测试"}}'

  # 测试添加订阅消息模板
  node test/main.js Message.AddMessageTemplate addMessageTemplate 'template_title_id' '[1,2,3]' '订单通知'

  # 测试激活服务卡片
  node test/main.js Message.SetUserNotify setUserNotify 0 1001 'template_id' '标题' '内容' 'https://example.com'

  # 测试更新服务卡片扩展信息
  node test/main.js Message.SetUserNotifyExt setUserNotifyExt 1001 'template_id' '{"order_id":"12345"}'

  # 测试查询服务卡片状态
  node test/main.js Message.GetUserNotify getUserNotify 1001 'template_id'

  # 测试图片智能裁剪
  node test/main.js OCR.AiCrop aiCrop 'https://example.com/image.jpg' '1,2.35'

  # 测试条形码识别
  node test/main.js OCR.ScanQRCode scanQRCode 'https://example.com/qrcode.jpg'

  # 测试通用印刷体识别
  node test/main.js OCR.PrintedTextOCR printedTextOCR 'https://example.com/text.jpg'

  # 测试行驶证识别
  node test/main.js OCR.VehicleLicenseOCR vehicleLicenseOCR 'https://example.com/license.jpg'

  # 测试银行卡识别
  node test/main.js OCR.BankCardOCR bankCardOCR 'https://example.com/bankcard.jpg'

  # 测试营业执照识别
  node test/main.js OCR.BusinessLicenseOCR businessLicenseOCR 'https://example.com/license.jpg'

  # 测试驾驶证识别
  node test/main.js OCR.DriverLicenseOCR driverLicenseOCR 'https://example.com/license.jpg'

  # 测试身份证识别
  node test/main.js OCR.IdCardOCR idCardOCR 'https://example.com/idcard.jpg'

  # 测试上传购物详情
  node test/main.js ShoppingOrder.UploadShoppingInfo uploadShoppingInfo '{"order_key":{"order_number_type":1,"trade_no":"订单号"},"shopping_list":{"item_list":[]}}'

  # 测试上传物流信息
  node test/main.js ShoppingOrder.UploadShippingInfo uploadShippingInfo '{"order_key":{"order_number_type":1,"trade_no":"订单号"},"delivery_list":[]}'

  # 测试上传合单购物详情
  node test/main.js ShoppingOrder.UploadCombinedShoppingInfo uploadCombinedShoppingInfo '{"order_key":{"order_number_type":1,"trade_no":"订单号"},"shopping_list":{"item_list":[]}}'

  # 测试上传合单物流信息
  node test/main.js ShoppingOrder.UploadCombinedShippingInfo uploadCombinedShippingInfo '{"order_key":{"order_number_type":1,"trade_no":"订单号"},"delivery_list":[]}'

  # 测试验证购物订单上传结果
  node test/main.js ShoppingOrder.ShoppingInfoVerifyUploadResult shoppingInfoVerifyUploadResult '{"order_key":{"order_number_type":1,"trade_no":"订单号"}}'

  # 测试查询绑定情况
  node test/main.js KfWork.GetKfWorkBound getKfWorkBound

  # 测试绑定微信客服
  node test/main.js KfWork.BindKfWork bindKfWork '{"kf_id":"客服账号ID"}'

  # 测试解除绑定微信客服
  node test/main.js KfWork.UnbindKfWork unbindKfWork '{"kf_id":"客服账号ID"}'

  # 测试获取微信红包封面
  node test/main.js RedPacketCover.GetRedPacketCoverUrl getRedPacketCoverUrl '{"openid":"用户openid"}'

  # 测试重置API调用次数
  node test/main.js OpenApiMgnt.ClearQuota clearQuota '{"appid":"wx448f04719cd48f69"}'

  # 测试查询API调用额度
  node test/main.js OpenApiMgnt.GetApiQuota getApiQuota '{"cgi_path":"/cgi-bin/message/custom/send"}'

  # 测试查询rid信息
  node test/main.js OpenApiMgnt.GetRidInfo getRidInfo '{"rid":"请求rid"}'

  # 测试使用AppSecret重置API调用次数
  node test/main.js OpenApiMgnt.ClearQuotaByAppSecret clearQuotaByAppSecret '{"appid":"wx448f04719cd48f69","appsecret":"your_app_secret"}'

  # 测试创建直播间
  node test/main.js LiveBroadcast.StudioManagement.CreateRoom createRoom '{"name":"直播间名称","coverImg":"mediaID","startTime":1234567890,"endTime":1234567890,"anchorName":"主播昵称","anchorWechat":"微信号"}'

  # 测试获取直播间列表和回放
  node test/main.js LiveBroadcast.StudioManagement.GetLiveInfo getLiveInfo '{"start":0,"limit":10}'

  # 测试删除直播间
  node test/main.js LiveBroadcast.StudioManagement.DeleteRoom deleteRoom '{"id":123456}'

  # 测试添加并提审商品
  node test/main.js LiveBroadcast.CommodityManagement.AddGoods addGoods '{"goodsInfo":[]}'

  # 测试获取商品列表
  node test/main.js LiveBroadcast.CommodityManagement.GetGoodsInfo getGoodsInfo '{"offset":0,"limit":20}'

  # 测试查询成员列表
  node test/main.js LiveBroadcast.RoleManagement.GetRoleList getRoleList '{"role":1,"offset":0,"limit":20}'

  # 测试发送直播开始事件
  node test/main.js LiveBroadcast.SubscribeManagement.PushMessage pushMessage '{"roomId":123456}'

  # 测试获取长期订阅用户
  node test/main.js LiveBroadcast.SubscribeManagement.GetFollowers getFollowers '{"roomId":123456,"offset":0,"limit":20}'

  # 测试发送API请求（JSON参数）
  node test/main.js Base.Base curl https://api.weixin.qq.com/cgi-bin/user/get GET '{"openid":"用户的openid"}'

可用模块:
  - Base (Base)
  - Auth (Code2Session, CheckSessionKey, ResetUserSessionKey)
  - User (GetPluginOpenPId, CheckEncryptedData, GetPaidUnionid, GetUserEncryptKey, GetPhoneNumber)
  - QRCodeLink (GetQRCode, GetUnlimitedQRCode, CreateQRCode, GenerateScheme, QueryScheme, GenerateNFCScheme, GenerateUrlLink, QueryUrlLink, GenerateShortLink)
  - Security (MsgSecCheck, MediaCheckAsync, GetUserRiskRank)
  - Message (CreateActivityId, SetUpdatableMsg, SetChatToolMsg, DeleteMessageTemplate, GetCategory, GetPubTemplateKeyWordsById, GetPubTemplateTitleList, GetMessageTemplateList, SendMessage, AddMessageTemplate, SetUserNotify, SetUserNotifyExt, GetUserNotify)
  - OCR (AiCrop, ScanQRCode, PrintedTextOCR, VehicleLicenseOCR, BankCardOCR, BusinessLicenseOCR, DriverLicenseOCR, IdCardOCR)
  - ShoppingOrder (UploadShoppingInfo, UploadShippingInfo, UploadCombinedShoppingInfo, UploadCombinedShippingInfo, ShoppingInfoVerifyUploadResult)
  - KfWork (GetKfWorkBound, BindKfWork, UnbindKfWork)
  - RedPacketCover (GetRedPacketCoverUrl)
  - OpenApiMgnt (ClearQuota, GetApiQuota, GetRidInfo, ClearQuotaByAppSecret)
  - LiveBroadcast (StudioManagement, CommodityManagement, RoleManagement, SubscribeManagement)
    - StudioManagement (CreateRoom, GetLiveInfo, DeleteRoom, ImportGoods, EditRoom, GetPushUrl, GetSharedCode, GetSubAnchor, ModifySubAnchor, DeleteSubAnchor, AddSubAnchor, DeleteDoods, PushGoods, SaleGoods, SortGoods, ModifyAssistant, GetAssistantList, RemoveAssistant, AddveAssistant, UpdateComment, UpdateFeedPublic, UpdateKF, UpdateReplay, DownloadGoodsVideo)
    - CommodityManagement (AddGoods, ResubmitAudit, GetGoodsAuditInfo, ResetAudit, UpdateGoodsinfo, GetGoodsInfo, DeleteGoodsInfo)
    - RoleManagement (GetRoleListdw, DeleteRole, GetRoleList)
    - SubscribeManagement (PushMessage, GetFollowers)

参数说明:
  - 字符串参数直接传入
  - 数字参数会自动解析
  - JSON对象需要用引号包裹，例如: '{"key":"value"}'
  - 布尔值使用 true/false

`);
}

/**
 * 主函数
 */
async function main() {
    const args = process.argv.slice(2);

    // 显示帮助信息
    if (args.length === 0 || args[0] === '--help' || args[0] === '-h') {
        printHelp();
        process.exit(0);
    }

    try {
        // 解析参数
        const parsed = parseArgs(args);
        if (!parsed) {
            console.error('错误: 缺少必需的参数');
            printHelp();
            process.exit(1);
        }

        const { moduleName, className, method, params, subModule } = parsed;

        // 验证方法名
        if (!method) {
            console.error('错误: 缺少方法名');
            printHelp();
            process.exit(1);
        }

        // 获取类实例
        const instance = getClassInstance(moduleName, className, subModule);

        // 验证方法是否存在
        if (typeof instance[method] !== 'function') {
            const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(instance))
                .filter(name => name !== 'constructor' && typeof instance[name] === 'function');
            throw new Error(`类 ${moduleName}.${className} 没有方法 ${method}。可用方法: ${methods.join(', ')}`);
        }

        // 执行方法
        console.log(`\n执行: ${moduleName}.${className}.${method}`);
        console.log(`参数:`, params.length > 0 ? JSON.stringify(params, null, 2) : '无');
        console.log(`\n开始执行...\n`);

        const startTime = Date.now();
        const result = await instance[method](...params);
        const endTime = Date.now();

        // 输出结果
        console.log('\n执行成功！');
        console.log(`耗时: ${endTime - startTime}ms`);
        console.log('\n返回结果:');
        console.log(JSON.stringify(result, null, 2));

    } catch (error) {
        console.error('\n执行失败！');
        console.error(`错误: ${error.message}`);
        if (error.stack) {
            console.error('\n堆栈跟踪:');
            console.error(error.stack);
        }
        process.exit(1);
    }
}

main();
