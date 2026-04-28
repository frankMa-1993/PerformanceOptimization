<template>
  <div id="root-app" class="app">
    <header class="hero">
      <!-- 未做响应式/格式优化的大图：多张大体积远程原图，拉高 LCP 与网络占用 -->
      <img
        class="hero-img lcp-candidate"
        crossorigin="anonymous"
        alt="hero"
        src="https://upload.wikimedia.org/wikipedia/commons/3/3f/Fronalpstock_big.jpg"
      />
      <img
        class="hero-img"
        crossorigin="anonymous"
        alt="hero2"
        src="https://upload.wikimedia.org/wikipedia/commons/b/b7/Skyscrapers_of_Shinjuku_2009_January.jpg"
      />
      <div class="hero-text">
        <h1>Vue 2.6 + Webpack 4 性能反例实验室</h1>
        <p>lodash + moment 全量入口引入 · 1 万行真实 DOM · 主线程同步阻塞</p>
        <p class="meta">{{ metaLine }}</p>
      </div>
    </header>

    <section v-if="listReady" class="panel">
      <BigList :rows="rows" />
    </section>
    <section v-else class="loading-block">
      正在准备列表数据（故意在主线程中长时间计算）…
    </section>
  </div>
</template>

<script>
import dayjs from 'dayjs';
import BigList from './components/BigList.vue';

export default {
  name: 'App',
  components: { BigList },
  data() {
    return {
      rows: [],
      listReady: false,
      metaLine: '',
    };
  },
  mounted() {
    // 需求：mounted 中大量同步计算，阻塞主线程
    // this.runWastefulSyncWork();
    this.buildRowsWithNestedLoops();
    // this.domChurnWithoutFragment();
    this.listReady = true;
    this.metaLine = this.formatMeta();
  },
  methods: {
    formatMeta() {
      return dayjs().format('YYYY-MM-DD HH:mm:ss');
    },
    runWastefulSyncWork() { // 故意在主线程中长时间计算
      let acc = 0;
      const outer = 900;
      const mid = 120;
      const inner = 120;
      for (let i = 0; i < outer; i += 1) {
        for (let j = 0; j < mid; j += 1) {
          for (let k = 0; k < inner; k += 1) {
            acc += (i ^ j) & (k + 1);
          }
        }
      }
      this._acc = acc;
    },
    buildRowsWithNestedLoops() {
  const palette = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
  const labelMap = new Map();
  for (let a = 0; a < palette.length; a++) {
    for (let b = 0; b < palette.length; b++) {
      const r = (a * 10 + b) % 97;
      if (!labelMap.has(r)) labelMap.set(r, palette[a] + palette[b]);
    }
  }
  const rowCount = process.env.E2E_LITE === '1' ? 200 : 10000;
  for (let i = 0; i < rowCount; i += 1) {
    this.rows.push({
      id: i,
      label: (labelMap.get(i % 97) || '甲子') + i,
      score: (i * 9301 + 49297) % 233280,
      thumb: `https://picsum.photos/id/${(i % 80) + 1}/seed/${i}/120/80.jpg`,
    });
  }
},
    domChurnWithoutFragment() {
      const host = document.getElementById('root-app');
      if (!host) return;
      // 故意频繁操作 DOM：逐条 append，不使用 DocumentFragment
      for (let n = 0; n < 400; n += 1) {
        const d = document.createElement('div');
        d.className = 'temp-churn';
        d.textContent = 'temp-' + n;
        host.appendChild(d);
      }
      for (let n = 0; n < 400; n += 1) {
        const el = host.querySelector('.temp-churn');
        if (el) host.removeChild(el);
      }
    },
  },
};
</script>

<style>
.app {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial,
    'Noto Sans', sans-serif;
  color: #1a1a1a;
  background: #f4f4f5;
}
.hero {
  position: relative;
  background: #111;
  color: #fff;
  padding-bottom: 24px;
}
.hero-img {
  width: 100%;
  height: auto;
  display: block;
  object-fit: cover;
  max-height: 520px;
}
.hero-text {
  padding: 16px 24px 0;
}
.hero-text h1 {
  margin: 0 0 8px;
  font-size: 22px;
}
.hero-text p {
  margin: 4px 0;
  opacity: 0.9;
}
.meta {
  font-size: 13px;
  opacity: 0.75;
}
.panel {
  padding: 16px;
}
.loading-block {
  padding: 48px 24px;
  text-align: center;
  font-size: 16px;
}
</style>
