'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ShoppingBag,
  ArrowLeft,
  Copy,
  Check,
  CheckCircle2,
  Terminal,
  Database,
  Code2,
  Layers,
  Award,
  Search,
  ShoppingCart,
  ShieldCheck,
  AlertTriangle,
  ClipboardCheck,
  Sparkles,
  FileCheck,
} from 'lucide-react';

const CHECKLIST_ITEMS = [
  { id: 'setup', label: 'Created a fresh Laravel 11 project (laravel-ecommerce) and configured .env (SQLite or MySQL)' },
  { id: 'migrations', label: 'Built categories & products migrations with foreignId()->constrained()->cascadeOnDelete()' },
  { id: 'models', label: 'Defined Category (hasMany) and Product (belongsTo) Eloquent Models with $fillable & casts()' },
  { id: 'seeder100', label: 'Seeded AT LEAST 100 realistic products into the database and verified Product::count() >= 100 in Tinker' },
  { id: 'catalog', label: 'Implemented Storefront Catalog with pagination (paginate(12)), search, category filter, and price sort' },
  { id: 'detail', label: 'Built Product Detail page (/products/{slug}) with related items and Add-to-Cart action' },
  { id: 'cart', label: 'Implemented Session Shopping Cart (add, increment/decrement qty, remove, live total)' },
  { id: 'crud', label: 'Built Admin Product CRUD (/admin/products) with @csrf, validation, and flash messages' },
  { id: 'submit', label: 'Pushed complete repository to GitHub with screenshots of Tinker count >= 100 and storefront UI' },
];

