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
  sequence.forEach(s => {
    if (currentYear >= s.year && currentYear < s.year + 10) {
      currentDaYun = s.gz;
    }
  });

  const currentLunarYear = Solar.fromDate(new Date()).getLunar().getYearInGanZhi();

  const getShenShaList = (dayG, branches) => {
    const ss = [];
    const tianyi = {
      "甲": ["丑", "未"], "戊": ["丑", "未"], "庚": ["丑", "未"],
      "乙": ["子", "申"], "己": ["子", "申"],
      "丙": ["亥", "酉"], "丁": ["亥", "酉"],
      "壬": ["卯", "巳"], "癸": ["卯", "巳"],
      "辛": ["寅", "午"]
    };
    const wenchang = {
      "甲": "巳", "乙": "午", "丙": "申", "丁": "酉", "戊": "申",
      "己": "酉", "庚": "亥", "辛": "子", "壬": "寅", "癸": "卯"
    };
    const yangren = { "甲": "卯", "丙": "午", "戊": "午", "庚": "酉", "壬": "子" };

    if (tianyi[dayG] && branches.some(b => tianyi[dayG].includes(b))) ss.push("天乙貴人");
    if (wenchang[dayG] && branches.includes(wenchang[dayG])) ss.push("文昌貴人");
    if (yangren[dayG] && branches.includes(yangren[dayG])) ss.push("羊刃");
    return ss;
  };

  lastCalculatedData = {
    name,
    gender,
    birth,
    tstDate,
    year,
    p,
    yun,
    sequence,
    currentDaYun,
    currentLunarYear,
    lon,
    utcOffset,
    taiYuan: bazi.getTaiYuan() || "--",
    mingGong: bazi.getMingGong() || "--",
    dayKong: bazi.getDayXunKong() || "--",
    yearKong: bazi.getYearXunKong() || "--",
    shenSha: getShenShaList(p.dG, [p.yZ, p.mZ, p.dZ, p.hZ]),
    lunarYearGanZhi: `${lunar.getYearInGanZhi()}年`,
    lunarStr: `${lunar.getMonthInChinese()}月${lunar.getDayInChinese()}日`
  };

  displayResults(lastCalculatedData);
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

  const ctx = {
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
}

async function downloadPDF() {
  const captureArea = document.getElementById("pdfCaptureArea");
  const page1 = document.getElementById("pdfPage1");
  const page2 = document.getElementById("pdfPage2");
  const downloadBtn = document.getElementById("downloadBtnContainer");
  const rawName = (document.getElementById("userName").value || "").trim();
  const userName = rawName || "訪客";

  downloadBtn.style.display = "none";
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

    const canvas1 = await html2canvas(page1, captureOptions);
    const imgData1 = canvas1.toDataURL("image/jpeg", 1.0);
    let fW1 = maxW;
    let fH1 = (canvas1.height * maxW) / canvas1.width;
    if (fH1 > maxH) {
      fH1 = maxH;
      fW1 = (canvas1.width * maxH) / canvas1.height;
    }
    pdf.addImage(imgData1, "JPEG", margin + (maxW - fW1) / 2, margin + (maxH - fH1) / 2, fW1, fH1);

    pdf.addPage();
    const canvas2 = await html2canvas(page2, captureOptions);
    const imgData2 = canvas2.toDataURL("image/jpeg", 1.0);
    let fW2 = maxW;
    let fH2 = (canvas2.height * maxW) / canvas2.width;
    if (fH2 > maxH) {
      fH2 = maxH;
      fW2 = (canvas2.width * maxH) / canvas2.height;
    }
    pdf.addImage(imgData2, "JPEG", margin + (maxW - fW2) / 2, margin + (maxH - fH2) / 2, fW2, fH2);

    const styleSuffix = currentAnalysisStyle === "classical" ? "古典版" : "白話版";
    pdf.save(`${userName}_八字命理深度分析報告_${styleSuffix}.pdf`);
  } catch (err) {
    console.error("PDF 匯出失敗:", err);
    alert("PDF 匯出發生錯誤，請確認網路連線或稍後再試。");
  } finally {
    captureArea.classList.remove("pdf-export-mode");
    downloadBtn.style.display = "flex";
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
