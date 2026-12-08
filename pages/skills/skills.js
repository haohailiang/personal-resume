const app = getApp();
const resume = require('../../utils/resume');

Page({
  data: {
    theme: 'dark',
    statusBarHeight: 20,
    groups: resume.skills,
    radar: resume.radar,
    aiNote: '附加项：Python + FastAPI、LangChain / LangGraph、RAG 分数门控、SSE 流式输出，已在自研全栈项目中跑通真实链路。'
  },

  onLoad() {
    this.setData({
      theme: app.globalData.theme,
      statusBarHeight: app.globalData.statusBarHeight
    });
  },

  onReady() {
    this._ready = true;
    this.drawRadar();
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 3, theme: app.globalData.theme });
    }
    if (this.data.theme !== app.globalData.theme) {
      this.setData({ theme: app.globalData.theme });
    }
    if (this._ready) this.drawRadar();
  },

  onHide() {
    this.stopRadar();
  },

  onUnload() {
    this.stopRadar();
  },

  stopRadar() {
    if (this._radarStop) {
      this._radarStop();
      this._radarStop = null;
    }
  },

  // 能力雷达图：Canvas 2D 手绘 + 入场动画
  drawRadar() {
    this.stopRadar();
    const theme = this.data.theme;
    const labels = this.data.radar.labels;
    const values = this.data.radar.values;

    wx.createSelectorQuery()
      .select('#radar')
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
        const c = {
          grid: dark ? 'rgba(255,255,255,0.10)' : 'rgba(16,24,40,0.10)',
          axis: dark ? 'rgba(255,255,255,0.14)' : 'rgba(16,24,40,0.14)',
          label: dark ? '#A8B3C6' : '#475467',
          line: dark ? '#4FD1E8' : '#0E7490',
          fill: dark ? 'rgba(79,209,232,0.20)' : 'rgba(37,99,235,0.16)',
          dot: dark ? '#4FD1E8' : '#2563EB'
        };

        const cx = W / 2;
        const cy = H / 2;
        const R = Math.min(W, H) * 0.32;
        const n = labels.length;
        const start = -Math.PI / 2;

        const point = (i, ratio) => {
          const angle = start + (Math.PI * 2 * i) / n;
          return {
            x: cx + Math.cos(angle) * R * ratio,
            y: cy + Math.sin(angle) * R * ratio,
            angle
          };
        };

        let progress = 0;
        let raf = null;
        let stopped = false;

        const render = () => {
          if (stopped) return;
          ctx.clearRect(0, 0, W, H);

          // 网格（4 圈）
          for (let ring = 1; ring <= 4; ring++) {
            const ratio = ring / 4;
            ctx.beginPath();
            for (let i = 0; i <= n; i++) {
              const p = point(i % n, ratio);
              if (i === 0) ctx.moveTo(p.x, p.y);
              else ctx.lineTo(p.x, p.y);
            }
            ctx.closePath();
            ctx.strokeStyle = c.grid;
            ctx.lineWidth = 1;
            ctx.stroke();
          }

          // 轴线
          for (let i = 0; i < n; i++) {
            const p = point(i, 1);
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(p.x, p.y);
            ctx.strokeStyle = c.axis;
            ctx.lineWidth = 1;
            ctx.stroke();
          }

          // 数据多边形
          ctx.beginPath();
          for (let i = 0; i <= n; i++) {
            const idx = i % n;
            const ratio = (values[idx] / 100) * progress;
            const p = point(idx, ratio);
            if (i === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          }
          ctx.closePath();
          ctx.fillStyle = c.fill;
          ctx.fill();
          ctx.strokeStyle = c.line;
          ctx.lineWidth = 2;
          ctx.stroke();

          // 顶点
          for (let i = 0; i < n; i++) {
            const ratio = (values[i] / 100) * progress;
            const p = point(i, ratio);
            ctx.beginPath();
            ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
            ctx.fillStyle = c.dot;
            ctx.fill();
          }

          // 标签
          ctx.font = '11px -apple-system, PingFang SC, sans-serif';
          ctx.fillStyle = c.label;
          for (let i = 0; i < n; i++) {
            const p = point(i, 1.16);
            const cos = Math.cos(p.angle);
            ctx.textAlign = Math.abs(cos) < 0.2 ? 'center' : cos > 0 ? 'left' : 'right';
            ctx.fillText(labels[i], p.x, p.y + 4);
          }

          if (progress < 1) {
            progress = Math.min(1, progress + 0.035);
            raf = canvas.requestAnimationFrame(render);
          }
        };

        render();

        this._radarStop = () => {
          stopped = true;
          if (raf) canvas.cancelAnimationFrame(raf);
        };
      });
  },

  onShareAppMessage() {
    return {
      title: '郝海亮 · 专业能力：图可视化 / 图谱布局 / 前端架构',
      path: '/pages/skills/skills'
    };
  }
});