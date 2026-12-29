/**
 * Portfolio Data Store — Made Aria Widura
 * Add or update projects and certificates here.
 */

window.PORTFOLIO_DATA = {
    roles: [
        'AI & Machine Learning',
        'Cybersecurity & Pentesting',
        'Full-Stack Web Engineering',
        'Android & Flutter Apps',
        '3D & Interactive Web'
    ],

    projects: [
        {
            id: 'vestnook',
            title: 'VESTNOOK — Smart Farming AI',
            category: 'ai',
            categoryLabel: 'AI & Web',
            featured: true,
            badge: 'ML + Gemini AI',
            description: 'Smart agriculture web platform combining K-Means clustering, Random Forest fertilizer prediction, and Google Gemini AI for 8-week automated fertilization calendars & land comparison.',
            tech: ['Laravel 13', 'Python ML', 'Gemini AI', 'Tailwind', 'Scikit-Learn'],
            images: [
                'Project/VESTNOOK-main/VESTNOOK-main/public/images/maingambar.png',
                'Project/VESTNOOK-main/VESTNOOK-main/public/images/iot-field.png',
                'Project/VESTNOOK-main/VESTNOOK-main/public/images/iot-device.png',
                'Project/VESTNOOK-main/VESTNOOK-main/public/images/iot-scan.png'
            ],
            repoUrl: 'https://github.com/ariawiduraa/VESTNOOK'
        },
        {
            id: 'bisa',
            title: 'BISA — Inclusive Learning Platform',
            category: 'web',
            categoryLabel: 'Web App',
            featured: true,
            badge: 'Live App',
            description: 'Smart Multipurpose Inclusive Learning and Exercise web platform built to deliver accessible, adaptive digital learning experiences.',
            tech: ['Web App', 'Inclusive UX', 'Vercel'],
            previewType: 'web-card',
            previewTheme: 'blue',
            previewDomain: 'bisa-juara.vercel.app',
            previewIcon: 'ph-student',
            previewTagline: 'Smart Multipurpose Inclusive Learning & Exercise',
            liveUrl: 'https://bisa-juara.vercel.app/'
        },
        {
            id: 'setara',
            title: 'SETARA — 3D Virtual Tour',
            category: 'web',
            categoryLabel: '3D Experience',
            featured: true,
            badge: 'Live 3D Tour',
            description: 'Interactive 3D virtual tour experience celebrating Desa Bengkala — "Ruang untuk Semua" — bringing inclusive local heritage into the browser.',
            tech: ['3D Web', 'Virtual Tour', 'Interactive UI', 'Vercel'],
            previewType: 'web-card',
            previewTheme: 'emerald',
            previewDomain: 'setara-alpha.vercel.app',
            previewIcon: 'ph-cube',
            previewTagline: 'Bengkala, Ruang untuk Semua — Interactive 3D Tour',
            liveUrl: 'https://setara-alpha.vercel.app/'
        },
        {
            id: 'l2cpt',
            title: 'L2CPT — Container Pentesting',
            category: 'security',
            categoryLabel: 'Cybersecurity',
            featured: true,
            badge: 'Security Research',
            description: 'Layered Lifecycle Container Penetration Testing framework automating Docker reconnaissance, Trivy vulnerability scanning, Docker Bench auditing, risk scoring, and Flask dashboard reporting.',
            tech: ['Bash', 'Flask', 'Docker', 'Nmap', 'Trivy'],
            previewType: 'terminal',
            terminalLines: [
                '$ ./l2cpt.sh 192.168.56.7',
                '[+] recon.sh       -> Ports 22, 80, 2375, 3306 open',
                '[+] dockercheck.sh -> Exposed Docker Socket detected',
                '[+] trivy.sh       -> 4 Critical CVEs in runtime image',
                '[!] Risk Score     -> 9/10 [CRITICAL] · Report ready'
            ],
            repoUrl: 'https://github.com/ariawiduraa/L2CPT'
        },
        {
            id: 'akirascanner',
            title: 'AkiraScanner — Android Doc Scanner',
            category: 'mobile',
            categoryLabel: 'Android Native',
            featured: true,
            badge: 'Kotlin + Compose',
            description: 'Local-first Android document scanner with Google ML Kit & CameraX, Sobel auto-edge cropper, 11 non-destructive filters, and offline PDF/DOCX/JPG/PNG export.',
            tech: ['Kotlin', 'Jetpack Compose', 'Material 3', 'ML Kit', 'CameraX', 'Room'],
            imageFit: 'contain',
            images: [
                'Project/AkiraScanner/docs/screenshots/home-dark.png',
                'Project/AkiraScanner/docs/screenshots/home-light.png',
                'Project/AkiraScanner/docs/screenshots/detail-viewer.png',
                'Project/AkiraScanner/docs/screenshots/crop-editor.png',
                'Project/AkiraScanner/docs/screenshots/filter-sheet.png',
                'Project/AkiraScanner/docs/screenshots/export-sheet.png'
            ],
            repoUrl: 'https://github.com/ariawiduraa/akira-scanner'
        },
        {
            id: 'bali-pramana',
            title: 'Bali Pramana — Hidden Gems & 360°',
            category: 'web',
            categoryLabel: 'Full-Stack Web',
            badge: 'Laravel + React',
            description: 'Mobile-first digital ecosystem for discovering Bali hidden gems & authentic local culinary spots with interactive maps, 360° virtual tours, and contributor moderation.',
            tech: ['Laravel 11', 'React 18', 'Inertia.js', 'Tailwind CSS', '360° Tour'],
            previewType: 'web-card',
            previewTheme: 'amber',
            previewDomain: 'github.com/ariawiduraa/Bali-Pramana',
            previewIcon: 'ph-compass',
            previewTagline: 'Digital Ecosystem for Hidden Gems & Local Culinary in Bali',
            repoUrl: 'https://github.com/ariawiduraa/Bali-Pramana'
        },
        {
            id: 'machunter',
            title: 'Sentiment Analysis & Rating Prediction',
            category: 'ai',
            categoryLabel: 'Machine Learning',
            badge: '2nd Place Hackathon',
            description: 'End-to-end NLP & Machine Learning pipeline (MacHunter) analyzing game reviews via sentiment classification, rating prediction, and topic clustering with a Streamlit dashboard.',
            tech: ['Python', 'Machine Learning', 'NLP', 'Clustering', 'Streamlit'],
            images: [
                'Project/project sentiment/project2.png',
                'Project/project sentiment/project2-2.png'
            ],
            liveUrl: 'https://hackathon-project-ml-73xwuhgv7nbzbjntpr66wg.streamlit.app/',
            repoUrl: 'https://github.com/ariawiduraa/MachineLearning_MacHunter'
        },
        {
            id: 'reuseu',
            title: 'ReuseU — Campus Marketplace',
            category: 'mobile',
            categoryLabel: 'Flutter Mobile',
            badge: 'Flutter + Supabase',
            description: 'Circular-economy mobile marketplace for university students featuring multi-photo listings, real-time buyer-seller chat, wishlists, and PostgreSQL Row Level Security.',
            tech: ['Flutter', 'Dart', 'Supabase', 'PostgreSQL', 'Provider'],
            imageFit: 'contain',
            images: [
                'Project/ReuseU-main/assets/images/splash.png',
                'Project/ReuseU-main/assets/images/hoodie.jpeg',
                'Project/ReuseU-main/assets/images/rak_buku.jpg'
            ],
            repoUrl: 'https://github.com/ariawiduraa/ReuseU'
        },
        {
            id: 'christmas-parcel',
            title: "Santa's Christmas Parcel",
            category: 'web',
            categoryLabel: 'Fun 3D Web',
            badge: 'Three.js + Pixel Art',
            description: 'Interactive 3D & pixel-art festive web experience featuring a winter village, photo album stories, memory-matching mini-game, video greeting, and custom letters.',
            tech: ['Three.js', 'Pixel Art', 'Web Audio', 'JavaScript'],
            images: [
                'Project/Project Natal/assets/px/og.png',
                'Project/Project Natal/assets/px/ending-lg.png',
                'Project/Project Natal/assets/px/postcard-1.png'
            ],
            liveUrl: 'https://aria-christmas-parcel.vercel.app/',
            repoUrl: 'https://github.com/ariawiduraa/fun-natal'
        },
        {
            id: 'endek-finder',
            title: 'Endek Finder Web App',
            category: 'ai',
            categoryLabel: 'AI & Vision',
            badge: 'HF Spaces',
            description: 'Python & Streamlit web app for exploring traditional Balinese Endek weaving patterns, complete with visual pattern recognition, search, and an interactive AI chatbox.',
            tech: ['Python', 'Streamlit', 'Computer Vision', 'AI Chatbox'],
            images: [
                'Project/endek finder/project1logo.png',
                'Project/endek finder/project1.png',
                'Project/endek finder/project1-2.png',
                'Project/endek finder/project1-3.png',
                'Project/endek finder/project1-4.png',
                'Project/endek finder/project1-5.png',
                'Project/endek finder/project1-6.png'
            ],
            liveUrl: 'https://huggingface.co/spaces/ariawidura/endekfinder',
            repoUrl: 'https://huggingface.co/spaces/ariawidura/endekfinder/tree/main'
        },
        {
            id: 'mixue-pos',
            title: 'Mixue POS — Desktop Point of Sales',
            category: 'mobile',
            categoryLabel: 'Desktop Java',
            badge: 'Java Swing + MySQL',
            description: 'Role-based desktop POS system for Mixue operations with Manager & Cashier permissions, menu/member/employee CRUD, cart checkout, auto stock updates, and sales reports.',
            tech: ['Java', 'Swing GUI', 'MySQL', 'JDBC', 'OOP'],
            imageFit: 'contain',
            images: [
                'Project/MIXUE-POS-JAVA-main/src/logo mixue oop.png'
            ],
            repoUrl: 'https://github.com/ariawiduraa/MIXUE-POS-JAVA'
        },
        {
            id: 'investos',
            title: 'InvestOS — Custom Linux Distro',
            category: 'security',
            categoryLabel: 'Operating System',
            badge: 'Custom Linux',
            description: 'Custom Linux distribution tailored for productivity and investment workflows, featuring a streamlined desktop environment, optimized performance, and guided installer.',
            tech: ['Linux', 'Operating System', 'System Config'],
            images: [
                'Project/project os/project3logo.png',
                'Project/project os/project3-2.jpg',
                'Project/project os/project3-3.jpg'
            ],
            liveUrl: 'https://drive.google.com/file/d/1nyio4nwsDHUGhc7E0zxc2WyzMt9YN_S2/view?usp=drive_link',
            liveLabel: 'Guide Book',
            repoUrl: 'https://drive.google.com/file/d/1XCnikAiGrmLPW7-H-41UMcIaQIzwgGiu/view?usp=drive_link',
            repoLabel: 'ISO Download',
            disableIframe: true
        }
    ],

    certificates: [
        // --- COMPETITIONS & AWARDS (7) ---
        {
            id: 'isc-finalist',
            title: 'Finalist — 4th International Student Competition (4th ISC)',
            issuer: 'ISC & Faculty of Agro-Industry, Chiang Mai University, Thailand',
            date: 'Nov 2026',
            category: 'competition',
            badge: 'International Finalist',
            highlight: true,
            thumb: 'sertifikat/Sertifikat Lomba/34.png',
            file: 'sertifikat/Sertifikat Lomba/34.png'
        },
        {
            id: 'hackathon-ml-2nd',
            title: '2nd Place Winner — Hackathon Bagus#3 Machine Learning',
            issuer: 'Kelas Bagus — Machine Learning Practically!',
            date: '2025',
            category: 'competition',
            badge: '2nd Place Winner',
            highlight: true,
            thumb: 'sertifikat/Sertifikat Lomba/Juara 2 (2).png',
            file: 'sertifikat/Sertifikat Lomba/Juara 2 (2).png'
        },
        {
            id: 'nbpc-bronze',
            title: 'Bronze Medal 3 — National Business Plan Competition',
            issuer: 'EBCC × NBPC FAN × AGRIFEST — Universitas Brawijaya',
            date: 'Nov 2026',
            category: 'competition',
            badge: 'Bronze Medal',
            highlight: true,
            thumb: 'sertifikat/Sertifikat Lomba/123_20261116_102305_0122.png',
            file: 'sertifikat/Sertifikat Lomba/123_20261116_102305_0122.png'
        },
        {
            id: 'presman-juara3',
            title: '3rd Place (Juara 3) — PRESMAN National Student Poster',
            issuer: 'BEM Fakultas Hukum dan Ilmu Sosial, Undiksha',
            date: 'May 2026',
            category: 'competition',
            badge: '3rd Place National',
            highlight: true,
            thumb: 'sertifikat/Sertifikat Lomba/WhatsApp Image 2026-12-28 at 11.00.48.jpeg',
            file: 'sertifikat/Sertifikat Lomba/WhatsApp Image 2026-12-28 at 11.00.48.jpeg'
        },
        {
            id: 'dicoding-prompt-eng',
            title: 'Prompt Engineering untuk Software Developer',
            issuer: 'Dicoding Indonesia',
            date: 'Sep 2026',
            category: 'competency',
            badge: 'Verified · Dicoding',
            highlight: true,
            thumb: 'assets/certificates/dicoding-prompt-eng.jpg',
            file: 'sertifikat/Sertifikat kompetensi/sertifikat_course_753_4429453_050926212027.pdf',
            verifyUrl: 'https://www.dicoding.com/certificates/JMZVLNMYOXN9'
        },
        {
            id: 'clcp-iqf',
            title: 'Computer Literate Certified Professional Level III IQF',
            issuer: 'Lembaga Sertifikasi Kompetensi TIK (LSK TIK)',
            date: 'Sep 2024',
            category: 'competency',
            badge: 'National Competency',
            highlight: true,
            thumb: 'assets/certificates/clcp-iqf.jpg',
            file: 'sertifikat/Sertifikat kompetensi/Computer Literate Certified Profesional Level III IQF.pdf'
        },

        // --- MORE COMPETENCY & TECH ---
        {
            id: 'ml-bootcamp',
            title: 'Bagus#3 Bootcamp: Machine Learning — Practically!',
            issuer: 'Kelas Bagus',
            date: 'Aug 2025',
            category: 'competency',
            badge: 'Bootcamp',
            thumb: 'sertifikat/Sertifikat kompetensi/Machine Learning.png',
            file: 'sertifikat/Sertifikat kompetensi/Machine Learning.png'
        },
        {
            id: 'dicoding-basic-ai',
            title: 'Belajar Dasar AI',
            issuer: 'Dicoding Indonesia',
            date: 'Oct 2025',
            category: 'competency',
            badge: 'Verified · Dicoding',
            thumb: 'assets/certificates/dicoding-basic-ai.jpg',
            file: 'sertifikat/Sertifikat kompetensi/Basic AI.pdf',
            verifyUrl: 'https://www.dicoding.com/certificates/JLX154RJ5Z72'
        },
        {
            id: 'komdigi-cybersec',
            title: 'Introduction to Cyber Security & Career Awareness',
            issuer: 'Digital Talent Scholarship 2025 — Komdigi',
            date: 'Aug 2025',
            category: 'competency',
            badge: 'DTS Komdigi',
            thumb: 'assets/certificates/komdigi-cybersec.jpg',
            file: 'sertifikat/Sertifikat kompetensi/cyber security.pdf'
        },
        {
            id: 'python-marathon',
            title: '30 Days of Code with Python (Batch #2 Marathon)',
            issuer: 'Kelas Bagus',
            date: 'Feb 2025',
            category: 'competency',
            badge: 'Python',
            thumb: 'sertifikat/Sertifikat kompetensi/Python.png',
            file: 'sertifikat/Sertifikat kompetensi/Python.png'
        },
        {
            id: 'dicoding-java',
            title: 'Memulai Pemrograman Dengan Java',
            issuer: 'Dicoding Indonesia',
            date: 'Sep 2025',
            category: 'competency',
            badge: 'Verified · Dicoding',
            thumb: 'assets/certificates/dicoding-java.jpg',
            file: 'sertifikat/Sertifikat kompetensi/java.pdf',
            verifyUrl: 'https://www.dicoding.com/certificates/MEPJ2J94LP3V'
        },
        {
            id: 'dicoding-c',
            title: 'Memulai Pemrograman Dengan C',
            issuer: 'Dicoding Indonesia',
            date: 'Sep 2025',
            category: 'competency',
            badge: 'Verified · Dicoding',
            thumb: 'assets/certificates/dicoding-c.jpg',
            file: 'sertifikat/Sertifikat kompetensi/C.pdf',
            verifyUrl: 'https://www.dicoding.com/certificates/81P253Y7YPOY'
        },
        {
            id: 'dicoding-pm',
            title: 'Belajar Dasar Manajemen Proyek',
            issuer: 'Dicoding Indonesia',
            date: 'Sep 2025',
            category: 'competency',
            badge: 'Verified · Dicoding',
            thumb: 'assets/certificates/dicoding-pm.jpg',
            file: 'sertifikat/Sertifikat kompetensi/Project Management.pdf',
            verifyUrl: 'https://www.dicoding.com/certificates/98XWOVGR9ZM3'
        },
        {
            id: 'dicoding-finlit',
            title: 'Introduction to Financial Literacy',
            issuer: 'Dicoding Indonesia',
            date: 'Sep 2026',
            category: 'competency',
            badge: 'Verified · Dicoding',
            thumb: 'assets/certificates/dicoding-finlit.jpg',
            file: 'sertifikat/Sertifikat kompetensi/sertifikat_course_905_4429453_010926203319 (1).pdf',
            verifyUrl: 'https://www.dicoding.com/certificates/KEXLMGMGMZG2'
        },
        {
            id: 'hackerx-know-os',
            title: 'Ethical Hacking — Know the OS',
            issuer: 'Hacker X Platform',
            date: 'May 2025',
            category: 'competency',
            badge: 'Cybersecurity',
            thumb: 'assets/certificates/hackerx-know-os.jpg',
            file: 'sertifikat/Sertifikat kompetensi/Cyber Security by Hacker X Platfrom/Know The OS.pdf'
        },
        {
            id: 'hackerx-gathering-info',
            title: 'Ethical Hacking — Gathering Information',
            issuer: 'Hacker X Platform',
            date: 'Oct 2025',
            category: 'competency',
            badge: 'Cybersecurity',
            thumb: 'assets/certificates/hackerx-gathering-info.jpg',
            file: 'sertifikat/Sertifikat kompetensi/Cyber Security by Hacker X Platfrom/Gathering Information.pdf'
        },
        {
            id: 'hackerx-hack-mac',
            title: 'Ethical Hacking — Hack the MAC',
            issuer: 'Hacker X Platform',
            date: 'Oct 2025',
            category: 'competency',
            badge: 'Cybersecurity',
            thumb: 'assets/certificates/hackerx-hack-mac.jpg',
            file: 'sertifikat/Sertifikat kompetensi/Cyber Security by Hacker X Platfrom/Hack The Mac.pdf'
        },

        // --- REMAINING COMPETITION CERTIFICATES ---
        {
            id: 'isc-participant',
            title: 'Participant — 4th International Student Competition (4th ISC)',
            issuer: 'ISC & Chiang Mai University, Thailand',
            date: 'Nov 2026',
            category: 'competition',
            badge: 'International',
            thumb: 'sertifikat/Sertifikat Lomba/35.png',
            file: 'sertifikat/Sertifikat Lomba/35.png'
        },
        {
            id: 'presman-participant',
            title: 'Participant — PRESMAN National Student Poster',
            issuer: 'BEM Fakultas Hukum dan Ilmu Sosial, Undiksha',
            date: 'May 2026',
            category: 'competition',
            badge: 'National',
            thumb: 'assets/certificates/presman-participant.jpg',
            file: 'sertifikat/Sertifikat Lomba/MADE ARIA WIDURA.pdf'
        },
        {
            id: 'utech-2025',
            title: 'Participant — Undiksha Technical Championship (U-Tech) 2025',
            issuer: 'BEM Fakultas Teknik dan Kejuruan, Undiksha',
            date: 'Oct 2025',
            category: 'competition',
            badge: 'Regional',
            thumb: 'sertifikat/Sertifikat Lomba/Made Aria Widura.png',
            file: 'sertifikat/Sertifikat Lomba/Made Aria Widura.png'
        },

        // --- LEADERSHIP & ACTIVITIES (5) ---
        {
            id: 'hikm-vice-chair',
            title: 'Vice Chair of Committee — Halloween Night 2026',
            issuer: 'UKM Hubungan Internasional & Kebudayaan Mancanegara, Undiksha',
            date: 'Oct 2026',
            category: 'activity',
            badge: 'Vice Chair',
            thumb: 'sertifikat/Sertifikat Kegiatan/Made Aria Widura.jpg',
            file: 'sertifikat/Sertifikat Kegiatan/Made Aria Widura.jpg'
        },
        {
            id: 'panji-lo',
            title: 'Liaison Officer — Panji Eco Edu Village with UNY',
            issuer: 'LPPM Universitas Pendidikan Ganesha',
            date: 'Jul 2026',
            category: 'activity',
            badge: 'Liaison Officer',
            thumb: 'sertifikat/Sertifikat Kegiatan/WhatsApp Image 2026-12-28 at 10.59.39.jpeg',
            file: 'sertifikat/Sertifikat Kegiatan/WhatsApp Image 2026-12-28 at 10.59.39.jpeg'
        },
        {
            id: 'diklat-hikm',
            title: 'Committee — Diklat UKM HIKM 2026',
            issuer: 'UKM HIKM Universitas Pendidikan Ganesha',
            date: 'Nov 2026',
            category: 'activity',
            badge: 'Committee',
            thumb: 'assets/certificates/diklat-hikm-2026.jpg',
            file: 'sertifikat/Sertifikat Kegiatan/Made Aria Widura.pdf'
        },
        {
            id: 'yesc-insight',
            title: 'Insight Session: Road to Champion (YESC 2026)',
            issuer: 'Cakap Riset × HMPS Kimia UIN SUKA Yogyakarta',
            date: 'Nov 2026',
            category: 'activity',
            badge: 'Seminar',
            thumb: 'assets/certificates/yesc-insight.jpg',
            file: 'sertifikat/Sertifikat Kegiatan/E-Certificate MADE ARIA WIDURA.pdf'
        },
        {
            id: 'saraswati-kmhd',
            title: 'Committee — Serangkaian Hari Raya Saraswati 2025',
            issuer: 'KMHD Yowana Brahma Vidya, Undiksha',
            date: 'Sep 2025',
            category: 'activity',
            badge: 'Committee',
            thumb: 'assets/certificates/saraswati-kmhd-2025.jpg',
            file: 'sertifikat/Sertifikat Kegiatan/Made Aria Widura (1).pdf'
        }
    ]
};
