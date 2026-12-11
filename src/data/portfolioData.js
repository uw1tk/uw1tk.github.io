export const portfolioData = {
  meta: {
    name: "Ümit Karakuş",
    email: "umit.karakus.12@gmail.com",
    cvPath: "./Umit_KARAKUS_CV_TR.pdf",
    // Placeholders to be updated during final polish
    githubUrl: "https://github.com/TODO_USERNAME",
    linkedinUrl: "https://linkedin.com/in/TODO_LINKEDIN",
    teknofestCertUrl: "#TODO_CERT_LINK",
    location: "Ankara, TR"
  },
  content: {
    tr: {
      nav: {
        experience: "Deneyim",
        projects: "Projeler",
        skills: "Yetkinlikler",
        education: "Eğitim",
        downloadCv: "CV İndir"
      },
      hero: {
        status: "ELEKTRİK-ELEKTRONİK MÜHENDİSLİĞİ // 3. SINIF",
        title: "Ümit Karakuş",
        subtitle: "Donanım Tasarımı, Gömülü Sistemler & Elektronik Üretim Süreçleri",
        summary: "Gazi Üniversitesi Elektrik-Elektronik Mühendisliği öğrencisi. Elektronik üretim hatları, kalite kontrol ve Teknofest projelerinde edindiği saha disiplinini ve teknik dokümantasyon deneyimini donanım odaklı mühendislik projelerine taşıyor.",
        copyEmail: "E-postayı Kopyala",
        copied: "Kopyalandı",
        specCardTitle: "SİSTEM ÖZETİ // SPEC-00",
        specs: [
          { label: "ODAK", value: "PCB & Donanım Prototipleme" },
          { label: "SAHA", value: "SMT / THT & Kalite Kontrol" },
          { label: "YAZILIM", value: "C / Python / Gömülü" },
          { label: "KONUM", value: "Ankara, Türkiye" }
        ]
      },
      sections: {
        experience: { code: "01", title: "Endüstriyel Deneyim" },
        projects: { code: "02", title: "Projeler & Prototipler" },
        certificates: { code: "03", title: "Sertifikalar" },
        skills: { code: "04", title: "Teknik Yetkinlik Matrisi" },
        education: { code: "05", title: "Eğitim & Diller" }
      },
      experience: [
        {
          id: "EXP-01",
          role: "Stajyer Mühendis (Üretim ve Kalite)",
          company: "BARKO Elektronik",
          period: "2026 Yaz Stajı",
          location: "Ankara",
          highlights: [
            "SMT (Yüzey Montaj Teknolojisi) ve THT (Delikten Montaj Teknolojisi) üretim hatlarında aktif rol alarak elektronik dizgi süreçlerinin takibini yürüttüm.",
            "Üretimi tamamlanan donanımların kalite kontrol (QC) testlerini ve konformal kaplama (conformal coating) denetimlerini endüstri standartlarına uygun şekilde gerçekleştirdim.",
            "Fabrika içi üretim, test ve tedarik adımlarını IFS ERP sistemi üzerinden takip ederek süreç yönetimine destek sağladım."
          ],
          tags: ["SMT / THT", "Kalite Kontrol (QC)", "Konformal Kaplama", "IFS ERP"]
        }
      ],
      projects: [
        {
          id: "PRJ-01",
          featured: true,
          category: "SAVUNMA & YARIŞMA // FİNALİST",
          title: "HÜMA TALAY — Su Altı Roket Elektronik Sistemi",
          role: "Elektronik Alt Ekip Üyesi",
          period: "Teknofest 2025 MAVİ VATAN",
          shortDesc: "ROKETSAN koordinatörlüğünde düzenlenen Su Altı Roket Yarışması'nda finalist statüsü kazanan sistemin elektronik entegrasyon ve teknik raporlama süreçleri.",
          details: [
            "Teknofest 2025 MAVİ VATAN kapsamında ROKETSAN koordinatörlüğünde düzenlenen Su Altı Roket Yarışması'nda finalist olan projede elektronik sistem entegrasyonunu üstlendim.",
            "Yarışma isterlerine ve güvenlik kriterlerine tam uyumlu teknik dokümantasyon ve tasarım raporlama süreçlerini bizzat yürüttüm.",
            "Alt sistemler arası donanım koordinasyonu ve saha test doğrulamalarında aktif görev aldım."
          ],
          tags: ["Sistem Entegrasyonu", "Teknik Raporlama", "Teknofest Finalist", "Donanım"],
          repoUrl: null
        },
        {
          id: "PRJ-02",
          featured: false,
          category: "GÖMÜLÜ DONANIM // KİŞİSEL PROJE",
          title: "Kablosuz 8 Tuşlu Mekanik Macropad",
          role: "Donanım & Yazılım Geliştirici",
          period: "2026",
          shortDesc: "Raspberry Pi Pico 2 W tabanlı, batarya yönetimi ve MOSFET güç korumasına sahip özel 4x2 mekanik kontrol ünitesi.",
          details: [
            "Raspberry Pi Pico 2 W mikrodenetleyicisi üzerine kurulu, kablosuz çalışabilen 4x2 matris düzeninde programlanabilir mekanik macropad tasarımı.",
            "TP4056 tabanlı Li-Ion şarj devresi ve ters akım/güç koruması için MOSFET anahtarlama devresi entegrasyonu.",
            "Donanım ölçülerine tam uyumlu, 3D baskı ile üretilecek özel mekanik kasa tasarımı."
          ],
          tags: ["Raspberry Pi Pico 2 W", "TP4056", "MOSFET Koruma", "Gömülü Sistemler"],
          repoUrl: "#TODO_REPO_MACROPAD"
        },
        {
          id: "PRJ-03",
          featured: false,
          category: "PCB TASARIM & PROTOTİPLEME",
          title: "Özel PCB Tasarımı ve Ev İçi Üretim Süreci",
          role: "Devre Tasarımcısı",
          period: "2026",
          shortDesc: "Altium Designer ve EasyEDA üzerinde şematikten üretime, SMD/THT dizgili özel baskı devre kartı prototipleme çalışmaları.",
          details: [
            "NE555 zamanlayıcı, MOSFET sürücü katları ve güç dağıtımı içeren özel devrelerin şematik çizimi, yerleşim (layout) optimizasyonu ve yol genişliği hesaplamaları.",
            "Toner transfer ve kimyasal aşındırma yöntemleriyle sıfırdan tek/çift taraflı prototip kart üretimi.",
            "1206 kılıf SMD ve THT bileşenlerin hassas lehimleme, süreklilik testi ve doğrulama süreçleri."
          ],
          tags: ["Altium Designer", "EasyEDA", "LTspice", "1206 SMD / THT"],
          repoUrl: "#TODO_REPO_PCB"
        },
        {
          id: "PRJ-04",
          featured: false,
          category: "MÜHENDİSLİK YAZILIMI // PYTHON & WEB",
          title: "Devre Analizi ve Direnç Hesaplama Araçları",
          role: "Geliştirici",
          period: "2026",
          shortDesc: "Hedef direnç değerleri için seri/paralel kombinasyon hesaplayan Python GUI uygulaması ve interaktif Devre Teorisi çalışma platformu.",
          details: [
            "Standart E-serisi dirençlerden hedef direnç değerine en yakın seri/paralel kombinasyonları otomatik hesaplayan grafik arayüzlü (GUI) Python ekip projesi.",
            "Elektrik-Elektronik mühendisliği Devre Teorisi sınav hazırlığı için geliştirilen ve Vercel üzerinde yayınlanan interaktif web uygulaması.",
            "NumPy, Matplotlib ve SymPy tabanlı mühendislik hesaplama ve doğrulama scriptleri."
          ],
          tags: ["Python", "GUI", "NumPy / SymPy", "Web / Vercel"],
          repoUrl: "#TODO_REPO_TOOLS"
        }
      ],
      certificates: [
        {
          title: "TEKNOFEST Başarı Sertifikası — 2025",
          issuer: "TEKNOFEST MAVİ VATAN // Su Altı Roket Yarışması (ROKETSAN Koordinatörlüğü)",
          cta: "Sertifikayı Görüntüle"
        }
      ],
      skills: [
        {
          group: "Donanım & EDA",
          items: ["Altium Designer", "EasyEDA", "LTspice", "Sayısal Mantık Devreleri", "PCB Prototipleme (SMD/THT)", "Temel Elektronik Bileşenler"]
        },
        {
          group: "Yazılım & Gömülü",
          items: ["C Programlama", "Python (NumPy, Matplotlib, SymPy)", "Raspberry Pi Pico", "Git & GitHub", "Linux"]
        },
        {
          group: "Üretim & Endüstriyel Sistemler",
          items: ["SMT / THT Üretim Süreçleri", "Kalite Kontrol (QC)", "Konformal Kaplama", "IFS ERP", "Teknik Dokümantasyon"]
        }
      ],
      education: {
        university: "Gazi Üniversitesi",
        faculty: "Mühendislik Fakültesi",
        degree: "Elektrik-Elektronik Mühendisliği (%30 İngilizce)",
        period: "2023 — Devam Ediyor (3. Sınıf)",
        languagesTitle: "Yabancı Diller",
        languages: [
          { name: "Türkçe", level: "Anadil" },
          { name: "İngilizce", level: "B2 (Üst Orta)" }
        ]
      },
      ui: {
        inspectSpecs: "Detayları İncele",
        viewRepo: "GitHub",
        closeModal: "Kapat",
        technicalHighlights: "Teknik Detaylar"
      }
    },
    en: {
      nav: {
        experience: "Experience",
        projects: "Projects",
        skills: "Skills",
        education: "Education",
        downloadCv: "Download CV"
      },
      hero: {
        status: "ELECTRICAL & ELECTRONICS ENGINEERING // JUNIOR (3RD YEAR)",
        title: "Ümit Karakuş",
        subtitle: "Hardware Design, Embedded Systems & Electronics Manufacturing",
        summary: "Electrical & Electronics Engineering undergraduate at Gazi University. Combining hands-on industrial production/QC experience with Teknofest system integration discipline to build reliable hardware and engineering tools.",
        copyEmail: "Copy Email",
        copied: "Copied",
        specCardTitle: "SYSTEM OVERVIEW // SPEC-00",
        specs: [
          { label: "FOCUS", value: "PCB & Hardware Prototyping" },
          { label: "INDUSTRY", value: "SMT / THT & Quality Control" },
          { label: "SOFTWARE", value: "C / Python / Embedded" },
          { label: "LOCATION", value: "Ankara, Turkey" }
        ]
      },
      sections: {
        experience: { code: "01", title: "Industrial Experience" },
        projects: { code: "02", title: "Projects & Prototypes" },
        certificates: { code: "03", title: "Certifications" },
        skills: { code: "04", title: "Technical Matrix" },
        education: { code: "05", title: "Education & Languages" }
      },
      experience: [
        {
          id: "EXP-01",
          role: "Engineering Intern (Production & Quality)",
          company: "BARKO Elektronik",
          period: "Summer 2026",
          location: "Ankara, TR",
          highlights: [
            "Actively monitored electronic assembly operations across SMT (Surface-Mount Technology) and THT (Through-Hole Technology) production lines.",
            "Conducted Quality Control (QC) tests and conformal coating inspections on manufactured hardware in accordance with industry standards.",
            "Tracked factory-floor production, testing, and supply-chain workflows via IFS ERP to support operational management."
          ],
          tags: ["SMT / THT", "Quality Control (QC)", "Conformal Coating", "IFS ERP"]
        }
      ],
      projects: [
        {
          id: "PRJ-01",
          featured: true,
          category: "DEFENSE & COMPETITION // FINALIST",
          title: "HÜMA TALAY — Underwater Rocket Electronics System",
          role: "Electronics Sub-Team Member",
          period: "Teknofest 2025 MAVİ VATAN",
          shortDesc: "Electronic system integration and technical documentation for a finalist project in the Underwater Rocket Competition coordinated by ROKETSAN.",
          details: [
            "Led electronic system integration for the finalist TALAY project in the Underwater Rocket Competition coordinated by ROKETSAN under Teknofest 2025 MAVİ VATAN.",
            "Authored and managed technical design documentation and reports strictly aligned with competition requirements.",
            "Coordinated cross-subsystem hardware interfaces and field verification checks."
          ],
          tags: ["System Integration", "Technical Reporting", "Teknofest Finalist", "Hardware"],
          repoUrl: null
        },
        {
          id: "PRJ-02",
          featured: false,
          category: "EMBEDDED HARDWARE // PERSONAL",
          title: "Wireless 8-Key Mechanical Macropad",
          role: "Hardware & Firmware Developer",
          period: "2026",
          shortDesc: "Custom 4x2 wireless mechanical macropad powered by Raspberry Pi Pico 2 W with Li-Ion charging and MOSFET power protection.",
          details: [
            "Engineered a wireless 4x2 programmable mechanical macropad built around the Raspberry Pi Pico 2 W microcontroller.",
            "Integrated a TP4056 battery charging stage paired with a MOSFET power-path protection circuit.",
            "Designed a custom 3D-printable mechanical enclosure tailored to board clearances and switch matrices."
          ],
          tags: ["Raspberry Pi Pico 2 W", "TP4056", "MOSFET Protection", "Embedded"],
          repoUrl: "#TODO_REPO_MACROPAD"
        },
        {
          id: "PRJ-03",
          featured: false,
          category: "PCB DESIGN & PROTOTYPING",
          title: "Custom PCB Design & In-House Fabrication",
          role: "Circuit Designer",
          period: "2026",
          shortDesc: "End-to-end schematic capture, layout, chemical etching, and SMD/THT assembly of custom analog and timer-based PCBs.",
          details: [
            "Designed schematics and PCB layouts in Altium Designer and EasyEDA incorporating NE555 timers, MOSFET driver stages, and power routing.",
            "Fabricated functional prototypes in-house via toner transfer, chemical etching, and precision drilling.",
            "Performed hand soldering, continuity testing, and hardware validation for 1206 SMD and THT components."
          ],
          tags: ["Altium Designer", "EasyEDA", "LTspice", "1206 SMD / THT"],
          repoUrl: "#TODO_REPO_PCB"
        },
        {
          id: "PRJ-04",
          featured: false,
          category: "ENGINEERING SOFTWARE // PYTHON & WEB",
          title: "Circuit Analysis & Target Resistor Utilities",
          role: "Developer",
          period: "2026",
          shortDesc: "Python GUI solver for series/parallel target resistor combinations alongside an interactive web study platform for Circuit Theory.",
          details: [
            "Co-developed a Python GUI application that computes optimal series and parallel combinations of standard resistors to match target resistances.",
            "Built and deployed an interactive Circuit Theory exam-prep web application on Vercel.",
            "Developed engineering calculation and simulation verification scripts using NumPy, Matplotlib, and SymPy."
          ],
          tags: ["Python", "GUI", "NumPy / SymPy", "Web / Vercel"],
          repoUrl: "#TODO_REPO_TOOLS"
        }
      ],
      certificates: [
        {
          title: "TEKNOFEST Certificate of Achievement — 2025",
          issuer: "TEKNOFEST MAVİ VATAN // Underwater Rocket Competition (Coordinated by ROKETSAN)",
          cta: "View Certificate"
        }
      ],
      skills: [
        {
          group: "Hardware & EDA",
          items: ["Altium Designer", "EasyEDA", "LTspice", "Digital Logic Design", "PCB Prototyping (SMD/THT)", "Electronic Components"]
        },
        {
          group: "Software & Embedded",
          items: ["C Programming", "Python (NumPy, Matplotlib, SymPy)", "Raspberry Pi Pico", "Git & GitHub", "Linux"]
        },
        {
          group: "Production & Industrial",
          items: ["SMT / THT Manufacturing", "Quality Control (QC)", "Conformal Coating", "IFS ERP", "Technical Documentation"]
        }
      ],
      education: {
        university: "Gazi University",
        faculty: "Faculty of Engineering",
        degree: "B.Sc. in Electrical & Electronics Engineering (30% English)",
        period: "2023 — Present (3rd Year)",
        languagesTitle: "Languages",
        languages: [
          { name: "Turkish", level: "Native" },
          { name: "English", level: "B2 (Upper Intermediate)" }
        ]
      },
      ui: {
        inspectSpecs: "Inspect Specs",
        viewRepo: "GitHub",
        closeModal: "Close",
        technicalHighlights: "Technical Highlights"
      }
    }
  }
};
