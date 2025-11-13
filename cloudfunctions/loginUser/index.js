// 云函数入口文件
const cloud = require('wx-server-sdk')
cloud.init()
const db = cloud.database()
const USERS_COLLECTION = 'Users'

exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext()
  const openid = wxContext.OPENID
  const { action, userInfo } = event

  if (action === 'get') {
    // 获取用户信息
    const res = await db.collection(USERS_COLLECTION).where({ openid }).get()
    return { data: res.data[0] || null }
  }

  if (action === 'save') {
    // 保存或更新用户信息
    const { nickName, avatarUrl } = userInfo
    const now = new Date()

    const exist = await db.collection(USERS_COLLECTION).where({ openid }).get()
    if (exist.data.length > 0) {
      await db.collection(USERS_COLLECTION).doc(exist.data[0]._id).update({
        data: { nickName, avatarUrl, updateTime: now }
      })
    } else {
      await db.collection(USERS_COLLECTION).add({
        data: { openid, nickName, avatarUrl, createTime: now }
      })
    }

    return { success: true }
  }

  return { success: false, msg: 'Unknown action' }
}
