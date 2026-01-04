# Praktikum 9 – API Integration (Modular Architecture)

## Mata Kuliah
Web Service Engineering

## Deskripsi
Praktikum ini bertujuan untuk membangun **Web Service berbasis Express.js** dengan arsitektur **modular** yang mengintegrasikan **API eksternal**, yaitu:

- 🌍 REST Countries API  
- 🌦️ OpenWeatherMap API  

Aplikasi dirancang dengan pendekatan clean architecture dan menerapkan:
- Modular Controller – Service – Route
- HTTP Client abstraction
- In-memory caching
- Global error handling
- Environment variable
- Dokumentasi API menggunakan OpenAPI (Swagger)

---

## Teknologi yang Digunakan
- Node.js
- Express.js
- Axios
- dotenv
- Morgan
- Swagger UI
- REST Countries API
- OpenWeatherMap API

---

## Struktur Folder
```
.
├── app.js
├── .env
├── package.json
└── src
    ├── controllers
    │   ├── countries.controller.js
    │   └── weather.controller.js
    ├── services
    │   ├── countries.service.js
    │   └── weather.service.js
    ├── routes
    │   ├── countries.routes.js
    │   └── weather.routes.js
    ├── utils
    │   ├── httpClient.js
    │   └── cache.js
    ├── middleware
    │   ├── notfound.middleware.js
    │   └── error.middleware.js
    └── docs
        └── openapi.js
```

---

## Instalasi & Menjalankan Aplikasi

### 1. Clone Repository
```bash
git clone https://github.com/username/praktikum-9-wse.git
cd praktikum-9-wse
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Konfigurasi Environment
Buat file `.env`:
```env
PORT=3000
OWM_API_KEY=YOUR_OPENWEATHERMAP_API_KEY
```

### 4. Jalankan Server
```bash
npm start
```

Server berjalan di:
```
http://localhost:3000
```

---

## Endpoint API

### 🌍 Countries API

#### Ambil Semua Negara
```
GET /api/countries
```

#### Ambil Negara Berdasarkan Region
```
GET /api/countries/region/{region}
```
Contoh:
```
/api/countries/region/asia
```

#### Cari Negara Berdasarkan Nama
```
GET /api/countries/name/{name}
```
Contoh:
```
/api/countries/name/indonesia
```

---

### 🌦️ Weather API

#### Ambil Cuaca Berdasarkan Kota
```
GET /api/weather?city=Jakarta
```

Jika parameter `city` tidak diisi, maka sistem menggunakan kota default:
```
Palangkaraya
```

---

## Dokumentasi API (Swagger)
Dokumentasi API dapat diakses melalui:
```
http://localhost:3000/docs
```

---

## Mekanisme Cache
- Menggunakan **in-memory cache**
- Cache diterapkan pada:
  - Data negara
  - Data cuaca
- TTL data cuaca: **5 menit**

Tujuan cache:
- Mengurangi request ke API eksternal
- Meningkatkan performa aplikasi

---

## Error Handling
Aplikasi memiliki:
- Global error handler
- Validasi parameter request
- Penanganan error dari API eksternal
- Response error berbentuk JSON

Contoh response error:
```json
{
  "message": "City query parameter is required"
}
```

---

## Pengujian (Postman)
Pengujian dilakukan menggunakan Postman untuk:
- Endpoint countries
- Endpoint weather
- Error handling
- Dokumentasi Swagger

Screenshot yang dikumpulkan:
1. Request sukses `/api/countries`
2. Request sukses `/api/weather?city=Jakarta`
3. Tampilan Swagger UI

---

## Kesimpulan
Praktikum ini berhasil membangun Web Service modular yang:
- Mengintegrasikan API eksternal
- Menggunakan cache untuk efisiensi
- Menerapkan error handling global
- Memiliki dokumentasi API yang jelas

Praktikum ini memperkuat pemahaman tentang:
- API Integration
- Service Layer Architecture
- Caching Strategy
- Best Practice Backend Development

---

## Author
**Ruqayah**  
Program Studi Teknologi Informasi  
UIN Antasari Banjarmasin
