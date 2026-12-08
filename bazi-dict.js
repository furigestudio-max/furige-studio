/**
 * 子平八字分析詞庫（白話版 / 古典文言版）
 */
window.BAZI_DICTS = {
  plain: {
    label: "白話詳解",
    dayMaster: {
      "甲": { personality: "性格仁慈且具備向上成長的規劃力，如同大樹般穩定可靠。", style: "偏好循序漸進的發展，對理想有極高的堅持，極其可靠。" },
      "乙": { personality: "性格溫和柔韌，具備極強的環境適應力與平衡感。", style: "行事靈活且富有藝術美感，擅長在變動中尋求穩定發展。" },
      "丙": { personality: "為人熱情洋溢，充滿活力與感染力，行事光明磊落。", style: "偏好快速決策與行動，擅長激發他人熱忱，對生命充滿鬥志。" },
      "丁": { personality: "心思細膩且具思辨力，如同燭火般安靜發光，內心世界豐富。", style: "行事謹慎，著重細節推敲，具備極強的邏輯性與奉獻精神。" },
      "戊": { personality: "沉穩且具包容力，如同大地般厚德載物，性格誠實守信。", style: "行事穩紮穩打，重視長遠的信用與穩定性，是安定的力量。" },
      "己": { personality: "細緻多才，如同田園之土，內斂且具備教養與服務精神。", style: "心思細密，擅長細節管理，行事靈活有彈性。" },
      "庚": { personality: "果斷勇敢，重義氣且具備開創性，性格剛直不阿。", style: "行事迅速有力，具備領導潛力與面對困境的強大勇氣。" },
      "辛": { personality: "精緻且追求完美，自尊心強且具備獨特魅力與藝術氣息。", style: "行事效率極高，重視外在形象與內在深度的結合，洞察力佳。" },
      "壬": { personality: "大氣聰明，具備宏觀視野與流動性，才智過人且不拘小節。", style: "行事具備宏觀視野與強大的整合能力，生命充滿精彩變動。" },
      "癸": { personality: "靈活柔潤，洞察力極強且具備隱藏的爆發力與圓融特質。", style: "行事低調深思熟慮，擅長以柔克剛，敏銳捕捉他人未察之訊息。" }
    },
    pattern: {
      "正印": { effect: "重視精神涵養與名譽，為人傳統且包容力強。", advice: "宜在文化或精神領域深耕。" },
      "偏印": { effect: "直覺感官異常敏銳，具備獨特領悟力與隱藏才華。", advice: "適合發展創意或特殊技能。" },
      "正官": { effect: "重視社會規範與管理秩序，克己自律，深具領導特質。", advice: "宜在體制內發揮組織才幹。" },
      "七殺": { effect: "帶有強烈的開創與突破特質，不畏挑戰且敢於革新。", advice: "宜獨立創業或開疆闢土。" },
      "正財": { effect: "務實穩健，重視金錢累積與家庭物質基礎。", advice: "宜在財務或管理崗位穩定發展。" },
      "偏財": { effect: "格局開闊，擅長交際與資源整合，對商機敏銳度高。", advice: "適合參與快速流通的產業。" },
      "食神": { effect: "才華內斂，追求生活質感與精神享受，為人寬宏厚道。", advice: "適合美學或專業技術領域。" },
      "傷官": { effect: "才華洋溢且追求突破，表達能力極佳，具備藝術天分。", advice: "宜從事設計、表演或高創意職務。" },
      "比肩": { effect: "自主意識強，具備獨立開創精神，處事立場堅定。", advice: "適合個人工作室或專業技術發展。" },
      "劫財": { effect: "意志堅定且善於協作，爆發力十足，適應性極強。", advice: "宜在競爭激烈的變動環境中求勝。" }
    },
    elementStrength: {
      "wood": "本局木氣充足，生命力生機勃勃，處事具備極佳的向上開展精神。",
      "fire": "本局火氣升騰，展現出高度熱忱與擴張意志，行事充滿主動性。",
      "earth": "本局土氣紮實，建立了穩固信用與執行根基，處事重視結果與誠信。",
      "metal": "本局金氣堅硬，賦予了極佳的判斷與決斷能力，行事講求效率。",
      "water": "本局水氣靈動，帶來了豐富智慧與適應力，處事充滿靈活性。"
    },
    health: {
      "wood": "宜注意肝膽健康與神經放鬆，保持規律作息。",
      "fire": "宜注意心血管循環與視力保養，保持心靈平靜。",
      "earth": "宜注意消化系統與脾胃調理，飲食宜定時定量。",
      "metal": "宜注意呼吸系統與肺部防護，多進行深呼吸運動。",
      "water": "宜注意腎臟、膀胱與內分泌能量的調節，充足飲水。"
    },
    qiState: {
      "長生": "充滿生機與探索欲", "沐浴": "帶有浪漫與感性特質", "冠帶": "逐漸走向成熟",
      "臨官": "能量鼎盛能擔重任", "帝旺": "氣勢達到頂峰", "衰": "能量轉向內斂穩健",
      "病": "心思細膩敏感", "死": "能量潛藏直覺力強", "墓": "擅長蓄積與守成",
      "絕": "等待重生之機", "胎": "充滿無限潛力", "養": "平穩發展培植實力"
    },
    branch: {
      "子": "細膩的情感與深層智慧", "丑": "堅忍不拔的毅力與耐性", "寅": "向上的衝勁與果斷行動力",
      "卯": "靈活的交際手腕與柔韌", "辰": "包容胸襟與資源整合力", "巳": "熱情與敏銳洞察力",
      "午": "光明磊落與強大感染力", "未": "溫和守成與內在堅持", "申": "精明幹練與果決執行力",
      "酉": "追求極致完美的高專注", "戌": "忠誠可靠與深沉防禦", "亥": "隨和豁達與宏觀大智"
    },
    flow: {
      "比肩": "宜加強實力凡事親力親為。", "劫財": "需注意財務管控拓展人脈。",
      "食神": "步調放緩享受生活質感。", "傷官": "思緒活躍宜突破現狀。",
      "偏財": "投資變動機會增加宜捕捉商機。", "正財": "專注本業適合穩健理財。",
      "七殺": "挑戰並存大展身手建立威望。", "正官": "循規蹈矩有機會獲得擢升。",
      "偏印": "直覺力強適合探索冷門專業。", "正印": "貴人運佳宜沉澱身心學習。"
    },
    climateAdvice: {
      "寅": "初春餘寒猶存，建議適度引入<strong>火</strong>氣暖局，搭配木火通明更顯生機。",
      "卯": "仲春木氣正旺，建議以<strong>金</strong>修枝或<strong>火</strong>洩秀，使才華得以發揮。",
      "辰": "暮春濕土藏氣，建議留意<strong>木</strong>氣疏土與<strong>火</strong>氣溫煦。",
      "巳": "初夏火勢漸旺，建議補充<strong>水</strong>氣潤局，避免急躁過熱。",
      "午": "仲夏炎熱當令，急需<strong>水</strong>氣調候降溫，並以金生水相濟。",
      "未": "暮夏燥土當權，宜以<strong>水</strong>氣潤澤、<strong>金</strong>氣清涼為貴。",
      "申": "初秋金氣漸肅，宜兼顧<strong>火</strong>煉與<strong>水</strong>潤，剛柔並濟。",
      "酉": "仲秋金氣最銳，建議以<strong>火</strong>暖金或<strong>水</strong>淘洗，方顯珠玉之光。",
      "戌": "暮秋燥土收斂，宜以<strong>水</strong>潤燥、<strong>木</strong>疏土，保持流動性。",
      "亥": "初冬寒水初臨，建議補強<strong>火</strong>氣暖局，兼以<strong>土</strong>堤防水勢。",
      "子": "仲冬嚴寒水旺，最需<strong>火</strong>氣照暖破寒，並輔以木火相生。",
      "丑": "暮冬凍土寒凝，急需<strong>火</strong>氣解凍融冰，令生機重新流動。"
    },
    renderCards(d, ctx) {
      return [
        {
          title: "1. 「格局」確立與司令分析",
          body: `生於<strong>${d.p.mZ}月</strong>，時令為${ctx.climate}。命局能量集中於「<strong>${ctx.currentPattern}</strong>」，${this.pattern[ctx.currentPattern]?.effect || ""}`
        },
        {
          title: "2. 五行量化與調候建議",
          body: `${this.elementStrength[ctx.maxEl]} ${this.climateAdvice[d.p.mZ] || ""}`
        },
        {
          title: "3. 十神心性深度論述",
          body: `日元「<strong>${d.p.dG}</strong>」為核心，${this.dayMaster[d.p.dG]?.personality || ""} 配合「${ctx.currentPattern}」格局，${this.dayMaster[d.p.dG]?.style || ""}`
        },
        {
          title: "4. 胎元命宮先天稟賦",
          body: `胎元為【<strong>${d.taiYuan}</strong>】，命宮為【<strong>${d.mingGong}</strong>】。具備原始修復力，能以${this.branch[d.mingGong !== "--" ? d.mingGong[1] : "子"] || "獨特方式"}應對變遷。`
        },
        {
          title: "5. 日元十二運星能量解析",
          body: `日柱處於「<strong>${ctx.dayQi}</strong>」，暗示核心展現${this.qiState[ctx.dayQi] || ""}。中期動能則受月柱「${ctx.monthQi}」穩固支撐。`
        },
        {
          title: "6. 地支藏干隱藏資源",
          body: `地支隱藏豐富資源。特別是日支「${d.p.dZ}」賦予了您<strong>${this.branch[d.p.dZ] || "潛在優勢"}</strong>，是值得開發的利器。`
        },
        {
          title: "7. 地支刑沖會合動態",
          body: `地支【${d.p.yZ}、${d.p.mZ}、${d.p.dZ}、${d.p.hZ}】構成引擎。帶有<strong>${ctx.branchGroupPlain}</strong>。`
        },
        {
          title: "8. 通關藥病平衡方案",
          body: `能量重心在「${ctx.maxElText}」，${this.pattern[ctx.currentPattern]?.advice || ""} 此為平衡生命起伏的鑰匙。`
        },
        {
          title: "9. 中醫五行能量導引",
          body: `${this.health[ctx.minEl] || "五行氣水平衡。"} 針對<strong>${ctx.minElText}</strong>對應系統，建議透過作息進行養護。`
        },
        {
          title: "10. 神煞解析與貴人分布",
          body: `命帶【<strong>${d.shenSha.length > 0 ? d.shenSha.join("、") : "吉星暗合"}</strong>】。這份隱藏能量會在關鍵時刻具象化為提攜者與各種機遇。`
        },
        {
          title: "11. 當前大運十年指引",
          body: `正處於「<strong>${d.currentDaYun}</strong>」運程。這十年重點在於${ctx.daYunElText || "順勢"}能的應用，建議以此特質進行部署。`
        },
        {
          title: `12. ${d.currentLunarYear} 流年專論`,
          body: `今年歲次【<strong>${d.currentLunarYear}</strong>】，天干「${ctx.currentYearGan}」為您的<strong>${ctx.flowTenGod || "流年"}</strong>。${this.flow[ctx.flowTenGod] || "適合審視過往、布局未來。"}`
        }
      ];
    }
  },

  classical: {
    label: "古典雅言",
    dayMaster: {
      "甲": { personality: "賦性仁慈，氣稟東方木德，具參天之勢，為人正直且規劃力極強，乃輔世之良材。", style: "行事循序而進，對理想抱持極高之操守與堅持，誠信可靠，骨格清奇。" },
      "乙": { personality: "賦性柔韌，氣秉震宮之秀，如藤蔓之適應百境，心思慎微而具備極佳之協調能力。", style: "行事圓融，擅於以柔克剛，對美學藝術具深邃之造詣，處事而不失其本色。" },
      "丙": { personality: "賦性赤誠，氣稟離火之精，如烈日當空，光明磊落而具備強大之感化力。", style: "行事決斷迅捷，熱情洋溢而充滿鬥志，擅於引領風氣，唯需注意火氣之收斂。" },
      "丁": { personality: "賦性靈秀，氣秉文明之火，如星光熠熠，內斂深沈而思辨力極佳，富於奉獻之美德。", style: "行事慎獨，推敲細節而極具邏輯，專精於藝業，乃明理而利他之典型。" },
      "戊": { personality: "賦性沈厚，氣稟坤土之重，如高山厚土，信實守諾，乃萬物之所依託。", style: "行事穩健而不求速成，重視長遠之根基與信譽，立身處事，四平八穩。" },
      "己": { personality: "賦性謙和，氣秉田園之土，質地細緻而多才多藝，具備極強之守成與教養之德。", style: "心思綿密，擅於細節經營與資源分配，行事靈活有節度，乃周全之才。" },
      "庚": { personality: "賦性剛健，氣稟乾金之氣，如秋霜嚴肅，重義輕利，具備披荊斬棘之開創精神。", style: "行事剛毅果決，不避艱難，具備統御之威信與判斷是非之正氣。" },
      "辛": { personality: "賦性精萃，氣秉兌金之靈，如珠玉熠熠，追求極致之完美，氣質高華而不俗。", style: "行事明敏，洞察力極佳，重視內外之和諧與細節之精準，富於藝術感知。" },
      "壬": { personality: "賦性浩瀚，氣稟坎水之源，如江河奔湧，智慧深廣而不拘小節，具備宏觀之格局。", style: "行事具備通變之機，應變力極強，擅於匯聚資源，生命歷程充滿壯闊之變動。" },
      "癸": { personality: "賦性靈動，氣秉雨露之潤，洞察玄機，具備極強之隱忍力與潤物無聲之智慧。", style: "處事圓融而深思熟慮，擅於在靜默中運籌帷幄，洞察微毫，化解衝突於無形。" }
    },
    pattern: {
      "正印": { effect: "提綱取正印，主文星入命，名清德重，精神涵養豐厚，深得眾望。", advice: "宜在學術或教化領域精進，清貴之氣必然顯達。" },
      "偏印": { effect: "提綱取偏印，主直覺深邃，具備異路功名之奇才，感官敏銳異常。", advice: "宜發展特殊藝業或尖端之技，必能獨步青雲。" },
      "正官": { effect: "提綱取正官，主官星顯耀，清高自守，重視法度與社會綱常之尊嚴。", advice: "宜在體制內施展政治抱負，前程光輝，受人尊崇。" },
      "七殺": { effect: "提綱取七殺，主權柄在握，鬥志昂揚，具備革故鼎新之壯志，威儀凜然。", advice: "宜向競爭劇烈之場開拓，威震八方，功名自成。" },
      "正財": { effect: "提綱取正財，主祿位穩定，務實慎重，為家庭與事業之穩固支柱。", advice: "宜守本業，深耕財源，積沙成塔，乃富足平安之造。" },
      "偏財": { effect: "提綱取偏財，主格局宏大，擅於捕捉機遇，乃經邦緯國、流通資源之雄才。", advice: "宜在商海或變動之局中求勝，獲利豐沛，聲名遠播。" },
      "食神": { effect: "提綱取食神，主秀氣流行，福壽悠長，為人寬宏，具備極佳之藝術鑑賞力。", advice: "宜在專業技術或美學領域發展，悠遊自在，天祿豐厚。" },
      "傷官": { effect: "提綱取傷官，主才華傲世，追求突破，表達力驚人，具備經天緯地之創意。", advice: "宜從事高難度之創作或變革之職，異軍突起，才名遠揚。" },
      "比肩": { effect: "提綱取比肩，主性格剛毅，獨立開創，自我意識堅定而不隨波逐流。", advice: "宜獨當一面發展，憑藉個人實力成就一派，堅不可摧。" },
      "劫財": { effect: "提綱取劫財，主意志頑強，勇於協作，在紛雜之局中具備極強之爆發力。", advice: "宜在群體中發揮整合能量，主動出擊，必能奪旗立功。" }
    },
    elementStrength: {
      "wood": "本局木氣充盈，春意盎然，生機博發，具備向上開展之凌雲壯志。",
      "fire": "本局火氣升騰，萬物昭蘇，展現出高度之熱忱與溫暖人心之力量。",
      "earth": "本局土氣紮實，厚德載物，建立了極其穩固之基業與誠信之本。",
      "metal": "本局金氣堅銳，清音震遠，具備極佳之裁斷力與公正無私之品德。",
      "water": "本局水氣靈動，智慧如淵，帶來了無窮之變化與滋養萬物之才華。"
    },
    health: {
      "wood": "氣在東方，宜注重肝膽經絡之疏泄，平時宜靜心休養，防木氣過燥。",
      "fire": "氣在南方，宜注重心血循環之平穩，適時沈澱情緒，防火氣上炎。",
      "earth": "氣在中宮，宜注重脾胃運化之守恆，飲食貴在節制，防土氣鬱結。",
      "metal": "氣在西方，宜注重肺部呼吸之清肅，多親近自然清氣，防金氣凋零。",
      "water": "氣在北方，宜注重腎臟精氣之蓄積，充足休眠，防五行之水枯涸。"
    },
    qiState: {
      "長生": "氣象萬千，具備蓬勃之生命力", "沐浴": "情懷浪漫，帶有洗滌塵囂之氣", "冠帶": "威儀具備，正值奮發有為之時",
      "臨官": "祿地顯赫，能量鼎盛而能挑大樑", "帝旺": "氣勢極盛，具備統御萬物之威", "衰": "轉向內斂，處事趨於老練穩重",
      "病": "心思敏銳，對環境變遷觀察微入", "死": "精神高潔，直覺力與玄學緣分極深", "墓": "守成蓄積，具備極佳之理財與保藏天賦",
      "絕": "重生之兆，常有絕處逢生之玄機", "胎": "潛力無限，處於孕育新局之關鍵期", "養": "平穩蓄勢，培植深厚之根基以待時"
    },
    branch: {
      "子": "幽潛深邃之智慧", "丑": "堅毅沈穩之定力", "寅": "開創領袖之朝氣",
      "卯": "靈動纖細之柔情", "辰": "包容整合之器識", "巳": "明察秋毫之洞見",
      "午": "光明磊落之精神", "未": "內斂守信之操守", "申": "明敏決斷之執行",
      "酉": "追求卓越之精進", "戌": "忠誠護衛之責任", "亥": "隨緣豁達之大智"
    },
    flow: {
      "比肩": "宜自強不息，親自操刀，確立自我價值。", "劫財": "宜廣結善緣，主動開拓，注意利潤分配。",
      "食神": "宜優遊自在，發揮才藝，享受生活美感。", "傷官": "宜打破常規，推陳出新，唯需謹言慎行。",
      "偏財": "宜果斷出擊，捕捉奇機，財源流通如意。", "正財": "宜務實經營，深耕本業，積累人生厚度。",
      "七殺": "宜磨練意志，迎接挑戰，成就英雄之名。", "正官": "宜循序漸進，樹立榜樣，提升社會聲望。",
      "偏印": "宜探索深幽，鑽研玄學，成就獨門造詣。", "正印": "宜沈澱身心，進修學問，得長輩之庇蔭。"
    },
    climateAdvice: {
      "寅": "孟春餘寒未消，宜得<strong>火</strong>氣照暖，則木火通明、生機暢達。",
      "卯": "仲春木旺之時，宜藉<strong>金</strong>氣修琢或<strong>火</strong>氣吐秀，以達中和之美。",
      "辰": "季春濕土當令，宜得<strong>木</strong>氣疏通、<strong>火</strong>氣溫煦，方顯清貴。",
      "巳": "孟夏火炎之始，宜以<strong>水</strong>氣潤澤，免致火燥失衡。",
      "午": "仲夏盛暑炎烈，急需<strong>水</strong>氣調候既濟，得金生水尤妙。",
      "未": "季夏燥土司權，貴在<strong>水</strong>氣清潤，輔以金氣滋源為上。",
      "申": "孟秋金氣初肅，宜兼取<strong>火</strong>煉與<strong>水</strong>潤，剛柔相濟。",
      "酉": "仲秋銳金秉令，宜得<strong>火</strong>溫或<strong>水</strong>淘，方成大器之象。",
      "戌": "季秋燥土收斂，宜以<strong>水</strong>潤燥、<strong>木</strong>疏土，氣脈方能流通。",
      "亥": "孟冬寒水初臨，急宜<strong>火</strong>氣暖局，並輔以土制水勢。",
      "子": "仲冬嚴寒冰結，非<strong>火</strong>無以解凍破寒，得木相生更吉。",
      "丑": "季冬凍土凝滯，最重<strong>火</strong>氣融冰暖局，令萬物復甦。"
    },
    renderCards(d, ctx) {
      return [
        {
          title: "1. 「格局」確立與司令分析",
          body: `生於<strong>${d.p.mZ}月</strong>，時值${ctx.climate}。命局提綱落於「<strong>${ctx.currentPattern}</strong>」，${this.pattern[ctx.currentPattern]?.effect || ""}`
        },
        {
          title: "2. 五行量化與調候建議",
          body: `${this.elementStrength[ctx.maxEl]} ${this.climateAdvice[d.p.mZ] || ""}`
        },
        {
          title: "3. 十神心性深度論述",
          body: `日元「<strong>${d.p.dG}</strong>」乃命局核心，${this.dayMaster[d.p.dG]?.personality || ""} 於「${ctx.currentPattern}」格中交感，${this.dayMaster[d.p.dG]?.style || ""}`
        },
        {
          title: "4. 胎元命宮先天稟賦",
          body: `胎元為【<strong>${d.taiYuan}</strong>】，命宮為【<strong>${d.mingGong}</strong>】。此為先天之真氣所在，代表在應對命運波折時，具備不屈之韌性與天賜之化解直覺。`
        },
        {
          title: "5. 日元十二運星能量解析",
          body: `日柱正臨「<strong>${ctx.dayQi}</strong>」，暗示核心能量${this.qiState[ctx.dayQi] || ""}。配合月柱「${ctx.monthQi}」，人生中期步履穩健。`
        },
        {
          title: "6. 地支藏干隱藏資源",
          body: `地支深藏無窮造化。特別是日支「${d.p.dZ}」中蘊含之靈氣，賦予您<strong>${this.branch[d.p.dZ] || "深厚底蘊"}</strong>，此乃逢凶化吉之暗助力量。`
        },
        {
          title: "7. 地支刑沖會合動態",
          body: `地支構成行為之根基。您帶有<strong>${ctx.branchGroupClassical}</strong>，此為突破現狀之關鍵。`
        },
        {
          title: "8. 通關藥病平衡方案",
          body: `能量重心聚焦於「${ctx.maxElText}」，${this.pattern[ctx.currentPattern]?.advice || ""} 掌握此化機，方能於歲月浮沈中立於不敗之地。`
        },
        {
          title: "9. 中醫五行能量導引",
          body: `${this.health[ctx.minEl] || "全局氣水平衡。"} 針對<strong>${ctx.minElText}</strong>氣所繫之系統，宜順應四季節律進行保養，使五行循環不失其序。`
        },
        {
          title: "10. 神煞解析與貴人分布",
          body: `命帶【<strong>${d.shenSha.length > 0 ? d.shenSha.join("、") : "吉星暗合"}</strong>】。此等神妙能量常於關鍵時刻現身，化作貴人之提攜或機緣之指引。`
        },
        {
          title: "11. 當前大運十年指引",
          body: `正處「<strong>${d.currentDaYun}</strong>」大運。這十年乃${ctx.daYunElText || "順時"}能主導之關鍵期，建議順應此氣運之特質，精準布局，必能功倍事半。`
        },
        {
          title: `12. ${d.currentLunarYear} 流年專論`,
          body: `今年歲次【<strong>${d.currentLunarYear}</strong>】，天干「${ctx.currentYearGan}」化為您的<strong>${ctx.flowTenGod || "年度主星"}</strong>。${this.flow[ctx.flowTenGod] || "宜靜觀其變，蓄勢而發，布局未來之大計。"}`
        }
      ];
    },
    renderDetailedReport(d, ctx) {
      return window.buildDetailedBaziReport("classical", this, d, ctx);
    }
  }
};

