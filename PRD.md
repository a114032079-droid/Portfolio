# 產品需求規格書 (PRD)：遊戲直播精華剪輯個人工作室形象官網

* **文件版本：** v1.1（整合全站版面配置與區塊階層架構版）
* **專案性質：** 靜態多頁式個人工作室形象與接案官網
* **核心架構：** 原生 HTML5 + 外部共用 CSS3 + 原生 JavaScript（零框架、零編譯）

---

## 1. 專案目標 (Project Goal)

### 1.1 核心商業定位
打造專攻**「遊戲直播精華剪輯」**的個人工作室官方形象網站，透過高節奏作品展示與全透明計價機制，建立專業接案信任感並承接外部商業剪輯委託。

### 1.2 核心轉換漏斗 (Conversion Funnel)
網站動線聚焦單一商業轉換路徑，引導訪客完成以下三階段行為：
1. **作品驗證 (`index.html`)：** 瀏覽同類型遊戲精華作品，確認剪輯節奏與綜藝效果實力。
2. **價格評估 (`services.html`)：** 查閱明確的片長計價與修改規範，消除預算不確定性。
3. **發案轉換 (`contact.html`)：** 填寫簡潔發案需求單並一鍵複製明細，直接透過 Discord 或 Email 啟動合作洽談。

### 1.3 可量化成功指標 (KPI)
* **目標時程：** 網站正式上線後 **2 個月內**。
* **核心成果：** 成功簽約並完成 **2 筆以上**「單支 5～10 分鐘 YouTube 直播精華試水溫委託案」。

---

## 2. 目標受眾 (Target Audience)

### 2.1 核心客群輪廓 (Primary Persona)
* **身份定位：** 頻道訂閱數 **3 萬以上**的中大型遊戲實況主（個人創作者）。
* **主力遊戲領域：** 競技對抗類遊戲，包含 **FPS 射擊遊戲**（如 *Apex Legends*、*Valorant*）與 **MOBA 競技遊戲**（如 *League of Legends*）。
* **發案情境：** 具備穩定直播時數與觀眾基礎，希望將長時數直播 VOD 轉化為高完播率的 YouTube 精華影片，先以「單支試水溫案」測試剪輯師默契與成片品質。

### 2.2 受眾核心痛點 (Pain Points)
1. **節奏拖沓、笑點失準：** 過去合作或自行剪輯時，常發生精華段落冗長、遊戲梗抓錯重點、高光時刻缺乏張力的問題。
2. **報價不透明：** 市場剪輯報價落差大且計算方式模糊，實況主在詢價階段容易產生溝通成本與疑慮。

### 2.3 關鍵決策驅動因子 (Decision Drivers)
* **綜藝字卡與音效節奏感：** 能否透過精準的動態字卡、迷因音效（Meme SFX）與擊殺節奏放大直播節目效果。
* **明確的計價標準：** 清楚標示不同片長區間的單價、秒數計算規則與免費修改次數，讓客戶能快速心算預算。

---

## 3. 視覺風格與調性 (Vibe & Style)

### 3.1 品牌調性與氛圍關鍵字
* **整體風格：** **俐落工作室亮白風 (Crisp Studio Light)** —— 捨棄傳統電競網站的厚重暗黑感，改以高明度冷白底色凸顯遊戲縮圖的豐富色彩，傳達專業、透明、高效率的工作室形象。
* **氛圍關鍵字：** `俐落明快`、`高節奏感`、`透明可信`、`現代輕量`、`電競綜藝張力`。

### 3.2 色彩計畫 (Color Palette)
全站色彩統一管理於 `style.css` 的 `:root` 變數中，核心三色與衍生介面輔色規範如下：

