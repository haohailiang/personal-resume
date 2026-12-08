Component({
  data: {
    selected: 0,
    theme: 'dark',
    list: [
      { pagePath: 'pages/index/index', text: '主页' },
      { pagePath: 'pages/experience/experience', text: '经历' },
      { pagePath: 'pages/projects/projects', text: '项目' },
      { pagePath: 'pages/skills/skills', text: '技能' },
      { pagePath: 'pages/contact/contact', text: '联系' }
    ]
  },

  methods: {
    onTap(e) {
      const index = Number(e.currentTarget.dataset.index);
      if (index === this.data.selected) return;
      const item = this.data.list[index];
      wx.switchTab({
        url: '/' + item.pagePath
      });
    }
  }
});