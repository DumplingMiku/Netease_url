[中文](./README_zh.md)

# Netease Music Downloader

## Project Overview

This is a full-stack web application designed to search, display, and download music tracks. The project is separated into a `frontend` React application and a `backend` Node.js server.

The application allows users to search for songs, view detailed information including synchronized lyrics and album art, and download tracks individually or as a packaged `.zip` archive. The backend is an implementation of a Netease-compatible API, inspired by projects like `Netease_url`, and handles the creation of these downloadable archives.

### Key Technologies

*   **Frontend:**
    *   React (`create-react-app`)
    *   `opencc-js` for Chinese text conversion (Simplified/Traditional)
    *   Bootstrap for styling
*   **Backend:**
    *   Node.js
    *   Express.js for the server and routing
    *   `node-fetch` to proxy requests to an external API
    *   `archiver` to create `.zip` packages
    *   `cors` to handle cross-origin requests
    *   `dotenv` to manage environment variables

## Environment Variables

Before running the application, you need to create `.env` files for both the frontend and backend to store the necessary API endpoints.

### Backend Environment (`backend/.env.example`)

Copy `backend/.env.example` to `backend/.env` and update the `MUSIC_API_BASE_URL` with your actual API endpoint.

```
MUSIC_API_BASE_URL=https://external-music-api.example.com/api/music
```

### Frontend Environment (`frontend/.env.example`)

Copy `frontend/.env.example` to `frontend/.env` and update the `REACT_APP_API_URL` to point to your running backend server (e.g., `http://localhost:3001` for local development).

```
REACT_APP_API_URL=http://backend.example.com
```

## Building and Running

To run this project, you need to run both the frontend and backend servers simultaneously.

### Running the Backend

1.  Navigate to the `backend` directory:
    ```bash
    cd backend
    ```
2.  Install the dependencies:
    ```bash
    npm install
    ```
3.  Start the server:
    ```bash
    node index.js
    ```
    The backend server will start on port 3001.

### Running the Frontend

1.  In a separate terminal, navigate to the `frontend` directory:
    ```bash
    cd frontend
    ```
2.  Install the dependencies:
    ```bash
    npm install
    ```
3.  Start the React development server:
    ```bash
    npm start
    ```
    The frontend application will open automatically in your browser at `http://localhost:3000`.

## Acknowledgments

Thanks to the [Netease_url project](https://github.com/Suxiaoqinx/Netease_url) for providing the API reference implementation.
