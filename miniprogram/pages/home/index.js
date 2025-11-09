const db = require('../../utils/db')
Page({
  data: { goodsList: [] },
  onLoad() { this.loadGoods() },
  onShow() { this.loadGoods() },
  loadGoods() {
    db.call('getGoodsList').then(res => {
      const data = (res.result && res.result.data) ? res.result.data : []
      this.setData({ goodsList: data })
    }).catch(err => {
      console.error(err)
      wx.showToast({ title: '获取商品失败', icon: 'none' })
    })
  },
  goDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: `/pages/detail/index?id=${id}` })
  },
  goPublish() {
    wx.navigateTo({ url: '/pages/publish/index' })
  }
})
