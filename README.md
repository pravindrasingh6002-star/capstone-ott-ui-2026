# 🎬 OTT Platform UI (Netflix Clone)

A modern **OTT platform UI** built using React that simulates the core experience of a streaming service like Netflix.
Users can browse shows, search content, preview details in a modal, and navigate through a clean and responsive interface.

---

## 🚀 Features

* 👤 Profile selection screen
* 🏠 Home page with categorized content rows
* 🔍 Search with debounce (optimized API calls)
* 🎥 Modal preview (Netflix-style popup)
* 🔗 Redirect to official show website
* 🎨 Smooth animations & hover effects
* 📱 Responsive and clean UI

---

## 🛠 Tech Stack

* **Frontend:** React (Vite)
* **Styling:** Tailwind CSS
* **Routing:** React Router
* **State Management:** Redux Toolkit
* **API:** TVMaze API
* **Icons:** Lucide React

---

## 📂 Project Structure

```
src/
 ├── components/
 │     Navbar.jsx
 │     Banner.jsx
 │     MovieRow.jsx
 │     SearchBar.jsx
 │     Modal.jsx
 │     Footer.jsx
 │
 ├── pages/
 │     Home.jsx
 │     Profile.jsx
 │     Watch.jsx
 │
 ├── redux/
 │     store.js
 │     watchSlice.js
 │
 ├── services/
 │     api.js
 │
 ├── App.jsx
 ├── main.jsx
 ├── index.css
```

---

## ⚙️ Installation & Setup

1. Clone the repository

```
git clone https://github.com/your-username/ott-platform-ui.git
```

2. Navigate into the project

```
cd ott-platform-ui
```

3. Install dependencies

```
npm install
```

4. Run the development server

```
npm run dev
```

5. Open in browser

```
http://localhost:5173/
```

---

## 🌐 API Used

This project uses the **TVMaze API** to fetch shows dynamically.

* No API key required
* Provides show details, images, and links

Docs: https://www.tvmaze.com/api

---

## 🎯 Key Concepts Implemented

* React Hooks (`useState`, `useEffect`)
* Component-based architecture
* API integration using Axios
* Debouncing for performance optimization
* Modal UI for better UX
* Client-side routing

---

## 📦 Deployment

This project can be easily deployed using Vercel:

```
npm run build
vercel
```

---

## 📌 Future Improvements

* User authentication
* Real video streaming integration
* Watch history & recommendations
* Dark/light theme toggle

---

## 👨‍💻 Author

**Pravindra Singh**
B.Tech CSE (AI/ML)

---

## 📜 License

This project is for educational purposes only.