| 色彩角色 | 變數建議名稱 | HEX 色碼 | 使用場景與無障礙對比說明 |
| :--- | :--- | :--- | :--- |
| **主背景色** | `--bg-primary` | `#F8F9FB` | 全站頁面基底背景（極簡冷白），降低視覺疲勞並襯托影片縮圖 |
| **主要文字／深色強調** | `--text-primary` | `#18181B` | 全站標題、內文、導覽列文字與主要按鈕文字（炭墨黑，確保極高閱讀對比） |
| **主強調色 (CTA／標籤)** | `--accent-primary` | `#6dc7e9` | 主要 CTA 按鈕底色（搭配 `#18181B` 深色文字）、Hover 發光邊框、重點標籤與篩選啟用狀態（活力天空藍） |
| **卡片容器底色（衍生）** | `--bg-surface` | `#FFFFFF` | 作品集卡片、報價方案卡片與表單容器純白背景，與 `#F8F9FB` 形成細膩層次 |
| **邊框與次要文字（衍生）** | `--border-subtle` / `--text-muted` | `#E4E4E7` / `#52525B` | 卡片預設邊框、分隔線與次要說明文字 |

### 3.3 字體搭配與排版規範 (Typography)
* **主字體堆疊：** `'Plus Jakarta Sans', 'Inter', 'Noto Sans TC', -apple-system, BlinkMacSystemFont, sans-serif`
  * 英文與數字（計價金額、片長濃縮比例）採用幾何無襯線體，強化現代工作室質感。
  * 中文內文與綜藝標籤採用黑體（Noto Sans TC），確保在亮白背景下字重清晰、易於快速掃讀。
* **UI 幾何與微互動規範（現代懸浮卡片風）：**
  * 所有作品卡片、報價卡片、表單容器與主要按鈕統一採用 **`12px` 圓角 (`border-radius: 12px`)**。
  * 卡片在滑鼠懸停（`:hover`）時，需呈現 **`#6dc7e9` 微發光外框陰影**與 **輕微上浮位移（`translateY(-4px)`，`0.25s ease` 過渡）**，呼應剪輯的輕快節奏感。

---

## 4. 網站地圖與多頁版面規格 (Site Map & Pages)

### 4.1 全站共用版面骨架與跨頁導航規範 (Global Layout Shell)
* **頁面範圍說明：** 本專案共計 **3 個核心分頁**（`index.html`、`services.html`、`contact.html`）；原架構範本中之 `team.html` 經確認**不納入本專案開發範圍**。
* **全站外框結構（Sticky Footer 彈性佈局）：**
  * `<body>` 採用垂直 Flexbox（`display: flex; flex-direction: column; min-height: 100vh;`），`<main>` 設為 `flex: 1`，確保即使在內容較少的視窗尺寸下，`<footer>` 仍穩定貼齊視窗底部。
  * 全站內容區統一包覆於置中版心容器 `.container`（`max-width: 1200px; margin: 0 auto; padding: 0 24px;`）。
* **跨頁導覽列 (`<header>` > `<nav>`) 結構：**
  * 採用頂部固定吸頂（`position: sticky; top: 0; z-index: 100;`）搭配半透明白底與細邊框（`#E4E4E7`）。
  * 內部為水平 Flexbox（`justify-content: space-between; align-items: center; height: 72px;`）：左側為工作室品牌識別連結（`href="index.html"`），右側為 3 個分頁連結清單（`作品集展示`、`服務項目`、`聯絡方式`）及手機版漢堡選單按鈕（`.nav-toggle`）。
  * **當前頁面標示 (`active` 狀態)：** 各分頁須在對應 `<a>` 標籤加上 `.active` 類別與 `aria-current="page"`，視覺以 `#6dc7e9` 膠囊底色或粗底線凸顯當前頁面。

```text
[全站共用頁面骨架 Global Shell]
<body> (Flex Column, min-height: 100vh)
├── <header class="site-header"> (Sticky Top, height: 72px)
│   └── <div class="container nav-wrapper"> (Flex Space-Between)
│       ├── <a href="index.html" class="brand-logo">工作室名稱</a>
│       ├── <button class="nav-toggle" aria-expanded="false">☰</button> (<=768px 顯示)
│       └── <nav class="site-nav">
│           └── <ul> (桌面版橫向 Flex / 手機版展開垂直清單)
│               ├── <li><a href="index.html">作品集展示</a></li>
│               ├── <li><a href="services.html">服務項目</a></li>
│               └── <li><a href="contact.html">聯絡方式</a></li>
├── <main class="site-main"> (flex: 1, 承載各分頁專屬 <section>)
└── <footer class="site-footer"> (版權宣告 + 3 分頁快速導覽連結)