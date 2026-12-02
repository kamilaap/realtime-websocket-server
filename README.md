# GOORBOOK — Sports Venue Booking System

**Tugas Besar Pemrograman Berorientasi Objek (PBO)**

## Identitas Kelompok

- **Program Studi:** D3 Teknik Informatika
- **Kelas:** D3 TI 2C
- **Institusi:** Politeknik Negeri Indramayu

### Anggota Kelompok
1. Rheihanne Alena
2. Kamila Putri Herlambang
3. All Hartawan

---

## Deskripsi Proyek

GOORBOOK merupakan aplikasi pemesanan lapangan olahraga berbasis desktop yang dikembangkan menggunakan konsep Object-Oriented Programming (OOP) dengan pendekatan 3-Tier Architecture Pattern.

Aplikasi ini dirancang untuk membantu proses pengelolaan data lapangan, pemesanan jadwal, dan transaksi secara terstruktur melalui pemisahan client-tier, application-tier, dan data-tier.

## 3-Tier Architecture Pattern

### 1. Client-Tier (Java Swing)

Repository: https://github.com/kamilaap/client-tier-swing/

- **Presentation Layer (MVC Pattern)**
  - model
  - view
  - controller
  - worker (background thread)
  - api

### 2. Application-Tier (PHP Native)

Repository: https://github.com/kamilaap/application-tier-php

- **Business Logic Layer (Service Layer Pattern)**
  - services
  - core/App
  - core/Controller
  - controllers

- **Data Access Layer (DAO Pattern)**
  - core/Model
  - models
  - config

### 3. Data-Tier (DBMS MySQL)

Repository: https://github.com/kamilaap/data-tier-mysql

- **Data Source Layer**
  - Database Engine
  - Database Schema
  - Tables
  - Relationships

---

## Teknologi yang Digunakan

- Java Swing
- PHP Native
- MySQL
- JDBC
- REST API
- WebSocket

## Design Pattern

1. MVC (Model-View-Controller)
2. Service Layer Pattern
3. DAO (Data Access Object) Pattern
4. 3-Tier Architecture Pattern

## Fitur Utama

- Pengelolaan data lapangan olahraga.
- Pengelolaan jadwal dan ketersediaan lapangan.
- Pemesanan lapangan olahraga.
- Pengelolaan transaksi pemesanan.
- Pengelolaan data pengguna.
- Komunikasi dan pembaruan data secara real-time menggunakan WebSocket.

---

## Referensi

Pengembangan arsitektur sistem mengacu pada repository berikut:

1. Client-Tier: https://github.com/fachrulpbm/client-tier-swing
2. Application-Tier: https://github.com/fachrulpbm/application-tier-php
3. Data-Tier: https://github.com/fachrulpbm/data-tier-mysql

---

**Mata Kuliah:** Pemrograman Berorientasi Objek (PBO)  
**Program Studi:** D3 Teknik Informatika  
**Politeknik Negeri Indramayu**
