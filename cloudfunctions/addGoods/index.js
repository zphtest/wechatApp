/**
 * addGoods 云函数
 */
const cloud = require('wx-server-sdk')
cloud.init({ env: cloud.SYMBOL_CURRENT_ENV })
const db = cloud.database()
exports.main = async (event, context) => {
  try {
    const wxContext = cloud.getWXContext()
    const { title, desc = '', price = 0, images = [] } = event
    if (!title || !price) {
      return { success: false, message: '参数不完整' }
    }
    const res = await db.collection('Goods').add({
      data: {
        title, desc, price, images,
        userId: wxContext.OPENID,
        status: 0,
        createTime: db.serverDate()
      }
    })
    return { success: true, id: res._id }
  } catch (err) {
    console.error(err)
    return { success: false, error: err }
  }
}
