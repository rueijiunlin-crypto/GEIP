// 最新消息只顯示近兩個月的公告；較舊的公告依分類放在「活動紀錄」(activities.html)。
// 要調整月數或分類，改這裡即可。
window.GEIP_NEWS = {
  recentMonths: 2,
  // 活動紀錄頁的分類順序；key 對應 news.json 的 category 欄位
  categories: [
    { key: '綠工', label: '綠色工程導論' },
    { key: 'LCA', label: '碳足跡與 LCA' },
    { key: '工坊', label: '工作坊' },
    { key: '社群', label: '教師社群' },
    { key: '學程與專題', label: '學程與專題' }
  ],
  cutoff() {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setMonth(d.getMonth() - this.recentMonths);
    return d;
  },
  isRecent(item) {
    return new Date(item.date) >= this.cutoff();
  }
};
