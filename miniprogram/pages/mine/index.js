const db = wx.cloud.database()
const USERS_COLLECTION = 'Users'

Page({
  data: {
    userInfo: null,
    avatarUrl: '',
    nickName: ''
  },

  async onLoad() {
    // 自动获取当前 openid 对应的用户信息
    const res = await wx.cloud.callFunction({ name: 'loginUser', data: { action: 'get' } })
    if (res.result && res.result.data) {
      this.setData({ userInfo: res.result.data })
    }
  },

  onChooseAvatar(e) {
    const { avatarUrl } = e.detail
    this.setData({ avatarUrl })
  },

  onInputNickName(e) {
    this.setData({ nickName: e.detail.value })
  },

  async onSubmit() {
    const { avatarUrl, nickName } = this.data
    if (!avatarUrl || !nickName) {
      wx.showToast({ title: '请完善头像和昵称', icon: 'none' })
      return
    }

    wx.showLoading({ title: '保存中...' })

    try {
      const res = await wx.cloud.callFunction({
        name: 'loginUser',
        data: {
          action: 'save',
          userInfo: { avatarUrl, nickName }
        }
      })

      wx.hideLoading()
      if (res.result.success) {
        wx.showToast({ title: '保存成功', icon: 'success' })
        this.setData({ userInfo: { avatarUrl, nickName } })
      } else {
        wx.showToast({ title: '保存失败', icon: 'none' })
      }
    } catch (err) {
      console.error(err)
      wx.hideLoading()
      wx.showToast({ title: '网络错误', icon: 'none' })
    }
  }
})
