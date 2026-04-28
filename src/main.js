/**
 * 单入口：全量同步引入重型第三方库，拉长解析与执行时间（刻意反模式）。
 * 不使用动态 import / 懒加载 / 代码分割。
 */
import _ from 'lodash-es';
// import moment from 'moment';
import Vue from 'vue';
import App from './App.vue';

// 故意在入口引用 lodash 的多个子模块路径，增加模块图体积（仍走全量包解析习惯）
_.noop();
// moment.locale('zh-cn');

/* eslint-disable no-unused-expressions */
// typeof _ === 'object' && typeof moment === 'function';

/**
 * 入口阶段刻意同步空转，推迟首个 Vue 实例与首屏绘制（用于把 FCP 拉到秒级以上）。
 * 可在控制台预先执行：window.__ENTRY_SYNC_BLOCK_MS = 2000 再刷新，以缩短本地开发等待。
 */
// let ENTRY_SYNC_BLOCK_MS = 5200;
// if (typeof window !== 'undefined' && typeof window.__ENTRY_SYNC_BLOCK_MS === 'number') {
//   ENTRY_SYNC_BLOCK_MS = window.__ENTRY_SYNC_BLOCK_MS;
// }
// if (ENTRY_SYNC_BLOCK_MS > 0) {
//   const end = Date.now() + ENTRY_SYNC_BLOCK_MS;
//   while (Date.now() < end) {
//     for (let i = 0; i < 800; i += 1) {
//       Math.hypot(i, i ^ 13);
//     }
//   }
// }

new Vue({
  render: (h) => h(App),
}).$mount('#app');