window.BAZI_SHENSHA_DICT = {
  "天乙貴人": { plain: "最得力之貴人星，主逢凶化吉、關鍵時刻常得長輩或貴人提攜相助。", classical: "乃命中至吉之貴星，主遇難呈祥、逢凶化吉，每於關鍵處得名流賢達提攜。" },
  "天德貴人": { plain: "主品行端正、心性寬厚，具備化解阻礙與逢凶化吉的福澤。", classical: "主德行敦厚、心懷仁恕，具消災解厄之功，一生多蒙陰騭護佑。" },
  "月德貴人": { plain: "主為人溫和得體、人緣佳，遇事常有貴人暗中調和化解。", classical: "主氣度祥和、行事得體，遇阻多得暗中斡旋，化險為夷。" },
  "文昌": { plain: "主聰慧好學、文思敏捷，擅長專業研究、企劃與知識表達。", classical: "主聰穎好學、文氣清揚，利於科甲文思、著述立言與專業鑽研。" },
  "學堂": { plain: "主求知欲強、學習力佳，適合在專業領域持續深造與累積口碑。", classical: "主學業淵博、悟性過人，宜潛心修學，必成專門名家。" },
  "詞館": { plain: "主口才清晰、文字表達與說服力俱佳，利於教學、顧問或溝通工作。", classical: "主辭藻清雅、言辭得體，利於講學論道與溝通協調之職。" },
  "將星": { plain: "主有主見、領導統御與獨當一面的氣魄，適合掌握專業主導權。", classical: "主威儀端重、具統御之才，能獨當一面，中晚年尤利掌權立業。" },
  "華蓋": { plain: "主悟性極高、氣質清雅，對哲學、命理、藝術或深度專業極具天賦。", classical: "主清高孤雅、靈悟深邃，於哲思、藝文、玄學或精深之道別具慧根。" },
  "驛馬": { plain: "主行動力強、變動遷移多，利於跨區域發展、出差拓展或遠方求財。", classical: "主奔波遷動、志在四方，宜動中求進，利於遠行開拓與跨界發展。" },
  "天醫": { plain: "主對身心調理、醫療保健、心理助人或養生領域特別有緣分。", classical: "主與醫藥養生、濟世助人之道有緣，亦具自我調養修復之機。" },
  "祿神": { plain: "主衣食無憂、自我打拚根基穩固，靠實力與專業即可獲得穩定回報。", classical: "乃日主臨官旺地，主俸祿豐厚、根基穩實，憑自身才學足以立業興家。" },
  "金輿": { plain: "主福澤安穩、生活品味佳，易得伴侶或家庭資源的實質助力。", classical: "主福厚安泰、車馬盈門，多得家室或良緣之助，生活從容優雅。" },
  "羊刃": { plain: "主意志剛毅、爆發力強、敢拚敢衝；若能導向專業突破則能成大器，宜防急躁衝動。", classical: "主性剛氣銳、決斷果敢，得制則化為英雄權柄，唯須戒躁防鋒芒過露。" },
  "劫煞": { plain: "主易遇突發競爭或外部考驗，凡事留有緩衝與備案即可化險為夷。", classical: "主外境多競、偶逢驟變，若能居安思危、處事慎密，反可借勢淬鍊。" },
  "災煞": { plain: "主高壓挑戰或奔波變動，若與吉星同宮則多轉化為在壓力中突破成長的動力。", classical: "主勞心奔波與外在考驗，若得吉星同宮或喜用護持，則凶煞有制、反助歷練成器。" },
  "亡神": { plain: "主思慮深沉、城府與策劃力強，宜避免過度內耗或鑽牛角尖。", classical: "主謀略深沈、思慮周密，利於運籌帷幄，唯忌心神過勞、自困思緒。" },
  "桃花": { plain: "主人緣魅力佳、審美敏銳、善於營造氛圍，利於公關、美學或人際互動。", classical: "主儀態風雅、人緣感召力強，利於藝文交際，唯感情須持守分寸。" },
  "孤辰": { plain: "主獨立自主、重視個人精神空間，不喜盲從，適合深度專注的個人領域。", classical: "主性喜清靜、獨立自持，重精神契合而少流俗應酬。" },
  "寡宿": { plain: "主內心保有清楚的邊界感、重質不重量，親密關係宜多主動表達內心感受。", classical: "主內守清幽、擇交甚嚴，知己貴精不貴多，家室相處宜添溫潤溝通。" },
  "血刃": { plain: "提醒日常作息與外出安全，避免過度勞累，定期健康檢查即可防微杜漸。", classical: "主提醒慎防意外磕碰與過勞耗神，日常起居宜守節律、注重保養。" },
  "元辰": { plain: "主思維跳脫常規、偶有反覆猶豫，重大決策時宜與信任的專業人士商議。", classical: "主氣機偶有逆折，遇大事宜審慎權衡、廣納良言，切忌一時意氣用事。" }
};

