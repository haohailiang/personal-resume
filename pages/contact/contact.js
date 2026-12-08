const app = getApp();
const resume = require('../../utils/resume');

Page({
  data: {
    theme: 'dark',
    statusBarHeight: 20,
    profile: resume.profile,
    patents: resume.patents,
    education: resume.education,
    portfolios: resume.portfolios
  },

  onLoad() {
    this.setData({
      theme: app.globalData.theme,
      statusBarHeight: app.globalData.statusBarHeight
    });
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 4, theme: app.globalData.theme });
    }
    if (this.data.theme !== app.globalData.theme) {
      this.setData({ theme: app.globalData.theme });
    }
  },

  copyLink(e) {
    const url = (e && e.currentTarget && e.currentTarget.dataset.url) || '';
    if (!url) return;
    wx.setClipboardData({
      data: url,
      success: () => {
        wx.showToast({ title: '作品链接已复制', icon: 'none' });
      }
    });
  },

  copyText(e) {
    const text = e.currentTarget.dataset.text;
    if (!text) return;
    wx.setClipboardData({
      data: text,
      success: () => {
        wx.showToast({ title: '已复制', icon: 'none' });
      }
    });
  },

  onShareAppMessage() {
    return {
      title: '郝海亮 · 资深前端开发工程师（图可视化 / 图谱建模）',
      path: '/pages/index/index'
    };
  },

  onShareTimeline() {
    return {
      title: '郝海亮 · 资深前端开发工程师'
    };
  }
});