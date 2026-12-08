/**
 * 子平八字核心排盤與渲染引擎
 */
const Gan = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"];
const Zhi = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];
const Zodiac = ["鼠", "牛", "虎", "兔", "龍", "蛇", "馬", "羊", "猴", "雞", "狗", "豬"];

const FiveElements = {
  "甲": "wood", "乙": "wood", "寅": "wood", "卯": "wood",
  "丙": "fire", "丁": "fire", "巳": "fire", "午": "fire",
  "戊": "earth", "己": "earth", "辰": "earth", "戌": "earth", "丑": "earth", "未": "earth",
  "庚": "metal", "辛": "metal", "申": "metal", "酉": "metal",
  "壬": "water", "癸": "water", "亥": "water", "子": "water"
};

const hiddenStems = {
  "子": ["癸"], "丑": ["己", "癸", "辛"], "寅": ["甲", "丙", "戊"], "卯": ["乙"],
  "辰": ["戊", "乙", "癸"], "巳": ["丙", "戊", "庚"], "午": ["丁", "己"], "未": ["己", "丁", "乙"],
  "申": ["庚", "壬", "戊"], "酉": ["辛"], "戌": ["戊", "辛", "丁"], "亥": ["壬", "甲"]
};

const qiStates = ["長生", "沐浴", "冠帶", "臨官", "帝旺", "衰", "病", "死", "墓", "絕", "胎", "養"];
const qiStarts = { "甲": 11, "丙": 2, "戊": 2, "庚": 5, "壬": 8, "乙": 6, "丁": 9, "己": 9, "辛": 0, "癸": 3 };

let currentAnalysisStyle = "plain";
let lastCalculatedData = null;
let lastFullReportText = "";

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function toFullWidth(str) {
  return String(str).replace(/[0-9]/g, s => String.fromCharCode(s.charCodeAt(0) + 0xFEE0));
}

function formatVert(str) {
  if (!str) return "";
  return String(str).split("").map(c => `<span>${escapeHtml(c)}</span>`).join("");
}

function formatLongitude(lon) {
  const dir = lon >= 0 ? "E" : "W";
  return `${Math.abs(lon).toFixed(2)}°${dir}`;
}

function getTenGod(dayStem, targetStem) {
  if (!targetStem) return "";
  const dIdx = Gan.indexOf(dayStem);
  const tIdx = Gan.indexOf(targetStem);
  if (dIdx < 0 || tIdx < 0) return "";
  const dEl = Math.floor(dIdx / 2);
  const tEl = Math.floor(tIdx / 2);
  const samePol = (dIdx % 2) === (tIdx % 2);
  const diff = (tEl - dEl + 5) % 5;
  if (diff === 0) return samePol ? "比肩" : "劫財";
  if (diff === 1) return samePol ? "食神" : "傷官";
  if (diff === 2) return samePol ? "偏財" : "正財";
  if (diff === 3) return samePol ? "七殺" : "正官";
  if (diff === 4) return samePol ? "偏印" : "正印";
  return "";
}

function getColor(char) {
  return FiveElements[char] ? `text-${FiveElements[char]}` : "text-gray-800";
}

function getElementText(char) {
  const m = { wood: "木", fire: "火", earth: "土", metal: "金", water: "水" };
  return m[char] || m[FiveElements[char]] || "";
}

function getEoT(dayOfYear) {
  const B = (360 / 365) * (dayOfYear - 81) * (Math.PI / 180);
  return 9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B);
}

function getQiState(dayStem, branch) {
  const startZhiIdx = qiStarts[dayStem];
  const branchIdx = Zhi.indexOf(branch);
  if (startZhiIdx === undefined || branchIdx < 0) return "";
  const isYang = ["甲", "丙", "戊", "庚", "壬"].includes(dayStem);
  const steps = isYang ? (branchIdx - startZhiIdx + 12) % 12 : (startZhiIdx - branchIdx + 12) % 12;
  return qiStates[steps];
}

function updateCitySettings() {
  const select = document.getElementById("citySelect");
  const lonInput = document.getElementById("longitude");
  const utcSelect = document.getElementById("utcOffset");
  const selectedOpt = select.options[select.selectedIndex];

  if (select.value !== "custom") {
    lonInput.value = select.value;
    if (selectedOpt.dataset.utc !== undefined && utcSelect) {
      utcSelect.value = selectedOpt.dataset.utc;
    }
  }
}

function setAnalysisStyle(style) {
  if (!window.BAZI_DICTS || !window.BAZI_DICTS[style]) return;
  currentAnalysisStyle = style;

  document.querySelectorAll("[data-style-btn]").forEach(btn => {
    const isActive = btn.dataset.styleBtn === style;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", isActive ? "true" : "false");
  });

  const subtitleEl = document.getElementById("styleBadge");
  if (subtitleEl) {
    subtitleEl.textContent = window.BAZI_DICTS[style].label;
  }

  if (lastCalculatedData) {
    generateComprehensiveAnalysis(lastCalculatedData);
  }
}

