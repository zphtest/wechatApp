const cloud = require('wx-server-sdk')
cloud.init({ env: cloud.SYMBOL_CURRENT_ENV })
const db = cloud.database()

exports.main = async (event, context) => {
  try {
    const wxContext = cloud.getWXContext()
    const { userInfo } = event || {}

    // 获取 openid
    const openid = wxContext.OPENID

    // 查询用户是否存在
    const userRes = await db.collection('Users').where({ openid }).get()

    let userData = null

    if (userRes.data.length === 0) {
      // ⚡️ 没有传 userInfo（说明不是首次登录）
      if (!userInfo) {
        return { success: false, message: 'missing user info' }
      }

      // ✅ 新用户：写入数据库
      userData = {
        openid,
        nickName: userInfo.nickName,
        avatarUrl: userInfo.avatarUrl,
        createTime: new Date()
      }

      await db.collection('Users').add({ data: userData })
    } else {
      // ✅ 老用户：直接读取数据库信息
      userData = userRes.data[0]
    }

    // ✅ 返回统一结构
    return {
      success: true,
      user: {
        openid: userData.openid,
        nickName: userData.nickName,
        avatarUrl: userData.avatarUrl
      }
    }

  } catch (err) {
    console.error('loginUser error:', err)
    return { success: false, error: err }
  }
}
