# 微信小程序登录 (Auth.Code2Session)

`Auth.Code2Session` 类提供了微信小程序登录相关功能，用于通过前端获取的临时登录凭证 `code` 换取用户的 `openid` 和 `session_key`。

## 目录

- [初始化](#初始化)
- [登录功能](#登录功能)
  - [通过code换取openid和session_key](#通过code换取openid和session_key)
- [完整示例](#完整示例)

## 初始化

```javascript
const { Auth } = require('@neuit/weapp');
const code2Session = new Auth.Code2Session();
```

## 登录功能

### 通过code换取openid和session_key

通过小程序端调用 `wx.login()` 获取的临时登录凭证 `code` 换取用户的 `openid` 和 `session_key`。

```javascript
/**
 * @param {string} js_code - 小程序端调用wx.login()获取的临时登录凭证code
 * @returns {Promise<Object>} 包含用户登录信息的对象
 */
const result = await code2Session.code2Session('前端获取的code');
```

#### 参数详情

| 参数名  | 类型   | 必填 | 描述                                                      |
| ------- | ------ | ---- | --------------------------------------------------------- |
| js_code | string | 是   | 小程序端调用wx.login()获取的临时登录凭证code，只能使用一次，5分钟未被使用自动过期 |

#### 返回结果

**成功时返回：**

```json
{
  "openid": "OPENID",          // 用户唯一标识
  "session_key": "SESSIONKEY", // 会话密钥
  "unionid": "UNIONID"         // 用户在开放平台的唯一标识符，只有在满足条件时返回
}
```

**出错时返回：**

```json
{
  "errcode": 40029,
  "errmsg": "invalid code"
}
```

#### 错误码说明

| 错误码 | 说明                         |
| ------ | ---------------------------- |
| 40029  | code 无效                    |
| 45011  | api minute-quota reach limit |
| 40226  | code blocked                 |
| 40013  | invalid appid                |
| 40125   | secret 错误                  |

## 完整示例

### 服务端示例

```javascript
const express = require('express');
const { Auth, setConfig } = require('@neuit/weapp');

// 初始化配置
setConfig({
  appid: '你的小程序AppID',
  secret: '你的小程序AppSecret'
});

const app = express();
app.use(express.json());

const code2Session = new Auth.Code2Session();

// 处理小程序登录请求
app.post('/api/login', async (req, res) => {
  try {
    const { code } = req.body;
    
    if (!code) {
      return res.status(400).json({
        success: false,
        message: '缺少code参数'
      });
    }
    
    // 通过code换取openid和session_key
    const result = await code2Session.code2Session(code);
    
    if (result.errcode) {
      return res.status(400).json({
        success: false,
        message: result.errmsg,
        errcode: result.errcode
      });
    }
    
    // 保存openid和session_key到数据库或缓存
    // session_key是敏感信息，应保存在服务端
    const { openid, session_key, unionid } = result;
    
    // 生成自定义会话标识符（如session_id）
    const sessionId = generateSessionId();
    
    // 将会话信息保存到数据库或缓存
    await saveSession(sessionId, {
      openid,
      session_key,
      unionid
    });
    
    // 返回session_id给前端
    res.json({
      success: true,
      data: {
        sessionId,
        openid,
        unionid
      }
    });
    
  } catch (error) {
    console.error('登录处理失败:', error);
    res.status(500).json({
      success: false,
      message: '登录处理失败',
      error: error.message
    });
  }
});

// 生成会话ID的辅助函数
function generateSessionId() {
  return Math.random().toString(36).substring(2, 15) + 
         Math.random().toString(36).substring(2, 15);
}

// 保存会话信息的辅助函数
async function saveSession(sessionId, sessionData) {
  // 这里应该保存到数据库或Redis等缓存中
  // 示例：保存到内存（生产环境应使用数据库）
  // sessionStore[sessionId] = sessionData;
}

app.listen(3000, () => {
  console.log('服务器已启动，端口: 3000');
});
```

### 小程序端示例

```javascript
// 小程序端代码
Page({
  onLoad() {
    this.login();
  },
  
  async login() {
    // 1. 调用wx.login获取code
    wx.login({
      success: async (res) => {
        if (res.code) {
          // 2. 将code发送到服务器
          try {
            const response = await wx.request({
              url: 'https://your-server.com/api/login',
              method: 'POST',
              data: {
                code: res.code
              }
            });
            
            if (response.data.success) {
              // 3. 保存服务器返回的sessionId
              wx.setStorageSync('sessionId', response.data.data.sessionId);
              wx.setStorageSync('openid', response.data.data.openid);
              
              console.log('登录成功:', response.data.data);
              
              // 后续请求携带sessionId
              this.getUserInfo();
            } else {
              console.error('登录失败:', response.data.message);
              wx.showToast({
                title: '登录失败',
                icon: 'none'
              });
            }
          } catch (error) {
            console.error('请求失败:', error);
            wx.showToast({
              title: '网络错误',
              icon: 'none'
            });
          }
        } else {
          console.error('获取code失败:', res.errMsg);
        }
      },
      fail: (err) => {
        console.error('wx.login调用失败:', err);
      }
    });
  },
  
  async getUserInfo() {
    // 后续API请求携带sessionId
    const sessionId = wx.getStorageSync('sessionId');
    
    try {
      const response = await wx.request({
        url: 'https://your-server.com/api/user/info',
        method: 'GET',
        header: {
          'X-Session-Id': sessionId
        }
      });
      
      console.log('用户信息:', response.data);
    } catch (error) {
      console.error('获取用户信息失败:', error);
    }
  }
});
```

## 注意事项

1. **code 使用限制：**
   - `code` 只能使用一次，5分钟未被使用自动过期
   - 每次调用 `wx.login()` 获取的 `code` 都不同
   - 同一个 `code` 重复使用会返回 `40029` 错误

2. **session_key 安全：**
   - `session_key` 是敏感信息，不应泄露给客户端
   - 应该在服务端保存和管理 `session_key`
   - 使用 `session_key` 可以对用户数据进行加密解密

3. **unionid 说明：**
   - `unionid` 只有在满足条件时才会返回
   - 需要小程序绑定到微信开放平台账号
   - 同一个用户在同一个开放平台下的所有应用中，`unionid` 是唯一的

4. **最佳实践：**
   - 服务端保存 `openid` 和 `session_key`
   - 生成自定义的会话标识符（如 `session_id`）返回给前端
   - 前端在后续请求中携带 `session_id`
   - 服务端通过 `session_id` 查找对应的 `openid` 和 `session_key`

## 参考文档

- [微信小程序官方文档 - code2Session](https://developers.weixin.qq.com/miniprogram/dev/OpenApiDoc/user-login/code2Session.html)
- [微信小程序官方文档 - 登录](https://developers.weixin.qq.com/miniprogram/dev/framework/open-ability/login.html)