function calculateBazi() {
  if (typeof Solar === "undefined") {
    alert("曆法函式庫載入中，請稍候再試。");
    return;
  }

  const rawName = (document.getElementById("userName").value || "").trim();
  const name = rawName || "訪客";
  const gender = document.getElementById("gender").value;
  const dateStr = document.getElementById("birthDate").value;
  const timeStr = document.getElementById("birthTime").value;
  if (!dateStr || !timeStr) {
    alert("請完整輸入出生日期與時間。");
    return;
  }

  const lon = parseFloat(document.getElementById("longitude").value);
  if (Number.isNaN(lon) || lon < -180 || lon > 180) {
    alert("請輸入有效的經度數值（-180 至 180）。");
    return;
  }

  const utcSelect = document.getElementById("utcOffset");
  const utcOffset = utcSelect ? parseFloat(utcSelect.value) : 8;
  const stdMeridian = utcOffset * 15;

  const birth = new Date(`${dateStr}T${timeStr}`);
  if (Number.isNaN(birth.getTime())) {
    alert("出生日期或時間格式無效。");
    return;
  }

  const year = birth.getFullYear();
  const lonDiffMin = (lon - stdMeridian) * 4;
  const dayOfYear = Math.floor((birth - new Date(year, 0, 0)) / 86400000);
  const tstDate = new Date(birth.getTime() + (lonDiffMin + getEoT(dayOfYear)) * 60000);

  const solar = Solar.fromYmdHms(
    tstDate.getFullYear(),
    tstDate.getMonth() + 1,
    tstDate.getDate(),
    tstDate.getHours(),
    tstDate.getMinutes(),
    tstDate.getSeconds()
  );
  const lunar = solar.getLunar();
  const bazi = lunar.getEightChar();

  const p = {
    yG: bazi.getYearGan(), yZ: bazi.getYearZhi(),
    mG: bazi.getMonthGan(), mZ: bazi.getMonthZhi(),
    dG: bazi.getDayGan(), dZ: bazi.getDayZhi(),
    hG: bazi.getTimeGan(), hZ: bazi.getTimeZhi()
  };

  const yun = bazi.getYun(gender === "male" ? 1 : 0);
  const daYuns = yun.getDaYun();
  const sequence = [];
  for (let i = 1; i <= 9; i++) {
    if (i < daYuns.length) {
      sequence.push({
        gz: daYuns[i].getGanZhi(),
        age: daYuns[i].getStartAge(),
        year: daYuns[i].getStartYear()
      });
    } else {
      const last = sequence[sequence.length - 1] || { age: 1, year };
      sequence.push({ gz: "--", age: last.age + 10, year: last.year + 10 });
    }
  }

  const currentYear = new Date().getFullYear();
  let currentDaYun = sequence[0]?.gz || "--";
  let currentDaYunObj = sequence[0] || null;
  sequence.forEach(s => {
    if (currentYear >= s.year && currentYear < s.year + 10) {
      currentDaYun = s.gz;
      currentDaYunObj = s;
    }
  });

  const currentLunarYear = Solar.fromDate(new Date()).getLunar().getYearInGanZhi();
  const detailedShenSha = computeDetailedShenSha(p, gender);
  const branchInteractions = analyzeBranchInteractions(p);
  const recentFlowYears = computeRecentFlowYears(currentYear, year, p);

  lastCalculatedData = {
    name,
    gender,
    birth,
    tstDate,
    year,
    currentYear,
    p,
    yun,
    sequence,
    currentDaYun,
    currentDaYunObj,
    currentLunarYear,
    recentFlowYears,
    lon,
    utcOffset,
    taiYuan: bazi.getTaiYuan() || "--",
    mingGong: bazi.getMingGong() || "--",
    dayKong: bazi.getDayXunKong() || "--",
    yearKong: bazi.getYearXunKong() || "--",
    shenSha: detailedShenSha.map(s => s.name),
    detailedShenSha,
    branchInteractions,
    lunarYearGanZhi: `${lunar.getYearInGanZhi()}年`,
    lunarStr: `${lunar.getMonthInChinese()}月${lunar.getDayInChinese()}日`
  };

  displayResults(lastCalculatedData);
}

