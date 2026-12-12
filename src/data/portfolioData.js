const projectModules = import.meta.glob('./projects/*.json', { eager: true });

const rawProjects = Object.values(projectModules)
  .map((mod) => mod.default ?? mod)
  .sort((a, b) => {
    const orderDiff = (a.order ?? Number.MAX_SAFE_INTEGER) - (b.order ?? Number.MAX_SAFE_INTEGER);
    return orderDiff !== 0 ? orderDiff : String(a.id ?? '').localeCompare(String(b.id ?? ''));
  });

function normalizeLink(url) {
  if (typeof url !== 'string') return null;
  const trimmed = url.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function normalizeStringList(items) {
  if (!Array.isArray(items)) return null;
  return items.map((item) => (typeof item === 'string' ? item.trim() : '')).filter(Boolean);
}

function mapProjectsForLocale(lang) {
  const fallbackLang = lang === 'tr' ? 'en' : 'tr';

  return rawProjects.map((project) => {
    const localized = project[lang] ?? {};
    const fallback = project[fallbackLang] ?? {};

    return {
      id: project.id,
      featured: Boolean(project.featured),
      category: localized.category ?? fallback.category ?? '',
      title: localized.title ?? fallback.title ?? '',
      role: localized.role ?? fallback.role ?? '',
      period: localized.period ?? project.period ?? fallback.period ?? '',
      shortDesc: localized.shortDesc ?? localized.summary ?? fallback.shortDesc ?? fallback.summary ?? '',
      details: normalizeStringList(localized.details) ?? normalizeStringList(fallback.details) ?? [],
      tags: normalizeStringList(localized.tags) ?? normalizeStringList(fallback.tags) ?? [],
      repoUrl: normalizeLink(project.links?.github ?? project.repoUrl),
      demoUrl: normalizeLink(project.links?.demo ?? project.demoUrl),
      certificateUrl: normalizeLink(project.links?.certificate ?? project.certificateUrl),
    };
  });
}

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
      projects: mapProjectsForLocale('tr'),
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
      projects: mapProjectsForLocale('en'),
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
