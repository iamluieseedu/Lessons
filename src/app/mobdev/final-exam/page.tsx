'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Smartphone,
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
  Server,
  Code2,
  Layers,
  Globe,
  Wifi,
} from 'lucide-react';

const CHECKLIST_ITEMS = [
  { id: 'xampp', label: 'Started Apache and MySQL in XAMPP Control Panel (both are green)' },
  { id: 'db', label: 'Created database "shopeasy_db" and table "products" in phpMyAdmin with starter items' },
  { id: 'php', label: 'Created folder C:\\xampp\\htdocs\\shopeasy_api\\ with all 5 PHP files (db, get, add, update, delete)' },
  { id: 'apitest', label: 'Tested http://localhost/shopeasy_api/get_products.php in Chrome and saw JSON output' },
  { id: 'android', label: 'Created "ShopEasyApp" in Android Studio (Kotlin), added Volley dependency, and clicked Sync Now' },
  { id: 'manifest', label: 'Added INTERNET permission and usesCleartextTraffic="true" in AndroidManifest.xml' },
  { id: 'layouts', label: 'Created activity_main.xml, item_product.xml, and activity_product_form.xml' },
  { id: 'kotlin', label: 'Added Product.kt, ProductAdapter.kt, MainActivity.kt, and ProductFormActivity.kt' },
  { id: 'crud', label: 'Tested CREATE, READ, UPDATE, and DELETE on the Android Emulator and saw live changes in phpMyAdmin' },
  { id: 'github', label: 'Uploaded both the Android project and PHP API folder to a Public GitHub repository' },
];

