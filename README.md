# DummyJSON User Authentication & Profile App

A React web application that authenticates users via POST request to `https://dummyjson.com/auth/login`, saves `token` and `id` in `localStorage`, and fetches complete user profile information using `useEffect` from `https://dummyjson.com/users/${id}` for AccioJob project evaluation.

## 🔗 Submission Links
- **GitHub Repository**: [https://github.com/ARAVINTH0022/dummyjson-auth-profile-app](https://github.com/ARAVINTH0022/dummyjson-auth-profile-app)
- **Live Deployed App**: [https://aravinth0022.github.io/dummyjson-auth-profile-app/](https://aravinth0022.github.io/dummyjson-auth-profile-app/)

## ✨ Key Features & Requirements Covered
1. **Login UI (Part 1 & 3)**: Input fields for username and password with POST request to `https://dummyjson.com/auth/login`. Handles invalid credentials and displays red error messages.
2. **Local Storage Authentication (Part 3 & 4)**: Saves `token` and `id` in `localStorage` upon 200 OK authentication response.
3. **Profile Page UI & `useEffect` Fetching (Part 2 & 4)**:
   - Profile page component uses `useEffect` to send a GET request to `https://dummyjson.com/users/${id}` only ONCE on mount (`[]` dependency array).
   - Saves returned user object in `useState` state variable.
   - Displays all user details: Full Name, Avatar Image, Email, Phone, Birth Date, Age, Gender, Address, Company, Education, IP/MAC address.
4. **Logout Functionality**: Clears `token` and `id` from `localStorage` and redirects back to Login view.
