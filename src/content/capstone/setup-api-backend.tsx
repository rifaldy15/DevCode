import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function SetupApiBackend() {
  return (
    <>
      <h1>Setup REST API Backend (Laravel)</h1>
      <p>
        Saatnya membangun mesin backend TokoKu! Di bab ini kita akan membuat
        Laravel API lengkap dengan <strong>Authentication (Sanctum)</strong>,{" "}
        <strong>CRUD Produk dengan validasi</strong>, dan{" "}
        <strong>endpoint Order</strong> — semuanya mengembalikan respons JSON
        yang siap dikonsumsi frontend React/Next.js.
      </p>

      <h2>1. Inisialisasi Project Laravel</h2>
      <p>
        Langkah pertama: buat project Laravel baru, install Sanctum untuk
        autentikasi, dan generate semua Model beserta migration-nya:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="bash"
        initialCode={`# Buat project Laravel baru
composer create-project laravel/laravel tokoku-api
cd tokoku-api

# Install Sanctum untuk autentikasi API
php artisan install:api

# Setup database di .env
# DB_DATABASE=tokoku
# DB_USERNAME=root
# DB_PASSWORD=

# Buat migration dan model sekaligus
php artisan make:model Produk -mrc
php artisan make:model Kategori -m
php artisan make:model Order -mrc
php artisan make:model OrderItem -m

# Jalankan migration
php artisan migrate`}
      />

      <h2>2. Authentication API (Register &amp; Login)</h2>
      <p>
        Berikut controller lengkap untuk autentikasi. Sanctum membuat pengaturan
        token API menjadi sangat sederhana — cukup panggil
        <code>createToken()</code> setelah validasi berhasil:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="php"
        initialCode={`<?php
// File: app/Http/Controllers/Api/AuthController.php
namespace App\\Http\\Controllers\\Api;

use App\\Http\\Controllers\\Controller;
use App\\Models\\User;
use Illuminate\\Http\\Request;
use Illuminate\\Support\\Facades\\Hash;
use Illuminate\\Validation\\ValidationException;

class AuthController extends Controller
{
    // POST /api/register
    public function register(Request $request)
    {
        $validated = $request->validate([
            'nama'     => 'required|string|max:100',
            'email'    => 'required|email|unique:users',
            'password' => 'required|min:6|confirmed', // butuh password_confirmation
        ]);

        $user = User::create([
            'name'     => $validated['nama'],
            'email'    => $validated['email'],
            'password' => Hash::make($validated['password']),
        ]);

        $token = $user->createToken('auth-token')->plainTextToken;

        return response()->json([
            'user'  => $user,
            'token' => $token,
        ], 201);
    }

    // POST /api/login
    public function login(Request $request)
    {
        $request->validate([
            'email'    => 'required|email',
            'password' => 'required',
        ]);

        $user = User::where('email', $request->email)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            throw ValidationException::withMessages([
                'email' => ['Email atau password salah.'],
            ]);
        }

        $token = $user->createToken('auth-token')->plainTextToken;

        return response()->json([
            'user'  => $user,
            'token' => $token,
        ]);
    }

    // POST /api/logout
    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();
        return response()->json(['message' => 'Berhasil logout']);
    }

    // GET /api/user
    public function user(Request $request)
    {
        return response()->json($request->user());
    }
}`}
      />

      <h2>3. CRUD Produk API</h2>
      <p>
        Controller produk menangani endpoint public (daftar & detail) dan
        endpoint admin (tambah, update, hapus). Perhatikan penggunaan Eloquent,
        pagination, dan search filter:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="php"
        initialCode={`<?php
// File: app/Http/Controllers/Api/ProdukController.php
namespace App\\Http\\Controllers\\Api;

use App\\Http\\Controllers\\Controller;
use App\\Models\\Produk;
use Illuminate\\Http\\Request;

class ProdukController extends Controller
{
    // GET /api/produk — Daftar produk (public, pagination + search)
    public function index(Request $request)
    {
        $query = Produk::with('kategori'); // Eager load kategori

        // Pencarian
        if ($request->has('search')) {
            $query->where('nama', 'like', "%{$request->search}%");
        }

        // Filter kategori
        if ($request->has('kategori_id')) {
            $query->where('kategori_id', $request->kategori_id);
        }

        $produk = $query->orderBy('created_at', 'desc')
                        ->paginate(12); // 12 per halaman

        return response()->json($produk);
    }

    // GET /api/produk/{slug} — Detail produk
    public function show(string $slug)
    {
        $produk = Produk::with('kategori')
                        ->where('slug', $slug)
                        ->firstOrFail();
        return response()->json($produk);
    }

    // POST /api/admin/produk — Tambah produk (admin only)
    public function store(Request $request)
    {
        $validated = $request->validate([
            'nama'        => 'required|string|max:255',
            'deskripsi'   => 'nullable|string',
            'harga'       => 'required|integer|min:0',
            'stok'        => 'required|integer|min:0',
            'kategori_id' => 'nullable|exists:kategori,id',
        ]);

        $validated['slug'] = \\Str::slug($validated['nama']);
        $produk = Produk::create($validated);

        return response()->json($produk, 201);
    }

    // PUT /api/admin/produk/{id} — Update produk
    public function update(Request $request, Produk $produk)
    {
        $validated = $request->validate([
            'nama'  => 'sometimes|string|max:255',
            'harga' => 'sometimes|integer|min:0',
            'stok'  => 'sometimes|integer|min:0',
        ]);

        $produk->update($validated);
        return response()->json($produk);
    }

    // DELETE /api/admin/produk/{id}
    public function destroy(Produk $produk)
    {
        $produk->delete();
        return response()->json(['message' => 'Produk berhasil dihapus']);
    }
}`}
      />

      <h2>4. Routes API</h2>
      <p>
        Semua route didefinisikan di <code>routes/api.php</code>. Perhatikan
        pemisahan antara route public, protected (butuh login), dan admin-only:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="php"
        initialCode={`<?php
// File: routes/api.php
use App\\Http\\Controllers\\Api\\AuthController;
use App\\Http\\Controllers\\Api\\ProdukController;
use App\\Http\\Controllers\\Api\\OrderController;

// AUTH (Public)
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// PRODUK (Public)
Route::get('/produk', [ProdukController::class, 'index']);
Route::get('/produk/{slug}', [ProdukController::class, 'show']);
Route::get('/kategori', [KategoriController::class, 'index']);

// PROTECTED ROUTES (Butuh token!)
Route::middleware('auth:sanctum')->group(function () {
    // User
    Route::get('/user', [AuthController::class, 'user']);
    Route::post('/logout', [AuthController::class, 'logout']);

    // Orders
    Route::get('/orders', [OrderController::class, 'index']);
    Route::post('/orders', [OrderController::class, 'store']);
    Route::get('/orders/{id}', [OrderController::class, 'show']);

    // Admin Only
    Route::middleware('admin')->group(function () {
        Route::post('/admin/produk', [ProdukController::class, 'store']);
        Route::put('/admin/produk/{produk}', [ProdukController::class, 'update']);
        Route::delete('/admin/produk/{produk}', [ProdukController::class, 'destroy']);
    });
});`}
      />

      <h2>5. Testing API dengan Postman/curl</h2>
      <p>
        Sebelum melanjutkan ke frontend, pastikan semua endpoint berjalan benar.
        Berikut cara menguji API menggunakan curl di terminal:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="bash"
        initialCode={`# 1. Register user baru
curl -X POST http://localhost:8000/api/register \\
  -H "Content-Type: application/json" \\
  -d '{"nama":"Budi","email":"budi@mail.com","password":"rahasia123","password_confirmation":"rahasia123"}'

# Response: { "user": {...}, "token": "1|abc123..." }

# 2. Login
curl -X POST http://localhost:8000/api/login \\
  -H "Content-Type: application/json" \\
  -d '{"email":"budi@mail.com","password":"rahasia123"}'

# 3. Akses endpoint protected (sertakan token!)
curl http://localhost:8000/api/user \\
  -H "Authorization: Bearer 1|abc123..."

# 4. Ambil daftar produk (public, tanpa token)
curl http://localhost:8000/api/produk?search=laptop&page=1`}
      />

      <InfoBox type="tip" title="CORS: Musuh Utama Fullstack!">
        Saat frontend (localhost:3000) memanggil backend (localhost:8000),
        browser akan memblokir request karena <strong>CORS</strong>. Solusi:
        konfigurasi <code>config/cors.php</code> di Laravel dan tambahkan{" "}
        <code>localhost:3000</code> ke daftar <code>allowed_origins</code>, atau
        gunakan <code>{`'*'`}</code> saat development.
      </InfoBox>
    </>
  );
}
