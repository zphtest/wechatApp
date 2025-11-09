const app = getApp()
const db = wx.cloud.database()

Page({
  data: {
    userInfo: null
  },

  onLoad() {
    this.checkUser()
  },

  // 检查是否已登录（从数据库中取）
  async checkUser() {
    try {
      const openidRes = await wx.cloud.callFunction({ name: 'loginUser', data: {} })
      const openid = openidRes.result && openidRes.result.openid
      if (!openid) return

      const res = await db.collection('Users').where({ openid }).get()
      if (res.data.length > 0) {
        this.setData({
          userInfo: {
            nickName: res.data[0].nickname,
            avatarUrl: res.data[0].avatarUrl
          }
        })
      }
    } catch (err) {
      console.error('checkUser error', err)
    }
  },

  // 用户点击登录按钮
  onLogin() {
    wx.getUserProfile({
      desc: '用于完善会员资料',
      success: async (res) => {
        console.log('getUserProfile success:', res.userInfo)
        const userInfo = res.userInfo
        this.setData({ userInfo })

        // 调用云函数写入数据库
        try {
          const cloudRes = await wx.cloud.callFunction({
            name: 'loginUser',
            data: { userInfo }
          })
          console.log('云函数返回：', cloudRes.result)
          wx.showToast({ title: '登录成功', icon: 'success' })
        } catch (err) {
          console.error('loginUser 调用失败', err)
          wx.showToast({ title: '登录失败', icon: 'none' })
        }
      },
      fail: (err) => {
        console.error('getUserProfile fail', err)
        wx.showToast({ title: '授权失败', icon: 'none' })
      }
    })
  }
})
