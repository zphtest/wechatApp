const db = require('../../utils/db')

Page({
  data: {
    item: null  // 商品详情对象
  },

  onLoad(opt) {
    if (opt && opt.id) {
      console.log('页面 onLoad 接收到的商品ID:', opt.id)
      this.loadDetail(opt.id)
    } else {
      wx.showToast({ title: '缺少商品ID', icon: 'none' })
    }
  },

  loadDetail(id) {
    console.log('开始调用云函数 getGoodsDetail, 商品ID:', id)

    db.call('getGoodsDetail', { id })
      .then(res => {
        console.log('云函数返回原始结果:', res)

        if (res.result && res.result.success && res.result.data) {
          let data = res.result.data

          // 如果 images 为空数组，前端显示“无图片”提示
          if (!data.images || data.images.length === 0) {
            console.warn('商品 images 为空:', data)
          }

          this.setData({ item: data })
          console.log('页面数据 item 已更新:', this.data.item)
        } else {
          wx.showToast({ title: '加载失败', icon: 'none' })
        }
      })
      .catch(err => {
        console.error('云函数调用失败:', err)
        wx.showToast({ title: '加载失败', icon: 'none' })
      })
  },

  contactSeller() {
    const item = this.data.item
    if (!item) return
    wx.showModal({
      title: '联系卖家',
      content: '卖家ID：' + (item.userId || '未知'),
      showCancel: false
    })
  }
})