function computeDetailedShenSha(p, gender) {
  const pillars = [
    { label: "年", g: p.yG, z: p.yZ },
    { label: "月", g: p.mG, z: p.mZ },
    { label: "日", g: p.dG, z: p.dZ },
    { label: "時", g: p.hG, z: p.hZ }
  ];
  const results = [];
  const addHit = (name, nature, posList, basis) => {
    if (posList.length > 0) {
      results.push({ name, nature, positions: [...new Set(posList)], basis });
    }
  };
  const matchZhi = (targets) => {
    const set = new Set(Array.isArray(targets) ? targets : [targets]);
    return pillars.filter(x => set.has(x.z)).map(x => `${x.label}支(${x.z})`);
  };
  const matchGan = (targets) => {
    const set = new Set(Array.isArray(targets) ? targets : [targets]);
    return pillars.filter(x => set.has(x.g)).map(x => `${x.label}干(${x.g})`);
  };

  // 1. 天乙貴人（年干/日干查地支）
  const tianyiMap = {
    "甲": ["丑", "未"], "戊": ["丑", "未"], "庚": ["丑", "未", "寅", "午"],
    "乙": ["子", "申"], "己": ["子", "申"],
    "丙": ["亥", "酉"], "丁": ["亥", "酉"],
    "壬": ["卯", "巳"], "癸": ["卯", "巳"], "辛": ["寅", "午"]
  };
  addHit("天乙貴人", "吉", matchZhi([...(tianyiMap[p.yG] || []), ...(tianyiMap[p.dG] || [])]), "年干／日干查四支");

  // 2. 天德（月支起）
  const tiandeMap = {
    "寅": "丁", "卯": "申", "辰": "壬", "巳": "辛", "午": "亥", "未": "甲",
    "申": "癸", "酉": "寅", "戌": "丙", "亥": "乙", "子": "己", "丑": "庚"
  };
  const tdVal = tiandeMap[p.mZ];
  if (tdVal) {
    const isZhi = Zhi.includes(tdVal);
    addHit("天德貴人", "吉", isZhi ? matchZhi(tdVal) : matchGan(tdVal), "月支起天德");
  }

  // 3. 月德（月支三合起天干）
  const yuedeMap = {
    "寅": "丙", "午": "丙", "戌": "丙",
    "申": "壬", "子": "壬", "辰": "壬",
    "亥": "甲", "卯": "甲", "未": "甲",
    "巳": "庚", "酉": "庚", "丑": "庚"
  };
  if (yuedeMap[p.mZ]) addHit("月德貴人", "吉", matchGan(yuedeMap[p.mZ]), "月支三合起月德");

  // 4. 文昌（年干/日干查地支）
  const wenchangMap = {
    "甲": "巳", "乙": "午", "丙": "申", "丁": "酉", "戊": "申",
    "己": "酉", "庚": "亥", "辛": "子", "壬": "寅", "癸": "卯"
  };
  addHit("文昌", "吉", matchZhi([wenchangMap[p.yG], wenchangMap[p.dG]]), "年干／日干查四支");

  // 5. 學堂（日干長生）
  const xuetangMap = {
    "甲": "亥", "乙": "午", "丙": "寅", "丁": "酉", "戊": "寅",
    "己": "酉", "庚": "巳", "辛": "子", "壬": "申", "癸": "卯"
  };
  addHit("學堂", "吉", matchZhi(xuetangMap[p.dG]), "日干長生位");

  // 6. 詞館（日干臨官）
  const ciguanMap = {
    "甲": "寅", "乙": "卯", "丙": "巳", "丁": "午", "戊": "巳",
    "己": "午", "庚": "申", "辛": "酉", "壬": "亥", "癸": "子"
  };
  addHit("詞館", "吉", matchZhi(ciguanMap[p.dG]), "日干臨官位");

  // 7. 將星（年支/日支三合中神）
  const jiangxingMap = {
    "寅": "午", "午": "午", "戌": "午", "申": "子", "子": "子", "辰": "子",
    "巳": "酉", "酉": "酉", "丑": "酉", "亥": "卯", "卯": "卯", "未": "卯"
  };
  addHit("將星", "吉", matchZhi([jiangxingMap[p.yZ], jiangxingMap[p.dZ]]), "年支／日支三合");

  // 8. 華蓋（年支/日支）
  const huagaiMap = {
    "寅": "戌", "午": "戌", "戌": "戌", "申": "辰", "子": "辰", "辰": "辰",
    "巳": "丑", "酉": "丑", "丑": "丑", "亥": "未", "卯": "未", "未": "未"
  };
  addHit("華蓋", "吉", matchZhi([huagaiMap[p.yZ], huagaiMap[p.dZ]]), "年支／日支三合庫");

  // 9. 驛馬（年支/日支）
  const yimaMap = {
    "寅": "申", "午": "申", "戌": "申", "申": "寅", "子": "寅", "辰": "寅",
    "巳": "亥", "酉": "亥", "丑": "亥", "亥": "巳", "卯": "巳", "未": "巳"
  };
  addHit("驛馬", "吉", matchZhi([yimaMap[p.yZ], yimaMap[p.dZ]]), "年支／日支查四支");

  // 10. 天醫（月支前一位）
  const mIdx = Zhi.indexOf(p.mZ);
  if (mIdx >= 0) addHit("天醫", "吉", matchZhi(Zhi[(mIdx + 11) % 12]), "月支前一位");

  // 11. 祿神（日干）
  const luMap = {
    "甲": "寅", "乙": "卯", "丙": "巳", "丁": "午", "戊": "巳",
    "己": "午", "庚": "申", "辛": "酉", "壬": "亥", "癸": "子"
  };
  addHit("祿神", "吉", matchZhi(luMap[p.dG]), "日干臨官祿位");

  // 12. 金輿（日干）
  const jinyuMap = {
    "甲": "辰", "乙": "巳", "丙": "未", "丁": "申", "戊": "未",
    "己": "申", "庚": "戌", "辛": "亥", "壬": "丑", "癸": "寅"
  };
  addHit("金輿", "吉", matchZhi(jinyuMap[p.dG]), "日干祿前二位");

  // 13. 羊刃（日干）
  const yangrenMap = {
    "甲": "卯", "乙": "寅", "丙": "午", "丁": "巳", "戊": "午",
    "己": "巳", "庚": "酉", "辛": "申", "壬": "子", "癸": "亥"
  };
  addHit("羊刃", "中性", matchZhi(yangrenMap[p.dG]), "日干帝旺刃位");

  // 14. 劫煞（年支/日支）
  const jieshaMap = {
    "申": "巳", "子": "巳", "辰": "巳", "寅": "亥", "午": "亥", "戌": "亥",
    "巳": "寅", "酉": "寅", "丑": "寅", "亥": "申", "卯": "申", "未": "申"
  };
  addHit("劫煞", "凶", matchZhi([jieshaMap[p.yZ], jieshaMap[p.dZ]]), "年支／日支查四支");

  // 15. 災煞（年支/日支）
  const zaishaMap = {
    "申": "午", "子": "午", "辰": "午", "寅": "子", "午": "子", "戌": "子",
    "巳": "卯", "酉": "卯", "丑": "卯", "亥": "酉", "卯": "酉", "未": "酉"
  };
  addHit("災煞", "凶", matchZhi([zaishaMap[p.yZ], zaishaMap[p.dZ]]), "年支／日支查四支");

  // 16. 亡神（年支/日支）
  const wangshenMap = {
    "申": "亥", "子": "亥", "辰": "亥", "寅": "巳", "午": "巳", "戌": "巳",
    "巳": "申", "酉": "申", "丑": "申", "亥": "寅", "卯": "寅", "未": "寅"
  };
  addHit("亡神", "凶", matchZhi([wangshenMap[p.yZ], wangshenMap[p.dZ]]), "年支／日支查四支");

  // 17. 桃花（年支/日支）
  const taohuaMap = {
    "寅": "卯", "午": "卯", "戌": "卯", "申": "酉", "子": "酉", "辰": "酉",
    "巳": "午", "酉": "午", "丑": "午", "亥": "子", "卯": "子", "未": "子"
  };
  addHit("桃花", "中性", matchZhi([taohuaMap[p.yZ], taohuaMap[p.dZ]]), "年支／日支查四支");

  // 18. 孤辰 / 寡宿（年支）
  const guchenMap = {
    "亥": "寅", "子": "寅", "丑": "寅", "寅": "巳", "卯": "巳", "辰": "巳",
    "巳": "申", "午": "申", "未": "申", "申": "亥", "酉": "亥", "戌": "亥"
  };
  const guasuMap = {
    "亥": "戌", "子": "戌", "丑": "戌", "寅": "丑", "卯": "丑", "辰": "丑",
    "巳": "辰", "午": "辰", "未": "辰", "申": "未", "酉": "未", "戌": "未"
  };
  addHit("孤辰", "凶", matchZhi(guchenMap[p.yZ]), "年支查四支");
  addHit("寡宿", "凶", matchZhi(guasuMap[p.yZ]), "年支查四支");

  // 19. 血刃（月支）
  const xuerenMap = {
    "寅": "午", "卯": "未", "辰": "申", "巳": "酉", "午": "戌", "未": "亥",
    "申": "子", "酉": "丑", "戌": "寅", "亥": "卯", "子": "辰", "丑": "巳"
  };
  addHit("血刃", "凶", matchZhi(xuerenMap[p.mZ]), "月支查四支");

  // 20. 元辰（年支＋陰陽男女，不計年支）
  const isYangYear = ["甲", "丙", "戊", "庚", "壬"].includes(p.yG);
  const useFirst = (isYangYear && gender === "male") || (!isYangYear && gender === "female");
  const yc1 = { "子": "未", "丑": "申", "寅": "酉", "卯": "戌", "辰": "亥", "巳": "子", "午": "丑", "未": "寅", "申": "卯", "酉": "辰", "戌": "巳", "亥": "午" };
  const yc2 = { "子": "巳", "丑": "午", "寅": "未", "卯": "申", "辰": "酉", "巳": "戌", "午": "亥", "未": "子", "申": "丑", "酉": "寅", "戌": "卯", "亥": "辰" };
  const ycTarget = useFirst ? yc1[p.yZ] : yc2[p.yZ];
  const ycHits = pillars.slice(1).filter(x => x.z === ycTarget).map(x => `${x.label}支(${x.z})`);
  addHit("元辰", "凶", ycHits, "年支陰陽男女查月日時支");

  return results;
}

