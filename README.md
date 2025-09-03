# BabuBabu React Native - 陪伴人的溫暖祝福

BabuBabu 的原生移動應用版本，使用 React Native 和 Expo 構建，為 iOS 和 Android 提供完整的原生體驗。

## 🎯 關鍵特色

### 🏗️ 技術架構
- **React Native + Expo** - 跨平台原生應用開發
- **TypeScript** - 類型安全的開發體驗
- **React Navigation** - 流暢的原生導航體驗
- **Expo AV** - 原生音頻錄製和播放
- **Expo Notifications** - 原生推送通知
- **Expo Linear Gradient** - 美觀的漸層背景

### 📱 核心功能
- **匿名配對系統** - 每日自動為用戶配對陌生夥伴
- **困擾分享** - 安全的文本輸入和編輯體驗
- **語音祝福** - 原生音頻錄製、播放和管理
- **即時通知** - 配對、祝福接收的推送提醒
- **歷史記錄** - 完整的過往交互記錄
- **個人設定** - 用戶偏好和隱私管理

### 🎨 設計特色
- **原生 UI 組件** - 符合平台設計規範的界面
- **流暢動畫** - 優化的頁面轉場和交互動畫
- **響應式佈局** - 適配各種手機尺寸
- **深色主題支持** - 自動適應系統主題設置
- **無障礙設計** - 支援螢幕閱讀器和無障礙導航

## 🚀 快速開始

### 環境要求
- Node.js 18+
- npm 或 yarn
- Expo CLI
- iOS Simulator (macOS) 或 Android Emulator

### 安裝依賴
```bash
npm install
```

### 開發模式
```bash
# 啟動 Expo 開發服務器
npm start

# 在 iOS 模擬器中運行
npm run ios

# 在 Android 模擬器中運行
npm run android

# 在網頁瀏覽器中運行 (用於快速開發)
npm run web
```

### 生產構建
```bash
# 構建 APK (Android)
expo build:android

# 構建 IPA (iOS)
expo build:ios

# 使用 EAS Build (推薦)
npx eas build --platform all
```

## 📁 項目結構

```
src/
├── components/          # 可重用 UI 組件
│   └── ui/             # 基礎 UI 組件 (Button, Input, Card 等)
├── navigation/         # 導航配置
├── screens/           # 應用頁面
│   ├── auth/         # 認證相關頁面
│   ├── main/         # 主要功能頁面
│   ├── trouble/      # 困擾分享功能
│   ├── profile/      # 個人設定
│   └── history/      # 歷史記錄
├── hooks/            # 自定義 React Hooks
├── services/         # API 和業務邏輯服務
├── styles/           # 樣式和主題配置
└── types/            # TypeScript 類型定義
```

## 🎨 UI 組件系統

### 基礎組件
- **Button** - 多種樣式變體的按鈕組件
- **Input** - 支援多行文本的輸入組件
- **Card** - 帶陰影和圓角的卡片容器
- **Header** - 自定義標題欄組件

### 樣式主題
- **色彩系統** - 一致的品牌色彩定義
- **字體樣式** - 統一的文字層級和字重
- **間距系統** - 標準化的邊距和內距
- **陰影效果** - 多層次的視覺深度

## 🔊 音頻功能

### 錄音功能
- **高品質錄音** - 使用 Expo AV 的原生錄音 API
- **實時反饋** - 錄音時長和狀態顯示
- **錄音控制** - 暫停、恢復、停止錄音
- **權限管理** - 自動請求和處理麥克風權限

### 播放功能
- **音頻播放** - 支援多種音頻格式
- **播放控制** - 播放、暫停、跳轉位置
- **進度顯示** - 視覺化的播放進度條
- **音量控制** - 可調節的音量設置

## 🔔 推送通知

### 通知類型
- **配對提醒** - 每日配對完成通知
- **祝福接收** - 收到新祝福的即時提醒
- **感謝回饋** - 收到感謝時的通知
- **系統提醒** - 重要更新和維護通知

### 通知管理
- **權限請求** - 自動請求通知權限
- **本地通知** - 應用內通知系統
- **推送通知** - 遠程服務器推送 (需後端支持)
- **通知設定** - 用戶可自定義通知偏好

## 🛣️ 導航系統

### 導航結構
- **Stack Navigation** - 主要頁面間的堆疊導航
- **Tab Navigation** - 底部標籤頁導航
- **Modal Navigation** - 彈出式頁面導航

### 導航配置
- **類型安全** - TypeScript 導航參數定義
- **動畫效果** - 自定義頁面轉場動畫
- **手勢支援** - 原生的滑動返回手勢

## 📊 狀態管理

### Hook 系統
- **useAudioRecorder** - 音頻錄製狀態管理
- **useAudioPlayer** - 音頻播放控制
- **useMatching** - 匿名配對邏輯
- **useNotifications** - 通知系統管理

### 數據流
- **本地狀態** - React hooks 管理組件狀態
- **持久化** - AsyncStorage 存儲用戶偏好
- **API 整合** - 為後端 API 預留接口

## 🔒 隱私和安全

### 數據保護
- **匿名系統** - 用戶身份完全匿名化
- **本地存儲** - 敏感數據僅存儲在設備本地
- **權限最小化** - 僅請求必要的系統權限

### 用戶控制
- **數據清除** - 用戶可隨時清除個人數據
- **隱私設定** - 細粒度的隱私控制選項
- **透明度** - 明確說明數據使用方式

## 🚀 部署和發布

### 開發環境
- **Expo Go** - 使用 Expo Go 應用進行快速測試
- **模擬器** - iOS Simulator 和 Android Emulator 支援
- **真機測試** - 支援真實設備上的測試

### 生產發布
- **App Store** - iOS 應用商店發布流程
- **Google Play** - Android 應用商店發布
- **EAS Build** - Expo 的雲端構建服務
- **Over-the-Air 更新** - 無需重新發布的即時更新

## 🔧 開發工具

### 調試工具
- **React Native Debugger** - 強大的調試工具
- **Flipper** - Facebook 的移動應用調試平台
- **Expo Dev Tools** - Expo 提供的開發工具

### 性能監控
- **Expo Analytics** - 應用使用分析
- **Crashlytics** - 崩潰報告和分析
- **Performance Monitoring** - 性能指標追蹤

## 📋 待實現功能

- [ ] **後端 API 整合** - 連接真實的後端服務
- [ ] **用戶認證** - 完整的登入註冊流程
- [ ] **雲端同步** - 數據在設備間同步
- [ ] **社交分享** - 分享到社交媒體平台
- [ ] **多語言支援** - 國際化和本地化
- [ ] **深度連結** - 應用間跳轉支援
- [ ] **Widget 支援** - iOS 和 Android 桌面小工具
- [ ] **Apple Watch / Wear OS** - 可穿戴設備擴展

## 🤝 貢獻指南

1. Fork 此專案
2. 創建功能分支 (`git checkout -b feature/amazing-feature`)
3. 提交更改 (`git commit -m 'Add amazing feature'`)
4. 推送分支 (`git push origin feature/amazing-feature`)
5. 創建 Pull Request

## 📄 授權條款

此專案採用 MIT 授權條款 - 詳見 [LICENSE](LICENSE) 文件

## 💝 致謝

感謝所有為此專案貢獻的開發者，以及 React Native 和 Expo 社群的支持。

---

**讓我們一起用技術創造更溫暖的世界 ❤️**

### 聯繫方式
- **項目網站**: [待定]
- **問題回報**: [GitHub Issues](https://github.com/your-repo/issues)
- **功能建議**: [GitHub Discussions](https://github.com/your-repo/discussions)
