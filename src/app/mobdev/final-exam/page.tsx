'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Smartphone,
  ArrowLeft,
  CheckCircle2,
  Terminal,
  MousePointerClick,
  ClipboardCheck,
  FileCheck,
  Layers,
  Globe,
  Wifi,
  ShieldAlert,
  Video,
  EyeOff,
} from 'lucide-react';

const CHECKLIST_ITEMS = [
  { id: 'name', label: 'Chose your own unique E-Commerce App Name (do NOT use a generic name!)' },
  { id: 'xampp', label: 'Started Apache and MySQL in XAMPP Control Panel (both are green)' },
  { id: 'db', label: 'Created your own MySQL database and "products" table in phpMyAdmin' },
  { id: 'items50', label: 'Populated AT LEAST 50 products inside your MySQL "products" table' },
  { id: 'php', label: 'Created your PHP API folder inside C:\\xampp\\htdocs\\ with all 5 PHP files (db, get, add, update, delete)' },
  { id: 'apitest', label: 'Tested http://localhost/yourstore_api/get_products.php in Chrome and saw all 50+ products in JSON' },
  { id: 'android', label: 'Created your custom-named Android Studio project (Kotlin), added Volley, and clicked Sync Now' },
  { id: 'manifest', label: 'Added INTERNET permission and usesCleartextTraffic="true" in AndroidManifest.xml' },
  { id: 'layouts', label: 'Typed and built activity_main.xml, item_product.xml, and activity_product_form.xml' },
  { id: 'kotlin', label: 'Typed and built Product.kt, ProductAdapter.kt, MainActivity.kt, and ProductFormActivity.kt' },
  { id: 'video', label: 'Recorded a clear Video Walkthrough showing all 50+ items in phpMyAdmin + live CRUD on Android' },
];

