# 實作計畫書 (Implementation Plan)：遊戲直播精華剪輯個人工作室形象官網

* **文件版本：** v1.0（架構規劃階段定案版）
* **對應需求文件：** PRD.md (v1.1)
* **開發原則：** 100% 原生靜態前端架構（零框架、零建置工具、零編譯依賴）
* **備註說明：** 依據本次架構指示，靜態圖片目錄統一由原 PRD 之 `assets/` 調整定名為 `img/`；全站維持已定案之 3 個核心分頁（`team.html` 不納入開發範圍）。

---

## 1. 專案多頁檔案目錄結構樹

全站採用**同層根目錄扁平架構**，確保於本機端直接開啟或部署至任意靜態主機時，所有相對路徑皆可零錯誤解析：

```text
video-portfolio-studio/
├── index.html                  # 分頁一：作品集展示首頁（預設入口）
├── services.html               # 分頁二：服務項目與透明計價
├── contact.html                # 分頁三：聯絡方式與發案需求單
├── style.css                   # 全站共用樣式表（:root 變數、Flexbox/Grid、RWD）
├── script.js                   # 全站共用原生互動腳本（選單、篩選、燈箱、表單）
└── img/                        # 專屬靜態圖片素材目錄（相對路徑統一使用 ./img/）
    ├── studio-favicon.png      # 工作室品牌圖示與瀏覽器頁籤圖標
    ├── thumb-fps-01.jpg        # FPS 作品縮圖 01（Valorant 殘局精華）
    ├── thumb-fps-02.jpg        # FPS 作品縮圖 02（Apex Legends 團戰高光）
    ├── thumb-fps-03.jpg        # FPS 作品縮圖 03（Valorant 雙排綜藝笑點）
    ├── thumb-moba-01.jpg       # MOBA 作品縮圖 01（LOL 逆轉會戰精華）
    ├── thumb-moba-02.jpg       # MOBA 作品縮圖 02（LOL 下飯操作與迷因剪輯）
    └── thumb-moba-03.jpg       # MOBA 作品縮圖 03（LOL 單殺節奏剪輯集錦）