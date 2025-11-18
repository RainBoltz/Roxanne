# Roxanne 💕

一個有趣且互動性強的虛擬女友聊天機器人專案

![Version](https://img.shields.io/badge/version-2.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Python](https://img.shields.io/badge/python-3.11+-blue)
![FastAPI](https://img.shields.io/badge/FastAPI-0.109+-green)

> 🐍 **New!** 現在提供現代化 Python/FastAPI 版本！查看 [Python Developer Guide](README_PYTHON.md) 了解詳情。

## 🚀 兩種使用方式

### 1. 靜態版本（原始版本）
直接打開 `index.html` 即可使用，所有邏輯在瀏覽器中運行。

### 2. Python/FastAPI 版本（推薦）
具有後端 API、更好的架構、可擴展性和部署選項。
```bash
poetry install
poetry run python -m roxanne.main
```

詳細說明請參閱 [Python Developer Guide](README_PYTHON.md)。

## ✨ 特色功能

### 🎭 個性系統
- **情緒系統**: Roxanne會根據對話內容表現不同情緒（開心、興奮、害羞、難過等）
- **好感度系統**: 0-100的好感度等級，隨著互動逐漸提升
- **關係階段**: 從陌生人到靈魂伴侶的5個關係階段
- **獨特個性**: 可愛、體貼、略帶傲嬌的性格特徵

### 💬 豐富的對話系統
- **50+ 關鍵詞**: 支援超過50種對話主題和關鍵詞
- **多樣化回應**: 每個關鍵詞有多個不同的回應選項
- **智能回應**: 根據對話內容調整情緒和回應方式

#### 對話主題包括：
- 💝 問候與告別（早安、晚安、哈囉等）
- ❤️ 感情表達（愛你、喜歡、想你等）
- 😊 情緒狀態（開心、難過、生氣、累等）
- 📚 日常活動（工作、讀書、運動、遊戲等）
- 🌤️ 天氣與時間（下雨、冷、熱等）
- 🍔 美食話題（吃飯、咖啡、茶等）
- 🎬 興趣愛好（電影、音樂、看書等）
- 🤗 親密互動（抱抱、親親、約會等）
- 😂 幽默玩笑（笑話、好笑等）
- 🎁 彩蛋對話（特殊關鍵詞觸發）

### 🎯 互動功能
- **快速回覆按鈕**: 智能推薦相關話題，點擊即可快速回覆
- **打字指示器**: 真實的打字動畫效果
- **成就系統**: 解鎖各種對話里程碑
  - 首次對話
  - 10次、50次對話達成
  - 表白達成
  - 好感度里程碑（50%、100%）

### 💾 記憶系統
- **LocalStorage持久化**: 對話記錄和關係狀態自動保存
- **訪問追蹤**: 記錄上次訪問時間
- **返回歡迎**: 根據離開時間給予不同的歡迎訊息
- **名字記憶**: 記住用戶的名字並在對話中使用

### 🎨 精美UI/UX
- **漸層背景**: 時尚的紫色漸層設計
- **訊息動畫**: 滑入淡出的訊息動畫效果
- **即時狀態顯示**:
  - 心情指示器（emoji）
  - 好感度進度條
  - 動態顏色變化
- **響應式設計**: 完美適配手機和桌面
- **自訂捲軸**: 美化的捲軸樣式
- **互動反饋**:
  - 按鈕懸停效果
  - 訊息氣泡懸停動畫
  - 打字指示動畫

### ⏰ 時間感知
- **時段問候**: 根據時間（早上/下午/晚上/深夜）給予不同問候
- **首次訪問歡迎**: 新用戶獲得特別的歡迎流程
- **重訪歡迎**: 根據離開天數給予不同反應

## 🚀 快速開始

### 安裝
```bash
git clone https://github.com/RainBoltz/Roxanne.git
cd Roxanne
```

### 使用
直接在瀏覽器中打開 `index.html` 即可開始使用！
```bash
# 使用本地伺服器（推薦）
python -m http.server 8000
# 然後打開 http://localhost:8000

# 或直接打開檔案
open index.html  # Mac
start index.html # Windows
```

## 📁 專案結構

```
Roxanne/
├── index.html          # 主頁面
├── css/
│   └── main.css       # 樣式表（含動畫和響應式設計）
├── js/
│   └── main.js        # 核心邏輯、對話系統、關係系統
├── img/
│   ├── favicon.ico    # 網站圖示
│   ├── roxanne.png    # Roxanne頭像
│   └── user.png       # 用戶頭像
├── README.md          # 專案說明
└── LICENSE            # MIT授權
```

## 💡 使用技巧

### 提升好感度的方式
1. 💬 經常聊天互動
2. ❤️ 說出「愛你」、「喜歡你」等關鍵詞
3. 🎯 告訴她你的名字
4. 🗣️ 使用不同的對話主題
5. 🔄 常回來找她（避免長時間不訪問）

### 解鎖成就
- 🎉 **首次對話**: 發送第一條訊息
- 💬 **對話達人**: 累積10次對話
- 🗨️ **超級話癆**: 累積50次對話
- 💕 **真心話**: 對Roxanne說「愛你」
- 💯 **靈魂伴侶**: 好感度達到100%

### 彩蛋
嘗試說說看這些話：
- 「我愛你三千次」
- 「超人」
- 「公主」
- 「秘密」

## 🛠️ 技術棧

- **前端**: 純 HTML5, CSS3, Vanilla JavaScript
- **圖示**: Font Awesome 5.8.1
- **儲存**: LocalStorage API
- **動畫**: CSS Keyframes & Transitions
- **字體**: Microsoft JhengHei (繁體中文優化)

## 🎯 核心系統說明

### 關係系統
```javascript
RELATIONSHIP = {
    level: 0-100,        // 好感度
    mood: 'happy',       // 當前心情
    userName: null,      // 用戶名字
    messageCount: 0,     // 訊息計數
    lastVisit: null,     // 上次訪問時間
    achievements: [],    // 已解鎖成就
}
```

### 心情類型
- 😊 happy (開心)
- 🥰 excited (興奮)
- 😳 shy (害羞)
- 😜 playful (調皮)
- 🥺 sad (難過)
- 😤 angry (生氣)
- 💕 loving (愛意滿滿)
- 🤔 thoughtful (若有所思)

### 關係階段
- stranger (陌生人): 0-19%
- friend (朋友): 20-39%
- close (親密): 40-59%
- love (戀人): 60-79%
- soulmate (靈魂伴侶): 80-100%

## 🎨 自訂指南

### 修改顏色主題
編輯 `css/main.css`：
```css
/* 主要漸層色 */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* 訊息氣泡顏色 */
.darker {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

### 新增對話主題
編輯 `js/main.js` 中的 `REPLIES` 物件：
```javascript
REPLIES = {
    '你的關鍵詞': [
        '回應選項1',
        '回應選項2',
        '回應選項3'
    ],
    // ...
}
```

### 修改Roxanne個性
調整 `roxanne_reply()` 函數中的邏輯和回應內容

## 📝 更新日誌

### v2.0.0 (2025-11-18)
- ✨ 新增個性和關係系統
- 💬 擴充至50+個對話主題
- 🎨 全新UI設計，加入動畫效果
- 💾 LocalStorage持久化儲存
- 🎯 成就系統
- 🎭 情緒系統和視覺反饋
- ⏰ 時間感知問候
- 🔘 快速回覆按鈕
- 📱 完整響應式設計

### v0.0.1 (初始版本)
- 基礎聊天功能
- 簡單關鍵詞回應

## 🤝 貢獻

歡迎提交 Issue 和 Pull Request！

## 📄 授權

本專案採用 MIT 授權 - 詳見 [LICENSE](LICENSE) 檔案

## 💌 聯絡方式

如有任何問題或建議，歡迎開 Issue 討論！

---

**Made with ❤️ by RainBoltz**

*讓Roxanne陪伴你的每一天~* 💕