export default function MobDevFinalExamPage() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [isObscured, setIsObscured] = useState<boolean>(false);
  const [guardToast, setGuardToast] = useState<string | null>(null);

  const triggerGuardNotice = (msg: string) => {
    setGuardToast(msg);
    window.setTimeout(() => setGuardToast(null), 2600);
  };

  // Anti-copy, anti-right-click, and screenshot-deterrent blur on focus loss / PrintScreen
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if (
        e.key === 'PrintScreen' ||
        ((e.ctrlKey || e.metaKey) && ['c', 'x', 'a', 'u', 's', 'p'].includes(key)) ||
        ((e.ctrlKey || e.metaKey) && e.shiftKey && ['s', 'i', 'j', 'c'].includes(key))
      ) {
        e.preventDefault();
        if (e.key === 'PrintScreen' || (e.shiftKey && key === 's')) {
          setIsObscured(true);
          window.setTimeout(() => setIsObscured(false), 3000);
          triggerGuardNotice('Screenshots are disabled on this exam page — please type the code manually.');
        } else {
          triggerGuardNotice('Copy & shortcuts are disabled — type the code manually in Android Studio!');
        }
      }
    };

    const handleBlur = () => setIsObscured(true);
    const handleFocus = () => setIsObscured(false);
    const handleVisibility = () => setIsObscured(document.hidden);

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('blur', handleBlur);
    window.addEventListener('focus', handleFocus);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('blur', handleBlur);
      window.removeEventListener('focus', handleFocus);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  const toggleCheck = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const completedCount = CHECKLIST_ITEMS.filter((item) => checked[item.id]).length;
  const progressPct = Math.round((completedCount / CHECKLIST_ITEMS.length) * 100);

  const ReadOnlyCodeBlock = ({ title, code }: { title: string; code: string }) => (
    <div
      className="relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 text-slate-100 shadow-md select-none"
      onCopy={(e) => {
        e.preventDefault();
        triggerGuardNotice('Copying code is disabled — type it manually to practice!');
      }}
      onCut={(e) => e.preventDefault()}
      onContextMenu={(e) => {
        e.preventDefault();
        triggerGuardNotice('Right-click is disabled on code blocks.');
      }}
    >
      <div className="px-5 py-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-3">
        <span className="text-xs sm:text-sm font-mono font-bold text-slate-200 flex items-center gap-2">
          <Terminal className="w-4 h-4 text-sky-400 shrink-0" />
          <span className="truncate">{title}</span>
        </span>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold bg-amber-500/15 text-amber-300 border border-amber-400/30 shrink-0">
          <ShieldAlert className="w-3.5 h-3.5" />
          <span>Type Manually</span>
        </span>
      </div>

      <div className="relative">
        {/* Subtle anti-OCR watermark overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.06] flex flex-wrap items-center justify-around gap-10 -rotate-12 select-none"
        >
          {Array.from({ length: 8 }).map((_, idx) => (
            <span key={idx} className="font-mono text-sm font-black tracking-widest text-white whitespace-nowrap">
              MOB DEV FINAL EXAM • TYPE MANUALLY
            </span>
          ))}
        </div>

        <pre
          className={`p-5 sm:p-6 text-[13px] sm:text-sm font-mono leading-7 overflow-x-auto text-slate-100 transition duration-200 ${
            isObscured ? 'blur-lg opacity-20' : ''
          }`}
        >
          <code>{code}</code>
        </pre>

        {isObscured && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/75 text-center p-6 space-y-2">
            <EyeOff className="w-7 h-7 text-amber-400" />
            <div className="text-sm font-extrabold text-white">Code Protected While Window Is Unfocused</div>
            <div className="text-xs text-slate-300 max-w-md">
              Click back inside this browser window to continue reading and typing your code manually.
            </div>
          </div>
        )}
      </div>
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
    <div
      className="min-h-screen bg-[#f8fafc] text-slate-800 font-sans pb-28 antialiased select-none print:hidden"
      onContextMenu={(e) => {
        e.preventDefault();
        triggerGuardNotice('Right-click is disabled on this Final Exam page.');
      }}
      onCopy={(e) => {
        e.preventDefault();
        triggerGuardNotice('Copying is disabled — please type the code manually!');
      }}
    >
      {/* Hide page if user tries to Print / Save as PDF */}
      <style>{`@media print { body { display: none !important; } }`}</style>

      {/* Guard Warning Toast */}
      {guardToast && (
        <div className="fixed bottom-6 right-6 z-50 rounded-xl bg-slate-900 text-amber-300 border border-amber-500/40 px-4 py-3 text-xs sm:text-sm font-bold shadow-2xl flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 shrink-0" />
          <span>{guardToast}</span>
        </div>
      )}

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
                Custom E-Commerce Android App (50+ Items • XAMPP MySQL CRUD)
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
            <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/30">
              50+ Products in MySQL &bull; Video Walkthrough Submission
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-snug">
            Build Your Own E-Commerce Android App with XAMPP MySQL Database (Full CRUD)
          </h1>

          <p className="text-base sm:text-lg text-slate-200 leading-8 max-w-3xl">
            In this Final Exam, you will create your own <strong>custom-named E-Commerce Android App</strong> in <strong>Android Studio (Kotlin + XML)</strong> connected to a <strong>XAMPP MySQL Database</strong> containing <strong>at least 50 products</strong>. Every student must choose their own unique store name (e.g., <em>TechHub, SneakerZone, KapeCart, BookHaven, GadgetMart</em>) and type all code manually to master full <strong>CREATE, READ, UPDATE, and DELETE (CRUD)</strong>.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
            <div className="rounded-2xl bg-white/5 border border-white/10 p-4 space-y-1">
              <div className="text-xs font-bold uppercase text-slate-400">App Name</div>
              <div className="text-lg font-extrabold text-sky-300">Your Own Brand</div>
              <div className="text-xs text-slate-300">Name it yourself!</div>
            </div>
            <div className="rounded-2xl bg-white/5 border border-white/10 p-4 space-y-1">
              <div className="text-xs font-bold uppercase text-slate-400">Database Items</div>
              <div className="text-lg font-extrabold text-amber-300">50+ Products</div>
              <div className="text-xs text-slate-300">Saved in XAMPP MySQL</div>
            </div>
            <div className="rounded-2xl bg-white/5 border border-white/10 p-4 space-y-1">
              <div className="text-xs font-bold uppercase text-slate-400">Core Feature</div>
              <div className="text-lg font-extrabold text-emerald-300">Full CRUD</div>
              <div className="text-xs text-slate-300">PHP API + Volley</div>
            </div>
            <div className="rounded-2xl bg-white/5 border border-white/10 p-4 space-y-1">
              <div className="text-xs font-bold uppercase text-slate-400">Submission</div>
              <div className="text-lg font-extrabold text-rose-300">Video Walkthrough</div>
              <div className="text-xs text-slate-300">App + phpMyAdmin demo</div>
            </div>
          </div>
        </header>

        {/* Exam Integrity Rule */}
        <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 p-5 sm:p-6 flex items-start gap-3.5 text-amber-950">
          <ShieldAlert className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-1 text-sm sm:text-[15px] leading-7">
            <div className="font-extrabold text-amber-900">No Copy-Paste &amp; Choose Your Own App Name</div>
            <p>
              Copy-paste and screenshots are intentionally disabled on this exam guide so you practice typing real Kotlin, XML, PHP, and SQL code yourself. Wherever you see <code className="font-mono font-bold bg-amber-100 px-1.5 py-0.5 rounded">yourstore</code> or <code className="font-mono font-bold bg-amber-100 px-1.5 py-0.5 rounded">YourStoreName</code>, replace it with <strong>your own unique E-Commerce app name</strong>!
            </p>
          </div>
        </div>

        {/* How Android Connects to XAMPP */}
        <section className="bg-white rounded-3xl border border-slate-200 p-7 sm:p-10 shadow-xs space-y-5">
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 flex items-center gap-2.5">
            <Layers className="w-6 h-6 text-sky-600" />
            <span>How Your Android App Talks to XAMPP MySQL</span>
          </h2>
          <p className="text-base text-slate-700 leading-8">
            Android cannot connect directly to MySQL by itself. Instead, your Kotlin app uses <strong>Volley</strong> to call 5 small <strong>PHP files</strong> inside XAMPP&apos;s <code className="font-mono text-sm bg-slate-100 px-2 py-0.5 rounded">htdocs</code> folder. PHP executes the SQL query in MySQL and returns JSON to your phone:
          </p>
          <div className="grid sm:grid-cols-3 gap-4 pt-1">
            <div className="rounded-2xl bg-sky-50 border border-sky-200 p-5 space-y-1.5">
              <div className="text-sm font-extrabold text-sky-900">1. Your Android App (Kotlin)</div>
              <p className="text-sm text-slate-700 leading-6">
                Sends GET/POST requests to <code className="font-mono text-xs bg-white px-1.5 py-0.5 rounded border">http://10.0.2.2/yourstore_api/</code>.
              </p>
            </div>
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-5 space-y-1.5">
              <div className="text-sm font-extrabold text-amber-900">2. XAMPP Apache (PHP API)</div>
              <p className="text-sm text-slate-700 leading-6">
                Located in <code className="font-mono text-xs bg-white px-1.5 py-0.5 rounded border">C:\xampp\htdocs\yourstore_api\</code> — runs SQL safely with prepared statements.
              </p>
            </div>
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5 space-y-1.5">
              <div className="text-sm font-extrabold text-emerald-900">3. XAMPP MySQL (50+ Items)</div>
              <p className="text-sm text-slate-700 leading-6">
                Stores your <strong>50+ E-Commerce products</strong> permanently inside your <code className="font-mono text-xs bg-white px-1.5 py-0.5 rounded border">yourstore_db</code> database.
              </p>
            </div>
          </div>
        </section>

        {/* STEP 1: XAMPP MYSQL DATABASE (50 ITEMS) */}
        <section className="bg-white rounded-3xl border border-slate-200 p-7 sm:p-10 shadow-xs space-y-6">
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-sky-600 text-white text-base font-black flex items-center justify-center shrink-0">
              1
            </span>
            <span>Set Up Your MySQL Database &amp; Add At Least 50 Products</span>
          </h2>

          <ClickSteps
            steps={[
              'Open XAMPP Control Panel and click "Start" on both Apache and MySQL (wait until both turn green).',
              'Click "Admin" beside MySQL to open phpMyAdmin (http://localhost/phpmyadmin).',
              'Click "New" on the left sidebar → name your database after your store (example: yourstore_db) → click "Create".',
              'Click the "SQL" tab at the top bar, type the CREATE TABLE query below, and click "Go".',
              'Important Requirement: Populate AT LEAST 50 realistic products matching your chosen store niche into your "products" table (via SQL INSERT, phpMyAdmin Insert, or your Android Add Product screen!).',
            ]}
          />

          <ReadOnlyCodeBlock
            title="phpMyAdmin → SQL Tab (Create products table + starter rows — expand to 50+ items!)"
            code={`CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    category VARCHAR(80) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    stock INT NOT NULL DEFAULT 0,
    description TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Add at least 50 products matching YOUR store niche!
INSERT INTO products (name, category, price, stock, description) VALUES
('Wireless Bluetooth Earbuds', 'Electronics', 899.00, 25, 'Noise-canceling earbuds with 24-hour charging case.'),
('Classic Canvas Sneakers', 'Footwear', 1450.00, 15, 'Lightweight everyday sneakers with breathable sole.'),
('Insulated Tumbler 1L', 'Accessories', 499.00, 40, 'Keeps drinks cold for 24 hours and hot for 12 hours.');
-- Continue adding until SELECT COUNT(*) FROM products; is >= 50!`}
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
              'Open File Explorer and go to: C:\\xampp\\htdocs\\',
              'Create a new folder named after your store API (example: yourstore_api).',
              'Open VS Code → File → Open Folder → select C:\\xampp\\htdocs\\yourstore_api.',
              'Create the 5 PHP files below and type each one carefully (remember to match $dbname to your database name!).',
              'Test it in Chrome: visit http://localhost/yourstore_api/get_products.php — you should see your products in JSON!',
            ]}
          />

          <ReadOnlyCodeBlock
            title="File 1: C:\xampp\htdocs\yourstore_api\db.php"
            code={`<?php
header("Content-Type: application/json; charset=UTF-8");

$host = "localhost";
$user = "root";
$pass = "";
$dbname = "yourstore_db"; // Replace with YOUR database name

$conn = new mysqli($host, $user, $pass, $dbname);

if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => "Database connection failed"]);
    exit();
}
?>`}
          />

          <ReadOnlyCodeBlock
            title="File 2: C:\xampp\htdocs\yourstore_api\get_products.php (READ)"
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

          <ReadOnlyCodeBlock
            title="File 3: C:\xampp\htdocs\yourstore_api\add_product.php (CREATE)"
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

          <ReadOnlyCodeBlock
            title="File 4: C:\xampp\htdocs\yourstore_api\update_product.php (UPDATE)"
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

          <ReadOnlyCodeBlock
            title="File 5: C:\xampp\htdocs\yourstore_api\delete_product.php (DELETE)"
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
            <span>Create Your Custom-Named Android Project, Add Volley &amp; Permissions</span>
          </h2>

          <ClickSteps
            steps={[
              'Open Android Studio and click "New Project" → choose "Empty Activity" (or "Empty Views Activity") → click Next.',
              'Give your app YOUR OWN unique Name (example: TechHubApp, SneakerZone, KapeCart), Language: Kotlin, Minimum SDK: API 21, then click Finish.',
              'In the left Project sidebar, open Gradle Scripts → build.gradle (Module: app) → add Volley inside dependencies { ... } → click "Sync Now".',
              'Open app → manifests → AndroidManifest.xml → add INTERNET permission, usesCleartextTraffic="true", and register ProductFormActivity.',
            ]}
          />

          <ReadOnlyCodeBlock
            title="Gradle Scripts → build.gradle (Module: app) — Add inside dependencies { }"
            code={`dependencies {
    // Keep your existing dependencies here...
    implementation 'com.android.volley:volley:1.2.1'
}`}
          />

          <ReadOnlyCodeBlock
            title="app → manifests → AndroidManifest.xml (Replace yourstorename with your package)"
            code={`<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="com.example.yourstorename">

    <uses-permission android:name="android.permission.INTERNET" />

    <application
        android:allowBackup="true"
        android:icon="@mipmap/ic_launcher"
        android:label="Your Store Name"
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
              <strong>Emulator vs Real Phone IP Tip:</strong> On the Android Emulator, always use <code className="font-mono font-bold bg-amber-100 px-1.5 py-0.5 rounded">http://10.0.2.2/yourstore_api/</code>. On a real phone over Wi-Fi, run <code className="font-mono bg-amber-100 px-1.5 py-0.5 rounded">ipconfig</code> on your PC and use your IPv4 address (e.g. <code className="font-mono bg-amber-100 px-1.5 py-0.5 rounded">http://192.168.1.15/yourstore_api/</code>).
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
              'In Android Studio left sidebar, open app → res → layout.',
              'Open activity_main.xml (Code view) and type Layout A below — change the header text to YOUR own store name!',
              'Right-click layout → New → Layout Resource File → name it "item_product.xml" → type Layout B.',
              'Right-click layout → New → Layout Resource File → name it "activity_product_form.xml" → type Layout C.',
            ]}
          />

          <ReadOnlyCodeBlock
            title="Layout A: app/res/layout/activity_main.xml (Main Store Screen)"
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
        android:text="Your Store Name"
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

          <ReadOnlyCodeBlock
            title="Layout B: app/res/layout/item_product.xml (Single Product Row Card)"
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

          <ReadOnlyCodeBlock
            title="Layout C: app/res/layout/activity_product_form.xml (Add & Edit Form)"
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
            android:hint="Product Name"
            android:background="#FFFFFF"
            android:padding="12dp"
            android:layout_marginBottom="12dp" />

        <EditText
            android:id="@+id/etCategory"
            android:layout_width="match_parent"
            android:layout_height="50dp"
            android:hint="Category"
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
            android:hint="Stock Quantity"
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

        {/* STEP 5: KOTLIN FILES */}
        <section className="bg-white rounded-3xl border border-slate-200 p-7 sm:p-10 shadow-xs space-y-6">
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-sky-600 text-white text-base font-black flex items-center justify-center shrink-0">
              5
            </span>
            <span>Type the 4 Kotlin Files (Full CRUD Connected to XAMPP)</span>
          </h2>

          <ClickSteps
            steps={[
              'In Android Studio left sidebar, open app → java → your package folder (com.example.yourstorename).',
              'Right-click your package folder → New → Kotlin Class/File → create "Product.kt" and type File A.',
              'Right-click your package folder → New → Kotlin Class/File → create "ProductAdapter.kt" and type File B.',
              'Open your existing "MainActivity.kt" and type File C (update package and baseUrl to match your folder!).',
              'Right-click your package folder → New → Kotlin Class/File → create "ProductFormActivity.kt" and type File D.',
            ]}
          />

          <ReadOnlyCodeBlock
            title="File A: Product.kt"
            code={`package com.example.yourstorename

data class Product(
    val id: Int,
    val name: String,
    val category: String,
    val price: Double,
    val stock: Int,
    val description: String
)`}
          />

          <ReadOnlyCodeBlock
            title="File B: ProductAdapter.kt"
            code={`package com.example.yourstorename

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

          <ReadOnlyCodeBlock
            title="File C: MainActivity.kt (READ & DELETE)"
            code={`package com.example.yourstorename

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

    private val baseUrl = "http://10.0.2.2/yourstore_api/"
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
        loadProducts()
    }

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

          <ReadOnlyCodeBlock
            title="File D: ProductFormActivity.kt (CREATE & UPDATE)"
            code={`package com.example.yourstorename

import android.os.Bundle
import android.widget.Button
import android.widget.EditText
import android.widget.TextView
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
import com.android.volley.toolbox.StringRequest
import com.android.volley.toolbox.Volley

class ProductFormActivity : AppCompatActivity() {

    private val baseUrl = "http://10.0.2.2/yourstore_api/"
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
                    finish()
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
            <span>Run on Android Emulator &amp; Verify 50+ Items + Full CRUD</span>
          </h2>

          <ClickSteps
            title="Test Everything Before Recording Your Video Walkthrough:"
            steps={[
              'Confirm XAMPP Apache and MySQL are both green and running.',
              'Click the green Run (▶) button in Android Studio to launch your custom-named E-Commerce App.',
              'READ Test: Confirm the counter displays "Total Products in Database: 50" (or more!) and scroll through your products.',
              'CREATE Test: Tap "+ Add Product", add a brand-new item, tap Save, and refresh phpMyAdmin to show the new row in MySQL.',
              'UPDATE Test: Tap "Edit" on any product, change its price or stock, tap "Update Product", and verify the updated value.',
              'DELETE Test: Tap "Delete" on a test item and verify it disappears from both the app and phpMyAdmin.',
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

        {/* Large Prominent Submission Card — Video Walkthrough */}
        <section className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950 text-slate-100 p-8 sm:p-10 shadow-xl border-2 border-sky-500/40 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/20 border border-sky-400/40 text-xs font-extrabold uppercase tracking-wider text-sky-300">
                <Video className="w-4 h-4" />
                <span>Final Exam Submission</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Submit a Video Recording Walkthrough of Your App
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
            Record a clear screen-recording <strong>Video Walkthrough</strong> (using OBS, Xbox Game Bar, Loom, or your phone camera) demonstrating your custom-named E-Commerce Android App running live with XAMPP MySQL. Make sure your video clearly shows all 4 items below:
          </p>

          <div className="grid sm:grid-cols-2 gap-4 text-sm text-slate-200">
            <div className="rounded-2xl bg-white/5 border border-white/10 p-5 space-y-1.5">
              <div className="font-extrabold text-sky-300 flex items-center gap-2">
                <FileCheck className="w-4 h-4" />
                <span>1. XAMPP &amp; 50+ Items in phpMyAdmin</span>
              </div>
              <p className="text-slate-300 text-xs sm:text-sm leading-6">
                Show XAMPP Apache &amp; MySQL running, then open phpMyAdmin showing <strong>at least 50 products</strong> inside your database table.
              </p>
            </div>
            <div className="rounded-2xl bg-white/5 border border-white/10 p-5 space-y-1.5">
              <div className="font-extrabold text-emerald-300 flex items-center gap-2">
                <FileCheck className="w-4 h-4" />
                <span>2. Launch &amp; READ (Scroll 50+ Items)</span>
              </div>
              <p className="text-slate-300 text-xs sm:text-sm leading-6">
                Open your custom-named Android App, show the product count (&ge; 50), and scroll through your product list.
              </p>
            </div>
            <div className="rounded-2xl bg-white/5 border border-white/10 p-5 space-y-1.5">
              <div className="font-extrabold text-amber-300 flex items-center gap-2">
                <FileCheck className="w-4 h-4" />
                <span>3. Live CREATE &amp; UPDATE Demo</span>
              </div>
              <p className="text-slate-300 text-xs sm:text-sm leading-6">
                Add a brand-new product in the app, edit an existing product&apos;s price/stock, and show the live update.
              </p>
            </div>
            <div className="rounded-2xl bg-white/5 border border-white/10 p-5 space-y-1.5">
              <div className="font-extrabold text-rose-300 flex items-center gap-2">
                <FileCheck className="w-4 h-4" />
                <span>4. Live DELETE &amp; phpMyAdmin Refresh</span>
              </div>
              <p className="text-slate-300 text-xs sm:text-sm leading-6">
                Delete a test product in the app, then refresh phpMyAdmin on camera to prove real-time MySQL sync!
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