export default function LaravelEcommerceExamPage() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [dbTab, setDbTab] = useState<'sqlite' | 'mysql'>('sqlite');
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const copyCode = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const toggleCheck = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const completedCount = CHECKLIST_ITEMS.filter((item) => checked[item.id]).length;
  const progressPct = Math.round((completedCount / CHECKLIST_ITEMS.length) * 100);

  const CodeBlock = ({ id, title, code }: { id: string; title: string; code: string }) => (
    <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950 text-slate-100 shadow-sm">
      <div className="px-4 py-2 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-2">
        <span className="text-[11px] font-mono font-bold text-slate-300 flex items-center gap-1.5">
          <Terminal className="w-3.5 h-3.5 text-rose-400" />
          {title}
        </span>
        <button
          type="button"
          onClick={() => copyCode(code, id)}
          className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 transition"
        >
          {copiedKey === id ? (
            <>
              <Check className="w-3 h-3 text-emerald-400" />
              <span className="text-emerald-300">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="p-4 text-xs font-mono leading-relaxed overflow-x-auto text-slate-200">
        <code>{code}</code>
      </pre>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-700 font-sans pb-24 antialiased selection:bg-rose-500 selection:text-white">
      {/* Sticky Top Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 sm:px-6 py-3.5 shadow-sm">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-rose-600 text-white flex items-center justify-center shadow-sm">
              <ShoppingBag className="w-4 h-4" />
            </span>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-sm text-slate-900 tracking-tight">
                Web Dev 3: Practical Exam
              </span>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200">
                Laravel 11 E-Commerce • 100+ Items
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/laravel/eloquent"
              className="text-xs font-semibold text-slate-600 hover:text-slate-900 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 transition hidden sm:inline-flex items-center gap-1.5"
            >
              <Database className="w-3.5 h-3.5 text-rose-500" />
              <span>Eloquent Manual</span>
            </Link>
            <Link
              href="/courses/laravel-framework"
              className="text-xs font-semibold text-slate-600 hover:text-slate-900 px-3.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 transition inline-flex items-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Course Hub</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-10 space-y-10">
        {/* Hero Banner */}
        <header className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-rose-950 text-white p-6 sm:p-8 shadow-xl border border-slate-800 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-mono font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30">
              IT-WD3 • Graded Practical Examination
            </span>
            <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
              Minimum 100 Database Products Required
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            Build a Full-Stack Laravel 11 E-Commerce Storefront with 100+ Database Items
          </h1>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
            In this practical examination, you will architect, seed, and launch a working <strong>E-Commerce Web Application</strong> in <strong>Laravel 11</strong>. Your database must store and serve <strong>at least 100 realistic product items</strong> across multiple categories with Eloquent pagination, search, category filtering, a shopping cart, and an Admin CRUD dashboard.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="rounded-xl bg-white/5 border border-white/10 p-3">
              <div className="text-[10px] font-bold uppercase text-slate-400">Database Scale</div>
              <div className="text-lg font-extrabold text-rose-300 font-mono">100+ Items</div>
              <div className="text-[11px] text-slate-400">Products + Categories</div>
            </div>
            <div className="rounded-xl bg-white/5 border border-white/10 p-3">
              <div className="text-[10px] font-bold uppercase text-slate-400">Framework</div>
              <div className="text-lg font-extrabold text-sky-300 font-mono">Laravel 11</div>
              <div className="text-[11px] text-slate-400">PHP 8.2+ &amp; Blade</div>
            </div>
            <div className="rounded-xl bg-white/5 border border-white/10 p-3">
              <div className="text-[10px] font-bold uppercase text-slate-400">Total Points</div>
              <div className="text-lg font-extrabold text-emerald-300 font-mono">100 Pts</div>
              <div className="text-[11px] text-slate-400">Rubric Graded</div>
            </div>
            <div className="rounded-xl bg-white/5 border border-white/10 p-3">
              <div className="text-[10px] font-bold uppercase text-slate-400">Key Proof</div>
              <div className="text-lg font-extrabold text-amber-300 font-mono">Tinker &ge; 100</div>
              <div className="text-[11px] text-slate-400">Product::count()</div>
            </div>
          </div>
        </header>

        {/* Core Requirements Grid */}
        <section className="space-y-4">
          <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-rose-600" />
            <span>Mandatory Exam Requirements</span>
          </h2>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-2">
              <div className="flex items-center gap-2 text-rose-600 font-bold text-sm">
                <Database className="w-4 h-4" />
                <span>1. Relational Schema &amp; 100+ Seeded Items</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Create normalized <code className="font-mono bg-slate-100 px-1 rounded">categories</code> (at least 8–10 categories) and <code className="font-mono bg-slate-100 px-1 rounded">products</code> tables linked via <code className="font-mono bg-slate-100 px-1 rounded">category_id</code>. Populate <strong>at least 100 distinct products</strong> using Laravel Factories &amp; Seeders (no hardcoded arrays inside Blade!).
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-2">
              <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm">
                <Search className="w-4 h-4" />
                <span>2. Search, Category Filter, Sort &amp; Pagination</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Rendering 100+ items on a single page slows down browsers. You must paginate with <code className="font-mono bg-slate-100 px-1 rounded">-&gt;paginate(12)-&gt;withQueryString()</code> and support live keyword search, category filtering, and price sorting (Low–High, High–Low, Latest).
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-2">
              <div className="flex items-center gap-2 text-emerald-600 font-bold text-sm">
                <ShoppingCart className="w-4 h-4" />
                <span>3. Product Details &amp; Session Shopping Cart</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Each product card links to <code className="font-mono bg-slate-100 px-1 rounded">/products/{'{slug}'}</code> showing SKU, stock count, description, and related products. Users can Add to Cart, adjust quantity, remove items, and view live subtotals and grand totals.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-2">
              <div className="flex items-center gap-2 text-amber-600 font-bold text-sm">
                <ShieldCheck className="w-4 h-4" />
                <span>4. Admin Product CRUD Dashboard</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Build <code className="font-mono bg-slate-100 px-1 rounded">/admin/products</code> allowing store admins to Create, Edit, and Delete products with full Laravel validation, <code className="font-mono bg-slate-100 px-1 rounded">@csrf</code> protection, <code className="font-mono bg-slate-100 px-1 rounded">@method(&apos;PUT&apos;/&apos;DELETE&apos;)</code>, and success flash messages.
              </p>
            </div>
          </div>
        </section>

        {/* Step 1: Project Setup & Database */}
        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-rose-600 text-white text-xs font-black flex items-center justify-center">
                1
              </span>
              <span>Initialize Brand-New Laravel 11 E-Commerce Project</span>
            </h2>

            <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-xs font-bold">
              <button
                type="button"
                onClick={() => setDbTab('sqlite')}
                className={`px-3 py-1 rounded-md transition ${
                  dbTab === 'sqlite' ? 'bg-white text-rose-700 shadow-xs' : 'text-slate-600'
                }`}
              >
                SQLite (Fastest)
              </button>
              <button
                type="button"
                onClick={() => setDbTab('mysql')}
                className={`px-3 py-1 rounded-md transition ${
                  dbTab === 'mysql' ? 'bg-white text-rose-700 shadow-xs' : 'text-slate-600'
                }`}
              >
                MySQL (XAMPP / Laragon)
              </button>
            </div>
          </div>

          <CodeBlock
            id="step1-cli"
            title="Terminal — Create Project & Generate Models, Migrations, Factories, Seeders"
            code={`composer create-project laravel/laravel laravel-ecommerce
cd laravel-ecommerce

# Generate Category and Product with Migration, Factory, and Seeder in one go!
php artisan make:model Category -mfs
php artisan make:model Product -mfs

# Generate Controllers
php artisan make:controller ProductController
php artisan make:controller CartController
php artisan make:controller AdminProductController --resource`}
          />

          {dbTab === 'sqlite' ? (
            <CodeBlock
              id="step1-sqlite"
              title=".env (SQLite Configuration — Zero Extra Server Needed)"
              code={`DB_CONNECTION=sqlite
# Make sure database/database.sqlite exists (Laravel 11 creates it automatically)`}
            />
          ) : (
            <CodeBlock
              id="step1-mysql"
              title=".env (MySQL Configuration — Create 'laravel_ecommerce' in phpMyAdmin first)"
              code={`DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=laravel_ecommerce
DB_USERNAME=root
DB_PASSWORD=`}
            />
          )}
        </section>

        {/* Step 2: Database Migrations */}
        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-rose-600 text-white text-xs font-black flex items-center justify-center">
              2
            </span>
            <span>Design Relational Migrations (Categories &amp; Products)</span>
          </h2>

          <CodeBlock
            id="step2-cat-mig"
            title="database/migrations/xxxx_create_categories_table.php"
            code={`Schema::create('categories', function (Blueprint $table) {
    $table->id();
    $table->string('name')->unique();
    $table->string('slug')->unique();
    $table->string('icon')->nullable();
    $table->timestamps();
});`}
          />

          <CodeBlock
            id="step2-prod-mig"
            title="database/migrations/xxxx_create_products_table.php"
            code={`Schema::create('products', function (Blueprint $table) {
    $table->id();
    $table->foreignId('category_id')->constrained()->cascadeOnDelete();
    $table->string('sku', 32)->unique();
    $table->string('name');
    $table->string('slug')->unique();
    $table->text('description');
    $table->decimal('price', 10, 2);
    $table->unsignedInteger('stock')->default(0);
    $table->string('image_url')->nullable();
    $table->boolean('is_featured')->default(false);
    $table->enum('status', ['active', 'draft', 'out_of_stock'])->default('active');
    $table->timestamps();
});`}
          />
        </section>

        {/* Step 3: Eloquent Models */}
        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-rose-600 text-white text-xs font-black flex items-center justify-center">
              3
            </span>
            <span>Define Eloquent Models &amp; Relationships</span>
          </h2>

          <CodeBlock
            id="step3-models"
            title="app/Models/Category.php & app/Models/Product.php"
            code={`// app/Models/Category.php
class Category extends Model
{
    use HasFactory;
    protected $fillable = ['name', 'slug', 'icon'];

    public function products()
    {
        return $this->hasMany(Product::class);
    }
}

// app/Models/Product.php
class Product extends Model
{
    use HasFactory;
    protected $fillable = [
        'category_id', 'sku', 'name', 'slug',
        'description', 'price', 'stock', 'image_url',
        'is_featured', 'status',
    ];

    protected function casts(): array
    {
        return [
            'price' => 'decimal:2',
            'is_featured' => 'boolean',
        ];
    }

    public function category()
    {
        return $this->belongsTo(Category::class);
    }
}`}
          />
        </section>

        {/* Step 4: Seeding 100+ Items */}
        <section className="bg-white rounded-3xl border-2 border-rose-200 p-6 sm:p-8 shadow-sm space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-rose-600 text-white text-xs font-black flex items-center justify-center">
                4
              </span>
              <span>Seed 100+ Realistic Products via Factory &amp; Seeder</span>
            </h2>
            <span className="text-xs font-extrabold px-2.5 py-1 rounded-full bg-rose-100 text-rose-800">
              Core Exam Deliverable (20 pts)
            </span>
          </div>

          <div className="rounded-xl bg-amber-50 border border-amber-200 p-3.5 text-xs text-amber-900 flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <strong>Important:</strong> Your database MUST contain <strong>at least 100 products</strong> (this blueprint seeds <strong>120 products</strong> across 10 realistic categories: 12 items per category). Do NOT manually insert 100 rows by hand in phpMyAdmin—use Laravel&apos;s Factory &amp; Seeder pipeline so <code className="font-mono bg-amber-100 px-1 rounded">php artisan migrate:fresh --seed</code> reproduces the entire catalog in 1 second!
            </div>
          </div>

          <CodeBlock
            id="step4-factory"
            title="database/factories/ProductFactory.php (Generates Realistic E-Commerce Data)"
            code={`<?php

namespace Database\\Factories;

use App\\Models\\Category;
use Illuminate\\Database\\Eloquent\\Factories\\Factory;
use Illuminate\\Support\\Str;

class ProductFactory extends Factory
{
    public function definition(): array
    {
        $adjectives = ['Pro', 'Ultra', 'Air', 'Max', 'Slim', 'Neo', 'Classic', 'Studio', 'Elite', 'Smart'];
        $nouns = ['Headphones', 'Keyboard', 'Sneakers', 'Backpack', 'Watch', 'Lamp', 'Monitor', 'Jacket', 'Mouse', 'Bottle'];

        $name = fake()->randomElement($adjectives) . ' ' . fake()->randomElement($nouns) . ' ' . fake()->bothify('##?');
        $stock = fake()->numberBetween(0, 85);

        return [
            'category_id' => Category::inRandomOrder()->value('id') ?? Category::factory(),
            'sku'         => 'SKU-' . strtoupper(Str::random(3)) . '-' . fake()->unique()->numberBetween(1000, 9999),
            'name'        => $name,
            'slug'        => Str::slug($name) . '-' . fake()->unique()->numberBetween(100, 99999),
            'description' => fake()->paragraphs(2, true),
            'price'       => fake()->randomFloat(2, 149, 24999),
            'stock'       => $stock,
            'image_url'   => 'https://picsum.photos/seed/' . fake()->unique()->numberBetween(1, 99999) . '/600/450',
            'is_featured' => fake()->boolean(20),
            'status'      => $stock === 0 ? 'out_of_stock' : 'active',
        ];
    }
}`}
          />

          <CodeBlock
            id="step4-seeder"
            title="database/seeders/DatabaseSeeder.php (Seeds 10 Categories & 120 Products)"
            code={`<?php

namespace Database\\Seeders;

use App\\Models\\Category;
use App\\Models\\Product;
use Illuminate\\Database\\Seeder;
use Illuminate\\Support\\Str;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            'Electronics', 'Computers & Laptops', 'Mobile Accessories',
            'Audio & Headphones', 'Gaming Gear', 'Men\\'s Fashion',
            'Women\\'s Fashion', 'Home & Living', 'Sports & Fitness', 'School & Office',
        ];

        foreach ($categories as $catName) {
            $category = Category::create([
                'name' => $catName,
                'slug' => Str::slug($catName),
            ]);

            // 10 categories x 12 products = 120 realistic items (>= 100 required!)
            Product::factory()->count(12)->create([
                'category_id' => $category->id,
            ]);
        }
    }
}`}
          />

          <CodeBlock
            id="step4-verify"
            title="Terminal — Run Migration, Seed 120 Items & Verify in Tinker"
            code={`php artisan migrate:fresh --seed

# Screenshot this output for your exam submission!
php artisan tinker --execute="echo 'Categories: ' . App\\Models\\Category::count() . PHP_EOL . 'Products: ' . App\\Models\\Product::count();"
# Expected Output:
# Categories: 10
# Products: 120`}
          />
        </section>

        {/* Step 5: Controllers & Routes */}
        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-rose-600 text-white text-xs font-black flex items-center justify-center">
              5
            </span>
            <span>Storefront Catalog, Search, Pagination &amp; Cart Routes</span>
          </h2>

          <CodeBlock
            id="step5-controller"
            title="app/Http/Controllers/ProductController.php (Search + Filter + Sort + Paginate 12)"
            code={`public function index(Request $request)
{
    $query = Product::with('category')->where('status', '!=', 'draft');

    if ($search = $request->input('q')) {
        $query->where(function ($q) use ($search) {
            $q->where('name', 'like', "%{$search}%")
              ->orWhere('sku', 'like', "%{$search}%");
        });
    }

    if ($categorySlug = $request->input('category')) {
        $query->whereHas('category', fn ($q) => $q->where('slug', $categorySlug));
    }

    match ($request->input('sort')) {
        'price_asc'  => $query->orderBy('price', 'asc'),
        'price_desc' => $query->orderBy('price', 'desc'),
        default      => $query->latest(),
    };

    return view('products.index', [
        'products'   => $query->paginate(12)->withQueryString(),
        'categories' => Category::withCount('products')->get(),
        'totalItems' => Product::count(),
    ]);
}

public function show(Product $product)
{
    $related = Product::where('category_id', $product->category_id)
        ->where('id', '!=', $product->id)
        ->take(4)
        ->get();

    return view('products.show', compact('product', 'related'));
}`}
          />

          <CodeBlock
            id="step5-routes"
            title="routes/web.php"
            code={`use App\\Http\\Controllers\\ProductController;
use App\\Http\\Controllers\\CartController;
use App\\Http\\Controllers\\AdminProductController;

// Storefront Catalog & Product Details
Route::get('/', [ProductController::class, 'index'])->name('shop.index');
Route::get('/products/{product:slug}', [ProductController::class, 'show'])->name('shop.show');

// Session Shopping Cart
Route::get('/cart', [CartController::class, 'index'])->name('cart.index');
Route::post('/cart/add/{product}', [CartController::class, 'add'])->name('cart.add');
Route::patch('/cart/update/{product}', [CartController::class, 'update'])->name('cart.update');
Route::delete('/cart/remove/{product}', [CartController::class, 'remove'])->name('cart.remove');
Route::post('/cart/checkout', [CartController::class, 'checkout'])->name('cart.checkout');

// Admin Product Management (CRUD)
Route::prefix('admin')->name('admin.')->group(function () {
    Route::resource('products', AdminProductController::class);
});`}
          />
        </section>

        {/* Interactive Exam Checklist */}
        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <ClipboardCheck className="w-5 h-5 text-emerald-600" />
              <span>Student Exam Progress Checklist</span>
            </h2>
            <span className="text-xs font-mono font-extrabold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800">
              {completedCount} / {CHECKLIST_ITEMS.length} ({progressPct}%)
            </span>
          </div>

          <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-rose-500 to-emerald-500 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <ul className="space-y-2">
            {CHECKLIST_ITEMS.map((item) => {
              const isDone = Boolean(checked[item.id]);
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => toggleCheck(item.id)}
                    className={`w-full text-left flex items-start gap-3 p-3 rounded-xl border transition ${
                      isDone
                        ? 'bg-emerald-50/70 border-emerald-200 text-emerald-900'
                        : 'bg-slate-50/60 border-slate-200 hover:bg-slate-100/80 text-slate-700'
                    }`}
                  >
                    <CheckCircle2
                      className={`w-4 h-4 mt-0.5 shrink-0 ${
                        isDone ? 'text-emerald-600' : 'text-slate-300'
                      }`}
                    />
                    <span className={`text-xs font-medium leading-relaxed ${isDone ? 'line-through opacity-80' : ''}`}>
                      {item.label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Grading Rubric */}
        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-500" />
            <span>Official 100-Point Practical Exam Rubric</span>
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-700">
                  <th className="py-2.5 px-3 font-extrabold">Criterion</th>
                  <th className="py-2.5 px-3 font-extrabold">What the Instructor Checks</th>
                  <th className="py-2.5 px-3 font-extrabold text-right">Points</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="py-2.5 px-3 font-bold text-slate-900">Database Schema &amp; Eloquent</td>
                  <td className="py-2.5 px-3 text-slate-600">Clean migrations, foreign key relationship, $fillable &amp; casts()</td>
                  <td className="py-2.5 px-3 font-mono font-extrabold text-right text-rose-600">20 pts</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-bold text-slate-900">100+ Items Seeded Data</td>
                  <td className="py-2.5 px-3 text-slate-600">Factory &amp; Seeder populate &ge; 100 realistic products verified in Tinker</td>
                  <td className="py-2.5 px-3 font-mono font-extrabold text-right text-rose-600">20 pts</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-bold text-slate-900">Catalog, Search, Filter &amp; Pagination</td>
                  <td className="py-2.5 px-3 text-slate-600">paginate(12) with working search, category filter, and price sort</td>
                  <td className="py-2.5 px-3 font-mono font-extrabold text-right text-rose-600">20 pts</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-bold text-slate-900">Product Detail &amp; Shopping Cart</td>
                  <td className="py-2.5 px-3 text-slate-600">Slug route binding, related items, add/update/remove cart with totals</td>
                  <td className="py-2.5 px-3 font-mono font-extrabold text-right text-rose-600">15 pts</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-bold text-slate-900">Admin CRUD &amp; Security</td>
                  <td className="py-2.5 px-3 text-slate-600">Create/Edit/Delete products, @csrf, validation errors, flash messages</td>
                  <td className="py-2.5 px-3 font-mono font-extrabold text-right text-rose-600">15 pts</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-bold text-slate-900">UI Polish &amp; GitHub Submission</td>
                  <td className="py-2.5 px-3 text-slate-600">Responsive Blade layout, clean repo, README &amp; screenshots</td>
                  <td className="py-2.5 px-3 font-mono font-extrabold text-right text-rose-600">10 pts</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Submission Deliverables */}
        <section className="rounded-2xl bg-slate-900 text-slate-100 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-extrabold uppercase tracking-wider text-rose-400 flex items-center gap-1.5">
              <FileCheck className="w-4 h-4" />
              <span>Required Submission Package</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed max-w-2xl">
              Submit your public GitHub repository URL + a screenshot of <code className="font-mono text-emerald-300">Product::count()</code> showing <strong>&ge; 100</strong>, your paginated storefront catalog, working shopping cart, and Admin CRUD page.
            </p>
          </div>
          <Link
            href="/courses/laravel-framework"
            className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition shrink-0 text-center"
          >
            Back to Laravel Course
          </Link>
        </section>
      </main>
    </div>
  );
}