function analyzeBranchInteractions(p) {
  const arr = [
    { label: "年支", z: p.yZ },
    { label: "月支", z: p.mZ },
    { label: "日支", z: p.dZ },
    { label: "時支", z: p.hZ }
  ];
  const zSet = new Set(arr.map(x => x.z));
  const chongs = [];
  const he6 = [];
  const he3 = [];
  const xings = [];
  const hais = [];

  const pairMatch = (a, b, pairs) => pairs.find(([x, y]) => (a === x && b === y) || (a === y && b === x));

  const chongPairs = [["子", "午"], ["丑", "未"], ["寅", "申"], ["卯", "酉"], ["辰", "戌"], ["巳", "亥"]];
  const he6Pairs = [
    ["子", "丑", "土"], ["寅", "亥", "木"], ["卯", "戌", "火"],
    ["辰", "酉", "金"], ["巳", "申", "水"], ["午", "未", "火土"]
  ];
  const haiPairs = [["子", "未"], ["丑", "午"], ["寅", "巳"], ["卯", "辰"], ["申", "亥"], ["酉", "戌"]];

  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      const a = arr[i];
      const b = arr[j];
      if (pairMatch(a.z, b.z, chongPairs)) {
        chongs.push(`${a.label}${a.z}與${b.label}${b.z}相沖（${a.z}${b.z}沖）`);
      }
      const m6 = pairMatch(a.z, b.z, he6Pairs);
      if (m6) {
        he6.push(`${a.label}${a.z}與${b.label}${b.z}六合（${a.z}${b.z}合${m6[2]}）`);
      }
      if (pairMatch(a.z, b.z, haiPairs)) {
        hais.push(`${a.label}${a.z}與${b.label}${b.z}相害（${a.z}${b.z}害）`);
      }
      if (a.z === b.z && ["辰", "午", "酉", "亥"].includes(a.z)) {
        xings.push(`${a.label}${a.z}與${b.label}${b.z}自刑`);
      }
      if ((a.z === "子" && b.z === "卯") || (a.z === "卯" && b.z === "子")) {
        xings.push(`${a.label}${a.z}與${b.label}${b.z}相刑（無禮之刑）`);
      }
    }
  }

  const sanheDefs = [
    { zs: ["申", "子", "辰"], el: "水" },
    { zs: ["亥", "卯", "未"], el: "木" },
    { zs: ["寅", "午", "戌"], el: "火" },
    { zs: ["巳", "酉", "丑"], el: "金" }
  ];
  sanheDefs.forEach(def => {
    const present = def.zs.filter(z => zSet.has(z));
    if (present.length === 3) {
      he3.push(`${def.zs.join("")}三合${def.el}局`);
    } else if (present.length === 2 && present.includes(def.zs[1])) {
      he3.push(`${present.join("")}半合${def.el}局`);
    }
  });

  if (["寅", "巳", "申"].every(z => zSet.has(z))) xings.push("寅巳申三刑（無恩之刑）");
  if (["丑", "戌", "未"].every(z => zSet.has(z))) xings.push("丑戌未三刑（持勢之刑）");

  return { chongs, he6, he3, xings, hais };
}

function analyzeGzVsChart(g, z, p) {
  const ganHeMap = { "甲": "己", "己": "甲", "乙": "庚", "庚": "乙", "丙": "辛", "辛": "丙", "丁": "壬", "壬": "丁", "戊": "癸", "癸": "戊" };
  const chongMap = { "子": "午", "午": "子", "丑": "未", "未": "丑", "寅": "申", "申": "寅", "卯": "酉", "酉": "卯", "辰": "戌", "戌": "辰", "巳": "亥", "亥": "巳" };
  const he6Map = { "子": "丑", "丑": "子", "寅": "亥", "亥": "寅", "卯": "戌", "戌": "卯", "辰": "酉", "酉": "辰", "巳": "申", "申": "巳", "午": "未", "未": "午" };
  const haiMap = { "子": "未", "未": "子", "丑": "午", "午": "丑", "寅": "巳", "巳": "寅", "卯": "辰", "辰": "卯", "申": "亥", "亥": "申", "酉": "戌", "戌": "酉" };
  const luMap = { "甲": "寅", "乙": "卯", "丙": "巳", "丁": "午", "戊": "巳", "己": "午", "庚": "申", "辛": "酉", "壬": "亥", "癸": "子" };

  const stems = [
    { label: "年干", v: p.yG, tg: getTenGod(p.dG, p.yG) },
    { label: "月干", v: p.mG, tg: getTenGod(p.dG, p.mG) },
    { label: "日干", v: p.dG, tg: "日主" },
    { label: "時干", v: p.hG, tg: getTenGod(p.dG, p.hG) }
  ];
  const branches = [
    { label: "年支", v: p.yZ },
    { label: "月支", v: p.mZ },
    { label: "日支", v: p.dZ },
    { label: "時支", v: p.hZ }
  ];

  const ganHe = [];
  stems.forEach(s => {
    if (ganHeMap[g] === s.v) {
      ganHe.push(`${g}${s.v}合（合${s.label}${s.tg}）`);
    }
  });

  const chongs = [];
  const he6 = [];
  const hais = [];
  const xings = [];
  const zSet = new Set([p.yZ, p.mZ, p.dZ, p.hZ, z]);
  const origZSet = new Set([p.yZ, p.mZ, p.dZ, p.hZ]);

  branches.forEach(b => {
    if (chongMap[z] === b.v) chongs.push(`${z}${b.v}沖（沖${b.label}）`);
    if (he6Map[z] === b.v) he6.push(`${z}${b.v}合（合${b.label}）`);
    if (haiMap[z] === b.v) hais.push(`${z}${b.v}害（害${b.label}）`);
  });

  if (["丑", "戌", "未"].every(x => zSet.has(x)) && !["丑", "戌", "未"].every(x => origZSet.has(x))) {
    xings.push("引動「丑戌未三刑」");
  }
  if (["寅", "巳", "申"].every(x => zSet.has(x)) && !["寅", "巳", "申"].every(x => origZSet.has(x))) {
    xings.push("引動「寅巳申三刑」");
  }

  const isLu = luMap[p.dG] === z;
  const fuyin = branches.filter(b => b.v === z).map(b => b.label);

  return { ganHe, chongs, he6, hais, xings, isLu, fuyin };
}

