const app = getApp()

Page({
  data: {
    userInfo: null
  },

  onLoad() {
    const user = wx.getStorageSync('userInfo')
    if (user) {
      this.setData({ userInfo: user })
    }
  },

  async onLogin() {
    wx.showLoading({ title: '登录中...' })
    try {
      // 调用云函数获取 openid
      const res = await wx.cloud.callFunction({
        name: 'loginUser'
      })
      const openid = res.result.openid

      // 获取用户信息（微信授权）
      const userProfile = await wx.getUserProfile({
        desc: '用于完善会员资料'
      })

      const userInfo = {
        openid,
        nickName: userProfile.userInfo.nickName,
        avatarUrl: userProfile.userInfo.avatarUrl
      }

      wx.setStorageSync('userInfo', userInfo)
      this.setData({ userInfo })
      wx.showToast({ title: '登录成功', icon: 'success' })
    } catch (err) {
      console.error('登录失败', err)
      wx.showToast({ title: '登录失败', icon: 'none' })
    } finally {
      wx.hideLoading()
    }
  }
})
