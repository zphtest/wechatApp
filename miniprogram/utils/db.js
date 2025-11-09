const call = (name, data) => wx.cloud.callFunction({ name, data })
module.exports = { call }