function computeRecentFlowYears(currentYear, birthYear, p) {
  const list = [];
  for (let offset = 0; offset < 3; offset++) {
    const y = currentYear + offset;
    const gz = Solar.fromYmd(y, 6, 15).getLunar().getYearInGanZhi();
    const g = gz[0];
    const z = gz[1];
    const ganTenGod = getTenGod(p.dG, g);
    const zhiMainStem = (hiddenStems[z] || [])[0] || "";
    const zhiTenGod = getTenGod(p.dG, zhiMainStem);
    const inter = analyzeGzVsChart(g, z, p);
    const hits = [...inter.ganHe, ...inter.chongs, ...inter.he6, ...inter.hais, ...inter.xings];
    list.push({
      year: y,
      age: Math.max(0, y - birthYear),
      gz,
      g,
      z,
      ganTenGod,
      zhiTenGod,
      hits,
      inter
    });
  }
  return list;
}

function computeHistoricalMilestones(currentYear, birthYear, p, sequence, strengthInfo) {
  const ageNow = currentYear - birthYear;
  if (ageNow < 18) return [];
  const items = [];
  const currIdx = sequence.findIndex(s => currentYear >= s.year && currentYear < s.year + 10);

  // 1. 上一步大運轉折回顧
  if (currIdx > 0) {
    const prev = sequence[currIdx - 1];
    const inter = analyzeGzVsChart(prev.gz[0], prev.gz[1], p);
    const gEl = FiveElements[prev.gz[0]];
    const zEl = FiveElements[prev.gz[1]];
    const isFav = strengthInfo.favEls.includes(gEl) || strengthInfo.favEls.includes(zEl);
    const highlights = [];
    if (inter.isLu) highlights.push("祿神到位助身");
    if (inter.ganHe.length) highlights.push(inter.ganHe[0]);
    if (inter.chongs.length) highlights.push(inter.chongs[0]);
    if (inter.xings.length) highlights.push(inter.xings[0]);
    items.push({
      period: `${prev.year}–${prev.year + 9}年（${prev.age}–${prev.age + 9}歲，${prev.gz}大運）`,
      desc: isFav
        ? `步入「${prev.gz}」運${highlights.length ? `（${highlights.join("、")}）` : ""}，喜用得力，應是您走出早期壓力、專業定位逐漸清晰並建立個人口碑的重要轉折十年。`
        : `在「${prev.gz}」運期間${highlights.length ? `（${highlights.join("、")}）` : ""}，外在歷練與調整較多，屬於累積實力、重新校準方向的重要打底階段。`
    });
  }

  // 2. 過去 12 年內「刑沖最顯著」的考驗年份
  let stressYear = null;
  let maxScore = 0;
  for (let y = Math.max(birthYear + 18, currentYear - 12); y <= currentYear - 1; y++) {
    const gz = Solar.fromYmd(y, 6, 15).getLunar().getYearInGanZhi();
    const inter = analyzeGzVsChart(gz[0], gz[1], p);
    const gEl = FiveElements[gz[0]];
    const zEl = FiveElements[gz[1]];
    let score = inter.xings.length * 4 + inter.chongs.length * 3 + inter.hais.length;
    if (strengthInfo.avoidEls.includes(gEl)) score += 2;
    if (strengthInfo.avoidEls.includes(zEl)) score += 2;
    if (score > maxScore) {
      maxScore = score;
      stressYear = { year: y, age: y - birthYear, gz, inter };
    }
  }
  if (stressYear && maxScore >= 4) {
    const triggers = [...stressYear.inter.chongs, ...stressYear.inter.xings, ...stressYear.inter.hais].slice(0, 2).join("、");
    items.push({
      period: `${stressYear.year}年（${stressYear.gz}年，實歲 ${stressYear.age} 歲）`,
      desc: `該年流年與原局構成「${triggers}」，壓力或變動能量達到階段高峰；當年於工作責任、家庭事務、人際變動或財務決策上，應曾經歷一次明顯的考驗或重大抉擇。`
    });
  }

  // 3. 當前大運剛交接的起點（若在近 1-7 年內換運）
  if (currIdx >= 0) {
    const curr = sequence[currIdx];
    if (curr.year <= currentYear && currentYear - curr.year <= 7 && curr.year > birthYear + 15) {
      items.push({
        period: `${curr.year}–${Math.min(currentYear, curr.year + 1)}年（${curr.age}–${curr.age + 1}歲，交接 ${curr.gz} 大運）`,
        desc: `正值十年大運換運之際，氣場由前運轉入「${curr.gz}」運，這段期間應有明顯的新方向展開、角色轉換、自立規劃或心境升級的感受。`
      });
    }
  }

  // 4. 近 1–3 年內有明顯合動或伏吟的年份
  for (let y = currentYear - 1; y >= Math.max(birthYear + 18, currentYear - 3); y--) {
    if (stressYear && stressYear.year === y) continue;
    const gz = Solar.fromYmd(y, 6, 15).getLunar().getYearInGanZhi();
    const inter = analyzeGzVsChart(gz[0], gz[1], p);
    if (inter.ganHe.length || inter.he6.length || inter.fuyin.length) {
      const notes = [
        ...inter.ganHe,
        ...inter.he6,
        ...(inter.fuyin.length ? [`引動${inter.fuyin.join("、")}`] : [])
      ].slice(0, 2).join("、");
      items.push({
        period: `${y}年（${gz}年，實歲 ${y - birthYear} 歲）`,
        desc: `流年干支與原局產生「${notes}」，當年於事業布局、合作關係或資產／居所相關事務上，應有具體推動或階段性調整。`
      });
      break;
    }
  }

  return items;
}

