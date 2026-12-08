const app = getApp();
const resume = require('../../utils/resume');

Page({
  data: {
    theme: 'dark',
    statusBarHeight: 20,
    profile: resume.profile,
    stats: resume.stats,
    tags: resume.tags,
    intro: resume.intro,
    highlights: resume.highlights,
    highlightsList: resume.highlightsList
  },

  onLoad() {
    this.setData({
      theme: app.globalData.theme,
      statusBarHeight: app.globalData.statusBarHeight
    });
  },

  onReady() {
    this._ready = true;
    this.initTopo();
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 0, theme: app.globalData.theme });
    }
    if (this.data.theme !== app.globalData.theme) {
      this.setData({ theme: app.globalData.theme });
    }
    if (this._ready) this.initTopo();
  },

  onHide() {
    this.stopTopo();
  },

  onUnload() {
    this.stopTopo();
  },

  toggleTheme() {
    const next = this.data.theme === 'dark' ? 'light' : 'dark';
    app.setTheme(next);
    this.setData({ theme: next });
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ theme: next });
    }
    wx.vibrateShort && wx.vibrateShort({ type: 'light' });
    this.initTopo();
  },

  goTab(e) {
    wx.switchTab({ url: e.currentTarget.dataset.url });
  },

  stopTopo() {
    if (this._topoStop) {
      this._topoStop();
      this._topoStop = null;
    }
  },

  // 首页背景：Canvas 2D 拓扑粒子网络（纯手写渲染，无第三方库）
  initTopo() {
    this.stopTopo();
    const theme = this.data.theme;

    wx.createSelectorQuery()
      .select('#topo')
      .fields({ node: true, size: true })
      .exec((res) => {
        const item = res && res[0];
        if (!item || !item.node || !item.width) return;

        const canvas = item.node;
        const ctx = canvas.getContext('2d');
        let dpr = 2;
        try {
          dpr = (wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync()).pixelRatio || 2;
        } catch (e) {}

        const W = item.width;
        const H = item.height;
        canvas.width = W * dpr;
        canvas.height = H * dpr;
        ctx.scale(dpr, dpr);

        const dark = theme === 'dark';
        const colors = {
          node: dark ? 'rgba(160, 196, 255, 0.75)' : 'rgba(37, 99, 235, 0.55)',
          link: dark ? 'rgba(91, 140, 255, 0.20)' : 'rgba(37, 99, 235, 0.12)',
          flow: dark ? 'rgba(79, 209, 232, 0.9)' : 'rgba(14, 116, 144, 0.75)',
          hot: dark ? '#4FD1E8' : '#0E7490'
        };

        const COUNT = 20;
        const nodes = [];
        for (let i = 0; i < COUNT; i++) {
          nodes.push({
            x: Math.random() * W,
            y: Math.random() * H,
            vx: (Math.random() - 0.5) * 0.28,
            vy: (Math.random() - 0.5) * 0.28,
            r: 1.2 + Math.random() * 1.8,
            hot: i === 0
          });
        }

        let stopped = false;
        let raf = null;
        const start = Date.now();

        const draw = () => {
          if (stopped) return;
          const t = (Date.now() - start) / 1000;
          ctx.clearRect(0, 0, W, H);

          for (let i = 0; i < nodes.length; i++) {
            const n = nodes[i];
            n.x += n.vx;
            n.y += n.vy;
            if (n.x < -12 || n.x > W + 12) n.vx *= -1;
            if (n.y < -12 || n.y > H + 12) n.vy *= -1;
          }

          for (let i = 0; i < nodes.length; i++) {
            for (let j = i + 1; j < nodes.length; j++) {
              const a = nodes[i];
              const b = nodes[j];
              const dx = a.x - b.x;
              const dy = a.y - b.y;
              const dist = Math.sqrt(dx * dx + dy * dy);
              if (dist > 108) continue;

              ctx.strokeStyle = colors.link;
              ctx.lineWidth = 0.8;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();

              const p = (t * 0.22 + (i * 5 + j) * 0.11) % 1;
              ctx.fillStyle = colors.flow;
              ctx.beginPath();
              ctx.arc(a.x + (b.x - a.x) * p, a.y + (b.y - a.y) * p, 1.1, 0, Math.PI * 2);
              ctx.fill();
            }
          }

          for (let i = 0; i < nodes.length; i++) {
            const n = nodes[i];
            const pulse = n.hot ? 1 + Math.sin(t * 2.2) * 0.28 : 1;
            ctx.beginPath();
            ctx.arc(n.x, n.y, n.r * pulse, 0, Math.PI * 2);
            ctx.fillStyle = n.hot ? colors.hot : colors.node;
            if (n.hot) {
              ctx.shadowColor = colors.hot;
              ctx.shadowBlur = 14;
            }
            ctx.fill();
            ctx.shadowBlur = 0;
          }

          raf = canvas.requestAnimationFrame(draw);
        };

        draw();

        this._topoStop = () => {
          stopped = true;
          if (raf) canvas.cancelAnimationFrame(raf);
        };
      });
  },

  onShareAppMessage() {
    return {
      title: '郝海亮 · 资深前端开发工程师（图可视化 / 图谱建模）',
      path: '/pages/index/index'
    };
  }
});