export interface CourseTask {
  id: string;
  courseFolderId: string; // 'webdev3' | 'mediadsn' | 'webdev1' | 'cpp' | 'video'
  courseCode: string;
  courseTitle: string;
  title: string;
  badge: string;
  phaseTag: string;
  type: 'Graded Lab Task' | 'Practice Lab' | 'Assignment' | 'Project';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  status: 'active' | 'upcoming' | 'completed';
  duration: string;
  weekAlignment: string;
  description: string;
  objectives: string[];
  deliverables?: string[];
  techStack: string[];
  launchUrl: string;
  actionText: string;
  isExternal?: boolean;
}

export const DEFAULT_TASKS: CourseTask[] = [
  {
    id: 'database-lab-transactions-triggers',
    courseFolderId: 'database',
    courseCode: 'IT-DB1',
    courseTitle: 'Fundamentals of Database Systems',
    title: 'Database Transactions, ACID Integrity & Automated Triggers',
    badge: 'Laboratory Manual • Practical Lab',
    phaseTag: 'Part 2: Transactions & Triggers',
    type: 'Graded Lab Task',
    difficulty: 'Intermediate',
    status: 'active',
    duration: '60 - 90 mins',
    weekAlignment: 'Week 8 - 9 Practical Lab',
    description: 'Build upon your retail inventory database schema: execute atomic multi-table sales with BEGIN TRANSACTION, COMMIT, and ROLLBACK, configure granular SAVEPOINT recovery, and design automated triggers for stock deduction, audit logging, and RAISE(ABORT) constraint validation.',
    objectives: [
      'Extend the retail inventory schema with orders, order_items, and inventory_audit_log tables',
      'Execute atomic sales transactions ensuring multi-table consistency with BEGIN and COMMIT',
      'Demonstrate Atomicity failure recovery by rolling back uncommitted operations via ROLLBACK',
      'Establish intermediate transaction recovery checkpoints using SAVEPOINT and ROLLBACK TO',
      'Implement AFTER INSERT triggers on order_items for automatic stock deduction',
      'Deploy AFTER UPDATE triggers on products for automated inventory audit logging',
      'Prevent overselling and negative stock levels with BEFORE INSERT triggers using RAISE(ABORT)'
    ],
    deliverables: [
      'Screenshot 1: Atomic COMMIT Output (Orders & Products stock deduction)',
      'Screenshot 2: ROLLBACK Atomicity Proof (Simulated payment failure leaves zero orphans)',
      'Screenshot 3: SAVEPOINT Partial Recovery (Rolling back bad updates without losing orders)',
      'Screenshot 4: Automated Trigger Execution (Deduction & audit logging without manual UPDATE)',
      'Screenshot 5: RAISE(ABORT) Interception (SQLite blocking over-quantity purchase)'
    ],
    techStack: ['SQLite', 'ACID Transactions', 'COMMIT / ROLLBACK', 'SAVEPOINT', 'Database Triggers'],
    launchUrl: '/courses/database-systems/transactions',
    actionText: 'Launch Transactions Lab',
    isExternal: false
  },
  {
    id: 'database-lab-advanced-queries',
    courseFolderId: 'database',
    courseCode: 'IT-DB1',
    courseTitle: 'Fundamentals of Database Systems',
    title: 'Advanced SQL Queries: Subqueries, Views & Filtering',
    badge: 'Laboratory Manual • Part 1',
    phaseTag: 'Part 1: Queries, Views & Indexes',
    type: 'Graded Lab Task',
    difficulty: 'Intermediate',
    status: 'completed',
    duration: '60 mins',
    weekAlignment: 'Week 4 - 5 Practical Lab',
    description: 'Explore advanced SQL data retrieval strategies on the retail inventory schema: filter aggregated summary groups using HAVING, write single and multi-row subqueries, encapsulate multi-table joins into virtual views, and optimize queries with B-Tree indexes.',
    objectives: [
      'Filter grouped aggregate data using the HAVING clause',
      'Construct single-row and multi-row subqueries within WHERE and FROM clauses',
      'Create, query, and drop virtual tables using database views (CREATE VIEW)',
      'Optimize query performance and examine execution paths using database indexes (CREATE INDEX and EXPLAIN QUERY PLAN)'
    ],
    deliverables: [
      'Screenshot 1: Query 1.1 Result (Filtered supplier inventory using HAVING)',
      'Screenshot 2: Query 2.1 Result (Products priced above overall average)',
      'Screenshot 3: Query 2.2 Result (Suppliers linked to Display Monitors via subquery)',
      'Screenshot 4: View Creation & Query 3.2 Result (v_product_catalog filtered output)',
      'Screenshot 5: Index & Execution Plan Result (EXPLAIN QUERY PLAN demonstrating index scan)'
    ],
    techStack: ['SQLite', 'HAVING Clause', 'Subqueries', 'Database Views', 'B-Tree Indexes'],
    launchUrl: '/courses/database-systems/transactions',
    actionText: 'Review SQL Queries Lab',
    isExternal: false
  },
  {
    id: 'laravel-practical-exam-ecommerce',
    courseFolderId: 'webdev3',
    courseCode: 'IT-WD3',
    courseTitle: 'Web Dev 3: Laravel Framework',
    title: 'Practical Exam: Laravel 11 E-Commerce Storefront (100+ Products with Images)',
    badge: 'Practical Exam • Full-Stack Laravel',
    phaseTag: 'Capstone Exam: E-Commerce CRUD & Image Upload',
    type: 'Graded Lab Task',
    difficulty: 'Advanced',
    status: 'active',
    duration: '120 - 180 mins',
    weekAlignment: 'Midterm / Final Practical Exam',
    description: 'Build your own Laravel 11 E-Commerce Storefront with complete CRUD (Create, Read, Update, Delete) and real Image Upload. Students must personally upload at least 100 real products with images into their database (no fake seeder shortcuts) and design their own storefront UI.',
    objectives: [
      'Create normalized categories and products tables with an image column storing uploaded photo paths',
      'Configure php artisan storage:link and implement real Image Upload (multipart/form-data) on Create and Edit forms',
      'Upload at least 100 real products WITH images into the database using your own Create form',
      'Build Storefront Read views displaying uploaded images with Pagination, Search, Category Filter, and Product Details',
      'Implement full Update (@method("PUT")) and Delete (@method("DELETE")) with @csrf protection and validation'
    ],
    deliverables: [
      'Original Laravel 11 E-Commerce GitHub repository (your own Controllers, Models, and Blade UI)',
      'Proof of at least 100 student-uploaded products with images in the database',
      'Screenshots of Storefront Catalog with real images, Add/Edit Image Upload form, and Pagination/Search'
    ],
    techStack: ['Laravel 11', 'Eloquent ORM', 'Full CRUD', 'Image Upload (Storage)', 'Blade Engine', 'SQLite / MySQL'],
    launchUrl: '/laravel/exam/',
    actionText: 'Launch Practical Exam',
    isExternal: true
  },
  {
    id: 'laravel-lab-part-3-eloquent',
    courseFolderId: 'webdev3',
    courseCode: 'IT-WD3',
    courseTitle: 'Web Dev 3: Laravel Framework',
    title: 'Eloquent ORM: Models, Table Schemas & Dynamic CRUD',
    badge: 'Laboratory Manual • Part 3',
    phaseTag: 'Phase 3: Database & Eloquent',
    type: 'Graded Lab Task',
    difficulty: 'Intermediate',
    status: 'active',
    duration: '60 - 90 mins',
    weekAlignment: 'Week 6 - 7 Practical Lab',
    description: 'Create a brand-new Laravel 11 project for this activity. Master database persistence: configure SQLite / MySQL, build table schemas with Artisan, define Eloquent Models with mass-assignment protection, seed sample data, execute expressive queries, and render dynamic records in Blade.',
    objectives: [
      'Create a brand-new Laravel 11 project using Composer (composer create-project laravel/laravel campus-gear)',
      'Configure database connection in .env (SQLite / MySQL) and initialize table schemas',
      'Generate structured table schemas with typed columns (string, decimal, boolean, text)',
      'Create Eloquent Models with protected $fillable attributes and model casts',
      'Populate sample records with Database Seeders and verify queries in php artisan tinker',
      'Build Controller methods for Eloquent CRUD queries (all, findOrFail, where, create)',
      'Render dynamic database records in Blade views using @forelse loops and status badges'
    ],
    deliverables: [
      'Brand-new Laravel 11 project repository with database schema files and Eloquent Model classes in app/Models',
      'Database seeder script populated with realistic sample dataset',
      'Dynamic Blade templates rendering query records on php artisan serve',
      'Submission report with screenshots of table schemas, Tinker outputs, and GitHub repository'
    ],
    techStack: ['Laravel 11', 'Eloquent ORM', 'Artisan CLI', 'SQLite / MySQL', 'Blade Engine'],
    launchUrl: '/laravel/eloquent',
    actionText: 'Launch Eloquent Manual',
    isExternal: true
  },
  {
    id: 'laravel-lab-part-2',
    courseFolderId: 'webdev3',
    courseCode: 'IT-WD3',
    courseTitle: 'Web Dev 3: Laravel Framework',
    title: 'Migrating Multi-Page Native PHP to Laravel Blade',
    badge: 'Laboratory Manual • Part 2',
    phaseTag: 'Phase 2: Multi-Page',
    type: 'Graded Lab Task',
    difficulty: 'Intermediate',
    status: 'active',
    duration: '60 - 90 mins',
    weekAlignment: 'Week 4 - 5 Practical Lab',
    description: 'Master Blade Layout Inheritance (@yield, @extends, @section), configure clean multi-page routing in routes/web.php, and eliminate repetitive native includes with an interactive step-by-step guide.',
    objectives: [
      'Deconstruct repetitive multi-page native includes (header.php, footer.php) into resources/views/layouts/app.blade.php',
      'Implement Blade layout inheritance with dynamic @yield(\'title\') and content slots',
      'Configure multiple clean HTTP navigation routes in routes/web.php (Home, About, Services, Contact)',
      'Correctly reference static stylesheets, scripts, and media using {{ asset(...) }}',
      'Test your migrated views with artisan serve and submit clean Git commits'
    ],
    deliverables: [
      'Full multi-page Laravel repository (Home, About, Services, Contact)',
      'Clean Blade layout hierarchy in resources/views/layouts',
      'Verified zero broken asset references on artisan serve'
    ],
    techStack: ['Laravel 11', 'Blade Engine', 'PHP 8.2+', 'Composer'],
    launchUrl: '/laravel/',
    actionText: 'Launch Lab Manual',
    isExternal: true
  },
  {
    id: 'laravel-lab-part-1',
    courseFolderId: 'webdev3',
    courseCode: 'IT-WD3',
    courseTitle: 'Web Dev 3: Laravel Framework',
    title: 'Single-Page Blade Setup & Environment Configuration',
    badge: 'Laboratory Manual • Part 1',
    phaseTag: 'Phase 1: Foundation',
    type: 'Practice Lab',
    difficulty: 'Beginner',
    status: 'completed',
    duration: '45 mins',
    weekAlignment: 'Week 1 - 2 Setup',
    description: 'Initial environment validation (PHP 8.2+, Composer, SQLite), local dev server startup, and converting a standalone native PHP script into a single Blade view.',
    objectives: [
      'Verify local PHP 8.2+ and Composer installation',
      'Initialize a clean Laravel 11 project and boot php artisan serve',
      'Convert a single static PHP file into a Blade template returning from routes/web.php'
    ],
    deliverables: [
      'Working local Laravel development environment',
      'Initial single-route Blade template'
    ],
    techStack: ['Laravel 11', 'Artisan CLI', 'Composer', 'SQLite'],
    launchUrl: '/laravel/',
    actionText: 'Review Part 1 Setup',
    isExternal: true
  },
  {
    id: 'godot-lab-part-1',
    courseFolderId: 'eventprog',
    courseCode: 'IT-EDP1',
    courseTitle: 'Event-Driven Programming',
    title: 'Building a 2D Platformer in Godot 4 (Mobile Setup & Physics)',
    badge: 'Laboratory Manual • Week 1',
    phaseTag: 'Part 1: Mobile 2D Setup',
    type: 'Graded Lab Task',
    difficulty: 'Beginner',
    status: 'active',
    duration: '60 - 90 mins',
    weekAlignment: 'Week 1 Practical Lab',
    description: 'Create a 2D mobile game from scratch in Godot 4 following the step-by-step video guide: mobile resolution & viewport setup, Nearest texture filtering, background TextureRect tiling, static terrain collision, CharacterBody2D player assembly with AnimatedSprite2D, GDScript movement, and physics layer masking.',
    objectives: [
      'Initialize Godot 4 project with Mobile renderer, 1280x720 canvas_items stretch, Nearest filter, and touch emulation',
      'Construct a Node2D scene hierarchy and tile a seamless background PNG using TextureRect',
      'Build static ground terrain geometry using StaticBody2D with TextureRect tiling or TileMap with Physics Layer 0',
      'Assemble a CharacterBody2D player with AnimatedSprite2D (idle, run, jump) and CapsuleShape2D bounds',
      'Implement event-driven movement, gravity, jump, and deceleration in GDScript',
      'Configure 2D Physics Layers, Collision Masks, and Camera2D follow node to complete the game loop'
    ],
    deliverables: [
      'Playable Godot 4 project directory with scenes/main.tscn, scenes/player.tscn, and scripts/player.gd',
      'Verified physical collision contact where player stands, runs, and jumps on terrain',
      'Completed laboratory report and self-evaluation checklist'
    ],
    techStack: ['Godot Engine 4.x', 'GDScript 2.0', '2D Physics Engine', 'Mobile Canvas Stretch', 'Video Guide Companion'],
    launchUrl: '/godot/',
    actionText: 'Open Godot Lab Manual',
    isExternal: true
  },
  {
    id: 'android-lab-part-1',
    courseFolderId: 'mobdev',
    courseCode: 'IT-MD1',
    courseTitle: 'Mob Dev 1 Lab',
    title: 'School Campus Connect: Building Your First Multi-Screen Android Application',
    badge: 'Laboratory Manual • School Campus Connect',
    phaseTag: 'Phase 1: Static Navigation (No Database)',
    type: 'Graded Lab Task',
    difficulty: 'Beginner',
    status: 'active',
    duration: '90 - 120 mins',
    weekAlignment: 'Week 1 - 2 Practical Lab',
    description: 'Construct the 4-screen "CampusConnect" student portal in Android Studio Arctic Fox (2020.3.1) using Kotlin and XML (static muna, strictly zero database or backend required): Welcome Screen, Static Login Design, Sign Up Design, and Student Dashboard with direct button click navigation events.',
    objectives: [
      'Scaffold an Empty Activity project in Android Studio Arctic Fox 2020.3.1 with API 21 minimum SDK',
      'Design clean static XML layouts with LinearLayout, ScrollView, TextViews, and Buttons',
      'Implement explicit Intents and startActivity() to navigate between 4 screens on button click',
      'Attach Kotlin setOnClickListener events to trigger immediate screen transitions (static muna, no database needed)',
      'Implement return navigation to Welcome screen and verify AndroidManifest declarations'
    ],
    deliverables: [
      'Working 4-screen School Campus Connect Android project running on emulator',
      'Verified button click events navigating between Welcome, Dashboard, Login, and Sign Up screens (static navigation)',
      'Completed submission screenshots of all 4 screens in the emulator'
    ],
    techStack: ['Android Studio Arctic Fox', 'Kotlin', 'XML Layouts', 'Android Activities', 'Explicit Intents', 'Static UI (No Database)'],
    launchUrl: '/mobdev/index.html',
    actionText: 'Launch Campus Connect Manual',
    isExternal: true
  },
  {
    id: 'android-exam-campusvibe',
    courseFolderId: 'mobdev',
    courseCode: 'IT-MD1',
    courseTitle: 'Mob Dev 1 Lab',
    title: 'Practical Exam: CampusVibe — Multi-Screen Social Media Android App',
    badge: 'Practical Examination • Mob Dev 1',
    phaseTag: 'Practical Exam: Social Media App (Static UI)',
    type: 'Graded Lab Task',
    difficulty: 'Beginner',
    status: 'active',
    duration: '120 - 150 mins',
    weekAlignment: 'Midterm / Final Practical Exam',
    description: 'Demonstrate your Android Studio Arctic Fox (2020.3.1) proficiency by building "CampusVibe", a 4-screen static student social media application (strictly zero database or backend required): Welcome Splash, Campus Feed with interactive post cards & like toasts, Create Post composer form, and Student Profile with stats and back-stack navigation.',
    objectives: [
      'Scaffold an Empty Activity project in Android Studio Arctic Fox (2020.3.1) under package com.example.campusvibe with API 21 minimum SDK',
      'Design clean modern social media XML layouts using LinearLayout, ScrollView, custom shapes, and vector drawables',
      'Implement explicit Intent navigation (startActivity) connecting all 4 screens (Welcome, Feed, Create Post, Profile)',
      'Attach Kotlin setOnClickListener events and interactive Toast feedback on button actions (purely static, no database needed)',
      'Declare and verify all 4 Activities inside AndroidManifest.xml and test full navigation flow in the emulator'
    ],
    deliverables: [
      'Working 4-screen CampusVibe Android project running on emulator',
      'Verified button click transitions across Welcome, Feed, Create Post, and Profile screens',
      'Interactive Like Toast triggers and Post creation return flow',
      'Submission screenshots of all 4 emulator screens and Android Studio Project Tree'
    ],
    techStack: ['Android Studio Arctic Fox', 'Kotlin', 'XML Layouts', 'Android Activities', 'Explicit Intents', 'Static UI (No Database)'],
    launchUrl: '/mobdev/exam.html',
    actionText: 'Launch Practical Exam Manual',
    isExternal: true
  },
  {
    id: 'android-final-exam-ecommerce',
    courseFolderId: 'mobdev',
    courseCode: 'IT-MD1',
    courseTitle: 'Mob Dev 1 Lab',
    title: 'Final Exam: ShopEasy — E-Commerce Android App with XAMPP MySQL CRUD',
    badge: 'Final Practical Exam • Mob Dev 1',
    phaseTag: 'Final Exam: Full-Stack Android CRUD + XAMPP',
    type: 'Graded Lab Task',
    difficulty: 'Intermediate',
    status: 'active',
    duration: '120 - 180 mins',
    weekAlignment: 'Final Practical Examination',
    description: 'Build a complete database-driven E-Commerce Android Application ("ShopEasy") in Android Studio (Kotlin + XML) connected to XAMPP MySQL via a PHP REST API and Volley. Includes step-by-step code and instructions for full CREATE, READ, UPDATE, and DELETE (CRUD) operations.',
    objectives: [
      'Create the shopeasy_db database and products table in XAMPP phpMyAdmin',
      'Build the 5 PHP REST API endpoints (db, get_products, add_product, update_product, delete_product) inside C:\\xampp\\htdocs\\shopeasy_api\\',
      'Configure Volley HTTP client, INTERNET permission, and usesCleartextTraffic="true" in Android Studio',
      'Implement full Android CRUD (Add, View List, Edit, Delete) synced live with MySQL and submit via Public GitHub link'
    ],
    deliverables: [
      'Public GitHub repository containing ShopEasyApp Android project, shopeasy_api PHP files, and shopeasy_db.sql',
      'Screenshots of working CREATE, READ, UPDATE, and DELETE on Android Emulator and phpMyAdmin'
    ],
    techStack: ['Android Studio', 'Kotlin', 'XML Layouts', 'Volley HTTP', 'XAMPP MySQL', 'PHP REST API'],
    launchUrl: '/mobdev/final-exam/',
    actionText: 'Launch Final Exam Guide',
    isExternal: true
  },
  {
    id: 'c-scanf-interactive-lab',
    courseFolderId: 'cpp',
    courseCode: 'CS-CPP1',
    courseTitle: 'C / C++ Systems Programming',
    title: 'Interactive C Lab: User Input with scanf() & Math Operators',
    badge: 'Interactive Lab • C Fundamentals',
    phaseTag: 'Input/Output & Arithmetic',
    type: 'Practice Lab',
    difficulty: 'Beginner',
    status: 'active',
    duration: '45 - 60 mins',
    weekAlignment: 'Week 2 - 3 Practical Lab',
    description: 'Master keyboard input and memory addressing with scanf() in C: natural strings (char arrays without string.h), reading numbers with the & address-of operator, and implementing arithmetic formulas with the 4 basic math operators (+, -, *, /).',
    objectives: [
      'Understand how standard input (stdin) and scanf() pause execution until the Enter key is pressed',
      'Read natural strings using char arrays without importing extra libraries (char name[50];)',
      'Learn why strings do NOT need the & operator while primitive integers and floats strictly require &',
      'Prompt and read multiple numeric inputs from the user in a simulated C IDE and terminal',
      'Compute Addition, Subtraction, Multiplication, and Division using formatted printf output (%.2f)'
    ],
    deliverables: [
      'Completion of the 3 interactive guided stages (Strings, Numbers, 4 Math Operators)',
      'Working execution of simulated C programs inside the virtual terminal'
    ],
    techStack: ['C11 Standard', 'Standard I/O (stdio.h)', 'Interactive Terminal', 'Simulated C IDE'],
    launchUrl: '/courses/cpp-programming/scanf',
    actionText: 'Launch Interactive Lab',
    isExternal: true
  },
  {
    id: 'c-loop-visualizer-lab',
    courseFolderId: 'cpp',
    courseCode: 'CS-CPP1',
    courseTitle: 'C / C++ Systems Programming',
    title: 'Interactive C Programming Loop Visualizer & Transition Table',
    badge: 'Interactive Simulator • Control Flow',
    phaseTag: 'Loops & Execution Trace',
    type: 'Practice Lab',
    difficulty: 'Beginner',
    status: 'active',
    duration: '45 - 60 mins',
    weekAlignment: 'Week 4 - 5 Looping Statements',
    description: 'Step-by-step interactive C looping visualizer synchronizing granular sub-expression highlighting, planar SVG flowcharts, live variable/condition inspection, dynamic Transition Table of Looping, nested loop (i, j) patterns, and side-by-side Compare Loops mode.',
    objectives: [
      'Trace for, while, do-while, and nested (i, j) loops one sub-expression at a time',
      'Inspect live condition substitution (Value → Substitute → TRUE/FALSE) and memory transitions',
      'Read and navigate the dynamic Transition Table of Looping (4-col single and 8-col nested)',
      'Compare pre-test vs post-test behavior using Start = 6, i <= 5 (0 vs 0 vs 1 iterations)'
    ],
    deliverables: [
      'Trace single and nested loops using classroom presets (1..5, right triangle j <= i, multiplication table)',
      'Verify infinite loop safety guard and Compare Loops special demo'
    ],
    techStack: ['C11 Standard', 'Planar SVG Flowchart', 'Transition Table', 'Compare Loops'],
    launchUrl: '/courses/cpp-programming/loops/',
    actionText: 'Launch Loop Visualizer',
    isExternal: true
  }
];
