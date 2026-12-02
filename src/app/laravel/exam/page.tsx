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
  Image as ImageIcon,
  PlusCircle,
  Eye,
  Pencil,
  Trash2,
  Globe,
} from 'lucide-react';

const CHECKLIST_ITEMS = [
  { id: 'setup', label: 'Created a fresh Laravel 11 project and opened it in VS Code' },
  { id: 'db', label: 'Configured database connection in .env (SQLite or MySQL) and ran php artisan migrate' },
  { id: 'storage', label: 'Ran php artisan storage:link so uploaded product images display properly in the browser' },
  { id: 'tables', label: 'Created categories and products tables (with an image column to store each uploaded photo path)' },
  { id: 'create', label: 'Built CREATE: Add Product form with real Image Upload (multipart/form-data + @csrf + validation)' },
  { id: 'read', label: 'Built READ: Storefront Catalog displaying uploaded images, Pagination, Search, and Category Filter' },
  { id: 'update', label: 'Built UPDATE: Edit Product page that updates details and allows replacing the product image' },
  { id: 'delete', label: 'Built DELETE: Delete Product button (@method("DELETE") + @csrf) that removes the record' },
  { id: 'items100', label: 'Uploaded AT LEAST 100 real products WITH images into the database by yourself (no fake seeder!)' },
  { id: 'submit', label: 'Tested everything on php artisan serve and submitted GitHub repo + database/storefront proof' },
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

  const CommandBox = ({ id, title, code }: { id: string; title: string; code: string }) => (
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
                Laravel 11 E-Commerce • CRUD + Image Upload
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
              IT-WD3 • Practical Examination
            </span>
            <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
              100+ Real Products Uploaded by You (With Images)
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            Laravel 11 E-Commerce Storefront with Image Upload &amp; Full CRUD
          </h1>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
            Build your own <strong>E-Commerce Web Application</strong> in <strong>Laravel 11</strong>! You are free to choose your store theme (Shoes, Gadgets, Clothes, Food, Books, Gaming, etc.) and design your own layout. Your system must implement complete <strong>CRUD (Create, Read, Update, Delete) with real Image Upload</strong>, and you must personally upload <strong>at least 100 products with images</strong> into your database.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="rounded-xl bg-white/5 border border-white/10 p-3">
              <div className="text-[10px] font-bold uppercase text-slate-400">Database Items</div>
              <div className="text-lg font-extrabold text-rose-300 font-mono">100+ Items</div>
              <div className="text-[11px] text-slate-400">Uploaded by you</div>
            </div>
            <div className="rounded-xl bg-white/5 border border-white/10 p-3">
              <div className="text-[10px] font-bold uppercase text-slate-400">Media Storage</div>
              <div className="text-lg font-extrabold text-amber-300 font-mono">Image Upload</div>
              <div className="text-[11px] text-slate-400">Saved in DB &amp; storage</div>
            </div>
            <div className="rounded-xl bg-white/5 border border-white/10 p-3">
              <div className="text-[10px] font-bold uppercase text-slate-400">Core Feature</div>
              <div className="text-lg font-extrabold text-emerald-300 font-mono">Full CRUD</div>
              <div className="text-[11px] text-slate-400">Create, Read, Edit, Delete</div>
            </div>
            <div className="rounded-xl bg-white/5 border border-white/10 p-3">
              <div className="text-[10px] font-bold uppercase text-slate-400">Design &amp; Code</div>
              <div className="text-lg font-extrabold text-sky-300 font-mono">Your Own</div>
              <div className="text-[11px] text-slate-400">Custom UI &amp; Logic</div>
            </div>
          </div>
        </header>

        {/* Strict Rule Banner */}
        <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 p-4 sm:p-5 flex items-start gap-3 text-amber-950">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-1 text-xs sm:text-sm leading-relaxed">
            <div className="font-extrabold text-amber-900">Important Exam Rule: Upload Products Yourself (No Faker / No Auto-Seeder Shortcuts!)</div>
            <p>
              You must upload <strong>at least 100 real products with real images</strong> using your own Laravel Create Product form (and saved inside your database). Do not rely on fake random text generators. Your design, Blade templates, and controller logic are completely up to you!
            </p>
          </div>
        </div>

        {/* STEP 1: PROJECT & STORAGE SETUP */}
        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-rose-600 text-white text-xs font-black flex items-center justify-center">
                1
              </span>
              <span>Step 1: Create Your Laravel Project &amp; Prepare Image Storage</span>
            </h2>

            <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-xs font-bold">
              <button
                type="button"
                onClick={() => setDbTab('sqlite')}
                className={`px-3 py-1 rounded-md transition ${
                  dbTab === 'sqlite' ? 'bg-white text-rose-700 shadow-xs' : 'text-slate-600'
                }`}
              >
                SQLite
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

          <div className="rounded-xl bg-sky-50 border border-sky-200 p-4 space-y-1.5">
            <div className="text-xs font-extrabold text-sky-900 flex items-center gap-1.5">
              <MousePointerClick className="w-4 h-4 text-sky-600" />
              <span>What to Click First:</span>
            </div>
            <ol className="list-decimal list-inside space-y-1 text-xs text-sky-950 leading-relaxed">
              <li>Open <strong>VS Code</strong>.</li>
              <li>Click <strong>Terminal</strong> at the top menu &rarr; click <strong>New Terminal</strong>.</li>
              <li>Run the setup commands below to create your new Laravel project.</li>
              <li>Click <strong>File</strong> &rarr; <strong>Open Folder...</strong> and open your new <code className="font-mono bg-white px-1 rounded">my-ecommerce</code> folder.</li>
              <li>Open a new terminal inside your project folder and run <code className="font-mono bg-white px-1 rounded">php artisan storage:link</code> so uploaded images can be viewed in the browser.</li>
            </ol>
          </div>

          <CommandBox
            id="cmd-setup"
            title="Terminal — Project Setup & Image Storage Link"
            code={`composer create-project laravel/laravel my-ecommerce
cd my-ecommerce

# Link public/storage -> storage/app/public (REQUIRED for uploaded images!)
php artisan storage:link`}
          />

          <div className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-xl p-3.5 leading-relaxed">
            {dbTab === 'sqlite' ? (
              <>
                <strong>Database Setup (SQLite):</strong> Click the <code className="font-mono bg-white px-1 rounded border">.env</code> file in VS Code and confirm <code className="font-mono bg-white px-1 rounded border">DB_CONNECTION=sqlite</code> is set.
              </>
            ) : (
              <>
                <strong>Database Setup (MySQL / XAMPP):</strong> Start <strong>MySQL</strong> in XAMPP Control Panel &rarr; open <strong>phpMyAdmin</strong> &rarr; create a new database (e.g. <code className="font-mono bg-white px-1 rounded border">my_ecommerce</code>) &rarr; update <code className="font-mono bg-white px-1 rounded border">DB_CONNECTION=mysql</code> and <code className="font-mono bg-white px-1 rounded border">DB_DATABASE=my_ecommerce</code> in your <code className="font-mono bg-white px-1 rounded border">.env</code> file.
              </>
            )}
          </div>
        </section>

        {/* STEP 2: DATABASE DESIGN */}
        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-rose-600 text-white text-xs font-black flex items-center justify-center">
              2
            </span>
            <span>Step 2: Create Your Database Tables &amp; Models</span>
          </h2>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Use Artisan to generate your Models and Migrations (inside <code className="font-mono bg-slate-100 px-1 rounded">database/migrations/</code> and <code className="font-mono bg-slate-100 px-1 rounded">app/Models/</code>), then run <code className="font-mono bg-slate-100 px-1 rounded">php artisan migrate</code>.
          </p>

          <CommandBox
            id="cmd-models"
            title="Terminal — Generate Models, Migrations & Resource Controller"
            code={`php artisan make:model Category -m
php artisan make:model Product -m
php artisan make:controller ProductController --resource`}
          />

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-2">
              <div className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5">
                <Database className="w-4 h-4 text-rose-600" />
                <span>Table 1: categories</span>
              </div>
              <ul className="text-xs text-slate-600 space-y-1 list-disc list-inside">
                <li><code className="font-mono text-slate-900">id</code> (Primary Key)</li>
                <li><code className="font-mono text-slate-900">name</code> (Category Name — e.g. Shoes, Electronics)</li>
                <li><code className="font-mono text-slate-900">timestamps</code> (created_at, updated_at)</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-rose-200 bg-rose-50/40 p-4 space-y-2">
              <div className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5">
                <ImageIcon className="w-4 h-4 text-rose-600" />
                <span>Table 2: products (Must Include Image Column!)</span>
              </div>
              <ul className="text-xs text-slate-700 space-y-1 list-disc list-inside">
                <li><code className="font-mono text-slate-900">id</code> &amp; <code className="font-mono text-slate-900">category_id</code> (Foreign Key to categories)</li>
                <li><code className="font-mono text-slate-900">name</code> (Product Name)</li>
                <li><code className="font-mono text-slate-900">description</code> (Product Details)</li>
                <li><code className="font-mono text-slate-900">price</code> (Decimal) &amp; <code className="font-mono text-slate-900">stock</code> (Integer)</li>
                <li><code className="font-mono text-rose-700 font-bold">image</code> (Stores the uploaded image path in the database!)</li>
              </ul>
            </div>
          </div>
        </section>

        {/* STEP 3: CORE CRUD FEATURES (STUDENT BUILDS THEIR OWN) */}
        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-rose-600 text-white text-xs font-black flex items-center justify-center">
              3
            </span>
            <span>Step 3: Build the 4 Core CRUD Features (Your Own Code &amp; Design!)</span>
          </h2>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Organize your routes in <code className="font-mono bg-slate-100 px-1 rounded">routes/web.php</code>, your logic in <code className="font-mono bg-slate-100 px-1 rounded">app/Http/Controllers/</code>, and your pages in <code className="font-mono bg-slate-100 px-1 rounded">resources/views/</code>. Implement all four core CRUD operations below:
          </p>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-4 space-y-2">
              <div className="text-sm font-extrabold text-emerald-900 flex items-center gap-2">
                <PlusCircle className="w-4 h-4 text-emerald-600" />
                <span>C — Create (Upload Product + Image)</span>
              </div>
              <ul className="text-xs text-slate-700 space-y-1.5 list-disc list-inside leading-relaxed">
                <li>Create an &ldquo;Add New Product&rdquo; form with <code className="font-mono bg-white px-1 rounded border">enctype=&quot;multipart/form-data&quot;</code> and <code className="font-mono bg-white px-1 rounded border">@csrf</code>.</li>
                <li>Include an <code className="font-mono bg-white px-1 rounded border">&lt;input type=&quot;file&quot; name=&quot;image&quot;&gt;</code> field for uploading the product picture.</li>
                <li>Validate inputs (required name, price, stock, category, and valid image file: jpg, jpeg, png, webp).</li>
                <li>Save the uploaded image file into public storage and save its path into the <code className="font-mono bg-white px-1 rounded border">products</code> database table.</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-sky-200 bg-sky-50/40 p-4 space-y-2">
              <div className="text-sm font-extrabold text-sky-900 flex items-center gap-2">
                <Eye className="w-4 h-4 text-sky-600" />
                <span>R — Read (Storefront Catalog &amp; Product Detail)</span>
              </div>
              <ul className="text-xs text-slate-700 space-y-1.5 list-disc list-inside leading-relaxed">
                <li>Display your uploaded products in a clean E-Commerce grid showing each product&apos;s real uploaded image, name, category, price, and stock.</li>
                <li>Use <strong>Pagination</strong> (e.g. 12 or 16 products per page) so your 100+ items load neatly across pages.</li>
                <li>Add a <strong>Search Bar</strong> and <strong>Category Filter</strong> so shoppers can find items easily.</li>
                <li>Clicking a product opens its <strong>Product Detail Page</strong> with full description and photo.</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50/40 p-4 space-y-2">
              <div className="text-sm font-extrabold text-amber-900 flex items-center gap-2">
                <Pencil className="w-4 h-4 text-amber-600" />
                <span>U — Update (Edit Product &amp; Replace Image)</span>
              </div>
              <ul className="text-xs text-slate-700 space-y-1.5 list-disc list-inside leading-relaxed">
                <li>Add an &ldquo;Edit&rdquo; button that opens a form pre-filled with the product&apos;s current values and current photo preview.</li>
                <li>Use <code className="font-mono bg-white px-1 rounded border">@csrf</code> and <code className="font-mono bg-white px-1 rounded border">@method(&apos;PUT&apos;)</code>.</li>
                <li>Allow updating the name, price, stock, category, description, and optionally uploading a new image (keep the old image if no new file is chosen).</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-rose-200 bg-rose-50/40 p-4 space-y-2">
              <div className="text-sm font-extrabold text-rose-900 flex items-center gap-2">
                <Trash2 className="w-4 h-4 text-rose-600" />
                <span>D — Delete (Remove Product)</span>
              </div>
              <ul className="text-xs text-slate-700 space-y-1.5 list-disc list-inside leading-relaxed">
                <li>Add a &ldquo;Delete&rdquo; button using a form with <code className="font-mono bg-white px-1 rounded border">@csrf</code> and <code className="font-mono bg-white px-1 rounded border">@method(&apos;DELETE&apos;)</code>.</li>
                <li>Delete the product record from the database (and remove its old image file from storage).</li>
                <li>Redirect back with a clear success message (e.g. &ldquo;Product deleted successfully&rdquo;).</li>
              </ul>
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-xs text-slate-700 space-y-1">
            <div className="font-extrabold text-slate-900 flex items-center gap-1.5">
              <FolderOpen className="w-4 h-4 text-rose-600" />
              <span>Optional Bonus Features (Up to You!):</span>
            </div>
            <p>
              Once your Core CRUD + Image Upload + 100 Products are complete, you may also add a Shopping Cart, Price Sorting, Stock Badges (&ldquo;Out of Stock&rdquo;), or a Dashboard Summary showing total items and categories.
            </p>
          </div>

          {/* Starter CRUD Web Page with Table (Student customizes it from here!) */}
          <div className="pt-2 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-extrabold text-slate-900">
                Starter CRUD Web Page (Add Product Form + Product Table)
              </h3>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                Starter Template — Customize Design &amp; Add Your Own Features!
              </span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Create <code className="font-mono bg-slate-100 px-1 rounded">resources/views/products/index.blade.php</code> as your starting CRUD page with an Image Upload form and a Product Table. From here, you are free to redesign the UI, add your Storefront cards, Edit page, Search, and Category Filter however you want!
            </p>
            <CommandBox
              id="starter-crud-blade"
              title="resources/views/products/index.blade.php — Starter CRUD Form + Table"
              code={`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My E-Commerce CRUD</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-slate-50 text-slate-800 p-6 max-w-6xl mx-auto space-y-8">
    <h1 class="text-2xl font-extrabold">My E-Commerce Product Manager</h1>

    @if(session('success'))
        <div class="p-3 rounded-lg bg-emerald-100 text-emerald-900 text-sm font-bold">
            {{ session('success') }}
        </div>
    @endif

    {{-- CREATE: Upload Product + Image Form --}}
    <form method="POST" action="{{ route('products.store') }}" enctype="multipart/form-data"
          class="bg-white p-5 rounded-xl border grid sm:grid-cols-2 gap-3">
        @csrf
        <input type="text" name="name" placeholder="Product Name" required class="border rounded-lg px-3 py-2 text-sm">
        <select name="category_id" required class="border rounded-lg px-3 py-2 text-sm">
            @foreach($categories as $category)
                <option value="{{ $category->id }}">{{ $category->name }}</option>
            @endforeach
        </select>
        <input type="number" step="0.01" name="price" placeholder="Price" required class="border rounded-lg px-3 py-2 text-sm">
        <input type="number" name="stock" placeholder="Stock" required class="border rounded-lg px-3 py-2 text-sm">
        <input type="file" name="image" accept="image/*" required class="border rounded-lg px-3 py-2 text-sm sm:col-span-2">
        <textarea name="description" placeholder="Product Description" required class="border rounded-lg px-3 py-2 text-sm sm:col-span-2"></textarea>
        <button class="bg-rose-600 hover:bg-rose-500 text-white py-2 rounded-lg font-bold text-sm sm:col-span-2">
            + Upload Product
        </button>
    </form>

    {{-- READ / UPDATE / DELETE: Products Table --}}
    <div class="bg-white rounded-xl border overflow-x-auto">
        <table class="w-full text-left text-xs">
            <thead class="bg-slate-100 font-bold uppercase text-slate-600">
                <tr>
                    <th class="p-3">Image</th>
                    <th class="p-3">Product Name</th>
                    <th class="p-3">Category</th>
                    <th class="p-3">Price</th>
                    <th class="p-3">Stock</th>
                    <th class="p-3 text-right">Actions</th>
                </tr>
            </thead>
            <tbody class="divide-y">
                @forelse($products as $product)
                    <tr>
                        <td class="p-3">
                            <img src="{{ asset('storage/' . $product->image) }}" alt="{{ $product->name }}"
                                 class="w-14 h-14 object-cover rounded-lg border">
                        </td>
                        <td class="p-3 font-bold">{{ $product->name }}</td>
                        <td class="p-3">{{ $product->category->name }}</td>
                        <td class="p-3 font-mono">₱{{ number_format($product->price, 2) }}</td>
                        <td class="p-3">{{ $product->stock }}</td>
                        <td class="p-3 text-right space-x-2">
                            <a href="{{ route('products.edit', $product) }}" class="text-indigo-600 font-bold hover:underline">Edit</a>
                            <form method="POST" action="{{ route('products.destroy', $product) }}" class="inline">
                                @csrf @method('DELETE')
                                <button class="text-rose-600 font-bold hover:underline">Delete</button>
                            </form>
                        </td>
                    </tr>
                @empty
                    <tr>
                        <td colspan="6" class="p-6 text-center text-slate-400">No products uploaded yet.</td>
                    </tr>
                @endforelse
            </tbody>
        </table>
    </div>

    <div>{{ $products->links() }}</div>
</body>
</html>`}
            />
          </div>
        </section>

        {/* STEP 4: UPLOAD 100+ PRODUCTS & VERIFY */}
        <section className="bg-white rounded-3xl border-2 border-rose-200 p-6 sm:p-8 shadow-sm space-y-5">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-rose-600 text-white text-xs font-black flex items-center justify-center">
              4
            </span>
            <span>Step 4: Upload At Least 100 Products With Images &amp; Test Your Store</span>
          </h2>

          <div className="rounded-xl bg-sky-50 border border-sky-200 p-4 space-y-1.5">
            <div className="text-xs font-extrabold text-sky-900 flex items-center gap-1.5">
              <MousePointerClick className="w-4 h-4 text-sky-600" />
              <span>What to Do Next:</span>
            </div>
            <ol className="list-decimal list-inside space-y-1 text-xs text-sky-950 leading-relaxed">
              <li>Start your Laravel server in VS Code Terminal by running <code className="font-mono bg-white px-1 rounded">php artisan serve</code>.</li>
              <li>Open Google Chrome and go to <code className="font-mono bg-white px-1 rounded">http://127.0.0.1:8000</code>.</li>
              <li>Open your <strong>Add Product</strong> page and upload <strong>at least 100 products</strong>, each with a real image, category, name, price, stock, and description.</li>
              <li>Verify that all 100+ images load cleanly on your Storefront Catalog (no broken image icons!).</li>
              <li>Test <strong>Edit</strong> and <strong>Delete</strong> on a test product to prove full CRUD works.</li>
              <li>Run the Tinker verification command below and take a screenshot showing <strong>100 or more products</strong> in your database.</li>
            </ol>
          </div>

          <CommandBox
            id="cmd-verify"
            title="Terminal — Run Server & Verify You Have 100+ Products With Images"
            code={`# Start your website
php artisan serve

# Verify total products and products with images in your database:
php artisan tinker --execute="echo 'Total Products: ' . App\\Models\\Product::count() . PHP_EOL . 'With Images: ' . App\\Models\\Product::whereNotNull('image')->count();"`}
          />
        </section>

        {/* STEP 5: UPLOAD TO GITHUB SO THEY CAN SHARE */}
        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-slate-900 text-white text-xs font-black flex items-center justify-center">
              5
            </span>
            <span>Step 5: Upload Your E-Commerce Project to GitHub (So You Can Share It!)</span>
          </h2>

          <div className="rounded-xl bg-sky-50 border border-sky-200 p-4 space-y-1.5">
            <div className="text-xs font-extrabold text-sky-900 flex items-center gap-1.5">
              <MousePointerClick className="w-4 h-4 text-sky-600" />
              <span>How to Upload &amp; Share Your Project on GitHub (Exact Clicks):</span>
            </div>
            <ol className="list-decimal list-inside space-y-1 text-xs text-sky-950 leading-relaxed">
              <li>Open Google Chrome and go to <strong>https://github.com</strong>, then sign in to your GitHub account.</li>
              <li>At the top-right corner, click the <strong>+</strong> button &rarr; click <strong>New repository</strong>.</li>
              <li>Under <strong>Repository name</strong>, type <code className="font-mono bg-white px-1 rounded">laravel-ecommerce</code>, keep it <strong>Public</strong> (so your instructor can open it), and click the green <strong>Create repository</strong> button.</li>
              <li>Copy your new GitHub repository link (example: <code className="font-mono bg-white px-1 rounded">https://github.com/your-username/laravel-ecommerce.git</code>).</li>
              <li>Go back to <strong>VS Code</strong> &rarr; open <strong>Terminal</strong> inside your <code className="font-mono bg-white px-1 rounded">my-ecommerce</code> folder &rarr; run the commands below (replace <code className="font-mono bg-white px-1 rounded">YOUR-USERNAME</code> with your real GitHub username!).</li>
              <li>Refresh your GitHub page in Chrome to verify all your files are uploaded, then copy the page URL to submit and share!</li>
            </ol>
          </div>

          <CommandBox
            id="cmd-github"
            title="Terminal — Upload Your Laravel E-Commerce Project to GitHub"
            code={`git init
git add .
git commit -m "My Laravel 11 E-Commerce Practical Exam"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/laravel-ecommerce.git
git push -u origin main`}
          />

          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-xs text-slate-600 leading-relaxed">
            <strong>Good to Know:</strong> Laravel&apos;s built-in <code className="font-mono bg-white px-1 rounded border">.gitignore</code> automatically skips the huge <code className="font-mono bg-white px-1 rounded border">vendor/</code> folder and private <code className="font-mono bg-white px-1 rounded border">.env</code> file so your upload is fast and safe. Also export/include your SQLite file or <code className="font-mono bg-white px-1 rounded border">.sql</code> dump if your instructor asks to test your 100+ uploaded items directly!
          </div>
        </section>

        {/* Interactive Progress Checklist */}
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
                  <th className="py-2.5 px-3 font-extrabold">Area</th>
                  <th className="py-2.5 px-3 font-extrabold">Expected Output</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="py-2.5 px-3 font-bold text-slate-900">Database &amp; Image Column</td>
                  <td className="py-2.5 px-3 text-slate-600">Working categories &amp; products tables with an image column saving real uploaded file paths.</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-bold text-slate-900">100+ Student-Uploaded Products</td>
                  <td className="py-2.5 px-3 text-slate-600">At least 100 real products uploaded by the student with real images (verified in database &amp; storefront).</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-bold text-slate-900">Create + Image Upload</td>
                  <td className="py-2.5 px-3 text-slate-600">Adding a new product uploads the image to storage, saves it to the database, and displays it immediately.</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-bold text-slate-900">Read (Storefront &amp; Detail)</td>
                  <td className="py-2.5 px-3 text-slate-600">Clean product grid with real images, working Pagination, Search, Category Filter, and Product Detail page.</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-bold text-slate-900">Update &amp; Delete</td>
                  <td className="py-2.5 px-3 text-slate-600">Editing updates product info/image; Deleting removes the product cleanly using @csrf &amp; @method.</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-bold text-slate-900">Originality &amp; Submission</td>
                  <td className="py-2.5 px-3 text-slate-600">Your own Blade UI design and code pushed to GitHub along with database &amp; browser screenshots.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Large Prominent Submission Section — GitHub Repository Link */}
        <section className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-rose-950 text-slate-100 p-8 sm:p-10 shadow-xl border-2 border-rose-500/40 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/20 border border-rose-400/40 text-xs font-extrabold uppercase tracking-wider text-rose-300">
                <FileCheck className="w-4 h-4" />
                <span>Final Exam Submission</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Submit Your Public GitHub Repository Link
              </h2>
            </div>

            <Link
              href="/courses/laravel-framework"
              className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs sm:text-sm font-bold transition shrink-0 text-center inline-flex items-center justify-center gap-2 shadow-md"
            >
              <Globe className="w-4 h-4" />
              <span>Back to Laravel Course</span>
            </Link>
          </div>

          <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-3xl">
            Your official submission for this Practical Exam is your <strong>GitHub Repository Link</strong> containing your complete Laravel 11 E-Commerce project. Make sure your repository is set to <strong>Public</strong> so your instructor can open, inspect, and verify your work!
          </p>

          <div className="rounded-2xl bg-slate-950/90 border border-slate-700 p-4 sm:p-5 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Format of the Link You Will Submit:
            </div>
            <div className="font-mono text-sm sm:text-base font-extrabold text-emerald-300 break-all">
              https://github.com/YOUR-USERNAME/laravel-ecommerce
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-200">
            <div className="rounded-xl bg-white/5 border border-white/10 p-4 space-y-1">
              <div className="font-extrabold text-rose-300">1. Complete Laravel Source Code</div>
              <p className="text-slate-300 text-xs leading-relaxed">
                Includes your migrations, models, controllers, routes, and custom Blade CRUD views pushed to <code className="font-mono text-white">main</code>.
              </p>
            </div>
            <div className="rounded-xl bg-white/5 border border-white/10 p-4 space-y-1">
              <div className="font-extrabold text-amber-300">2. Proof of 100+ Uploaded Products &amp; Images</div>
              <p className="text-slate-300 text-xs leading-relaxed">
                Include your database file/export (or screenshots in README) showing <strong>&ge; 100 student-uploaded products with images</strong> and working CRUD.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