function analyzeStrengthAndYongShen(p, counts, interactions) {
  const elOrder = ["wood", "fire", "earth", "metal", "water"];
  const dayEl = FiveElements[p.dG];
  const dIdx = elOrder.indexOf(dayEl);
  const sealEl = elOrder[(dIdx + 4) % 5];
  const outputEl = elOrder[(dIdx + 1) % 5];
  const wealthEl = elOrder[(dIdx + 2) % 5];
  const officerEl = elOrder[(dIdx + 3) % 5];

  const isSupport = (el) => el === dayEl || el === sealEl;
  const monthMainEl = FiveElements[(hiddenStems[p.mZ] || [])[0]];
  const monthQi = getQiState(p.dG, p.mZ);
  const deLing = isSupport(monthMainEl) || ["長生", "臨官", "帝旺"].includes(monthQi);

  let supportScore = 0;
  let drainScore = 0;

  // 月令權重最高 (40)
  if (isSupport(monthMainEl)) supportScore += 40;
  else drainScore += 40;

  // 其他三支藏干權重 (各支主氣 14、中餘氣 4)
  [p.yZ, p.dZ, p.hZ].forEach(z => {
    const hs = hiddenStems[z] || [];
    hs.forEach((s, idx) => {
      const w = idx === 0 ? 14 : 4;
      if (isSupport(FiveElements[s])) supportScore += w;
      else drainScore += w;
    });
  });

  // 年、月、時天干權重 (各 10)
  let deShiCount = 0;
  [p.yG, p.mG, p.hG].forEach(g => {
    if (isSupport(FiveElements[g])) {
      supportScore += 10;
      deShiCount++;
    } else {
      drainScore += 10;
    }
  });

  // 地支三合／半合／六合生扶加成
  const sealText = getElementText(sealEl);
  const dayText = getElementText(dayEl);
  const allHe = [...(interactions.he3 || []), ...(interactions.he6 || [])];
  const hasSealHe = allHe.some(s => s.includes(`合${sealText}`));
  const hasDayHe = allHe.some(s => s.includes(`合${dayText}`));
  if (hasSealHe || hasDayHe) supportScore += 10;

  const deDi = [p.yZ, p.mZ, p.dZ, p.hZ].some(z => (hiddenStems[z] || []).some(s => isSupport(FiveElements[s])));
  const deShi = deShiCount > 0;
  const ratio = supportScore / (supportScore + drainScore || 1);

  let strengthLabel = "中和";
  let isWeak = false;
  let isStrong = false;
  if (ratio >= 0.62) { strengthLabel = "身旺"; isStrong = true; }
  else if (ratio >= 0.53) { strengthLabel = "身偏強"; isStrong = true; }
  else if (ratio >= 0.44) { strengthLabel = "中和"; }
  else if (ratio >= 0.30) { strengthLabel = "身偏弱"; isWeak = true; }
  else { strengthLabel = "身弱"; isWeak = true; }

  // 十神組合特徵
  const stemTenGods = [getTenGod(p.dG, p.yG), getTenGod(p.dG, p.mG), getTenGod(p.dG, p.hG)];
  const hasOfficer = stemTenGods.includes("正官");
  const hasKill = stemTenGods.includes("七殺");
  const hasSeal = stemTenGods.includes("正印") || stemTenGods.includes("偏印");
  const hasOutput = stemTenGods.includes("食神") || stemTenGods.includes("傷官");
  const hasWealth = stemTenGods.includes("正財") || stemTenGods.includes("偏財");

  const comboTags = [];
  if (hasOfficer && hasKill) comboTags.push("官殺混雜");
  if ((hasOfficer || hasKill) && hasSeal) comboTags.push("官殺配印（化殺生印）");
  if (hasKill && stemTenGods.includes("食神")) comboTags.push("食神制殺");
  if (hasOfficer && stemTenGods.includes("傷官")) comboTags.push("傷官見官");
  if (hasOutput && hasWealth) comboTags.push("食傷生財");
  if (hasWealth && (hasOfficer || hasKill)) comboTags.push("財官相生");

  let favEls = [];
  let avoidEls = [];
  if (isWeak) {
    favEls = [sealEl, dayEl];
    avoidEls = [officerEl, wealthEl];
    if (counts[outputEl] >= 3) avoidEls.push(outputEl);
  } else if (isStrong) {
    favEls = [outputEl, wealthEl, officerEl];
    avoidEls = [sealEl, dayEl];
  } else {
    favEls = [sealEl, outputEl];
    avoidEls = [];
  }

  return {
    dayEl, sealEl, outputEl, wealthEl, officerEl,
    deLing, deDi, deShi,
    strengthLabel, isWeak, isStrong,
    supportPct: Math.round(ratio * 100),
    stemTenGods, comboTags,
    favEls, avoidEls,
    hasSealHe
  };
}