export default function MobDevFinalExamPage() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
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
    <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 text-slate-100 shadow-md">
      <div className="px-5 py-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-3">
        <span className="text-xs sm:text-sm font-mono font-bold text-slate-200 flex items-center gap-2 tracking-normal">
          <Terminal className="w-4 h-4 text-sky-400 shrink-0" />
          <span className="truncate">{title}</span>
        </span>
        <button
          type="button"
          onClick={() => copyCode(code, id)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-sky-600 hover:bg-sky-500 text-white transition shrink-0"
        >
          {copiedKey === id ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy Code</span>
            </>
          )}
        </button>
      </div>
      <pre className="p-5 sm:p-6 text-[13px] sm:text-sm font-mono leading-7 overflow-x-auto text-slate-100">
        <code>{code}</code>
      </pre>
    </div>
  );

  const ClickSteps = ({ title = 'What to Click (Follow in Order):', steps }: { title?: string; steps: string[] }) => (
    <div className="rounded-2xl bg-sky-50/90 border border-sky-200 p-5 sm:p-6 space-y-3">
      <div className="text-sm sm:text-base font-extrabold text-sky-950 flex items-center gap-2">
        <MousePointerClick className="w-5 h-5 text-sky-600 shrink-0" />
        <span>{title}</span>
      </div>
      <ol className="list-decimal list-outside pl-5 space-y-2.5 text-sm sm:text-[15px] text-slate-800 leading-7">
        {steps.map((step, i) => (
          <li key={i} className="pl-1">
            {step}
          </li>
        ))}
      </ol>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 font-sans pb-28 antialiased selection:bg-sky-500 selection:text-white">
      {/* Sticky Top Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 px-5 sm:px-8 py-4 shadow-sm">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-sky-600 text-white flex items-center justify-center shadow-sm">
              <Smartphone className="w-5 h-5" />
            </span>
            <div>
              <div className="font-extrabold text-sm sm:text-base text-slate-900">
                Mob Dev 1: Final Practical Exam
              </div>
              <div className="text-xs font-semibold text-sky-700">
                E-Commerce Android App (Kotlin + XAMPP MySQL CRUD)
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/mobdev/exam.html"
              className="text-xs sm:text-sm font-semibold text-slate-600 hover:text-slate-900 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 transition hidden sm:inline-flex items-center gap-1.5"
            >
              <span>Midterm Exam (Static)</span>
            </Link>
            <Link
              href="/"
              className="text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-900 px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 transition inline-flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Portal</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-5 sm:px-8 pt-12 space-y-12">
        {/* Hero Banner */}
        <header className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950 text-white p-8 sm:p-10 shadow-xl border border-slate-800 space-y-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-mono font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-400/30">
              IT-MD1 &bull; Final Practical Exam
            </span>
            <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
              Android Kotlin + XAMPP MySQL + Full CRUD
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-snug">
            ShopEasy: E-Commerce Android App Connected to XAMPP MySQL Database
          </h1>

          <p className="text-base sm:text-lg text-slate-200 leading-8 max-w-3xl">
            In this Final Exam, you will build a real, database-powered <strong>E-Commerce Android Application</strong> in <strong>Android Studio (Kotlin + XML)</strong> connected to a <strong>XAMPP MySQL Database</strong> through a simple PHP API. Every step below is written cleanly with exact clicks, folder locations, and ready-to-follow code so you can complete full <strong>CREATE, READ, UPDATE, and DELETE (CRUD)</strong> on Android!
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
            <div className="rounded-2xl bg-white/5 border border-white/10 p-4 space-y-1">
              <div className="text-xs font-bold uppercase text-slate-400">Mobile App</div>
              <div className="text-lg font-extrabold text-sky-300">Kotlin + XML</div>
              <div className="text-xs text-slate-300">Android Studio</div>
            </div>
            <div className="rounded-2xl bg-white/5 border border-white/10 p-4 space-y-1">
              <div className="text-xs font-bold uppercase text-slate-400">Database</div>
              <div className="text-lg font-extrabold text-amber-300">XAMPP MySQL</div>
              <div className="text-xs text-slate-300">phpMyAdmin</div>
            </div>
            <div className="rounded-2xl bg-white/5 border border-white/10 p-4 space-y-1">
              <div className="text-xs font-bold uppercase text-slate-400">Bridge</div>
              <div className="text-lg font-extrabold text-emerald-300">PHP + Volley</div>
              <div className="text-xs text-slate-300">JSON REST API</div>
            </div>
            <div className="rounded-2xl bg-white/5 border border-white/10 p-4 space-y-1">
              <div className="text-xs font-bold uppercase text-slate-400">Core Feature</div>
              <div className="text-lg font-extrabold text-rose-300">Full CRUD</div>
              <div className="text-xs text-slate-300">Add, View, Edit, Delete</div>
            </div>
          </div>
        </header>

        {/* How Android Connects to XAMPP (Simple Visual Explanation) */}
        <section className="bg-white rounded-3xl border border-slate-200 p-7 sm:p-10 shadow-xs space-y-5">
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 flex items-center gap-2.5">
            <Layers className="w-6 h-6 text-sky-600" />
            <span>How Android Talks to Your XAMPP Database</span>
          </h2>
          <p className="text-base text-slate-700 leading-8">
            An Android phone cannot connect directly to MySQL by itself. Instead, it sends an HTTP request using <strong>Volley</strong> to a small <strong>PHP file</strong> inside your XAMPP <code className="font-mono text-sm bg-slate-100 px-2 py-0.5 rounded">htdocs</code> folder. PHP talks to MySQL and sends back clean JSON data to your Android screen:
          </p>
          <div className="grid sm:grid-cols-3 gap-4 pt-1">
            <div className="rounded-2xl bg-sky-50 border border-sky-200 p-5 space-y-1.5">
              <div className="text-sm font-extrabold text-sky-900">1. Android App (Kotlin)</div>
              <p className="text-sm text-slate-700 leading-6">
                Shows your E-Commerce screen and sends requests to <code className="font-mono text-xs bg-white px-1.5 py-0.5 rounded border">http://10.0.2.2/shopeasy_api/</code>.
              </p>
            </div>
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-5 space-y-1.5">
              <div className="text-sm font-extrabold text-amber-900">2. XAMPP Apache (PHP API)</div>
              <p className="text-sm text-slate-700 leading-6">
                Receives the Android request inside <code className="font-mono text-xs bg-white px-1.5 py-0.5 rounded border">C:\xampp\htdocs\shopeasy_api\</code> and runs SQL queries.
              </p>
            </div>
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5 space-y-1.5">
              <div className="text-sm font-extrabold text-emerald-900">3. XAMPP MySQL Database</div>
              <p className="text-sm text-slate-700 leading-6">
                Permanently saves all your E-Commerce products in the <code className="font-mono text-xs bg-white px-1.5 py-0.5 rounded border">shopeasy_db</code> database.
              </p>
            </div>
          </div>
        </section>

        {/* STEP 1: XAMPP MYSQL DATABASE */}
        <section className="bg-white rounded-3xl border border-slate-200 p-7 sm:p-10 shadow-xs space-y-6">
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-sky-600 text-white text-base font-black flex items-center justify-center shrink-0">
              1
            </span>
            <span>Set Up Your MySQL Database in XAMPP</span>
          </h2>

          <ClickSteps
            steps={[
              'Open XAMPP Control Panel on your computer.',
              'Click the "Start" button beside Apache, and click the "Start" button beside MySQL (wait until both turn green).',
              'Click the "Admin" button beside MySQL — Google Chrome will automatically open phpMyAdmin (http://localhost/phpmyadmin).',
              'On the left sidebar of phpMyAdmin, click "New".',
              'Type "shopeasy_db" as the Database Name and click "Create".',
              'Click the "SQL" tab at the top bar, paste the SQL code below, and click the "Go" button at the bottom right.',
            ]}
          />

          <CodeBlock
            id="mobdev-sql"
            title="phpMyAdmin → SQL Tab (Creates products table + 3 starter items)"
            code={`CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    category VARCHAR(80) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    stock INT NOT NULL DEFAULT 0,
    description TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO products (name, category, price, stock, description) VALUES
('Wireless Bluetooth Earbuds', 'Electronics', 899.00, 25, 'Noise-canceling earbuds with 24-hour charging case.'),
('Classic Canvas Sneakers', 'Footwear', 1450.00, 15, 'Lightweight everyday sneakers with breathable sole.'),
('Insulated Tumbler 1L', 'Accessories', 499.00, 40, 'Keeps drinks cold for 24 hours and hot for 12 hours.');`}
          />
        </section>

        {/* STEP 2: PHP API IN HTDOCS */}
        <section className="bg-white rounded-3xl border border-slate-200 p-7 sm:p-10 shadow-xs space-y-6">
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-sky-600 text-white text-base font-black flex items-center justify-center shrink-0">
              2
            </span>
            <span>Create the 5 PHP API Files Inside XAMPP htdocs</span>
          </h2>

          <ClickSteps
            steps={[
              'Open File Explorer on Windows and go to: C:\\xampp\\htdocs\\',
              'Create a brand-new folder named "shopeasy_api" (Full path: C:\\xampp\\htdocs\\shopeasy_api).',
              'Open VS Code → click File → Open Folder → select "C:\\xampp\\htdocs\\shopeasy_api".',
              'Create the 5 PHP files below inside that folder (click New File for each one, paste the code, and press Ctrl + S to Save).',
              'Test it! Open Google Chrome and visit: http://localhost/shopeasy_api/get_products.php — you should see your 3 products in JSON format!',
            ]}
          />

          <CodeBlock
            id="php-db"
            title="File 1: C:\xampp\htdocs\shopeasy_api\db.php"
            code={`<?php
header("Content-Type: application/json; charset=UTF-8");

$host = "localhost";
$user = "root";
$pass = "";
$dbname = "shopeasy_db";

$conn = new mysqli($host, $user, $pass, $dbname);

if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => "Database connection failed"]);
    exit();
}
?>`}
          />

          <CodeBlock
            id="php-get"
            title="File 2: C:\xampp\htdocs\shopeasy_api\get_products.php (READ)"
            code={`<?php
require_once "db.php";

$result = $conn->query("SELECT * FROM products ORDER BY id DESC");
$products = [];

while ($row = $result->fetch_assoc()) {
    $products[] = $row;
}

echo json_encode($products);
$conn->close();
?>`}
          />

          <CodeBlock
            id="php-add"
            title="File 3: C:\xampp\htdocs\shopeasy_api\add_product.php (CREATE)"
            code={`<?php
require_once "db.php";

$name        = $_POST['name'] ?? '';
$category    = $_POST['category'] ?? '';
$price       = $_POST['price'] ?? 0;
$stock       = $_POST['stock'] ?? 0;
$description = $_POST['description'] ?? '';

if (trim($name) === '') {
    echo json_encode(["status" => "error", "message" => "Product name is required"]);
    exit();
}

$stmt = $conn->prepare("INSERT INTO products (name, category, price, stock, description) VALUES (?, ?, ?, ?, ?)");
$stmt->bind_param("ssdis", $name, $category, $price, $stock, $description);

if ($stmt->execute()) {
    echo json_encode(["status" => "success", "message" => "Product added!"]);
} else {
    echo json_encode(["status" => "error", "message" => "Failed to add product"]);
}

$stmt->close();
$conn->close();
?>`}
          />

          <CodeBlock
            id="php-update"
            title="File 4: C:\xampp\htdocs\shopeasy_api\update_product.php (UPDATE)"
            code={`<?php
require_once "db.php";

$id          = intval($_POST['id'] ?? 0);
$name        = $_POST['name'] ?? '';
$category    = $_POST['category'] ?? '';
$price       = $_POST['price'] ?? 0;
$stock       = $_POST['stock'] ?? 0;
$description = $_POST['description'] ?? '';

$stmt = $conn->prepare("UPDATE products SET name=?, category=?, price=?, stock=?, description=? WHERE id=?");
$stmt->bind_param("ssdisi", $name, $category, $price, $stock, $description, $id);

if ($stmt->execute()) {
    echo json_encode(["status" => "success", "message" => "Product updated!"]);
} else {
    echo json_encode(["status" => "error", "message" => "Failed to update product"]);
}

$stmt->close();
$conn->close();
?>`}
          />

          <CodeBlock
            id="php-delete"
            title="File 5: C:\xampp\htdocs\shopeasy_api\delete_product.php (DELETE)"
            code={`<?php
require_once "db.php";

$id = intval($_POST['id'] ?? 0);

$stmt = $conn->prepare("DELETE FROM products WHERE id=?");
$stmt->bind_param("i", $id);

if ($stmt->execute()) {
    echo json_encode(["status" => "success", "message" => "Product deleted!"]);
} else {
    echo json_encode(["status" => "error", "message" => "Failed to delete product"]);
}

$stmt->close();
$conn->close();
?>`}
          />
        </section>

        {/* STEP 3: ANDROID STUDIO PROJECT & PERMISSIONS */}
        <section className="bg-white rounded-3xl border border-slate-200 p-7 sm:p-10 shadow-xs space-y-6">
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-sky-600 text-white text-base font-black flex items-center justify-center shrink-0">
              3
            </span>
            <span>Create Android Studio Project, Add Volley &amp; Internet Permission</span>
          </h2>

          <ClickSteps
            steps={[
              'Open Android Studio and click "New Project".',
              'Choose "Empty Activity" (or "Empty Views Activity" on newer Android Studio) and click Next.',
              'Set Name: "ShopEasyApp", Package name: "com.example.shopeasyapp", Language: "Kotlin", Minimum SDK: "API 21 (Android 5.0)", then click Finish.',
              'Wait for Gradle to finish loading at the bottom right.',
              'In the left Project panel, expand "Gradle Scripts" → open "build.gradle (Module: app)". Add the Volley line inside dependencies { ... }, then click "Sync Now" at the top right!',
              'Next, expand "app" → "manifests" → open "AndroidManifest.xml". Add the INTERNET permission and usesCleartextTraffic="true" as shown below.',
            ]}
          />

          <CodeBlock
            id="android-gradle"
            title="Gradle Scripts → build.gradle (Module: app) — Add inside dependencies { }"
            code={`dependencies {
    // ... keep your existing dependencies here ...
    implementation 'com.android.volley:volley:1.2.1'
}`}
          />

          <CodeBlock
            id="android-manifest"
            title="app → manifests → AndroidManifest.xml"
            code={`<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="com.example.shopeasyapp">

    <!-- 1. Allow the app to connect to XAMPP over HTTP -->
    <uses-permission android:name="android.permission.INTERNET" />

    <!-- 2. Add android:usesCleartextTraffic="true" so http://10.0.2.2 works! -->
    <application
        android:allowBackup="true"
        android:icon="@mipmap/ic_launcher"
        android:label="ShopEasy"
        android:roundIcon="@mipmap/ic_launcher_round"
        android:supportsRtl="true"
        android:theme="@style/Theme.AppCompat.Light.DarkActionBar"
        android:usesCleartextTraffic="true">

        <activity android:name=".ProductFormActivity" />
        <activity
            android:name=".MainActivity"
            android:exported="true">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>
</manifest>`}
          />

          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-5 flex items-start gap-3 text-sm text-amber-950 leading-7">
            <Wifi className="w-5 h-5 text-amber-600 shrink-0 mt-1" />
            <div>
              <strong>Emulator vs Real Phone URL Tip:</strong> On the Android Studio Emulator, your computer&apos;s <code className="font-mono bg-amber-100 px-1.5 py-0.5 rounded">localhost</code> is always <code className="font-mono font-bold bg-amber-100 px-1.5 py-0.5 rounded">http://10.0.2.2/shopeasy_api/</code>. If you test on a physical Android phone connected to the same Wi-Fi, run <code className="font-mono bg-amber-100 px-1.5 py-0.5 rounded">ipconfig</code> in Windows Command Prompt and replace <code className="font-mono bg-amber-100 px-1.5 py-0.5 rounded">10.0.2.2</code> with your PC&apos;s IPv4 address (e.g. <code className="font-mono bg-amber-100 px-1.5 py-0.5 rounded">192.168.1.15</code>).
            </div>
          </div>
        </section>

        {/* STEP 4: XML LAYOUTS */}
        <section className="bg-white rounded-3xl border border-slate-200 p-7 sm:p-10 shadow-xs space-y-6">
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-sky-600 text-white text-base font-black flex items-center justify-center shrink-0">
              4
            </span>
            <span>Build the 3 Android XML Screens</span>
          </h2>

          <ClickSteps
            steps={[
              'In Android Studio left sidebar, expand "app" → "res" → "layout".',
              'Open "activity_main.xml", switch to Code view (top right of editor), replace everything with Box A, and press Ctrl + S.',
              'Right-click the "layout" folder → New → Layout Resource File → name it "item_product.xml" → click OK → paste Box B.',
              'Right-click the "layout" folder → New → Layout Resource File → name it "activity_product_form.xml" → click OK → paste Box C.',
            ]}
          />

          <CodeBlock
            id="xml-main"
            title="Box A: app/res/layout/activity_main.xml (Main E-Commerce Store Screen)"
            code={`<?xml version="1.0" encoding="utf-8"?>
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:orientation="vertical"
    android:background="#F8FAFC"
    android:padding="16dp">

    <TextView
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:text="ShopEasy Store"
        android:textSize="24sp"
        android:textStyle="bold"
        android:textColor="#0F172A" />

    <TextView
        android:id="@+id/tvCount"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:text="Loading products from XAMPP..."
        android:textSize="14sp"
        android:textColor="#475569"
        android:layout_marginTop="4dp"
        android:layout_marginBottom="14dp" />

    <LinearLayout
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:orientation="horizontal"
        android:layout_marginBottom="14dp">

        <Button
            android:id="@+id/btnAddProduct"
            android:layout_width="0dp"
            android:layout_height="48dp"
            android:layout_weight="1"
            android:text="+ Add Product"
            android:backgroundTint="#0284C7"
            android:textColor="#FFFFFF"
            android:textStyle="bold" />

        <Button
            android:id="@+id/btnRefresh"
            android:layout_width="wrap_content"
            android:layout_height="48dp"
            android:layout_marginStart="8dp"
            android:text="Refresh"
            android:backgroundTint="#334155"
            android:textColor="#FFFFFF" />
    </LinearLayout>

    <ListView
        android:id="@+id/listViewProducts"
        android:layout_width="match_parent"
        android:layout_height="0dp"
        android:layout_weight="1"
        android:divider="@android:color/transparent"
        android:dividerHeight="10dp" />

</LinearLayout>`}
          />

          <CodeBlock
            id="xml-item"
            title="Box B: app/res/layout/item_product.xml (Single Product Card Row)"
            code={`<?xml version="1.0" encoding="utf-8"?>
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:orientation="vertical"
    android:background="#FFFFFF"
    android:padding="16dp"
    android:elevation="2dp">

    <TextView
        android:id="@+id/tvCategory"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="CATEGORY"
        android:textSize="11sp"
        android:textStyle="bold"
        android:textColor="#0284C7" />

    <TextView
        android:id="@+id/tvName"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:text="Product Name"
        android:textSize="18sp"
        android:textStyle="bold"
        android:textColor="#0F172A"
        android:layout_marginTop="2dp" />

    <TextView
        android:id="@+id/tvPriceStock"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:text="PHP 0.00  •  Stock: 0"
        android:textSize="15sp"
        android:textStyle="bold"
        android:textColor="#059669"
        android:layout_marginTop="4dp" />

    <TextView
        android:id="@+id/tvDescription"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:text="Description"
        android:textSize="13sp"
        android:textColor="#475569"
        android:layout_marginTop="4dp" />

    <LinearLayout
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:orientation="horizontal"
        android:layout_marginTop="12dp">

        <Button
            android:id="@+id/btnEdit"
            android:layout_width="0dp"
            android:layout_height="40dp"
            android:layout_weight="1"
            android:text="Edit"
            android:textSize="13sp"
            android:backgroundTint="#4F46E5"
            android:textColor="#FFFFFF" />

        <Button
            android:id="@+id/btnDelete"
            android:layout_width="0dp"
            android:layout_height="40dp"
            android:layout_weight="1"
            android:layout_marginStart="8dp"
            android:text="Delete"
            android:textSize="13sp"
            android:backgroundTint="#E11D48"
            android:textColor="#FFFFFF" />
    </LinearLayout>
</LinearLayout>`}
          />

          <CodeBlock
            id="xml-form"
            title="Box C: app/res/layout/activity_product_form.xml (Add & Edit Product Screen)"
            code={`<?xml version="1.0" encoding="utf-8"?>
<ScrollView xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:background="#F8FAFC"
    android:padding="20dp">

    <LinearLayout
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:orientation="vertical">

        <TextView
            android:id="@+id/tvFormTitle"
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:text="Add New Product"
            android:textSize="22sp"
            android:textStyle="bold"
            android:textColor="#0F172A"
            android:layout_marginBottom="16dp" />

        <EditText
            android:id="@+id/etName"
            android:layout_width="match_parent"
            android:layout_height="50dp"
            android:hint="Product Name (e.g. Gaming Mouse)"
            android:background="#FFFFFF"
            android:padding="12dp"
            android:layout_marginBottom="12dp" />

        <EditText
            android:id="@+id/etCategory"
            android:layout_width="match_parent"
            android:layout_height="50dp"
            android:hint="Category (e.g. Electronics, Shoes)"
            android:background="#FFFFFF"
            android:padding="12dp"
            android:layout_marginBottom="12dp" />

        <EditText
            android:id="@+id/etPrice"
            android:layout_width="match_parent"
            android:layout_height="50dp"
            android:hint="Price (e.g. 599.00)"
            android:inputType="numberDecimal"
            android:background="#FFFFFF"
            android:padding="12dp"
            android:layout_marginBottom="12dp" />

        <EditText
            android:id="@+id/etStock"
            android:layout_width="match_parent"
            android:layout_height="50dp"
            android:hint="Stock Quantity (e.g. 20)"
            android:inputType="number"
            android:background="#FFFFFF"
            android:padding="12dp"
            android:layout_marginBottom="12dp" />

        <EditText
            android:id="@+id/etDescription"
            android:layout_width="match_parent"
            android:layout_height="110dp"
            android:hint="Short product description..."
            android:gravity="top"
            android:background="#FFFFFF"
            android:padding="12dp"
            android:layout_marginBottom="20dp" />

        <Button
            android:id="@+id/btnSave"
            android:layout_width="match_parent"
            android:layout_height="52dp"
            android:text="Save Product to Database"
            android:textStyle="bold"
            android:backgroundTint="#059669"
            android:textColor="#FFFFFF" />
    </LinearLayout>
</ScrollView>`}
          />
        </section>

        {/* STEP 5: KOTLIN FILES (FULL CRUD) */}
        <section className="bg-white rounded-3xl border border-slate-200 p-7 sm:p-10 shadow-xs space-y-6">
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-sky-600 text-white text-base font-black flex items-center justify-center shrink-0">
              5
            </span>
            <span>Add the 4 Kotlin Files (Complete CRUD Logic)</span>
          </h2>

          <ClickSteps
            steps={[
              'In Android Studio left sidebar, expand "app" → "java" → "com.example.shopeasyapp".',
              'Right-click "com.example.shopeasyapp" → New → Kotlin Class/File → choose "File" → name it "Product" → paste Box A.',
              'Right-click "com.example.shopeasyapp" → New → Kotlin Class/File → name it "ProductAdapter" → paste Box B.',
              'Open the existing "MainActivity.kt" → select all (Ctrl + A) → replace with Box C.',
              'Right-click "com.example.shopeasyapp" → New → Kotlin Class/File → name it "ProductFormActivity" → paste Box D.',
            ]}
          />

          <CodeBlock
            id="kt-product"
            title="Box A: app/java/com.example.shopeasyapp/Product.kt"
            code={`package com.example.shopeasyapp

data class Product(
    val id: Int,
    val name: String,
    val category: String,
    val price: Double,
    val stock: Int,
    val description: String
)`}
          />

          <CodeBlock
            id="kt-adapter"
            title="Box B: app/java/com.example.shopeasyapp/ProductAdapter.kt"
            code={`package com.example.shopeasyapp

import android.content.Context
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.BaseAdapter
import android.widget.Button
import android.widget.TextView

class ProductAdapter(
    private val context: Context,
    private val items: List<Product>,
    private val onEditClick: (Product) -> Unit,
    private val onDeleteClick: (Product) -> Unit
) : BaseAdapter() {

    override fun getCount(): Int = items.size
    override fun getItem(position: Int): Any = items[position]
    override fun getItemId(position: Int): Long = items[position].id.toLong()

    override fun getView(position: Int, convertView: View?, parent: ViewGroup?): View {
        val view = convertView ?: LayoutInflater.from(context)
            .inflate(R.layout.item_product, parent, false)

        val product = items[position]

        view.findViewById<TextView>(R.id.tvCategory).text = product.category.uppercase()
        view.findViewById<TextView>(R.id.tvName).text = product.name
        view.findViewById<TextView>(R.id.tvPriceStock).text =
            "PHP %.2f  •  Stock: %d".format(product.price, product.stock)
        view.findViewById<TextView>(R.id.tvDescription).text = product.description

        view.findViewById<Button>(R.id.btnEdit).setOnClickListener { onEditClick(product) }
        view.findViewById<Button>(R.id.btnDelete).setOnClickListener { onDeleteClick(product) }

        return view
    }
}`}
          />

          <CodeBlock
            id="kt-main"
            title="Box C: app/java/com.example.shopeasyapp/MainActivity.kt (READ & DELETE)"
            code={`package com.example.shopeasyapp

import android.content.Intent
import android.os.Bundle
import android.widget.Button
import android.widget.ListView
import android.widget.TextView
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
import com.android.volley.Request
import com.android.volley.toolbox.StringRequest
import com.android.volley.toolbox.Volley
import org.json.JSONArray

class MainActivity : AppCompatActivity() {

    // Use 10.0.2.2 for Android Emulator (or your PC IPv4 for a real phone)
    private val baseUrl = "http://10.0.2.2/shopeasy_api/"
    private val productList = mutableListOf<Product>()
    private lateinit var adapter: ProductAdapter
    private lateinit var tvCount: TextView

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        tvCount = findViewById(R.id.tvCount)
        val listView = findViewById<ListView>(R.id.listViewProducts)
        val btnAdd = findViewById<Button>(R.id.btnAddProduct)
        val btnRefresh = findViewById<Button>(R.id.btnRefresh)

        adapter = ProductAdapter(
            context = this,
            items = productList,
            onEditClick = { product ->
                val intent = Intent(this, ProductFormActivity::class.java).apply {
                    putExtra("id", product.id)
                    putExtra("name", product.name)
                    putExtra("category", product.category)
                    putExtra("price", product.price.toString())
                    putExtra("stock", product.stock.toString())
                    putExtra("description", product.description)
                }
                startActivity(intent)
            },
            onDeleteClick = { product -> deleteProduct(product.id) }
        )

        listView.adapter = adapter

        btnAdd.setOnClickListener {
            startActivity(Intent(this, ProductFormActivity::class.java))
        }

        btnRefresh.setOnClickListener { loadProducts() }
    }

    override fun onResume() {
        super.onResume()
        loadProducts() // Auto-refresh list whenever returning from Add/Edit screen
    }

    // READ: Fetch all products from MySQL via get_products.php
    private fun loadProducts() {
        val queue = Volley.newRequestQueue(this)
        val request = StringRequest(
            Request.Method.GET,
            baseUrl + "get_products.php",
            { response ->
                productList.clear()
                val jsonArray = JSONArray(response)
                for (i in 0 until jsonArray.length()) {
                    val obj = jsonArray.getJSONObject(i)
                    productList.add(
                        Product(
                            id = obj.getInt("id"),
                            name = obj.getString("name"),
                            category = obj.getString("category"),
                            price = obj.getDouble("price"),
                            stock = obj.getInt("stock"),
                            description = obj.getString("description")
                        )
                    )
                }
                adapter.notifyDataSetChanged()
                tvCount.text = "Total Products in Database: \${productList.size}"
            },
            { error ->
                tvCount.text = "Connection error — check XAMPP Apache & MySQL!"
                Toast.makeText(this, "Error: \${error.message}", Toast.LENGTH_LONG).show()
            }
        )
        queue.add(request)
    }

    // DELETE: Remove product from MySQL via delete_product.php
    private fun deleteProduct(productId: Int) {
        val queue = Volley.newRequestQueue(this)
        val request = object : StringRequest(
            Method.POST,
            baseUrl + "delete_product.php",
            {
                Toast.makeText(this, "Product deleted!", Toast.LENGTH_SHORT).show()
                loadProducts()
            },
            { error ->
                Toast.makeText(this, "Delete failed: \${error.message}", Toast.LENGTH_LONG).show()
            }
        ) {
            override fun getParams(): MutableMap<String, String> =
                hashMapOf("id" to productId.toString())
        }
        queue.add(request)
    }
}`}
          />

          <CodeBlock
            id="kt-form"
            title="Box D: app/java/com.example.shopeasyapp/ProductFormActivity.kt (CREATE & UPDATE)"
            code={`package com.example.shopeasyapp

import android.os.Bundle
import android.widget.Button
import android.widget.EditText
import android.widget.TextView
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
import com.android.volley.toolbox.StringRequest
import com.android.volley.toolbox.Volley

class ProductFormActivity : AppCompatActivity() {

    private val baseUrl = "http://10.0.2.2/shopeasy_api/"
    private var editingId: Int = -1

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_product_form)

        val tvTitle = findViewById<TextView>(R.id.tvFormTitle)
        val etName = findViewById<EditText>(R.id.etName)
        val etCategory = findViewById<EditText>(R.id.etCategory)
        val etPrice = findViewById<EditText>(R.id.etPrice)
        val etStock = findViewById<EditText>(R.id.etStock)
        val etDesc = findViewById<EditText>(R.id.etDescription)
        val btnSave = findViewById<Button>(R.id.btnSave)

        // Check if we opened this screen to EDIT an existing product
        editingId = intent.getIntExtra("id", -1)
        if (editingId != -1) {
            tvTitle.text = "Edit Product #$editingId"
            btnSave.text = "Update Product"
            etName.setText(intent.getStringExtra("name"))
            etCategory.setText(intent.getStringExtra("category"))
            etPrice.setText(intent.getStringExtra("price"))
            etStock.setText(intent.getStringExtra("stock"))
            etDesc.setText(intent.getStringExtra("description"))
        }

        btnSave.setOnClickListener {
            val name = etName.text.toString().trim()
            val category = etCategory.text.toString().trim()
            val price = etPrice.text.toString().trim()
            val stock = etStock.text.toString().trim()
            val desc = etDesc.text.toString().trim()

            if (name.isEmpty() || price.isEmpty()) {
                Toast.makeText(this, "Please fill in Product Name and Price!", Toast.LENGTH_SHORT).show()
                return@setOnClickListener
            }

            val endpoint = if (editingId == -1) "add_product.php" else "update_product.php"
            val queue = Volley.newRequestQueue(this)

            val request = object : StringRequest(
                Method.POST,
                baseUrl + endpoint,
                {
                    val msg = if (editingId == -1) "Product Added!" else "Product Updated!"
                    Toast.makeText(this, msg, Toast.LENGTH_SHORT).show()
                    finish() // Return to MainActivity (auto-refreshes!)
                },
                { error ->
                    Toast.makeText(this, "Save failed: \${error.message}", Toast.LENGTH_LONG).show()
                }
            ) {
                override fun getParams(): MutableMap<String, String> {
                    val params = hashMapOf(
                        "name" to name,
                        "category" to category,
                        "price" to price,
                        "stock" to (if (stock.isEmpty()) "0" else stock),
                        "description" to desc
                    )
                    if (editingId != -1) {
                        params["id"] = editingId.toString()
                    }
                    return params
                }
            }
            queue.add(request)
        }
    }
}`}
          />
        </section>

        {/* STEP 6: RUN & TEST CRUD */}
        <section className="bg-white rounded-3xl border-2 border-emerald-200 p-7 sm:p-10 shadow-xs space-y-6">
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-emerald-600 text-white text-base font-black flex items-center justify-center shrink-0">
              6
            </span>
            <span>Run on Android Emulator &amp; Test Full CRUD</span>
          </h2>

          <ClickSteps
            title="Test Every Feature Before Submitting:"
            steps={[
              'Make sure XAMPP Apache and MySQL are both still running (Green).',
              'In Android Studio, click the green Run (▶) button at the top toolbar to launch ShopEasyApp on your Emulator.',
              'READ Test: Confirm your 3 starter items from phpMyAdmin automatically appear on the Android screen!',
              'CREATE Test: Tap "+ Add Product", type a new item (e.g. "Mechanical Keyboard", Price: 1999), tap Save, and check phpMyAdmin to see the new row saved in MySQL!',
              'UPDATE Test: Tap "Edit" on any product, change its price or stock, tap "Update Product", and verify it updates live!',
              'DELETE Test: Tap "Delete" on a test product and verify it disappears from both the Android app and phpMyAdmin.',
            ]}
          />
        </section>

        {/* Interactive Progress Checklist */}
        <section className="bg-white rounded-3xl border border-slate-200 p-7 sm:p-10 shadow-xs space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 flex items-center gap-2.5">
              <ClipboardCheck className="w-6 h-6 text-emerald-600" />
              <span>Your Final Exam Progress Checklist</span>
            </h2>
            <span className="text-sm font-mono font-extrabold px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-800">
              {completedCount} / {CHECKLIST_ITEMS.length} ({progressPct}%)
            </span>
          </div>

          <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-sky-500 to-emerald-500 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <ul className="space-y-3">
            {CHECKLIST_ITEMS.map((item) => {
              const isDone = Boolean(checked[item.id]);
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => toggleCheck(item.id)}
                    className={`w-full text-left flex items-start gap-3.5 p-4 rounded-2xl border transition ${
                      isDone
                        ? 'bg-emerald-50/80 border-emerald-200 text-emerald-950'
                        : 'bg-slate-50/70 border-slate-200 hover:bg-slate-100 text-slate-800'
                    }`}
                  >
                    <CheckCircle2
                      className={`w-5 h-5 mt-0.5 shrink-0 ${
                        isDone ? 'text-emerald-600' : 'text-slate-300'
                      }`}
                    />
                    <span className={`text-sm sm:text-[15px] font-medium leading-6 ${isDone ? 'line-through opacity-80' : ''}`}>
                      {item.label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Large Prominent Submission Card — GitHub Link */}
        <section className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950 text-slate-100 p-8 sm:p-10 shadow-xl border-2 border-sky-500/40 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/20 border border-sky-400/40 text-xs font-extrabold uppercase tracking-wider text-sky-300">
                <FileCheck className="w-4 h-4" />
                <span>Final Exam Submission</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Submit Your Public GitHub Repository Link
              </h2>
            </div>

            <Link
              href="/"
              className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-bold transition shrink-0 text-center inline-flex items-center justify-center gap-2 shadow-md"
            >
              <Globe className="w-4 h-4" />
              <span>Back to Portal</span>
            </Link>
          </div>

          <p className="text-sm sm:text-base text-slate-200 leading-8 max-w-3xl">
            Upload your <strong>ShopEasyApp Android Project</strong>, your <strong>shopeasy_api PHP files</strong>, and your <strong>exported shopeasy_db.sql file</strong> into a <strong>Public GitHub Repository</strong>, then submit your GitHub link along with screenshots showing CREATE, READ, UPDATE, and DELETE working on your Emulator and phpMyAdmin!
          </p>

          <div className="rounded-2xl bg-slate-950/90 border border-slate-700 p-5 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Format of the Link You Will Submit:
            </div>
            <div className="font-mono text-sm sm:text-base font-extrabold text-emerald-300 break-all">
              https://github.com/YOUR-USERNAME/shopeasy-android-ecommerce
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
