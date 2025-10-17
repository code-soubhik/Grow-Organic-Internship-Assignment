# 🎨 Artworks DataTable — React + TypeScript + PrimeReact

A React + TypeScript application built using **Vite** that displays artwork data using API.  
This app demonstrates **server-side pagination**, **row selection**, and a **custom row selection panel** using **PrimeReact’s DataTable** component.

---

## 🚀 Features

✅ **Vite + TypeScript** project setup  
✅ **PrimeReact DataTable** with pagination  
✅ **Server-side data fetching** — API called on every page change  
✅ **Multi-row selection** using checkboxes  
✅ **Custom row selection dropdown** (select N rows)  
✅ **Persistent selections** across page navigation  

---

## 🧩 Tech Stack

| Tool | Purpose |
|------|----------|
| **React + TypeScript (Vite)** | Frontend framework & typing |
| **PrimeReact** | UI component library |
| **PrimeFlex** | Utility-first CSS framework |
| **PrimeIcons** | Icon pack for UI elements |
| **Fetch** | HTTP client for API calls |

---

## 🔗 API Reference

**Endpoint:**
```
https://api.artic.edu/api/v1/artworks?page=1
```

Each response includes:

```json
{
  "pagination": {
    "total": 130023,
    "limit": 12,
    "offset": 0,
    "total_pages": 10836,
    "current_page": 1,
    "next_url": "https://api.artic.edu/api/v1/artworks?page=2"
  },
  "data": [
    {
      "id": 1,
      "title": "Artwork Title",
      "place_of_origin": "France",
      "artist_display": "Artist Name",
      "inscriptions": "Sample inscription",
      "date_start": 1889,
      "date_end": 1890
    }
  ]
}
```

---

## 📁 Folder Structure

```
src/
│
├── components/
│   └── Loading.tsx
│
├── containers/
│   └── Table.tsx        # Main table logic and pagination
│
├── services/
│   └── ArtworkService.ts # Fetches data from API
│
├── types/
│   └── pagination.ts     # Type definitions for pagination
│
├── App.tsx
├── main.tsx
└── App.css
```

---

## ⚙️ Installation & Setup

### 1. Clone the repository
```bash
git clone https://github.com/code-soubhik/Grow-Organic-Internship-Assignment.git
cd Grow-Organic-Internship-Assignment
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run the app
```bash
npm run dev
```

The app will start at  
👉 **http://localhost:5173**

---

## 🧠 Key Assignment Requirements (All ✅)

- [x] Created using **Vite + TypeScript**
- [x] Uses **PrimeReact DataTable**
- [x] Implements **server-side pagination**
- [x] Allows **row selection & deselection**
- [x] **Selections persist across pages**
- [x] Custom **row selection dropdown**
- [x] No variable storing all rows (prevents memory issues)
- [x] Works correctly on revisiting pages

---

## 🧾 License
This project is for educational and assignment purposes only.
