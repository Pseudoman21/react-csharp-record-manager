# Record Manager

A full-stack app for viewing and editing records, built with React + Vite (frontend) and ASP.NET Core (backend).

## Stack

- **Frontend:** React 19, Vite
- **Backend:** ASP.NET Core minimal API (.NET)

## Project Structure

```
record-manager/
├── client/   # React frontend
└── server/   # ASP.NET Core backend
```

## Getting Started

### Backend

```bash
cd server
dotnet run
```

Runs on `http://localhost:5050`.

### Frontend

```bash
cd client
npm install
npm run dev
```

Runs on `http://localhost:5173`.

## API Endpoints

| Method | Path              | Description        |
|--------|-------------------|--------------------|
| GET    | `/records`        | List all records   |
| PUT    | `/records/{id}`   | Update a record    |

### Preview:
![ScreenRecording2026-03-18at10 11 35AM-ezgif com-video-to-gif-converter](https://github.com/user-attachments/assets/6253f895-7b1a-4c12-ae12-6c303ecd3395)

