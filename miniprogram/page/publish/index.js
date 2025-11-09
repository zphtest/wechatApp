const db = require('../../utils/db')
Page({
  data:{ title:'', desc:'', price:'', images:[] },
  onInputTitle(e){ this.setData({ title: e.detail.value }) },
  onInputPrice(e){ this.setData({ price: e.detail.value }) },
  onInputDesc(e){ this.setData({ desc: e.detail.value }) },
  chooseImage(){
    wx.chooseImage({ count:3, success: res => this.setData({ images: res.tempFilePaths }) })
  },
  async submit(){
    const { title, desc, price, images } = this.data
    if(!title || !price) return wx.showToast({ title:'请填写标题和价格', icon:'none' })
    wx.showLoading({ title:'上传中...' })
    try{
      const fileIDs = []
      for(const p of images){
        const cloudPath = `Goods/${Date.now()}-${Math.floor(Math.random()*10000)}.jpg`
        const up = await wx.cloud.uploadFile({ cloudPath, filePath: p })
        fileIDs.push(up.fileID)
      }
      await db.call('addGoods', { title, desc, price: Number(price), images: fileIDs })
      wx.hideLoading()
      wx.showToast({ title:'发布成功' })
      setTimeout(()=> wx.navigateBack(), 800)
    }catch(e){
      console.error(e)
      wx.hideLoading()
      wx.showToast({ title:'发布失败', icon:'none' })
    }
  }
})
