
# FakeStoreApi Shop

**یک فروشگاه آنلاین حرفه‌ای، مدرن و ریسپانسیو با React + Vite**

![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.4-7C4DFF?logo=vite&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwind-css&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-9.0-000000?logo=framer&logoColor=white)

---

**A modern, responsive e-commerce platform built with React + Vite**

---

## Features | ویژگی‌ها

| Feature | توضیح |
|--------|-------|
| **React 18 + Vite 5** | Fast HMR & optimized builds |
| **Tailwind CSS v3.4** | Utility-first styling |
| **Framer Motion** | Smooth, interactive animations |
| **Zustand** | Lightweight state management |
| **React Hook Form + Yup** | Robust form validation |
| **React Hot Toast** | Elegant notifications |
| **Dark / Light Mode** | Full theme support |
| **Admin Panel** | Complete CRUD operations |
| **FakeStore API** | Real product data |

---

## پروژه در یک نگاه | Project Overview

```bash
src/
├── components/     # Reusable UI components
├── features/          # Route-based pages (Home, Product, Admin, etc.)
├── hooks/          # Custom React hooks
├── stores/         # Zustand stores (Theme, Cart, Auth)
├── assets/         # Images, icons
└── App.jsx         # Main layout & routing
```

---

## شروع سریع | Quick Start

### پیش‌نیازها | Prerequisites
- Node.js ≥ 18
- npm یا pnpm یا yarn

### نصب | Installation

```bash
git clone https://github.com/amirhosseiinbashiri/fakestoreapishop.git
cd fakestore-pro
npm install
```

### اجرا | Development

```bash
npm run dev
```

> برنامه در `http://localhost:5173` اجرا می‌شود

---

## ساخت برای تولید | Build for Production

```bash
npm run build
```

> خروجی در پوشه `dist` قرار می‌گیرد

---

## پیش‌نمایش | Preview

```bash
npm run preview
```

---

## فناوری‌ها | Tech Stack

| لایه | تکنولوژی |
|------|----------|
| **Frontend** | React 18, Vite 5 |
| **Styling** | Tailwind CSS, Headless UI |
| **Animations** | Framer Motion |
| **State** | Zustand |
| **Forms** | React Hook Form + Yup |
| **Routing** | React Router DOM v6 |
| **API** | FakeStore API |
| **Notifications** | React Hot Toast |

---

## ساختار صفحات | Pages

| مسیر | صفحه |
|------|------|
| `/` | صفحه اصلی |
| `/product/:id` | صفحه تک محصول |
| `/category/:name` | صفحه دسته‌بندی |
| `/cart` | سبد خرید |
| `/wishlist` | لیست علاقه‌مندی |
| `/login` | ورود |
| `/pannel` | پنل ادمین |
| `/about` | درباره پروژه|

---

## پنل ادمین | Admin Panel

- ایجاد، ویرایش، حذف محصولات
- مدیریت کامل محصولات
- تم دارک/لایت
- دسترسی محافظت‌شده با `useAuthGuard`

> ورود با `username: johnd` و `password: m38rmF$`

---

## توسعه‌دهندگان | Contributors


[![AmirhosseinBashiri](https://avatars.githubusercontent.com/u/12345678?v=4&s=100)](https://github.com/amirhosseiinbashiri)  
**Amirhosssein Bashiri Dev**  
Full-Stack Developer

</div>

---

## لایسنس | License

```
MIT License © 2025
```

---

**ساخته شده با عشق و کد تمیز ❤️**