function displayResults(d) {
  document.getElementById("resultsArea").classList.remove("hidden");
  document.getElementById("reportTitle").textContent = `${d.name} 之 八字命理深度分析報告`;

  const utcLabel = d.utcOffset >= 0 ? `UTC+${d.utcOffset}` : `UTC${d.utcOffset}`;
  document.getElementById("processSummary").textContent = `真太陽時校準：經度 ${formatLongitude(d.lon)}（${utcLabel}）| 修正完成`;
  document.getElementById("page2Name").textContent = `命造：${d.name} | 排盤基準：真太陽時`;

  const yearDigits = toFullWidth((d.year - 1911).toString());
  const verticalRocHtml = `<div class="flex flex-col items-center justify-center leading-[1.0] mt-[-2px] font-bold text-xl">${yearDigits.split("").map(v => `<span class="block">${v}</span>`).join("")}<span class="block mt-[1px]">年</span></div>`;
  const verticalLunarYearHtml = `<div class="flex flex-col items-center justify-center leading-[1.1] font-bold text-lg">${formatVert(d.lunarYearGanZhi)}</div>`;

  document.getElementById("right-name").innerHTML = `<div class="flex flex-col items-center justify-center font-bold text-[22px] leading-tight">${formatVert(d.name)}</div>`;
  document.getElementById("right-zodiac").textContent = `肖${Zodiac[Zhi.indexOf(d.p.yZ)]}`;
  document.getElementById("right-gender").textContent = (["甲", "丙", "戊", "庚", "壬"].includes(d.p.yG) ? "陽" : "陰") + (d.gender === "male" ? "男" : "女");
  document.getElementById("right-solar-year").textContent = `公元 ${d.year} 年`;
  document.getElementById("right-roc").innerHTML = verticalRocHtml;
  document.getElementById("right-lunar").innerHTML = verticalLunarYearHtml;

  const sDate = toFullWidth(`${d.tstDate.getMonth() + 1}月${d.tstDate.getDate()}日`);
  const sTime = toFullWidth(`${d.tstDate.getHours()}時${d.tstDate.getMinutes().toString().padStart(2, "0")}分`);
  document.getElementById("right-solar-date").innerHTML = `<div class="flex flex-col items-center justify-center leading-tight"><div class="flex flex-col items-center mb-4">${formatVert(sDate)}</div><div class="flex flex-col items-center">${formatVert(sTime)}</div></div>`;
  const lDate = toFullWidth(d.lunarStr);
  document.getElementById("right-lunar-date").innerHTML = `<div class="flex flex-col items-center justify-center leading-tight"><div class="flex flex-col items-center mb-4">${formatVert(lDate)}</div><div class="flex flex-col items-center">${escapeHtml(d.p.hZ)}時</div></div>`;

  const pillarsData = [
    { id: "hour", label: "時柱", stem: d.p.hG, branch: d.p.hZ },
    { id: "day", label: "日柱", stem: d.p.dG, branch: d.p.dZ },
    { id: "month", label: "月柱", stem: d.p.mG, branch: d.p.mZ },
    { id: "year", label: "年柱", stem: d.p.yG, branch: d.p.yZ }
  ];

  let pillarsHtml = "";
  pillarsData.forEach((p, index) => {
    const tenGod = p.id === "day" ? '<span class="text-black text-base">命主</span>' : getTenGod(d.p.dG, p.stem);
    const hsArray = hiddenStems[p.branch] || [];
    let hsHtml = "";
    let hgHtml = "";
    hsArray.forEach(s => {
      hsHtml += `<div class="flex-1 flex justify-center items-center font-bold text-gray-700 text-sm">${s}</div>`;
      hgHtml += `<div class="flex-1 flex justify-center items-start pt-2 font-bold text-[var(--primary-red)] text-xs"><div class="flex flex-col items-center leading-tight">${formatVert(getTenGod(d.p.dG, s))}</div></div>`;
    });

    pillarsHtml += `
      <div class="w-[218px] shrink-0 flex flex-col ${index === 3 ? "" : "border-r bc"}">
        <div class="h-[32px] shrink-0 flex justify-center items-center border-b bc font-bold text-gray-700 bg-gray-50/50 tracking-widest text-sm">${p.label}</div>
        <div class="h-[40px] shrink-0 flex justify-center items-center border-b bc font-bold text-[var(--primary-red)] text-[15px] tracking-widest">${tenGod}</div>
        <div class="h-[80px] shrink-0 flex justify-center items-center border-b bc text-5xl font-bold ${getColor(p.stem)} relative">${p.stem}<span class="absolute right-2 bottom-2 text-[11px] font-normal text-gray-400">${getElementText(p.stem)}</span></div>
        <div class="h-[80px] shrink-0 flex justify-center items-center border-b bc text-5xl font-bold ${getColor(p.branch)} relative">${p.branch}<span class="absolute right-2 bottom-2 text-[11px] font-normal text-gray-400">${getElementText(p.branch)}</span></div>
        <div class="h-[100px] shrink-0 border-b bc flex flex-col">
          <div class="flex flex-row h-[40px] shrink-0 border-b bc">${hsHtml}</div>
          <div class="flex flex-row h-[60px] shrink-0">${hgHtml}</div>
        </div>
        <div class="h-[50px] shrink-0 flex justify-center items-center text-[13px] font-bold text-[var(--water)] tracking-wider bg-orange-50/20">${getQiState(d.p.dG, p.branch)}</div>
      </div>
    `;
  });
  document.getElementById("four-pillars-container").innerHTML = pillarsHtml;

  const bYears = toFullWidth(d.yun.getStartYear().toString()).split("").map(v => `<span>${v}</span>`).join("");
  const bMonths = toFullWidth(d.yun.getStartMonth().toString()).split("").map(v => `<span>${v}</span>`).join("");
  document.getElementById("col-birth-after").innerHTML = `<div class="flex flex-col items-center justify-center leading-tight"><span>出</span><span>生</span><span>後</span><div class="h-1"></div><div class="flex flex-col items-center">${bYears}</div><span>年</span><div class="h-1"></div><div class="flex flex-col items-center">${bMonths}</div><span>個</span><span>月</span><div class="h-1"></div><span>交</span><span>運</span></div>`;

  const dyGrid = document.getElementById("dayun-grid");
  dyGrid.innerHTML = "";
  const nowYear = new Date().getFullYear();
  d.sequence.slice().reverse().forEach((item, index) => {
    const isCurr = nowYear >= item.year && nowYear < item.year + 10;
    dyGrid.innerHTML += `
      <div class="w-[106px] shrink-0 flex flex-col relative ${index === 8 ? "" : "border-r bc"} ${isCurr ? "bg-red-50/80 ring-2 ring-red-800 inset-0 z-10" : ""}">
        <div class="h-[24px] shrink-0 border-b bc flex justify-center items-center text-[11px] font-bold text-gray-700 tracking-wider">${item.age}</div>
        <div class="flex-1 flex flex-col justify-center items-center gap-1 py-1">
          <div class="font-bold text-[18px] leading-none ${getColor(item.gz[0])}">${item.gz[0]}</div>
          <div class="font-bold text-[18px] leading-none ${getColor(item.gz[1])}">${item.gz[1]}</div>
        </div>
      </div>
    `;
  });

  const extras = [
    { l: "年 空", v: d.yearKong },
    { l: "日 空", v: d.dayKong },
    { l: "胎 元", v: d.taiYuan },
    { l: "命 宮", v: d.mingGong }
  ];
  document.getElementById("extra-info-grid").innerHTML = extras.map((e, index) => `
    <div class="w-[250px] shrink-0 flex flex-col items-center justify-center ${index === 3 ? "" : "border-r bc"}">
      <div class="w-full h-1/2 border-b bc flex justify-center items-center text-[13px] tracking-widest text-gray-700 font-bold">${e.l}</div>
      <div class="w-full h-1/2 flex justify-center items-center font-bold tracking-[0.2em] text-[15px] ${getColor(e.v[0])}">${e.v}</div>
    </div>
  `).join("");

  generateComprehensiveAnalysis(d);
}

