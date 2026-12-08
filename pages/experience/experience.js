const app = getApp();
const resume = require('../../utils/resume');

Page({
  data: {
    theme: 'dark',
    statusBarHeight: 20,
    list: []
  },

  onLoad() {
    const list = resume.works.map((item, index) => Object.assign({}, item, { open: index < 2 }));
    this.setData({
      theme: app.globalData.theme,
      statusBarHeight: app.globalData.statusBarHeight,
      list
    });
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 1, theme: app.globalData.theme });
    }
    if (this.data.theme !== app.globalData.theme) {
      this.setData({ theme: app.globalData.theme });
    }
  },

  toggle(e) {
    const index = Number(e.currentTarget.dataset.index);
    const key = 'list[' + index + '].open';
    this.setData({ [key]: !this.data.list[index].open });
  },

  onShareAppMessage() {
    return {
      title: '郝海亮 · 15 年研发，前端与图可视化',
      path: '/pages/experience/experience'
    };
  }
});