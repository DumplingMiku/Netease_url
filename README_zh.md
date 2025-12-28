[English](./README.md)

# 網易雲音樂下載器

## 專案概述

這是一個全端網路應用程式，旨在搜尋、顯示和下載音樂曲目。專案分為 `frontend` React 應用程式和 `backend` Node.js 伺服器。

該應用程式允許使用者搜尋歌曲、查看詳細資訊（包括同步歌詞和專輯封面），並單獨或以壓縮包 (`.zip`) 形式下載曲目。後端是網易雲兼容 API 的實作，靈感來自於 `Netease_url` 等專案，負責處理這些可下載檔案的建立。

### 關鍵技術

*   **前端:**
    *   React (`create-react-app`)
    *   `opencc-js` 用於中文轉換（簡體/繁體）
    *   Bootstrap 用於樣式設計
*   **後端:**
    *   Node.js
    *   Express.js 用於伺服器和路由
    *   `node-fetch` 用於代理外部 API 請求
    *   `archiver` 用於建立 `.zip` 壓縮包
    *   `cors` 用於處理跨域請求
    *   `dotenv` 用於管理環境變數

## 環境變數

在運行應用程式之前，您需要為前端和後端建立 `.env` 檔案以儲存必要的 API 端點。

### 後端環境 (`backend/.env.example`)

複製 `backend/.env.example` 到 `backend/.env` 並將 `MUSIC_API_BASE_URL` 更新為您實際的 API 端點。

```
MUSIC_API_BASE_URL=https://external-music-api.example.com/api/music
```

### 前端環境 (`frontend/.env.example`)

複製 `frontend/.env.example` 到 `frontend/.env` 並將 `REACT_APP_API_URL` 更新為指向您正在運行的後端伺服器（例如，本地開發時為 `http://localhost:3001`）。

```
REACT_APP_API_URL=http://backend.example.com
```

## 建置與運行

要運行此專案，您需要同時運行前端和後端伺服器。

### 運行後端

1.  導航到 `backend` 目錄：
    ```bash
    cd backend
    ```
2.  安裝依賴項：
    ```bash
    npm install
    ```
3.  啟動伺服器：
    ```bash
    node index.js
    ```
    後端伺服器將在 3001 端口啟動。

### 運行前端

1.  在另一個終端機中，導航到 `frontend` 目錄：
    ```bash
    cd frontend
    ```
2.  安裝依賴項：
    ```bash
    npm install
    ```
3.  啟動 React 開發伺服器：
    ```bash
    npm start
    ```
    前端應用程式將自動在您的瀏覽器中打開 `http://localhost:3000`。

## 致謝

感謝 [Netease_url 專案](https://github.com/Suxiaoqinx/Netease_url) 提供 API 參考實作。