function generateComprehensiveAnalysis(d) {
  const dict = window.BAZI_DICTS?.[currentAnalysisStyle] || window.BAZI_DICTS?.plain;
  if (!dict) return;

  const counts = { wood: 0, fire: 0, earth: 0, metal: 0, water: 0 };
  [d.p.yG, d.p.yZ, d.p.mG, d.p.mZ, d.p.dG, d.p.dZ, d.p.hG, d.p.hZ].forEach(c => {
    if (FiveElements[c]) counts[FiveElements[c]]++;
  });

  let maxEl = "wood";
  let minEl = "wood";
  Object.keys(counts).forEach(k => {
    if (counts[k] > counts[maxEl]) maxEl = k;
    if (counts[k] < counts[minEl]) minEl = k;
  });

  const climate = ["寅", "卯", "辰"].includes(d.p.mZ)
    ? "春季溫潤"
    : ["巳", "午", "未"].includes(d.p.mZ)
      ? "夏季炎熱"
      : ["申", "酉", "戌"].includes(d.p.mZ)
        ? "秋季涼爽"
        : "冬季寒冷";

  const currentPattern = getTenGod(d.p.dG, hiddenStems[d.p.mZ][0]) || "比肩";
  const currentYearGan = d.currentLunarYear ? d.currentLunarYear.charAt(0) : "";
  const flowTenGod = getTenGod(d.p.dG, currentYearGan);

  const strengthInfo = analyzeStrengthAndYongShen(d.p, counts, d.branchInteractions || { chongs: [], he6: [], he3: [], xings: [], hais: [] });
  const historicalMilestones = computeHistoricalMilestones(d.currentYear, d.year, d.p, d.sequence, strengthInfo);

  const ctx = {
    counts,
    strengthInfo,
    historicalMilestones,
    climate,
    currentPattern,
    maxEl,
    minEl,
    maxElText: getElementText(maxEl),
    minElText: getElementText(minEl),
    daYunElText: d.currentDaYun !== "--" ? getElementText(d.currentDaYun[0]) : "",
    dayQi: getQiState(d.p.dG, d.p.dZ),
    monthQi: getQiState(d.p.dG, d.p.mZ),
    currentYearGan,
    flowTenGod,
    branchGroupPlain: ["寅", "申", "巳", "亥"].includes(d.p.dZ)
      ? "四馬地的開創力"
      : ["子", "午", "卯", "酉"].includes(d.p.dZ)
        ? "四桃花的個人魅力"
        : "四庫地的資源整合力",
    branchGroupClassical: ["寅", "申", "巳", "亥"].includes(d.p.dZ)
      ? "四馬地之動態開創力"
      : ["子", "午", "卯", "酉"].includes(d.p.dZ)
        ? "四桃花之絕佳人緣感召力"
        : "四庫地之沈穩整合能量"
  };

  const cards = dict.renderCards(d, ctx);
  const content = document.getElementById("analysisContent");
  content.innerHTML = cards.map(card => `
    <div class="analysis-card">
      <h4>${card.title}</h4>
      <p>${card.body}</p>
    </div>
  `).join("");

  const detailedContainer = document.getElementById("detailedReportContent");
  const page3Meta = document.getElementById("page3Name");
  if (page3Meta) {
    page3Meta.textContent = `命造：${d.name} | 語氣模式：${dict.label} | 典籍綜合詳批`;
  }
  if (detailedContainer && typeof dict.renderDetailedReport === "function") {
    const report = dict.renderDetailedReport(d, ctx);
    lastFullReportText = report.fullPlainText || "";
    detailedContainer.innerHTML = report.sections.map(sec => `
      <section class="detailed-section">
        <h4>${sec.heading}</h4>
        <div class="detailed-body">${sec.html}</div>
      </section>
    `).join("");
  }
}

async function copyFullReport() {
  if (!lastFullReportText) {
    alert("請先完成八字排盤後再複製詳批文字。");
    return;
  }
  const btn = document.getElementById("copyReportBtn");
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(lastFullReportText);
    } else {
      const ta = document.createElement("textarea");
      ta.value = lastFullReportText;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    if (btn) {
      const orig = btn.innerHTML;
      btn.textContent = "已複製完整詳批文字 ✓";
      setTimeout(() => { btn.innerHTML = orig; }, 2200);
    }
  } catch (err) {
    console.error("複製失敗:", err);
    alert("複製失敗，請手動選取文字複製。");
  }
}

async function downloadPDF() {
  const captureArea = document.getElementById("pdfCaptureArea");
  const page1 = document.getElementById("pdfPage1");
  const page2 = document.getElementById("pdfPage2");
  const page3 = document.getElementById("pdfPage3");
  const downloadBtn = document.getElementById("downloadBtnContainer");
  const copyBtn = document.getElementById("copyReportBtn");
  const rawName = (document.getElementById("userName").value || "").trim();
  const userName = rawName || "訪客";

  downloadBtn.style.display = "none";
  if (copyBtn) copyBtn.style.display = "none";
  captureArea.classList.add("pdf-export-mode");

  try {
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF("l", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    const margin = 10;
    const maxW = pdfWidth - margin * 2;
    const maxH = pdfHeight - margin * 2;
    const captureOptions = {
      scale: 2,
      useCORS: true,
      backgroundColor: "#ffffff",
      windowWidth: 1280,
      letterRendering: true
    };

    const addCanvasFit = (canvas, isFirst) => {
      if (!isFirst) pdf.addPage();
      const imgData = canvas.toDataURL("image/jpeg", 0.95);
      let fW = maxW;
      let fH = (canvas.height * maxW) / canvas.width;
      if (fH > maxH) {
        fH = maxH;
        fW = (canvas.width * maxH) / canvas.height;
      }
      pdf.addImage(imgData, "JPEG", margin + (maxW - fW) / 2, margin + (maxH - fH) / 2, fW, fH);
    };

    const addCanvasPaged = (canvas) => {
      const pagePixelHeight = Math.floor((canvas.width * maxH) / maxW);
      let offsetY = 0;
      while (offsetY < canvas.height) {
        const sliceH = Math.min(pagePixelHeight, canvas.height - offsetY);
        const sliceCanvas = document.createElement("canvas");
        sliceCanvas.width = canvas.width;
        sliceCanvas.height = sliceH;
        const ctx2d = sliceCanvas.getContext("2d");
        ctx2d.fillStyle = "#ffffff";
        ctx2d.fillRect(0, 0, sliceCanvas.width, sliceCanvas.height);
        ctx2d.drawImage(canvas, 0, offsetY, canvas.width, sliceH, 0, 0, canvas.width, sliceH);
        pdf.addPage();
        const imgData = sliceCanvas.toDataURL("image/jpeg", 0.95);
        const drawH = (sliceH * maxW) / canvas.width;
        pdf.addImage(imgData, "JPEG", margin, margin, maxW, drawH);
        offsetY += sliceH;
      }
    };

    const canvas1 = await html2canvas(page1, captureOptions);
    addCanvasFit(canvas1, true);

    const canvas2 = await html2canvas(page2, captureOptions);
    addCanvasFit(canvas2, false);

    if (page3) {
      const canvas3 = await html2canvas(page3, captureOptions);
      addCanvasPaged(canvas3);
    }

    const styleSuffix = currentAnalysisStyle === "classical" ? "古典版" : "白話版";
    pdf.save(`${userName}_八字命理深度分析報告_${styleSuffix}.pdf`);
  } catch (err) {
    console.error("PDF 匯出失敗:", err);
    alert("PDF 匯出發生錯誤，請確認網路連線或稍後再試。");
  } finally {
    captureArea.classList.remove("pdf-export-mode");
    downloadBtn.style.display = "flex";
    if (copyBtn) copyBtn.style.display = "inline-flex";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const modeParam = params.get("mode");
  if (modeParam === "classical" || modeParam === "plain") {
    setAnalysisStyle(modeParam);
  } else {
    setAnalysisStyle("plain");
  }
});
