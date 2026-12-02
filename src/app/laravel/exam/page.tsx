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
  FolderOpen,
  MousePointerClick,
  ClipboardCheck,
  Sparkles,
  AlertTriangle,
  FileCheck,
  Globe,
  Lightbulb,
} from 'lucide-react';

const CHECKLIST_ITEMS = [
  { id: 'setup', label: 'Created a brand-new Laravel 11 project folder called "laravel-ecommerce" and opened it in VS Code' },
  { id: 'db', label: 'Checked the .env file so the database is ready (SQLite or MySQL)' },
  { id: 'migrations', label: 'Edited both migration files (categories and products) inside database/migrations/' },
  { id: 'models', label: 'Edited Category.php and Product.php inside app/Models/' },
  { id: 'seeder100', label: 'Pasted ProductFactory.php and DatabaseSeeder.php, ran migrate:fresh --seed, and saw Products: 120 in Terminal' },
  { id: 'controllers', label: 'Created ProductController, CartController, and AdminProductController inside app/Http/Controllers/' },
  { id: 'routes', label: 'Updated routes/web.php with the Store, Cart, and Admin links' },
  { id: 'views', label: 'Created the Blade HTML files inside resources/views/ and saw the store at http://127.0.0.1:8000' },
  { id: 'submit', label: 'Tested Search, Filter, Pagination, Add to Cart, and Admin Add/Delete, then uploaded to GitHub' },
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
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold bg-rose-600 hover:bg-rose-500 text-white transition"
        >
          {copiedKey === id ? (
            <>
              <Check className="w-3 h-3" />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" />
              <span>Copy Code</span>
            </>
          )}
        </button>
      </div>
      <pre className="p-4 text-xs font-mono leading-relaxed overflow-x-auto text-slate-200">
        <code>{code}</code>
      </pre>
    </div>
  );

  const ClickGuide = ({ steps }: { steps: string[] }) => (
    <div className="rounded-xl bg-sky-50 border border-sky-200 p-4 space-y-1.5">
      <div className="text-xs font-extrabold text-sky-900 flex items-center gap-1.5">
        <MousePointerClick className="w-4 h-4 text-sky-600" />
        <span>What to Click (Follow in Exact Order):</span>
      </div>
      <ol className="list-decimal list-inside space-y-1 text-xs text-sky-950 leading-relaxed">
        {steps.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ol>
    </div>
  );

  const AnalogyBox = ({ text }: { text: string }) => (
    <div className="rounded-xl bg-amber-50 border border-amber-200 p-3.5 text-xs text-amber-950 flex items-start gap-2.5 leading-relaxed">
      <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
      <div>
        <strong>Simple Explanation: </strong>
        {text}
      </div>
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
              IT-WD3 • Practical Exam Guide
            </span>
            <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
              Beginner Step-by-Step • 100+ Products
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            Build Your Own Online Store (E-Commerce) in Laravel 11 with 100+ Products
          </h1>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
            Do not worry if you are new to Laravel! Just follow every numbered step below in exact order. Every step tells you <strong>what button to click</strong>, <strong>which folder to open</strong>, <strong>what code to paste</strong>, and <strong>what to do next</strong>. By the end, you will have a real online store with <strong>120 products in your database</strong>, Search, Category Filter, Shopping Cart, and an Admin Page!
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="rounded-xl bg-white/5 border border-white/10 p-3">
              <div className="text-[10px] font-bold uppercase text-slate-400">Database Items</div>
              <div className="text-lg font-extrabold text-rose-300 font-mono">100+ Items</div>
              <div className="text-[11px] text-slate-400">We will auto-create 120!</div>
            </div>
            <div className="rounded-xl bg-white/5 border border-white/10 p-3">
              <div className="text-[10px] font-bold uppercase text-slate-400">Tool Used</div>
              <div className="text-lg font-extrabold text-sky-300 font-mono">VS Code</div>
              <div className="text-[11px] text-slate-400">Laravel 11 + PHP 8.2+</div>
            </div>
            <div className="rounded-xl bg-white/5 border border-white/10 p-3">
              <div className="text-[10px] font-bold uppercase text-slate-400">Pages You Build</div>
              <div className="text-lg font-extrabold text-emerald-300 font-mono">4 Pages</div>
              <div className="text-[11px] text-slate-400">Shop, Detail, Cart, Admin</div>
            </div>
            <div className="rounded-xl bg-white/5 border border-white/10 p-3">
              <div className="text-[10px] font-bold uppercase text-slate-400">Final Proof</div>
              <div className="text-lg font-extrabold text-amber-300 font-mono">Tinker &ge; 100</div>
              <div className="text-[11px] text-slate-400">Product::count()</div>
            </div>
          </div>
        </header>

        {/* Visual Folder Map */}
        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <FolderOpen className="w-5 h-5 text-rose-600" />
            <span>Map of Folders You Will Open in VS Code</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            In Laravel, every file lives inside its own neat box (folder). Here is a simple map so you never get lost:
          </p>
          <div className="grid sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="font-mono font-bold text-rose-700">database/migrations/</div>
              <div className="text-slate-600 mt-0.5">Blueprints that create your empty database tables (like building empty store shelves).</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="font-mono font-bold text-rose-700">app/Models/</div>
              <div className="text-slate-600 mt-0.5">PHP files that talk to your database tables (Category.php and Product.php).</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="font-mono font-bold text-rose-700">database/factories/ &amp; database/seeders/</div>
              <div className="text-slate-600 mt-0.5">Robot helpers that fill your database with 120 fake products in 1 second!</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="font-mono font-bold text-rose-700">app/Http/Controllers/</div>
              <div className="text-slate-600 mt-0.5">The &ldquo;cashiers&rdquo; that handle Search, Filter, Add to Cart, and Admin buttons.</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="font-mono font-bold text-rose-700">routes/web.php</div>
              <div className="text-slate-600 mt-0.5">The street signs that connect a website URL (like /cart) to the right Controller.</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="font-mono font-bold text-rose-700">resources/views/</div>
              <div className="text-slate-600 mt-0.5">The HTML Blade pages that your customers actually see in Google Chrome.</div>
            </div>
          </div>
        </section>

        {/* STEP 1 */}
        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-rose-600 text-white text-xs font-black flex items-center justify-center">
                1
              </span>
              <span>Create Your New Laravel Project Folder</span>
            </h2>

            <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-xs font-bold">
              <button
                type="button"
                onClick={() => setDbTab('sqlite')}
                className={`px-3 py-1 rounded-md transition ${
                  dbTab === 'sqlite' ? 'bg-white text-rose-700 shadow-xs' : 'text-slate-600'
                }`}
              >
                SQLite (Easiest!)
              </button>
              <button
                type="button"
                onClick={() => setDbTab('mysql')}
                className={`px-3 py-1 rounded-md transition ${
                  dbTab === 'mysql' ? 'bg-white text-rose-700 shadow-xs' : 'text-slate-600'
                }`}
              >
                MySQL (XAMPP)
              </button>
            </div>
          </div>

          <AnalogyBox text="Before we build our online store, we ask Composer to download a fresh, clean Laravel folder for us. Then we ask Artisan (Laravel's magic assistant) to automatically create our starter files so we don't have to create them by hand!" />

          <ClickGuide
            steps={[
              'Open VS Code on your computer.',
              'At the very top menu bar, click "Terminal" → click "New Terminal" (a black box will appear at the bottom).',
              'Click "Copy Code" on the first box below, right-click inside the VS Code Terminal to paste it, and press Enter. Wait until it finishes downloading.',
              'Next, at the top menu bar of VS Code, click "File" → click "Open Folder..." → select the new "laravel-ecommerce" folder → click "Select Folder".',
              'Open "Terminal" → "New Terminal" again inside your new project, then paste and run the second command box below to create all your Models and Controllers.',
            ]}
          />

          <CodeBlock
            id="step1-create"
            title="Command 1 — Download a Brand-New Laravel 11 Store Folder"
            code={`composer create-project laravel/laravel laravel-ecommerce`}
          />

          <CodeBlock
            id="step1-artisan"
            title="Command 2 — Run INSIDE the laravel-ecommerce folder to generate starter files"
            code={`php artisan make:model Category -mfs
php artisan make:model Product -mfs
php artisan make:controller ProductController
php artisan make:controller CartController
php artisan make:controller AdminProductController --resource`}
          />

          {dbTab === 'sqlite' ? (
            <div className="space-y-2">
              <p className="text-xs font-bold text-slate-700">
                Check your <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded">.env</code> file (click <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded">.env</code> in the left sidebar of VS Code):
              </p>
              <CodeBlock
                id="step1-sqlite"
                title=".env — Make sure DB_CONNECTION says sqlite (Laravel 11 already sets this for you!)"
                code={`DB_CONNECTION=sqlite`}
              />
            </div>
          ) : (
            <div className="space-y-2">
              <p className="text-xs font-bold text-slate-700">
                If using XAMPP MySQL: open <strong>XAMPP Control Panel</strong> → click <strong>Start</strong> on MySQL → open <strong>phpMyAdmin</strong> → click <strong>New</strong> → create a database named <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded">laravel_ecommerce</code> → then update your <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded">.env</code> file:
              </p>
              <CodeBlock
                id="step1-mysql"
                title=".env — MySQL Settings"
                code={`DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=laravel_ecommerce
DB_USERNAME=root
DB_PASSWORD=`}
              />
            </div>
          )}
        </section>

        {/* STEP 2 */}
        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-rose-600 text-white text-xs font-black flex items-center justify-center">
              2
            </span>
            <span>Build Your Database Tables (Migrations)</span>
          </h2>

          <AnalogyBox text="Think of a Migration like drawing an Excel sheet with column titles (Name, Price, Stock, Picture) before typing any data. We need two tables: 'categories' (like Toys, Shoes, Gadgets) and 'products' (the 100+ items for sale)." />

          <ClickGuide
            steps={[
              'Look at the left sidebar of VS Code (Explorer).',
              'Click the folder "database" → click the folder "migrations".',
              'Click the file whose name ends with "_create_categories_table.php".',
              'Find the "Schema::create(...)" block inside up(), replace it with Box A below, and press Ctrl + S to Save.',
              'Next, click the file ending with "_create_products_table.php", replace its "Schema::create(...)" block with Box B below, and press Ctrl + S to Save.',
            ]}
          />

          <CodeBlock
            id="step2-cat-mig"
            title="Box A — Inside database/migrations/xxxx_create_categories_table.php (inside public function up())"
            code={`Schema::create('categories', function (Blueprint $table) {
    $table->id();
    $table->string('name')->unique();
    $table->string('slug')->unique();
    $table->timestamps();
});`}
          />

          <CodeBlock
            id="step2-prod-mig"
            title="Box B — Inside database/migrations/xxxx_create_products_table.php (inside public function up())"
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

        {/* STEP 3 */}
        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-rose-600 text-white text-xs font-black flex items-center justify-center">
              3
            </span>
            <span>Connect Your Tables Using Models</span>
          </h2>

          <AnalogyBox text="A Model is a friendly messenger that fetches rows from your database table. We also tell Laravel: 'One Category has many Products' and 'Each Product belongs to one Category'." />

          <ClickGuide
            steps={[
              'In the left sidebar of VS Code, click the folder "app" → click the folder "Models".',
              'Click "Category.php". Press Ctrl + A (select all), press Backspace, paste Box A below, and press Ctrl + S to Save.',
              'Click "Product.php". Press Ctrl + A, press Backspace, paste Box B below, and press Ctrl + S to Save.',
            ]}
          />

          <CodeBlock
            id="step3-cat"
            title="Box A — Replace EVERYTHING in app/Models/Category.php"
            code={`<?php

namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Factories\\HasFactory;
use Illuminate\\Database\\Eloquent\\Model;

class Category extends Model
{
    use HasFactory;

    protected $fillable = ['name', 'slug'];

    public function products()
    {
        return $this->hasMany(Product::class);
    }
}`}
          />

          <CodeBlock
            id="step3-prod"
            title="Box B — Replace EVERYTHING in app/Models/Product.php"
            code={`<?php

namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Factories\\HasFactory;
use Illuminate\\Database\\Eloquent\\Model;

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

        {/* STEP 4: 100+ ITEMS */}
        <section className="bg-white rounded-3xl border-2 border-rose-200 p-6 sm:p-8 shadow-sm space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-rose-600 text-white text-xs font-black flex items-center justify-center">
                4
              </span>
              <span>Auto-Fill Your Database with 120 Products (100+ Required!)</span>
            </h2>
            <span className="text-xs font-extrabold px-2.5 py-1 rounded-full bg-rose-100 text-rose-800">
              120 Items in 1 Second!
            </span>
          </div>

          <AnalogyBox text="Typing 100 products one by one would take all day! Instead, we build a Factory (a toy-making machine that invents product names, prices, and pictures) and a Seeder (a button that tells the machine: 'Make 12 products for each of our 10 categories = 120 products!')." />

          <ClickGuide
            steps={[
              'In VS Code left sidebar, open "database" → "factories" → click "ProductFactory.php".',
              'Press Ctrl + A → Backspace → paste Box A below → press Ctrl + S to Save.',
              'Next, open "database" → "seeders" → click "DatabaseSeeder.php".',
              'Press Ctrl + A → Backspace → paste Box B below → press Ctrl + S to Save.',
              'Click inside the VS Code Terminal at the bottom, paste Box C below, and press Enter. You should see "Categories: 10" and "Products: 120"!',
            ]}
          />

          <CodeBlock
            id="step4-factory"
            title="Box A — Replace EVERYTHING in database/factories/ProductFactory.php"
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
            title="Box B — Replace EVERYTHING in database/seeders/DatabaseSeeder.php"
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

            // 10 categories x 12 items = 120 items in the database!
            Product::factory()->count(12)->create([
                'category_id' => $category->id,
            ]);
        }
    }
}`}
          />

          <CodeBlock
            id="step4-verify"
            title="Box C — Paste in VS Code Terminal to Build Tables, Seed 120 Items & Check Count"
            code={`php artisan migrate:fresh --seed
php artisan tinker --execute="echo 'Categories: ' . App\\Models\\Category::count() . PHP_EOL . 'Products: ' . App\\Models\\Product::count();"`}
          />

          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 text-xs text-emerald-900 flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <strong>Take a Screenshot Now!</strong> When Terminal prints <code className="font-mono font-bold bg-emerald-100 px-1 rounded">Categories: 10</code> and <code className="font-mono font-bold bg-emerald-100 px-1 rounded">Products: 120</code>, take a screenshot as proof that your database has more than 100 items!
            </div>
          </div>
        </section>

        {/* STEP 5: CONTROLLERS */}
        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-rose-600 text-white text-xs font-black flex items-center justify-center">
              5
            </span>
            <span>Add the Brain of Your Store (Controllers)</span>
          </h2>

          <AnalogyBox text="Controllers are like store workers. ProductController finds products when someone searches or clicks a page number (showing 12 items per page so it stays fast). CartController remembers what items the shopper put in their basket. AdminProductController lets you add or delete items." />

          <ClickGuide
            steps={[
              'In VS Code left sidebar, open "app" → "Http" → "Controllers".',
              'Click "ProductController.php" → Ctrl + A → Backspace → paste Box A → Ctrl + S.',
              'Click "CartController.php" → Ctrl + A → Backspace → paste Box B → Ctrl + S.',
              'Click "AdminProductController.php" → Ctrl + A → Backspace → paste Box C → Ctrl + S.',
            ]}
          />

          <CodeBlock
            id="step5-prod-ctrl"
            title="Box A — Replace EVERYTHING in app/Http/Controllers/ProductController.php"
            code={`<?php

namespace App\\Http\\Controllers;

use App\\Models\\Category;
use App\\Models\\Product;
use Illuminate\\Http\\Request;

class ProductController extends Controller
{
    public function index(Request $request)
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
    }
}`}
          />

          <CodeBlock
            id="step5-cart-ctrl"
            title="Box B — Replace EVERYTHING in app/Http/Controllers/CartController.php"
            code={`<?php

namespace App\\Http\\Controllers;

use App\\Models\\Product;
use Illuminate\\Http\\Request;

class CartController extends Controller
{
    public function index()
    {
        $cart = session()->get('cart', []);
        $grandTotal = collect($cart)->sum(fn ($item) => $item['price'] * $item['qty']);
        return view('cart.index', compact('cart', 'grandTotal'));
    }

    public function add(Product $product)
    {
        $cart = session()->get('cart', []);
        if (isset($cart[$product->id])) {
            $cart[$product->id]['qty']++;
        } else {
            $cart[$product->id] = [
                'id'        => $product->id,
                'name'      => $product->name,
                'price'     => (float) $product->price,
                'image_url' => $product->image_url,
                'qty'       => 1,
            ];
        }
        session()->put('cart', $cart);
        return back()->with('success', $product->name . ' added to your cart!');
    }

    public function update(Request $request, Product $product)
    {
        $cart = session()->get('cart', []);
        $qty = max(1, (int) $request->input('qty', 1));
        if (isset($cart[$product->id])) {
            $cart[$product->id]['qty'] = $qty;
            session()->put('cart', $cart);
        }
        return back()->with('success', 'Cart quantity updated!');
    }

    public function remove(Product $product)
    {
        $cart = session()->get('cart', []);
        unset($cart[$product->id]);
        session()->put('cart', $cart);
        return back()->with('success', 'Item removed from cart.');
    }

    public function checkout()
    {
        session()->forget('cart');
        return redirect()->route('shop.index')->with('success', 'Order placed! Thank you for shopping!');
    }
}`}
          />

          <CodeBlock
            id="step5-admin-ctrl"
            title="Box C — Replace EVERYTHING in app/Http/Controllers/AdminProductController.php"
            code={`<?php

namespace App\\Http\\Controllers;

use App\\Models\\Category;
use App\\Models\\Product;
use Illuminate\\Http\\Request;
use Illuminate\\Support\\Str;

class AdminProductController extends Controller
{
    public function index()
    {
        $products = Product::with('category')->latest()->paginate(15);
        $categories = Category::all();
        return view('admin.products.index', compact('products', 'categories'));
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'category_id' => 'required|exists:categories,id',
            'name'        => 'required|string|max:255',
            'price'       => 'required|numeric|min:1',
            'stock'       => 'required|integer|min:0',
            'description' => 'required|string',
        ]);

        Product::create([
            ...$data,
            'sku'       => 'SKU-' . strtoupper(Str::random(3)) . '-' . rand(1000, 9999),
            'slug'      => Str::slug($data['name']) . '-' . rand(100, 99999),
            'image_url' => 'https://picsum.photos/seed/' . rand(1, 99999) . '/600/450',
            'status'    => $data['stock'] > 0 ? 'active' : 'out_of_stock',
        ]);

        return back()->with('success', 'New product added to database!');
    }

    public function destroy(Product $product)
    {
        $product->delete();
        return back()->with('success', 'Product deleted.');
    }
}`}
          />
        </section>

        {/* STEP 6: ROUTES */}
        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-rose-600 text-white text-xs font-black flex items-center justify-center">
              6
            </span>
            <span>Connect Your Website Links (routes/web.php)</span>
          </h2>

          <AnalogyBox text="routes/web.php is like a reception desk. When a visitor types /cart or /admin/products in Chrome, this file tells Laravel which Controller should answer." />

          <ClickGuide
            steps={[
              'In VS Code left sidebar, click the folder "routes" → click "web.php".',
              'Press Ctrl + A → Backspace → paste the code below → press Ctrl + S to Save.',
            ]}
          />

          <CodeBlock
            id="step6-routes"
            title="Replace EVERYTHING in routes/web.php"
            code={`<?php

use Illuminate\\Support\\Facades\\Route;
use App\\Http\\Controllers\\ProductController;
use App\\Http\\Controllers\\CartController;
use App\\Http\\Controllers\\AdminProductController;

// Storefront Home & Product Detail
Route::get('/', [ProductController::class, 'index'])->name('shop.index');
Route::get('/products/{product:slug}', [ProductController::class, 'show'])->name('shop.show');

// Shopping Cart
Route::get('/cart', [CartController::class, 'index'])->name('cart.index');
Route::post('/cart/add/{product}', [CartController::class, 'add'])->name('cart.add');
Route::patch('/cart/update/{product}', [CartController::class, 'update'])->name('cart.update');
Route::delete('/cart/remove/{product}', [CartController::class, 'remove'])->name('cart.remove');
Route::post('/cart/checkout', [CartController::class, 'checkout'])->name('cart.checkout');

// Admin Product Manager
Route::prefix('admin')->name('admin.')->group(function () {
    Route::resource('products', AdminProductController::class)->only(['index', 'store', 'destroy']);
});`}
          />
        </section>

        {/* STEP 7: BLADE VIEWS */}
        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-rose-600 text-white text-xs font-black flex items-center justify-center">
              7
            </span>
            <span>Create Your Store Web Pages (Blade Views)</span>
          </h2>

          <AnalogyBox text="Now we make the actual web pages that people see and click! We will create 1 shared navigation layout (app.blade.php) plus 4 pages: Shop Catalog, Product Detail, Shopping Cart, and Admin Dashboard." />

          <ClickGuide
            steps={[
              'In VS Code left sidebar, click "resources" → click "views".',
              'Right-click on "views" → click "New Folder" → type "layouts". Right-click "layouts" → "New File" → type "app.blade.php" → paste Box A → Ctrl + S.',
              'Right-click on "views" → "New Folder" → type "products". Inside "products", create "index.blade.php" (Box B) and "show.blade.php" (Box C).',
              'Right-click on "views" → "New Folder" → type "cart". Inside "cart", create "index.blade.php" (Box D).',
              'Right-click on "views" → "New Folder" → type "admin" → inside "admin" create folder "products" → inside it create "index.blade.php" (Box E).',
            ]}
          />

          <CodeBlock
            id="step7-layout"
            title="Box A — resources/views/layouts/app.blade.php (Shared Top Navbar)"
            code={`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Laravel E-Commerce Store</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-slate-50 text-slate-800 min-h-screen">
    <nav class="bg-slate-900 text-white px-6 py-4 flex items-center justify-between">
        <a href="{{ route('shop.index') }}" class="font-extrabold text-lg">🛍️ My Laravel Store</a>
        <div class="flex items-center gap-4 text-sm font-semibold">
            <a href="{{ route('shop.index') }}" class="hover:text-rose-300">Shop</a>
            <a href="{{ route('cart.index') }}" class="hover:text-rose-300">
                Cart ({{ collect(session('cart', []))->sum('qty') }})
            </a>
            <a href="{{ route('admin.products.index') }}" class="bg-rose-600 px-3 py-1 rounded-lg hover:bg-rose-500">Admin</a>
        </div>
    </nav>

    <main class="max-w-6xl mx-auto px-4 py-8">
        @if(session('success'))
            <div class="mb-6 p-3 rounded-xl bg-emerald-100 text-emerald-900 font-semibold text-sm">
                ✅ {{ session('success') }}
            </div>
        @endif
        @yield('content')
    </main>
</body>
</html>`}
          />

          <CodeBlock
            id="step7-shop"
            title="Box B — resources/views/products/index.blade.php (Storefront with Search, Filter & 12-per-Page Pagination)"
            code={`@extends('layouts.app')
@section('content')
<div class="flex flex-wrap items-center justify-between gap-4 mb-6">
    <div>
        <h1 class="text-2xl font-extrabold">Store Catalog</h1>
        <p class="text-sm text-slate-500">Total Products in Database: <strong>{{ $totalItems }}</strong></p>
    </div>

    <form method="GET" action="{{ route('shop.index') }}" class="flex flex-wrap gap-2">
        <input type="text" name="q" value="{{ request('q') }}" placeholder="Search product or SKU..."
               class="border rounded-lg px-3 py-1.5 text-sm">
        <select name="category" class="border rounded-lg px-3 py-1.5 text-sm">
            <option value="">All Categories</option>
            @foreach($categories as $cat)
                <option value="{{ $cat->slug }}" @selected(request('category') === $cat->slug)>
                    {{ $cat->name }} ({{ $cat->products_count }})
                </option>
            @endforeach
        </select>
        <select name="sort" class="border rounded-lg px-3 py-1.5 text-sm">
            <option value="latest">Newest</option>
            <option value="price_asc" @selected(request('sort') === 'price_asc')>Price: Low to High</option>
            <option value="price_desc" @selected(request('sort') === 'price_desc')>Price: High to Low</option>
        </select>
        <button class="bg-slate-900 text-white px-4 py-1.5 rounded-lg text-sm font-bold">Filter</button>
    </form>
</div>

<div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
    @foreach($products as $product)
        <div class="bg-white rounded-2xl border overflow-hidden shadow-sm flex flex-col">
            <img src="{{ $product->image_url }}" alt="{{ $product->name }}" class="h-40 w-full object-cover">
            <div class="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div>
                    <span class="text-[11px] font-bold text-rose-600 uppercase">{{ $product->category->name }}</span>
                    <a href="{{ route('shop.show', $product->slug) }}" class="block font-bold text-slate-900 hover:underline mt-0.5">
                        {{ $product->name }}
                    </a>
                    <div class="text-lg font-extrabold text-emerald-700 mt-1">₱{{ number_format($product->price, 2) }}</div>
                </div>
                <form method="POST" action="{{ route('cart.add', $product) }}">
                    @csrf
                    <button class="w-full bg-rose-600 hover:bg-rose-500 text-white py-1.5 rounded-lg text-xs font-bold">
                        + Add to Cart
                    </button>
                </form>
            </div>
        </div>
    @endforeach
</div>

<div class="mt-8">{{ $products->links() }}</div>
@endsection`}
          />

          <CodeBlock
            id="step7-show"
            title="Box C — resources/views/products/show.blade.php (Single Product Detail Page)"
            code={`@extends('layouts.app')
@section('content')
<a href="{{ route('shop.index') }}" class="text-sm text-rose-600 font-bold hover:underline">&larr; Back to Shop</a>

<div class="mt-4 bg-white rounded-2xl border p-6 grid md:grid-cols-2 gap-8">
    <img src="{{ $product->image_url }}" alt="{{ $product->name }}" class="rounded-xl w-full h-72 object-cover">
    <div class="space-y-4">
        <span class="text-xs font-bold uppercase text-rose-600">{{ $product->category->name }} • {{ $product->sku }}</span>
        <h1 class="text-3xl font-extrabold">{{ $product->name }}</h1>
        <div class="text-2xl font-black text-emerald-700">₱{{ number_format($product->price, 2) }}</div>
        <p class="text-sm text-slate-600 leading-relaxed">{{ $product->description }}</p>
        <div class="text-xs font-bold">Stock Available: {{ $product->stock }}</div>
        <form method="POST" action="{{ route('cart.add', $product) }}">
            @csrf
            <button class="bg-rose-600 hover:bg-rose-500 text-white px-6 py-2.5 rounded-xl font-bold text-sm">
                + Add to Cart
            </button>
        </form>
    </div>
</div>
@endsection`}
          />

          <CodeBlock
            id="step7-cart"
            title="Box D — resources/views/cart/index.blade.php (Shopping Cart Page)"
            code={`@extends('layouts.app')
@section('content')
<h1 class="text-2xl font-extrabold mb-6">Your Shopping Cart</h1>

@if(empty($cart))
    <p class="text-slate-500">Your cart is empty. <a href="{{ route('shop.index') }}" class="text-rose-600 font-bold underline">Go shopping!</a></p>
@else
    <div class="bg-white rounded-2xl border divide-y">
        @foreach($cart as $id => $item)
            <div class="p-4 flex flex-wrap items-center justify-between gap-4">
                <div>
                    <div class="font-bold">{{ $item['name'] }}</div>
                    <div class="text-xs text-slate-500">₱{{ number_format($item['price'], 2) }} each</div>
                </div>
                <div class="flex items-center gap-3">
                    <form method="POST" action="{{ route('cart.update', $id) }}" class="flex items-center gap-1">
                        @csrf @method('PATCH')
                        <input type="number" name="qty" value="{{ $item['qty'] }}" min="1" class="w-16 border rounded px-2 py-1 text-sm">
                        <button class="bg-slate-200 px-2.5 py-1 rounded text-xs font-bold">Update</button>
                    </form>
                    <form method="POST" action="{{ route('cart.remove', $id) }}">
                        @csrf @method('DELETE')
                        <button class="text-rose-600 text-xs font-bold hover:underline">Remove</button>
                    </form>
                </div>
            </div>
        @endforeach
    </div>

    <div class="mt-6 flex items-center justify-between bg-slate-900 text-white p-5 rounded-2xl">
        <div class="text-lg font-extrabold">Grand Total: ₱{{ number_format($grandTotal, 2) }}</div>
        <form method="POST" action="{{ route('cart.checkout') }}">
            @csrf
            <button class="bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-6 py-2 rounded-xl font-extrabold text-sm">
                Checkout Now
            </button>
        </form>
    </div>
@endif
@endsection`}
          />

          <CodeBlock
            id="step7-admin"
            title="Box E — resources/views/admin/products/index.blade.php (Admin Add & Delete Products)"
            code={`@extends('layouts.app')
@section('content')
<h1 class="text-2xl font-extrabold mb-6">Admin Product Manager</h1>

<form method="POST" action="{{ route('admin.products.store') }}" class="bg-white p-5 rounded-2xl border mb-8 grid sm:grid-cols-2 gap-3">
    @csrf
    <input name="name" placeholder="Product Name" required class="border rounded-lg px-3 py-2 text-sm">
    <select name="category_id" required class="border rounded-lg px-3 py-2 text-sm">
        @foreach($categories as $cat)
            <option value="{{ $cat->id }}">{{ $cat->name }}</option>
        @endforeach
    </select>
    <input name="price" type="number" step="0.01" placeholder="Price (e.g. 499.00)" required class="border rounded-lg px-3 py-2 text-sm">
    <input name="stock" type="number" placeholder="Stock (e.g. 25)" required class="border rounded-lg px-3 py-2 text-sm">
    <textarea name="description" placeholder="Short description..." required class="border rounded-lg px-3 py-2 text-sm sm:col-span-2"></textarea>
    <button class="bg-rose-600 text-white py-2 rounded-lg font-bold text-sm sm:col-span-2">+ Save New Product</button>
</form>

<div class="bg-white rounded-2xl border overflow-hidden">
    <table class="w-full text-left text-xs">
        <thead class="bg-slate-100 font-bold">
            <tr><th class="p-3">SKU</th><th class="p-3">Name</th><th class="p-3">Category</th><th class="p-3">Price</th><th class="p-3">Action</th></tr>
        </thead>
        <tbody class="divide-y">
            @foreach($products as $p)
                <tr>
                    <td class="p-3 font-mono">{{ $p->sku }}</td>
                    <td class="p-3 font-bold">{{ $p->name }}</td>
                    <td class="p-3">{{ $p->category->name }}</td>
                    <td class="p-3">₱{{ number_format($p->price, 2) }}</td>
                    <td class="p-3">
                        <form method="POST" action="{{ route('admin.products.destroy', $p) }}">
                            @csrf @method('DELETE')
                            <button class="text-rose-600 font-bold hover:underline">Delete</button>
                        </form>
                    </td>
                </tr>
            @endforeach
        </tbody>
    </table>
</div>
<div class="mt-4">{{ $products->links() }}</div>
@endsection`}
          />
        </section>

        {/* STEP 8: RUN & TEST */}
        <section className="bg-white rounded-3xl border-2 border-emerald-200 p-6 sm:p-8 shadow-xs space-y-5">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-emerald-600 text-white text-xs font-black flex items-center justify-center">
              8
            </span>
            <span>Turn On Your Store &amp; Test Every Button!</span>
          </h2>

          <ClickGuide
            steps={[
              'Click inside the VS Code Terminal at the bottom.',
              'Type "php artisan serve" and press Enter.',
              'Open Google Chrome and go to: http://127.0.0.1:8000',
              'Check that it says "Total Products in Database: 120" and click Page 2, Page 3 at the bottom!',
              'Try typing a word in the Search box, pick a Category, and click "Filter".',
              'Click "+ Add to Cart" on any item, then click "Cart" at the top bar and try "Checkout Now".',
              'Click "Admin" at the top bar, add 1 brand-new product of your own, and verify it appears!',
            ]}
          />

          <CodeBlock
            id="step8-serve"
            title="Terminal — Start Your Local Laravel Server"
            code={`php artisan serve
# Then open Google Chrome and visit: http://127.0.0.1:8000`}
          />
        </section>

        {/* Interactive Exam Checklist */}
        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <ClipboardCheck className="w-5 h-5 text-emerald-600" />
              <span>Your Step-by-Step Progress Checklist</span>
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

        {/* What the Instructor Will Check (NO POINTS) */}
        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-rose-500" />
            <span>What Your Instructor Will Check</span>
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-700">
                  <th className="py-2.5 px-3 font-extrabold">Part</th>
                  <th className="py-2.5 px-3 font-extrabold">What Must Work</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="py-2.5 px-3 font-bold text-slate-900">Database &amp; Models</td>
                  <td className="py-2.5 px-3 text-slate-600">Both categories and products tables exist and are connected with Category &amp; Product models.</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-bold text-slate-900">At Least 100 Products</td>
                  <td className="py-2.5 px-3 text-slate-600">Running Product::count() in Tinker shows 100 or more products seeded automatically.</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-bold text-slate-900">Storefront Catalog</td>
                  <td className="py-2.5 px-3 text-slate-600">Products show 12 per page with working Page 1/2/3 buttons, Search, Category Filter, and Price Sort.</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-bold text-slate-900">Product Detail &amp; Cart</td>
                  <td className="py-2.5 px-3 text-slate-600">Clicking a product opens its detail page; Add to Cart, Update Quantity, Remove, and Checkout all work.</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-bold text-slate-900">Admin Page</td>
                  <td className="py-2.5 px-3 text-slate-600">You can add a new product and delete a product safely using @csrf.</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-bold text-slate-900">GitHub Submission</td>
                  <td className="py-2.5 px-3 text-slate-600">Your finished project is uploaded to GitHub along with screenshots of your store and Tinker count.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Submission Footer */}
        <section className="rounded-2xl bg-slate-900 text-slate-100 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-extrabold uppercase tracking-wider text-rose-400 flex items-center gap-1.5">
              <FileCheck className="w-4 h-4" />
              <span>What to Submit When You Finish</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed max-w-2xl">
              Submit your GitHub repository link plus screenshots showing: (1) Terminal <code className="font-mono text-emerald-300">Product::count()</code> &ge; 100, (2) Your Storefront Catalog in Chrome, (3) Your Shopping Cart, and (4) Your Admin Page.
            </p>
          </div>
          <Link
            href="/courses/laravel-framework"
            className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition shrink-0 text-center inline-flex items-center justify-center gap-1.5"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>Back to Laravel Course</span>
          </Link>
        </section>
      </main>
    </div>
  );
}
