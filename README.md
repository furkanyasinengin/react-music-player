# Groove Box 🎵

Groove Box is a web-based music player application built to demonstrate advanced **React Design Patterns**, **State Management**, and **Asynchronous Data Handling**.

While it functions as a music player using the iTunes API, the primary engineering goal was to solve complex frontend challenges such as **Race Conditions**, **Stale Closures**, and **Media Synchronization** without relying on heavy third-party state libraries.

## 🚀 Features & Technical Highlights

### 1. Advanced Data Fetching (The "Race Condition" Solution)

- Implemented `AbortController` to cancel stale API requests.
- Prevents "Ghost Updates" where earlier requests overwrite the latest search results.
- Handles rapid user input (debounce/cancellation) natively.

### 2. Custom Audio Engine

- Bypassed the standard HTML5 `<audio>` tag UI to build a fully custom control interface.
- Managed audio lifecycle using `useRef` to prevent unnecessary re-renders while maintaining playback persistence across component updates.
- Real-time synchronization of **Current Time**, **Duration**, and **Volume** states.

### 3. Persistent Mini Player

- A "Spotify-style" persistent bottom player that remains active even when search results change.
- Features a calculated progress bar with "click-to-seek" functionality using DOM geometry (`getBoundingClientRect`).

### 4. Smart UI/UX Details

- **Dynamic Gradient Slider:** The volume slider dynamically calculates a linear-gradient background based on the current value.
- **Contextual Icons:** Volume icons change dynamically (Mute, Low, High) based on the state.
- **Memory Management:** cleanup functions in `useEffect` ensure no memory leaks occur when components unmount or search terms change.

## 🛠 Tech Stack

- **Core:** React 19, TypeScript, Vite
- **Styling:** Tailwind CSS (Custom animations & gradients)
- **Icons:** Lucide React
- **API:** iTunes Search API

## ⚠️ Disclaimer & Credits

This project is for **educational purposes only**.

- Music data, cover art, and preview clips are provided by the **iTunes Search API**.
- No copyright infringement is intended; the app only uses public 30-second preview clips provided by Apple.

---

_Developed to master React's useEffect lifecycle and asynchronous logic._
