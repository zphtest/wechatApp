const db = wx.cloud.database()
const USERS_COLLECTION = 'Users'

Page({
  data: {
    userInfo: null,
    avatarUrl: '',
    nickName: ''
  },

  async onLoad() {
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

    wx.showLoading({ title: '上传头像中...' })
    let cloudFileID = ''

    try {
      // 上传头像到云存储
      const fileName = `avatars/${Date.now()}-${Math.floor(Math.random() * 1000)}.jpg`
      const uploadRes = await wx.cloud.uploadFile({
        cloudPath: fileName,
        filePath: avatarUrl, // 临时路径
      })
      cloudFileID = uploadRes.fileID
      console.log('[mine] 头像上传成功:', cloudFileID)
    } catch (err) {
      console.error('[mine] 上传失败:', err)
      wx.hideLoading()
      wx.showToast({ title: '头像上传失败', icon: 'none' })
      return
    }

    // 保存数据库
    wx.showLoading({ title: '保存中...' })
    try {
      const res = await wx.cloud.callFunction({
        name: 'loginUser',
        data: {
          action: 'save',
          userInfo: { avatarUrl: cloudFileID, nickName }
        }
      })

      wx.hideLoading()
      if (res.result.success) {
        wx.showToast({ title: '保存成功', icon: 'success' })
        this.setData({ userInfo: { avatarUrl: cloudFileID, nickName } })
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
