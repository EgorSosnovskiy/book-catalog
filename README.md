# 📚 The Library

## Task

[View the task description](https://drive.google.com/file/d/1RBRcuH-_oAvtjem5Xs0c4NXZ8I38aYyH/view)

### Description

A simple web application for searching books and managing favorites using the Open Library API.

---

## How to run the app

### 1. Install dependencies

```bash
npm install
```

### 2. Run in development mode

```bash
npm run dev
```

### 3. Build the project

```bash
npm run build
```

### 4. Preview production build

```bash
npm run preview
```

---

## Project Structure

```
book-catalog/
├── public/         # Static files (icons, favicon)
├── src/
│   ├── api/        # API logic (Open Library requests)
│   ├── components/ # UI templates and rendering logic
│   ├── utils/      # Helper functions (debounce, storage)
│   ├── style.css   # Global styles
│   └── main.js     # Application entry point
├── dist/           # Production build output
├── index.html      # Main HTML file
├── vite.config.js  # Vite configuration
```

---

## Notes

- The application uses the Open Library API to fetch book data.
- Favorites are persisted in localStorage.
- The app supports both light and dark themes.
- The production build is optimized into a single JavaScript file with a separate assets folder.
