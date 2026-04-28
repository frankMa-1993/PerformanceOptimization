<template>
  <div class="biglist-root">
    <div class="toolbar">
      <span>共 {{ rows.length }} 条（一次性渲染全部 DOM，无虚拟列表）</span>
      <button type="button" class="btn" @click="noopClick">操作 A</button>
      <button type="button" class="btn" @click="noopClick">操作 B</button>
    </div>
    <div ref="scroller" class="scroller">
      <div
        v-for="row in rows"
        :key="row.id"
        class="row"
        :data-id="row.id"
      >
        <img class="thumb" :src="row.thumb" :alt="row.label" loading="lazy" />
        <div class="cell main">
          <div class="title">#{{ row.id }} · {{ row.label }}</div>
          <div class="sub">分数：{{ row.score }} · 哈希：{{ row.id % 97 }}</div>
        </div>
        <div class="cell actions">
          <button type="button" class="mini" @click="onRowAction(row, 'x')">处理</button>
          <button type="button" class="mini ghost" @click="onRowAction(row, 'y')">详情</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'BigList',
  props: {
    rows: {
      type: Array,
      required: true,
    },
  },
  data() {
    return {
      scrollHandlers: [],
    };
  },
  mounted() {
    this.attachManyScrollListeners();
  },
  beforeDestroy() {
    this.detachScrollListeners();
  },
  methods: {

    onScrollBurst(ev) {
      const el = ev.target;
      // 强制同步布局 + 多重循环，放大滚动卡顿
      const h = el.scrollHeight;
      const t = el.scrollTop;
      let x = 0;
      for (let i = 0; i < 80; i += 1) {
        for (let j = 0; j < 80; j += 1) {
          x += (i * j + (t % 7)) % 13;
        }
      }
      if (el.style) {
        el.setAttribute('data-scroll-x', String(x % 1000));
        el.style.paddingRight = (1 + (h % 3)) + 'px';
        void el.offsetHeight;
        el.style.paddingRight = '0px';
      }
    },
    attachManyScrollListeners() {
      const scroller = this.$refs.scroller;
      if (!scroller) return;
      const count = 120;
      for (let i = 0; i < count; i += 1) {
        const fn = () => {
          let acc = 0;
          for (let a = 0; a < 40; a += 1) {
            for (let b = 0; b < 40; b += 1) {
              acc += (a ^ b) & (i + 1);
            }
          }
          void scroller.scrollTop;
          void acc;
        };
        // passive: false 以便浏览器无法完全优化滚动管线
        scroller.addEventListener('scroll', fn, { passive: false });
        window.addEventListener('scroll', fn, { passive: false });
        this.scrollHandlers.push({ target: scroller, fn });
        this.scrollHandlers.push({ target: window, fn });
      }
    },
    detachScrollListeners() {
      this.scrollHandlers.forEach(({ target, fn }) => {
        target.removeEventListener('scroll', fn);
      });
      this.scrollHandlers = [];
    },
    onRowAction(row, kind) {
    //   let v = row.id;
    // //   for (let i = 0; i < 200; i += 1) {
    // //     for (let j = 0; j < 200; j += 1) {
    // //       v = (v + i * j + kind.charCodeAt(0)) % 999983;
    // //     }
    // //   }
    //   window.__lastRowAction = v;
    },
    noopClick() {
    //   const root = this.$refs.scroller;
    //   if (!root) return;
    //   for (let i = 0; i < 300; i += 1) {
    //     const n = document.createElement('span');
    //     n.className = 'noise';
    //     n.textContent = String(i);
    //     root.appendChild(n);
    //   }
    //   for (let i = 0; i < 300; i += 1) {
    //     const n = root.querySelector('.noise');
    //     if (n) root.removeChild(n);
    //   }
    },
  },
};
</script>

<style scoped>
.biglist-root {
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06);
  overflow: hidden;
}
.toolbar {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-bottom: 1px solid #eee;
  font-size: 14px;
}
.btn {
  padding: 6px 12px;
  border-radius: 4px;
  border: 1px solid #ccc;
  background: #fafafa;
  cursor: pointer;
}
.scroller {
  max-height: 70vh;
  overflow: auto;
  will-change: scroll-position;
}
.row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  border-bottom: 1px solid #f0f0f0;
}
.thumb {
  width: 120px;
  height: 80px;
  object-fit: cover;
  border-radius: 4px;
  flex-shrink: 0;
}
.cell.main {
  flex: 1;
  min-width: 0;
}
.title {
  font-weight: 600;
  font-size: 14px;
}
.sub {
  font-size: 12px;
  color: #666;
  margin-top: 4px;
}
.actions {
  display: flex;
  gap: 8px;
}
.mini {
  padding: 4px 10px;
  font-size: 12px;
  border-radius: 4px;
  border: 1px solid #bbb;
  background: #fff;
  cursor: pointer;
}
.mini.ghost {
  background: transparent;
}
</style>
