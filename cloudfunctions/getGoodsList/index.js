/**
 * getGoodsList 云函数
 */
const cloud = require('wx-server-sdk')
cloud.init({ env: cloud.SYMBOL_CURRENT_ENV })
const db = cloud.database()
exports.main = async (event, context) => {
  try {
    const res = await db.collection('Goods')
      .orderBy('createTime','desc')
      .limit(50)
      .get()
    return { success: true, data: res.data }
  } catch (err) {
    console.error(err)
    return { success: false, error: err }
  }
}
