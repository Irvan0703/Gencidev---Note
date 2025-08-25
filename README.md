# 📒 Notes REST API (Express + TypeScript + Prisma)

## 📌 Deskripsi
Proyek ini adalah REST API sederhana untuk manajemen **Notes** dengan fitur:
- CRUD Notes (Create, Read, Update, Delete).
- Autentikasi JWT (Register & Login).
- Database PostgreSQL dengan Prisma ORM.
- Dokumentasi API menggunakan **Postman Collection**.

---

## 🚀 Instalasi

### 1. Clone Repository
```bash
git clone https://github.com/username/express-ts-notes.git
cd express-ts-notes
````

### 2. Install Dependencies

```bash
npm install
```

### 3. Setup Environment

Buat file `.env` di root project:

```
DATABASE_URL="postgresql://user:password@localhost:5432/notesdb"
JWT_SECRET="supersecretkey"
PORT=3000
```

### 4. Migrasi Database

```bash
npx prisma migrate dev --name init
```

### 5. Jalankan Server

```bash
npx ts-node-dev src/app.ts
```

Server berjalan di:
👉 `http://localhost:3000`

---

## 🔑 Autentikasi

Gunakan header berikut untuk semua request yang membutuhkan login:

```
Authorization: Bearer <token>
```

Token bisa didapat dari endpoint **Login**.

---

## 📚 Dokumentasi API

Dokumentasi API tersedia dalam bentuk **Postman Collection** (`Notes API.postman_collection.json`) yang bisa langsung diimport ke Postman.

Cara pakai:

1. Buka Postman → Import → pilih file `Notes API.postman_collection.json`.
2. Jalankan request **Register** untuk membuat user baru.
3. Jalankan request **Login** → dapatkan `token`.

---

## 📂 Endpoint Utama

### 🔐 Auth

* **POST /api/auth/register** → Registrasi user baru.
  Body:

  ```json
  {
    "email": "user@example.com",
    "password": "123456"
  }
  ```

* **POST /api/auth/login** → Login user (mengembalikan JWT).
  Body:

  ```json
  {
    "email": "user@example.com",
    "password": "123456"
  }
  ```

---

### 📝 Notes

> Semua endpoint Notes membutuhkan header:
>
> ```
> Authorization: Bearer <token>
> ```

* **GET /api/notes** → Ambil semua notes user.

* **GET /api/notes/\:id** → Ambil detail note berdasarkan ID.

* **POST /api/notes** → Buat note baru.
  Body:

  ```json
  {
    "title": "Catatan Baru",
    "content": "Isi catatan..."
  }
  ```

* **PUT /api/notes/\:id** → Update note.
  Body:

  ```json
  {
    "title": "Judul Update",
    "content": "Isi catatan sudah diupdate."
  }
  ```

* **DELETE /api/notes/\:id** → Hapus note.

---

## 🛠 Tech Stack

* **Express.js** + **TypeScript**
* **Prisma** + **PostgreSQL**
* **JWT Authentication**
* **Postman Collection**

---

## 👨‍💻 Developer Notes

* Pastikan sudah menjalankan PostgreSQL di lokal.
* Untuk testing API gunakan **Postman Collection** yang sudah disediakan.

```
