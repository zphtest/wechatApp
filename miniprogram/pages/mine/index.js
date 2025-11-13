const defaultAvatarUrl = 'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0'

Page({
  data: {
    avatarUrl: '',
    nickName: ''
  },

  // 用户选择头像
  onChooseAvatar(e) {
    console.log('[mine] choose avatar', e)
    this.setData({
      avatarUrl: e.detail.avatarUrl
    })
  },

  // 用户输入或授权昵称
  onNicknameInput(e) {
    console.log('[mine] nickname input', e)
    this.setData({
      nickName: e.detail.value
    })
  },

  // 保存到数据库
  async onSaveProfile() {
    const { avatarUrl, nickName } = this.data
    if (!nickName) return wx.showToast({ title: '请输入昵称', icon: 'none' })

    // 上传头像到云存储
    const cloudPath = `avatars/${Date.now()}-${Math.floor(Math.random() * 1000)}.png`
    const upload = await wx.cloud.uploadFile({
      cloudPath,
      filePath: avatarUrl,
    })
    const fileID = upload.fileID

    // 保存用户信息
    await wx.cloud.database().collection('Users').add({
      data: {
        avatar: fileID,
        nickName,
        createTime: new Date()
      }
    })

    wx.showToast({ title: '资料已保存' })
  }
})