window.BAZI_ELEMENT_META = {
  wood: { name: "木", colors: "綠色、青色、翠綠系", dir: "東方", organ: "肝膽與神經系統" },
  fire: { name: "火", colors: "紅色、暖橘、紫紅系", dir: "南方", organ: "心血管、視力與睡眠循環" },
  earth: { name: "土", colors: "米黃、大地棕、卡其系", dir: "中央、東北／西南方", organ: "脾胃與消化系統" },
  metal: { name: "金", colors: "白色、銀灰、金色系", dir: "西方", organ: "呼吸系統與皮膚保養" },
  water: { name: "水", colors: "深藍、黑色、藏青系", dir: "北方", organ: "腎臟、泌尿與內分泌循環" }
};

window.buildDetailedBaziReport = function(style, dict, d, ctx) {
  const isClassic = style === "classical";
  const s = ctx.strengthInfo;
  const bi = d.branchInteractions || { chongs: [], he6: [], he3: [], xings: [], hais: [] };
  const elNames = (arr) => arr.map(k => getElementText(k)).join("、") || "中和調候";

  const yTG = getTenGod(d.p.dG, d.p.yG);
  const mTG = getTenGod(d.p.dG, d.p.mG);
  const hTG = getTenGod(d.p.dG, d.p.hG);
  const dayZMain = (hiddenStems[d.p.dZ] || [])[0] || "";
  const dayZTG = getTenGod(d.p.dG, dayZMain);

  const favText = elNames(s.favEls);
  const avoidText = s.avoidEls.length ? elNames(s.avoidEls) : "無明顯單一忌神（重流通平衡）";

  // 1. 日主旺衰與性格特質
  const sec1Html = isClassic
    ? `<p>日主「<strong>${d.p.dG}${getElementText(s.dayEl)}</strong>」生於<strong>${d.p.mZ}月</strong>（${ctx.climate}），論三得之勢：月令<strong>${s.deLing ? "得令" : "不得令"}</strong>、四支藏干<strong>${s.deDi ? "得地通根" : "根氣偏淺"}</strong>、天干透出<strong>${s.deShi ? "得勢生扶" : "外助偏弱"}</strong>（生扶比例約 ${s.supportPct}%），綜合評斷為「<strong>${s.strengthLabel}</strong>」。</p>
       <p>依《滴天髓》氣勢流通之理：${dict.dayMaster[d.p.dG]?.personality || ""} ${dict.dayMaster[d.p.dG]?.style || ""}${s.hasSealHe ? ` 尤妙在地支合化「${getElementText(s.sealEl)}」印生身，危機每能轉化為助力。` : ""}</p>`
    : `<p>您的日主為「<strong>${d.p.dG}${getElementText(s.dayEl)}</strong>」，生於<strong>${d.p.mZ}月</strong>（${ctx.climate}）。從傳統三得原則來看：月令<strong>${s.deLing ? "得令（氣候當旺）" : "不得令（月令非生扶五行）"}</strong>、地支藏干<strong>${s.deDi ? "得地（有根氣支撐）" : "根氣較弱"}</strong>、天干<strong>${s.deShi ? "得勢（有印星或比劫幫身）" : "外在幫扶較少"}</strong>（整體生扶能量約占 ${s.supportPct}%），綜合判定為「<strong>${s.strengthLabel}</strong>」。</p>
       <p>${dict.dayMaster[d.p.dG]?.personality || ""} ${dict.dayMaster[d.p.dG]?.style || ""}${s.hasSealHe ? ` 特別值得一提的是，地支合局轉化出「${getElementText(s.sealEl)}」印星來生扶日主，代表關鍵時刻常能化壓力為底氣。` : ""}</p>`;

  // 2. 十神結構與六親關係
  const comboNote = s.comboTags.length > 0
    ? (isClassic
        ? `原局天干十神呈現「<strong>${s.comboTags.join("、")}</strong>」之結構，乃論命成敗之核心樞紐。`
        : `原局天干構成「<strong>${s.comboTags.join("、")}</strong>」的重點組合，這是解讀您行事風格與人生考驗的核心關鍵。`)
    : (isClassic
        ? `原局天干分見年干「${yTG}」、月干「${mTG}」、時干「${hTG}」，各司其職，氣機分明。`
        : `原局天干分別為年干「${yTG}」、月干「${mTG}」、時干「${hTG}」，結構清楚、各有側重。`);

  const spouseNote = bi.chongs.some(c => c.includes("日支"))
    ? (isClassic
        ? `日支配偶宮坐「${d.p.dZ}」（主氣${dayZTG}）且見地支相沖，主內心重視家室責任，然相處之間宜多留轉圜與溫潤溝通。`
        : `日支配偶宮為「${d.p.dZ}」（主氣${dayZTG}），且原局涉及日支相沖，代表對家庭責任感強，但在伴侶與家族事務溝通上建議多留彈性、避免過度固執。`)
    : (isClassic
        ? `日支配偶宮坐「${d.p.dZ}」（主氣${dayZTG}），內蘊「${dict.branch[d.p.dZ] || "穩固氣機"}」，主家道平穩、重視長久經營。`
        : `日支配偶宮為「${d.p.dZ}」（主氣${dayZTG}），帶有「${dict.branch[d.p.dZ] || "穩定特質"}」，在感情與家庭關係上重視務實與長遠陪伴。`);

  const sec2Html = `<p>四柱透干十神：年柱<strong>${yTG}</strong>（祖上／早年）、月柱<strong>${mTG}</strong>（父母／青年與職場環境）、時柱<strong>${hTG}</strong>（晚年／專業成果與子女）。${comboNote}</p>
    <p>參照《淵海子平》宮位與六親論法：${spouseNote}</p>`;

  // 3. 神煞全覽與吉凶解讀
  const ssItems = d.detailedShenSha || [];
  let sec3Html = "";
  if (ssItems.length === 0) {
    sec3Html = `<p>${isClassic ? "本造四柱清簡，未見顯著神煞干擾，全憑五行生剋與格局清純立命。" : "本命盤四柱結構單純，沒有顯著神煞干擾，運勢起伏主要看五行平衡與大運流年節奏。"}</p>`;
  } else {
    const listHtml = ssItems.map(item => {
      const descObj = window.BAZI_SHENSHA_DICT[item.name];
      const desc = descObj ? (isClassic ? descObj.classical : descObj.plain) : "";
      const badgeClass = item.nature === "吉" ? "ss-badge-good" : (item.nature === "凶" ? "ss-badge-warn" : "ss-badge-neutral");
      return `<li><span class="${badgeClass}">${item.nature}</span> <strong>${item.name}</strong>（見於 ${item.positions.join("、")}）：${desc}</li>`;
    }).join("");
    sec3Html = `<p class="mb-2">${isClassic ? "依《協紀辨方書》之例，神煞為輔助旁證，吉神逢扶則增輝，凶煞有制則禍輕。本造實際命中之神煞如下：" : "參照《協紀辨方書》原則，神煞屬於輔助參考，不可單獨論吉凶（凶煞若落於喜用神或與吉星同宮，往往轉化為壓力下的成長動力）。本命盤命中清單如下："}</p><ul class="detailed-list">${listHtml}</ul>`;
  }

  // 4. 五行平衡與喜用神
  const countsText = `木 ${ctx.counts.wood}、火 ${ctx.counts.fire}、土 ${ctx.counts.earth}、金 ${ctx.counts.metal}、水 ${ctx.counts.water}`;
  const zeroEls = Object.keys(ctx.counts).filter(k => ctx.counts[k] === 0).map(k => getElementText(k));
  const zeroNote = zeroEls.length > 0
    ? (isClassic ? `，明字缺「${zeroEls.join("、")}」（須察地支藏干與歲運補齊）` : `，原局明字未見「${zeroEls.join("、")}」（可由地支藏干與大運流年補足）`)
    : "，五行俱全";

  const sec4Html = `<p>四柱明字五行量化：<strong>${countsText}</strong>${zeroNote}。能量最旺為「<strong>${ctx.maxElText}</strong>」，最弱為「<strong>${ctx.minElText}</strong>」。</p>
    <p>依《窮通寶典》調候原則：${dict.climateAdvice[d.p.mZ] || ""} 結合《神峰通考》病藥說與扶抑平衡，本局<strong>喜用五行偏向「${favText}」</strong>，<strong>忌神留意「${avoidText}」</strong>。</p>`;

  // 5. 格局判定與地支動態
  const interactionsAll = [...bi.he3, ...bi.he6, ...bi.chongs, ...bi.xings, ...bi.hais];
  const interText = interactionsAll.length > 0
    ? interactionsAll.join("；")
    : (isClassic ? "四支平穩無劇烈刑沖，氣脈安和" : "四支之間沒有劇烈刑沖，整體氣場較為平穩");

  const sec5Html = `<p>依《子平真詮》月令取格法：本造提綱落於「<strong>${ctx.currentPattern}格</strong>」，${dict.pattern[ctx.currentPattern]?.effect || ""} ${dict.pattern[ctx.currentPattern]?.advice || ""}</p>
    <p><strong>地支刑沖會合動態</strong>：${interText}。${bi.he3.length + bi.he6.length > 0 && bi.chongs.length > 0 ? (isClassic ? "合沖並見，代表人生既有變動淬鍊，亦不乏貴人資源整合之轉機。" : "原局同時有合有沖，代表人生雖有階段性變動與考驗，但也具備整合資源、逢凶化吉的彈性。") : ""}</p>`;

  // 6. 大運走勢分段解析
  const dirText = (["甲", "丙", "戊", "庚", "壬"].includes(d.p.yG) ? (d.gender === "male" ? "順排" : "逆排") : (d.gender === "male" ? "逆排" : "順排"));
  const startY = d.yun.getStartYear();
  const startM = d.yun.getStartMonth();
  const currDy = d.currentDaYunObj;
  const dySummaryList = d.sequence.slice(0, 7).map((item) => {
    const gEl = FiveElements[item.gz[0]];
    const zEl = FiveElements[item.gz[1]];
    const isFav = s.favEls.includes(gEl) || s.favEls.includes(zEl);
    const isCurrent = d.currentYear >= item.year && d.currentYear < item.year + 10;
    const tag = isCurrent ? "【當前大運】" : "";
    const tone = isFav
      ? (isClassic ? "喜用得地，順勢進取" : "得喜用神助力，適合積極布局")
      : (isClassic ? "磨練守成，穩中求進" : "考驗與累積並存，宜穩健扎根");
    return `<li><strong>${item.age}–${item.age + 9}歲（${item.year}–${item.year + 9}）${item.gz}運</strong> ${tag}：干支屬${getElementText(gEl)}${getElementText(zEl)}，${tone}。</li>`;
  }).join("");

  const sec6Html = `<p>本造大運採<strong>${dirText}</strong>，出生後 <strong>${startY} 年 ${startM} 個月</strong>交運。目前（${d.currentYear}年）正值<strong>「${d.currentDaYun}」大運</strong>${currDy ? `（${currDy.age}–${currDy.age + 9}歲，${currDy.year}–${currDy.year + 9}年）` : ""}，此十年主軸在於善用「${ctx.daYunElText || "順勢"}」之能量以穩固事業與人生方向。</p>
    <ul class="detailed-list">${dySummaryList}</ul>`;

  // 7. 近三年流年專論
  const flowListHtml = (d.recentFlowYears || []).map((fy, idx) => {
    const label = idx === 0 ? "（今年）" : (idx === 1 ? "（明年）" : "（後年）");
    const hitNote = fy.hits.length > 0 ? `，地支與原局「${fy.hits.join("、")}」` : "，地支平順無明顯沖剋";
    const flowDesc = dict.flow[fy.ganTenGod] || "適合審慎規劃、穩步推進。";
    return `<li><strong>${fy.year}年 ${fy.gz}（實歲 ${fy.age} 歲）${label}</strong>：天干見「${fy.ganTenGod}」、地支主氣「${fy.zhiTenGod}」${hitNote}。${flowDesc}</li>`;
  }).join("");

  const sec7Html = `<p class="mb-2">${isClassic ? "大運定十年之勢，流年引歲次之機。謹列近三年歲運互動如下：" : "大運決定十年的大環境，流年則是每年的實際引動點。近三年運勢重點如下："}</p>
    <ul class="detailed-list">${flowListHtml}</ul>`;

  // 8. 綜合開運建議
  const primaryFav = window.BAZI_ELEMENT_META[s.favEls[0]] || window.BAZI_ELEMENT_META.metal;
  const secondFav = s.favEls[1] ? window.BAZI_ELEMENT_META[s.favEls[1]] : null;
  const favColors = secondFav ? `${primaryFav.colors}、${secondFav.colors}` : primaryFav.colors;
  const favDirs = secondFav ? `${primaryFav.dir}、${secondFav.dir}` : primaryFav.dir;
  const healthMeta = window.BAZI_ELEMENT_META[ctx.minEl] || window.BAZI_ELEMENT_META.earth;

  const sec8Html = `<ul class="detailed-list">
      <li><strong>事業方向</strong>：配合「${ctx.currentPattern}」特質，${dict.pattern[ctx.currentPattern]?.advice || "宜深耕核心專業、穩步建立口碑。"}</li>
      <li><strong>健康養護</strong>：原局最弱五行為「${ctx.minElText}」（對應${healthMeta.organ}）。${dict.health[ctx.minEl] || ""}</li>
      <li><strong>開運參考</strong>：日常環境與穿搭可多運用喜用五行「${favText}」對應色系（<strong>${favColors}</strong>），工作或書房座位可優先考慮<strong>${favDirs}</strong>方位。</li>
    </ul>
    <p class="text-xs text-gray-500 mt-3 pt-2 border-t border-gray-200">※ 命理分析結合《窮通寶典》、《滴天髓》、《子平真詮》、《淵海子平》、《協紀辨方書》等傳統典籍架構，僅供文化研究與自我覺察參考；健康相關事項仍請以專業醫療診斷為準。</p>`;

  const sections = [
    { heading: "一、日主旺衰與性格特質", html: sec1Html },
    { heading: "二、十神結構與六親關係", html: sec2Html },
    { heading: "三、神煞全覽與吉凶解讀", html: sec3Html },
    { heading: "四、五行平衡與喜用神", html: sec4Html },
    { heading: "五、格局判定與地支動態", html: sec5Html },
    { heading: "六、大運走勢分段解析", html: sec6Html },
    { heading: "七、近三年流年專論", html: sec7Html },
    { heading: "八、綜合建議與開運參考", html: sec8Html }
  ];

  const stripHtml = (h) => h
    .replace(/<\/li>/g, "\n")
    .replace(/<li>/g, "• ")
    .replace(/<\/p>/g, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  const headerText = [
    `【${d.name} 四柱八字典籍綜合詳批（${dict.label}）】`,
    `陽曆：${d.year}-${String(d.tstDate.getMonth() + 1).padStart(2, "0")}-${String(d.tstDate.getDate()).padStart(2, "0")} ${String(d.tstDate.getHours()).padStart(2, "0")}:${String(d.tstDate.getMinutes()).padStart(2, "0")}（真太陽時）`,
    `農曆：${d.lunarYearGanZhi} ${d.lunarStr} ${d.p.hZ}時｜性別：${d.gender === "male" ? "男" : "女"}`,
    `四柱：年柱 ${d.p.yG}${d.p.yZ}（${yTG}）｜月柱 ${d.p.mG}${d.p.mZ}（${mTG}）｜日柱 ${d.p.dG}${d.p.dZ}（日主）｜時柱 ${d.p.hG}${d.p.hZ}（${hTG}）`,
    `胎元：${d.taiYuan}｜命宮：${d.mingGong}｜日空：${d.dayKong}｜當前大運：${d.currentDaYun}｜流年：${d.currentLunarYear}`,
    "========================================"
  ].join("\n");

  const fullPlainText = headerText + "\n\n" + sections.map(sec => `## ${sec.heading}\n${stripHtml(sec.html)}`).join("\n\n");

  return { sections, fullPlainText };
};

window.BAZI_DICTS.plain.renderDetailedReport = function(d, ctx) {
  return window.buildDetailedBaziReport("plain", this, d, ctx);
};
