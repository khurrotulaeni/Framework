# API SPECIFICATION
## Harkat Store — Role and Permission Management

### 1. Informasi API

| Keterangan | Detail |
|---|---|
| Project | Harkat Store |
| Backend Framework | NestJS |
| Programming Language | TypeScript |
| Database | PostgreSQL |
| ORM | TypeORM |
| Base URL | `http://localhost:3000` |
| Data Format | JSON |

### 2. Response Format

**Success Response**

```json
{
  "success": true,
  "message": "Data berhasil diambil",
  "statusCode": 200,
  "data": {}
}
```

**Error Response**

```json
{
  "statusCode": 404,
  "message": "Role tidak ditemukan"
}
```

### 3. Role API

Role digunakan untuk mengelompokkan hak akses pengguna dalam sistem.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/roles` | Membuat Role baru |
| GET | `/roles` | Mengambil semua Role |
| GET | `/roles/:id` | Mengambil Role berdasarkan ID |
| PATCH | `/roles/:id` | Mengubah data Role |
| DELETE | `/roles/:id` | Menghapus Role |

#### 3.1 Create Role

**Endpoint:** `POST /roles`

Request Body:

```json
{
  "name": "admin",
  "description": "Administrator sistem"
}
```

#### 3.2 Get All Roles

**Endpoint:** `GET /roles`

Mengambil seluruh data Role yang tersedia.

#### 3.3 Get Role By ID

**Endpoint:** `GET /roles/:id`

Mengambil detail Role berdasarkan UUID.

#### 3.4 Update Role

**Endpoint:** `PATCH /roles/:id`

Request Body:

```json
{
  "name": "superadmin",
  "description": "Administrator utama"
}
```

#### 3.5 Delete Role

**Endpoint:** `DELETE /roles/:id`

Menghapus Role berdasarkan UUID.

### 4. Permission API

Permission digunakan untuk menentukan hak akses atau tindakan yang dapat dilakukan oleh suatu Role.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/permissions` | Membuat Permission baru |
| GET | `/permissions` | Mengambil semua Permission |
| GET | `/permissions/:id` | Mengambil Permission berdasarkan ID |
| PATCH | `/permissions/:id` | Mengubah data Permission |
| DELETE | `/permissions/:id` | Menghapus Permission |

#### 4.1 Create Permission

**Endpoint:** `POST /permissions`

Request Body:

```json
{
  "name": "manage_user",
  "description": "Mengelola data user"
}
```

#### 4.2 Get All Permissions

**Endpoint:** `GET /permissions`

Mengambil seluruh data Permission.

#### 4.3 Get Permission By ID

**Endpoint:** `GET /permissions/:id`

Mengambil detail Permission berdasarkan UUID.

#### 4.4 Update Permission

**Endpoint:** `PATCH /permissions/:id`

Request Body:

```json
{
  "name": "create_user",
  "description": "Membuat data user"
}
```

#### 4.5 Delete Permission

**Endpoint:** `DELETE /permissions/:id`

Menghapus Permission berdasarkan UUID.

### 5. Role and Permission Relationship API

Relasi Role dan Permission menggunakan tabel perantara `role_permissions`.

Satu Role dapat memiliki beberapa Permission, dan satu Permission dapat diberikan kepada beberapa Role.

#### 5.1 Assign Permission to Role

**Endpoint:** `POST /roles/:id/permissions`

Memberikan Permission kepada Role tertentu.

Request Body:

```json
{
  "permissionId": "31bcdfd3-3d55-488d-b6ff-64671b1e42e7"
}
```

Contoh Response:

```json
{
  "success": true,
  "message": "Data berhasil diambil",
  "statusCode": 201,
  "data": {
    "id": "d6116b2a-6e5c-4f04-a473-8ae3d6ce2bc7",
    "roleId": "53f62416-ab11-456b-8cab-c9f1f361832d",
    "permissionId": "31bcdfd3-3d55-488d-b6ff-64671b1e42e7"
  }
}
```

#### 5.2 Get Role Permissions

**Endpoint:** `GET /roles/:id/permissions`

Menampilkan seluruh Permission yang dimiliki oleh suatu Role.

Contoh Response:

```json
{
  "success": true,
  "message": "Data berhasil diambil",
  "statusCode": 200,
  "data": [
    {
      "id": "d6116b2a-6e5c-4f04-a473-8ae3d6ce2bc7",
      "roleId": "53f62416-ab11-456b-8cab-c9f1f361832d",
      "permissionId": "31bcdfd3-3d55-488d-b6ff-64671b1e42e7",
      "permission": {
        "id": "31bcdfd3-3d55-488d-b6ff-64671b1e42e7",
        "name": "manage_user",
        "description": "Mengelola data user",
        "isActive": true
      }
    }
  ]
}
```

#### 5.3 Remove Permission from Role

**Endpoint:** `DELETE /roles/:roleId/permissions/:permissionId`

Menghapus hubungan Permission dari Role tanpa menghapus data Role maupun Permission.

Contoh Response:

```json
{
  "success": true,
  "message": "Data berhasil diambil",
  "statusCode": 200,
  "data": {
    "message": "Permission berhasil dilepas dari role"
  }
}
```

### 6. HTTP Status Code

| Status Code | Description |
|---|---|
| 200 | Request berhasil |
| 201 | Data berhasil dibuat |
| 400 | Bad Request |
| 404 | Data tidak ditemukan |
| 409 | Conflict |
| 500 | Internal Server Error |

### 7. API Testing

Pengujian API dilakukan menggunakan Postman.

Fitur yang telah diuji:

- Create, Read, Update, Delete Role.
- Create, Read, Update, Delete Permission.
- Assign Permission to Role.
- Get Role Permissions.
- Remove Permission from Role.

Seluruh fitur relasi Role dan Permission telah berhasil diuji melalui Postman.

### 8. Kesimpulan

API Harkat Store menyediakan pengelolaan Role dan Permission menggunakan operasi CRUD serta pengaturan relasi melalui tabel `role_permissions`.

Implementasi ini menerapkan konsep Role-Based Access Control (RBAC), yaitu mekanisme pengaturan hak akses berdasarkan Role yang dimiliki pengguna.

Dengan adanya pengelolaan Role dan Permission, sistem dapat mengatur pembagian hak akses secara lebih terstruktur dan terorganisasi.
