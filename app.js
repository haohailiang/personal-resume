App({
  globalData: {
    theme: 'dark',
    statusBarHeight: 20,
    navBarHeight: 44
  },

  onLaunch() {
    try {
      const info = wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync();
      this.globalData.statusBarHeight = info.statusBarHeight || 20;
    } catch (e) {
      this.globalData.statusBarHeight = 20;
    }

    const cached = wx.getStorageSync('resume_theme');
    if (cached === 'dark' || cached === 'light') {
      this.globalData.theme = cached;
    }
  },

  setTheme(theme) {
    this.globalData.theme = theme;
    wx.setStorageSync('resume_theme', theme);
  }
});