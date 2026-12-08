const app = getApp();
const resume = require('../../utils/resume');

const FILTERS = [
  { key: 'all', name: '全部' },
  { key: 'topo', name: '图可视化' },
  { key: 'app', name: '移动端' },
  { key: 'ai', name: 'AI 全栈' },
  { key: 'infra', name: '工程化' }
];

Page({
  data: {
    theme: 'dark',
    statusBarHeight: 20,
    filters: FILTERS,
    active: 'all',
    list: [],
    drillCount: 0
  },

  onLoad() {
    this.setData({
      theme: app.globalData.theme,
      statusBarHeight: app.globalData.statusBarHeight,
      list: resume.projects.map((p) => Object.assign({}, p, { open: false }))
    });
  },

  onReady() {
    this._ready = true;
    this.initDemo();
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 2, theme: app.globalData.theme });
    }
    if (this.data.theme !== app.globalData.theme) {
      this.setData({ theme: app.globalData.theme });
    }
    if (this._ready) this.initDemo();
  },

  onHide() {
    this.stopDemo();
  },

  onUnload() {
    this.stopDemo();
  },

  switchFilter(e) {
    const key = e.currentTarget.dataset.key;
    if (key === this.data.active) return;
    this.setData({ active: key });
  },

  toggleProject(e) {
    const index = Number(e.currentTarget.dataset.index);
    const key = 'list[' + index + '].open';
    this.setData({ [key]: !this.data.list[index].open });
  },

  resetDemo() {
    this.setData({ drillCount: 0 });
    this.initDemo();
  },

  stopDemo() {
    if (this._demoStop) {
      this._demoStop();
      this._demoStop = null;
    }
  },

  /**
   * 交互演示：拓扑多层下钻 + 局部布局
   * 树结构 + 命中检测 + 增量动画，全部手写 Canvas 2D
   */
  initDemo() {
    this.stopDemo();
    const theme = this.data.theme;

    wx.createSelectorQuery()
      .select('#topoDemo')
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
          root: dark ? '#4FD1E8' : '#0E7490',
          node: dark ? '#7FA6F0' : '#2563EB',
          leaf: dark ? 'rgba(150, 170, 200, 0.85)' : 'rgba(91, 100, 114, 0.85)',
          link: dark ? 'rgba(120, 160, 240, 0.35)' : 'rgba(37, 99, 235, 0.25)',
          line: dark ? 'rgba(255,255,255,0.1)' : 'rgba(16,24,40,0.08)',
          text: dark ? '#E8EEF9' : '#101828',
          sub: dark ? '#8A96AC' : '#5B6472',
          bg: dark ? '#111A2E' : '#FFFFFF'
        };

        const BRANCHES = [
          { label: 'OTN 域', leaves: ['网元', '单板', '链路'] },
          { label: 'PTN 域', leaves: ['LSP', '端口', 'CTP'] },
          { label: 'IP 域', leaves: ['路由器', '子网', '隧道'] }
        ];

        const nodes = [];
        const root = {
          id: 'root',
          label: '城域网 A',
          level: 0,
          x: W / 2,
          y: H / 2,
          a: 1,
          expanded: false,
          angle: -90,
          children: []
        };
        nodes.push(root);

        const R1 = Math.min(W, H) * 0.34;
        const R2 = Math.min(W, H) * 0.22;

        BRANCHES.forEach((b, i) => {
          const angle = -90 + i * 120;
          const rad = (angle * Math.PI) / 180;
          const x = W / 2 + Math.cos(rad) * R1;
          const y = H / 2 + Math.sin(rad) * R1;
          const branch = {
            id: 'b' + i,
            label: b.label,
            level: 1,
            x,
            y,
            a: 0,
            expanded: false,
            angle,
            children: []
          };

          b.leaves.forEach((leafName, k) => {
            const la = angle + (k - 1) * 42;
            const lr = (la * Math.PI) / 180;
            const lx = Math.max(46, Math.min(W - 46, x + Math.cos(lr) * R2));
            const ly = Math.max(36, Math.min(H - 30, y + Math.sin(lr) * R2));
            const leaf = {
              id: 'b' + i + 'l' + k,
              label: leafName,
              level: 2,
              x: lx,
              y: ly,
              a: 0,
              expanded: false,
              angle: la,
              children: []
            };
            branch.children.push(leaf);
            nodes.push(leaf);
          });

          root.children.push(branch);
          nodes.push(branch);
        });

        // 根节点默认展开一层
        root.expanded = true;
        root.children.forEach((child) => {
          child.a = 1;
        });

        let stopped = false;
        let raf = null;
        let drill = 0;

        const ease = (v) => 1 - Math.pow(1 - v, 3);

        const drawNode = (n, t) => {
          const isRoot = n.level === 0;
          const isBranch = n.level === 1;
          const r = isRoot ? 20 : isBranch ? 12 : 7;
          const radius = r * ease(n.a);

          if (radius <= 0.2) return;

          const color = isRoot ? c.root : isBranch ? c.node : c.leaf;

          ctx.beginPath();
          ctx.arc(n.x, n.y, radius, 0, Math.PI * 2);
          ctx.fillStyle = color;
          ctx.globalAlpha = 0.18 * ease(n.a);
          ctx.fill();

          ctx.beginPath();
          ctx.arc(n.x, n.y, Math.max(1, radius * 0.55), 0, Math.PI * 2);
          ctx.globalAlpha = ease(n.a);
          ctx.fillStyle = color;
          if (isRoot) {
            ctx.shadowColor = c.root;
            ctx.shadowBlur = 14 + Math.sin(t * 2) * 4;
          }
          ctx.fill();
          ctx.shadowBlur = 0;
          ctx.globalAlpha = 1;

          if (n.level < 2) {
            ctx.font = (isRoot ? '13px' : '11px') + ' -apple-system, PingFang SC, sans-serif';
            ctx.fillStyle = isRoot ? c.text : c.sub;
            ctx.textAlign = 'center';
            ctx.globalAlpha = ease(n.a);
            ctx.fillText(n.label, n.x, n.y + radius + 16);
            ctx.globalAlpha = 1;
          } else {
            ctx.font = '10px -apple-system, PingFang SC, sans-serif';
            ctx.fillStyle = c.sub;
            ctx.textAlign = 'center';
            ctx.globalAlpha = ease(n.a) * 0.9;
            ctx.fillText(n.label, n.x, n.y + radius + 13);
            ctx.globalAlpha = 1;
          }
        };

        const draw = () => {
          if (stopped) return;
          const t = Date.now() / 1000;
          ctx.clearRect(0, 0, W, H);

          // 背景网格点
          ctx.fillStyle = c.line;
          const gap = 26;
          for (let x = gap; x < W; x += gap) {
            for (let y = gap; y < H; y += gap) {
              ctx.beginPath();
              ctx.arc(x, y, 1, 0, Math.PI * 2);
              ctx.fill();
            }
          }

          // 连线
          nodes.forEach((n) => {
            if (!n.expanded) return;
            n.children.forEach((child) => {
              if (child.a <= 0.02) return;
              ctx.strokeStyle = c.link;
              ctx.lineWidth = 1;
              ctx.globalAlpha = ease(child.a);
              ctx.beginPath();
              ctx.moveTo(n.x, n.y);
              ctx.lineTo(child.x, child.y);
              ctx.stroke();

              // 数据流动光点
              const p = (t * 0.5) % 1;
              ctx.beginPath();
              ctx.arc(n.x + (child.x - n.x) * p, n.y + (child.y - n.y) * p, 1.6, 0, Math.PI * 2);
              ctx.fillStyle = c.root;
              ctx.fill();
              ctx.globalAlpha = 1;
            });
          });

          // 节点（子节点先画）
          for (let i = nodes.length - 1; i >= 0; i--) {
            const n = nodes[i];
            if (n.a < 1) n.a = Math.min(1, n.a + 0.08);
            drawNode(n, t);
          }

          raf = canvas.requestAnimationFrame(draw);
        };

        draw();

        // 命中检测 + 下钻
        this._demoTap = (evt) => {
          const touch = (evt.touches && evt.touches[0]) || (evt.changedTouches && evt.changedTouches[0]);
          if (!touch) return;
          const x = touch.x;
          const y = touch.y;

          let hit = null;
          for (let i = nodes.length - 1; i >= 0; i--) {
            const n = nodes[i];
            if (n.a < 0.5) continue;
            const r = n.level === 0 ? 30 : n.level === 1 ? 22 : 16;
            const dx = x - n.x;
            const dy = y - n.y;
            if (dx * dx + dy * dy <= r * r) {
              hit = n;
              break;
            }
          }
          if (!hit) return;

          if (hit.children.length) {
            hit.expanded = !hit.expanded;
            if (hit.expanded) {
              hit.children.forEach((child) => {
                child.a = 0;
              });
              drill += 1;
            } else {
              hit.children.forEach((child) => {
                child.a = 0;
              });
            }
            this.setData({ drillCount: drill });
            wx.vibrateShort && wx.vibrateShort({ type: 'light' });
          }
        };

        this._demoStop = () => {
          stopped = true;
          if (raf) canvas.cancelAnimationFrame(raf);
        };
      });
  },

  onDemoTouch(e) {
    if (this._demoTap) this._demoTap(e);
  },

  onShareAppMessage() {
    return {
      title: '郝海亮 · 项目：拓扑可视化 / 图编辑 / 图谱重构',
      path: '/pages/projects/projects'
    };
  }
});