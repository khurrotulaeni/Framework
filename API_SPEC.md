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
  "message": "Data tidak ditemukan"
}
```

### 3. Role API

Role digunakan untuk mengelompokkan hak akses pengguna dalam sistem.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/roles` | Membuat Role |
| GET | `/roles` | Mengambil semua Role |
| GET | `/roles/:id` | Mengambil Role berdasarkan ID |
| PATCH | `/roles/:id` | Mengubah Role |
| DELETE | `/roles/:id` | Menghapus Role |

**Contoh Request Create Role:**

```json
{
  "name": "admin",
  "description": "Administrator sistem"
}
```

### 4. Permission API

Permission digunakan untuk menentukan hak akses atau tindakan yang dapat dilakukan oleh suatu Role.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/permissions` | Membuat Permission |
| GET | `/permissions` | Mengambil semua Permission |
| GET | `/permissions/:id` | Mengambil Permission berdasarkan ID |
| PATCH | `/permissions/:id` | Mengubah Permission |
| DELETE | `/permissions/:id` | Menghapus Permission |

**Contoh Request Create Permission:**

```json
{
  "name": "manage_user",
  "description": "Mengelola data user"
}
```

### 5. Role and Permission Relationship API

Relasi Role dan Permission menggunakan tabel `role_permissions`.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/roles/:id/permissions` | Memberikan Permission kepada Role |
| GET | `/roles/:id/permissions` | Melihat Permission milik Role |
| DELETE | `/roles/:roleId/permissions/:permissionId` | Menghapus Permission dari Role |

**Contoh Request Assign Permission:**

```json
{
  "permissionId": "UUID_PERMISSION"
}
```

### 6. User and Role Relationship API

Relasi User dan Role menggunakan tabel `user_roles`.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/users/:id/roles` | Memberikan Role kepada User |
| GET | `/users/:id/roles` | Melihat Role milik User |
| DELETE | `/users/:userId/roles/:roleId` | Menghapus Role dari User |

**Contoh Request Assign Role:**

```json
{
  "roleId": "UUID_ROLE"
}
```

### 7. HTTP Status Code

| Status Code | Description |
|---|---|
| 200 | Request berhasil |
| 201 | Data berhasil dibuat |
| 400 | Bad Request |
| 404 | Data tidak ditemukan |
| 409 | Conflict |
| 500 | Internal Server Error |

### 8. API Testing

Pengujian API dilakukan menggunakan Postman.

Fitur yang telah diuji:

1. CRUD Roles.
2. CRUD Permissions.
3. Assign Permission to Role.
4. Get Role Permissions.
5. Remove Permission from Role.
6. Assign Role to User.
7. Get User Roles.
8. Remove Role from User.

Seluruh fitur telah berhasil diuji menggunakan Postman.

### 9. Kesimpulan

API Harkat Store menyediakan pengelolaan Role dan Permission menggunakan operasi CRUD serta pengaturan relasi antara User, Role, dan Permission.

Implementasi ini menerapkan konsep Role-Based Access Control (RBAC), yaitu mekanisme pengaturan hak akses pengguna berdasarkan Role yang dimiliki.

Dengan adanya fitur ini, pengelolaan hak akses dalam sistem menjadi lebih terstruktur dan terorganisasi.
