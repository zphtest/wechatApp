const cloud = require('wx-server-sdk')
cloud.init({ env: cloud.SYMBOL_CURRENT_ENV })
const db = cloud.database()

exports.main = async (event, context) => {
  try {
    if (!event.id) return { success: false, message: 'id required' }

    const res = await db.collection('Goods').doc(event.id).get()
    let item = res.data

    console.log('原始商品数据:', item)

    // 处理 images 数组
    if (item.images && item.images.length > 0) {
      const fileRes = await cloud.getTempFileURL({ fileList: item.images })
      item.images = fileRes.fileList.map(f => f.tempFileURL)
    } else {
      item.images = []  // 保证前端 swiper 安全
    }

    console.log('处理后的 images:', item.images)

    return { success: true, data: item }

  } catch (err) {
    console.error('云函数错误:', err)
    return { success: false, error: err }
  }
}
