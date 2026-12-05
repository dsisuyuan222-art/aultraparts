/* ============================================================
 * 远程目录加载器（混合模式 / hybrid）
 * ------------------------------------------------------------
 * 设计：
 *  - ENABLED = false（默认）：不发起任何远程请求，官网目录完全使用本地
 *    catalog-data.js，行为与现状一致。
 *  - ENABLED = true：优先读 CRM 公开接口，成功则用远程产品覆盖本地目录；
 *    接口失败 / 超时 / 返回空时，自动回退到本地目录，不白屏。
 *
 * 启用前提（在 CRM 产品库补齐、对外价格口径确认后再翻开关）：
 *  1. CRM 产品库已录入要对外展示的产品；
 *  2. 确认哪些价格字段对外可见（当前公开接口不下发价格）；
 *  3. 产品类目与官网 CATS 分类对应得上。
 * ============================================================ */
(function () {
  var REMOTE_URL = 'https://aultracrm.cn/api/public/products';
  var ENABLED = false; // 已撤回：官网保持本地目录，改为 CRM 侧对齐官网

  // CRM 类目关键词 → 官网六大分类 id（按顺序命中优先）
  var CAT_MAP = [
    ['brake', ['制动', '刹车', 'brake']],
    ['ign',   ['点火', '预热', '火花塞', 'ignition']],
    ['sen',   ['传感器', '继电器', 'sensor', 'relay']],
    ['sus',   ['底盘', '悬挂', '减震', '轴承', 'suspension', 'chassis', 'bearing']],
    ['ste',   ['转向', 'steering']],
    ['eng',   ['发动机', '滤清', '滤芯', '传动', '离合', 'engine', 'filter', 'transmission', 'clutch']]
  ];
  function catId(cat) {
    var s = (cat || '').toLowerCase();
    for (var i = 0; i < CAT_MAP.length; i++) {
      var keys = CAT_MAP[i][1];
      for (var j = 0; j < keys.length; j++) {
        if (s.indexOf(keys[j].toLowerCase()) >= 0) return CAT_MAP[i][0];
      }
    }
    var hit = (typeof CATS !== 'undefined' && CATS || []).find(function (c) {
      return c.id === cat ||
        (c.en || '').toLowerCase().indexOf(s) >= 0 ||
        (c.zh || '').indexOf(s) >= 0 ||
        c.code === cat;
    });
    return hit ? hit.id : ((typeof CATS !== 'undefined' && CATS[0]) ? CATS[0].id : '');
  }

  function mapRemote(r) {
    var oe = r.oem_no ? String(r.oem_no).split(/[,;/，]+/).filter(Boolean) : [];
    var nameEn = r.name_en || r.name_cn || '';
    var nameCn = r.name_cn || '';
    return {
      sku: r.sku || '',
      cat: catId(r.category),
      name: [nameEn, nameEn, nameCn],
      spec: [r.desc_en || '', r.desc_en || '', r.desc_en || ''],
      oe: oe,
      fits: [],
      moq: +r.moq || 10,
      carton: r.packing || '',
      hs: r.hs_code || '',
      price: 0, // 对外价格暂不下发，站点卡片不展示价格
      w: +r.weight_kg || 0,
      ori: '',
      ph: (r.images && r.images[0]) || ''
    };
  }

  function applyRemote(list) {
    if (typeof PRODUCTS === 'undefined') return;
    PRODUCTS.length = 0;
    list.forEach(function (r) { PRODUCTS.push(mapRemote(r)); });
    if (typeof render === 'function') render();
    if (typeof paint === 'function' && typeof CATS !== 'undefined' && CATS[0]) paint(CATS[0].id);
  }

  if (!ENABLED) return;

  var ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
  var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 6000);
  fetch(REMOTE_URL, ctrl ? { signal: ctrl.signal } : {})
    .then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
    .then(function (d) { if (d && d.products && d.products.length) applyRemote(d.products); })
    .catch(function () { /* 接口不可用时回退本地目录 */ })
    .finally(function () { clearTimeout(timer); });
})();
