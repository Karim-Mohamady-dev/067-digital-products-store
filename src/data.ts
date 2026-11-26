export type Spec = { labelEn: string; labelAr: string; valueEn: string; valueAr: string }
export type Product = {
  id: string; category: string; icon: string; color: string; image: string; price: number; oldPrice?: number
  nameEn: string; nameAr: string; descEn: string; descAr: string
  rating: number; reviews: number; stock: number; badge?: string
  specs: Spec[]; extra?: Record<string, string>
}
export type Creator = {
  id: string; nameEn: string; nameAr: string; craftEn: string; craftAr: string
  cityEn: string; cityAr: string; bioEn: string; bioAr: string; icon: string; color: string
}
export const PRODUCTS: Product[] = [
  {
    "id": "d01",
    "category": "templates",
    "icon": "Layout",
    "color": "#6C4CF1",
    "image": "https://images.pexels.com/photos/3747070/pexels-photo-3747070.jpeg?cs=tinysrgb&dpr=1&w=500",
    "price": 449.37,
    "nameEn": "Notion life planner",
    "nameAr": "مخطط الحياة في نوشن",
    "descEn": "A Notion template with daily, weekly, and monthly planning pages",
    "descAr": "قالب نوشن بصفحات تخطيط يومية وأسبوعية وشهرية",
    "rating": 4.8,
    "reviews": 214,
    "stock": 999,
    "specs": [
      {
        "labelEn": "Format",
        "labelAr": "الصيغة",
        "valueEn": "Notion template",
        "valueAr": "قالب نوشن"
      },
      {
        "labelEn": "Pages",
        "labelAr": "الصفحات",
        "valueEn": "24 pages",
        "valueAr": "24 صفحة"
      },
      {
        "labelEn": "Size",
        "labelAr": "الحجم",
        "valueEn": "2.1 MB",
        "valueAr": "2.1 ميجابايت"
      },
      {
        "labelEn": "Updates",
        "labelAr": "التحديثات",
        "valueEn": "Included",
        "valueAr": "مرفقة"
      }
    ],
    "badge": "best",
    "extra": {
      "format": "Notion"
    }
  },
  {
    "id": "d02",
    "category": "templates",
    "icon": "FileText",
    "color": "#6C4CF1",
    "image": "https://images.pexels.com/photos/1006293/pexels-photo-1006293.jpeg?cs=tinysrgb&dpr=1&w=500",
    "price": 299.63,
    "nameEn": "Modern resume kit",
    "nameAr": "طقم سيرة ذاتية حديث",
    "descEn": "Three resume templates in Word and PDF with a matching cover letter",
    "descAr": "ثلاثة قوالب سيرة ذاتية بصيغتي وورد وPDF مع خطاب تغطية مطابق",
    "rating": 4.7,
    "reviews": 187,
    "stock": 999,
    "specs": [
      {
        "labelEn": "Format",
        "labelAr": "الصيغة",
        "valueEn": "DOCX, PDF",
        "valueAr": "DOCX، PDF"
      },
      {
        "labelEn": "Templates",
        "labelAr": "القوالب",
        "valueEn": "3 resumes",
        "valueAr": "3 سير ذاتية"
      },
      {
        "labelEn": "Size",
        "labelAr": "الحجم",
        "valueEn": "8.4 MB",
        "valueAr": "8.4 ميجابايت"
      },
      {
        "labelEn": "Language",
        "labelAr": "اللغة",
        "valueEn": "Arabic, English",
        "valueAr": "عربي، إنجليزي"
      }
    ],
    "extra": {
      "format": "DOCX, PDF"
    }
  },
  {
    "id": "d03",
    "category": "assets",
    "icon": "Palette",
    "color": "#3E63DD",
    "image": "https://images.pexels.com/photos/34140/pexels-photo.jpg?cs=tinysrgb&dpr=1&w=500",
    "price": 799.91,
    "nameEn": "Soft UI kit",
    "nameAr": "طقم واجهات سوفت",
    "descEn": "A 120 component UI kit in Figma with light and dark styles",
    "descAr": "طقم واجهات من 120 مكونًا في فيجما بأنماط فاتحة وداكنة",
    "rating": 4.9,
    "reviews": 142,
    "stock": 999,
    "specs": [
      {
        "labelEn": "Format",
        "labelAr": "الصيغة",
        "valueEn": "Figma",
        "valueAr": "فيجما"
      },
      {
        "labelEn": "Components",
        "labelAr": "المكونات",
        "valueEn": "120",
        "valueAr": "120"
      },
      {
        "labelEn": "Styles",
        "labelAr": "الأنماط",
        "valueEn": "Light, dark",
        "valueAr": "فاتح، داكن"
      },
      {
        "labelEn": "Size",
        "labelAr": "الحجم",
        "valueEn": "14.7 MB",
        "valueAr": "14.7 ميجابايت"
      }
    ],
    "badge": "best",
    "extra": {
      "format": "Figma"
    }
  },
  {
    "id": "d04",
    "category": "ebooks",
    "icon": "BookOpen",
    "color": "#0E7C6B",
    "image": "https://images.pexels.com/photos/8569471/pexels-photo-8569471.jpeg?cs=tinysrgb&dpr=1&w=500",
    "price": 349.29,
    "nameEn": "Start your first shop",
    "nameAr": "ابدأ متجرك الأول",
    "descEn": "A 96 page ebook that walks you from idea to first sale, step by step",
    "descAr": "كتاب إلكتروني من 96 صفحة يأخذك من الفكرة إلى أول عملية بيع خطوة بخطوة",
    "rating": 4.6,
    "reviews": 98,
    "stock": 999,
    "specs": [
      {
        "labelEn": "Format",
        "labelAr": "الصيغة",
        "valueEn": "PDF, EPUB",
        "valueAr": "PDF، EPUB"
      },
      {
        "labelEn": "Pages",
        "labelAr": "الصفحات",
        "valueEn": "96 pages",
        "valueAr": "96 صفحة"
      },
      {
        "labelEn": "Size",
        "labelAr": "الحجم",
        "valueEn": "6.2 MB",
        "valueAr": "6.2 ميجابايت"
      },
      {
        "labelEn": "Language",
        "labelAr": "اللغة",
        "valueEn": "Arabic",
        "valueAr": "عربي"
      }
    ],
    "badge": "new",
    "extra": {
      "format": "PDF, EPUB"
    }
  },
  {
    "id": "d05",
    "category": "assets",
    "icon": "Camera",
    "color": "#B4552D",
    "image": "https://images.pexels.com/photos/700460/pexels-photo-700460.jpeg?cs=tinysrgb&dpr=1&w=500",
    "price": 599.47,
    "nameEn": "Golden hour presets",
    "nameAr": "إعدادات الساعة الذهبية",
    "descEn": "Twelve Lightroom presets for warm golden hour photos on mobile and desktop",
    "descAr": "12 إعدادًا مسبقًا للايت روم لصور الساعة الذهبية على الهاتف والحاسوب",
    "rating": 4.7,
    "reviews": 167,
    "stock": 999,
    "specs": [
      {
        "labelEn": "Format",
        "labelAr": "الصيغة",
        "valueEn": "XMP, DNG",
        "valueAr": "XMP، DNG"
      },
      {
        "labelEn": "Presets",
        "labelAr": "الإعدادات",
        "valueEn": "12",
        "valueAr": "12"
      },
      {
        "labelEn": "Size",
        "labelAr": "الحجم",
        "valueEn": "3.8 MB",
        "valueAr": "3.8 ميجابايت"
      },
      {
        "labelEn": "Works with",
        "labelAr": "يعمل مع",
        "valueEn": "Lightroom mobile, desktop",
        "valueAr": "لايت روم هاتف وحاسوب"
      }
    ],
    "extra": {
      "format": "XMP, DNG"
    }
  },
  {
    "id": "d06",
    "category": "assets",
    "icon": "Sparkle",
    "color": "#7A5C8A",
    "image": "https://images.pexels.com/photos/15717260/pexels-photo-15717260/free-photo-of-laptops-on-desk-in-dark.jpeg?cs=tinysrgb&dpr=1&w=500",
    "price": 249.83,
    "nameEn": "Hand drawn icon pack",
    "nameAr": "حزمة أيقونات مرسومة",
    "descEn": "Two hundred hand drawn icons in SVG and PNG for websites and apps",
    "descAr": "200 أيقونة مرسومة يدويًا بصيغتي SVG وPNG للمواقع والتطبيقات",
    "rating": 4.5,
    "reviews": 231,
    "stock": 999,
    "specs": [
      {
        "labelEn": "Format",
        "labelAr": "الصيغة",
        "valueEn": "SVG, PNG",
        "valueAr": "SVG، PNG"
      },
      {
        "labelEn": "Icons",
        "labelAr": "الأيقونات",
        "valueEn": "200",
        "valueAr": "200"
      },
      {
        "labelEn": "Size",
        "labelAr": "الحجم",
        "valueEn": "11.3 MB",
        "valueAr": "11.3 ميجابايت"
      },
      {
        "labelEn": "License",
        "labelAr": "الترخيص",
        "valueEn": "Personal, commercial",
        "valueAr": "شخصي، تجاري"
      }
    ],
    "badge": "sale",
    "extra": {
      "format": "SVG, PNG"
    }
  },
  {
    "id": "d07",
    "category": "templates",
    "icon": "FileText",
    "color": "#6C4CF1",
    "image": "https://images.pexels.com/photos/669228/pexels-photo-669228.jpeg?cs=tinysrgb&dpr=1&w=500",
    "price": 199.71,
    "nameEn": "Freelance invoice set",
    "nameAr": "طقم فواتير للمستقلين",
    "descEn": "Five invoice templates in Excel and Google Sheets with automatic totals",
    "descAr": "خمسة قوالب فواتير في إكسل وجوجل شيتس بإجماليات تلقائية",
    "rating": 4.4,
    "reviews": 76,
    "stock": 999,
    "specs": [
      {
        "labelEn": "Format",
        "labelAr": "الصيغة",
        "valueEn": "XLSX, Sheets",
        "valueAr": "XLSX، شيتس"
      },
      {
        "labelEn": "Templates",
        "labelAr": "القوالب",
        "valueEn": "5",
        "valueAr": "5"
      },
      {
        "labelEn": "Size",
        "labelAr": "الحجم",
        "valueEn": "1.2 MB",
        "valueAr": "1.2 ميجابايت"
      },
      {
        "labelEn": "Currency",
        "labelAr": "العملة",
        "valueEn": "EGP, USD",
        "valueAr": "جنيه، دولار"
      }
    ],
    "extra": {
      "format": "XLSX"
    }
  },
  {
    "id": "d08",
    "category": "templates",
    "icon": "Presentation",
    "color": "#3E63DD",
    "image": "https://images.pexels.com/photos/923307/pexels-photo-923307.jpeg?cs=tinysrgb&dpr=1&w=500",
    "price": 399.11,
    "nameEn": "Pitch deck starter",
    "nameAr": "عرض تقديمي للمستثمرين",
    "descEn": "A 24 slide pitch deck with charts, team, and pricing slides",
    "descAr": "عرض تقديمي من 24 شريحة بشرائح رسوم بيانية وفريق وأسعار",
    "rating": 4.6,
    "reviews": 88,
    "stock": 999,
    "specs": [
      {
        "labelEn": "Format",
        "labelAr": "الصيغة",
        "valueEn": "PPTX, Keynote",
        "valueAr": "PPTX، كينوت"
      },
      {
        "labelEn": "Slides",
        "labelAr": "الشرائح",
        "valueEn": "24",
        "valueAr": "24"
      },
      {
        "labelEn": "Size",
        "labelAr": "الحجم",
        "valueEn": "9.6 MB",
        "valueAr": "9.6 ميجابايت"
      },
      {
        "labelEn": "Fonts",
        "labelAr": "الخطوط",
        "valueEn": "Included",
        "valueAr": "مرفقة"
      }
    ],
    "badge": "new",
    "extra": {
      "format": "PPTX"
    }
  },
  {
    "id": "d09",
    "category": "ebooks",
    "icon": "MusicNote",
    "color": "#0E7C6B",
    "image": "https://images.pexels.com/photos/67112/pexels-photo-67112.jpeg?cs=tinysrgb&dpr=1&w=500",
    "price": 279.59,
    "nameEn": "Music theory basics",
    "nameAr": "أساسيات النظرية الموسيقية",
    "descEn": "A friendly 72 page guide to reading music, chords, and rhythm",
    "descAr": "دليل ودود من 72 صفحة لقراءة الموسيقى والأكوردات والإيقاع",
    "rating": 4.5,
    "reviews": 64,
    "stock": 999,
    "specs": [
      {
        "labelEn": "Format",
        "labelAr": "الصيغة",
        "valueEn": "PDF",
        "valueAr": "PDF"
      },
      {
        "labelEn": "Pages",
        "labelAr": "الصفحات",
        "valueEn": "72 pages",
        "valueAr": "72 صفحة"
      },
      {
        "labelEn": "Size",
        "labelAr": "الحجم",
        "valueEn": "4.9 MB",
        "valueAr": "4.9 ميجابايت"
      },
      {
        "labelEn": "Level",
        "labelAr": "المستوى",
        "valueEn": "Beginner",
        "valueAr": "مبتدئ"
      }
    ],
    "extra": {
      "format": "PDF"
    }
  },
  {
    "id": "d10",
    "category": "assets",
    "icon": "FilmStrip",
    "color": "#B4552D",
    "image": "https://images.pexels.com/photos/12883029/pexels-photo-12883029.jpeg?cs=tinysrgb&dpr=1&w=500",
    "price": 649.23,
    "nameEn": "Cinematic mockup pack",
    "nameAr": "حزمة موك أب سينمائية",
    "descEn": "Eighteen device mockups with soft shadows for portfolio and store shots",
    "descAr": "18 موك أب لأجهزة بظلال ناعمة لصور المحفظة والمتجر",
    "rating": 4.8,
    "reviews": 112,
    "stock": 999,
    "specs": [
      {
        "labelEn": "Format",
        "labelAr": "الصيغة",
        "valueEn": "PSD, PNG",
        "valueAr": "PSD، PNG"
      },
      {
        "labelEn": "Mockups",
        "labelAr": "الموك أب",
        "valueEn": "18",
        "valueAr": "18"
      },
      {
        "labelEn": "Size",
        "labelAr": "الحجم",
        "valueEn": "86.4 MB",
        "valueAr": "86.4 ميجابايت"
      },
      {
        "labelEn": "Resolution",
        "labelAr": "الدقة",
        "valueEn": "4000 px",
        "valueAr": "4000 بكسل"
      }
    ],
    "badge": "best",
    "extra": {
      "format": "PSD, PNG"
    }
  },
  {
    "id": "d11",
    "category": "templates",
    "icon": "Layout",
    "color": "#6C4CF1",
    "image": "https://images.pexels.com/photos/5208319/pexels-photo-5208319.jpeg?cs=tinysrgb&dpr=1&w=500",
    "price": 329.87,
    "nameEn": "Monthly budget sheet",
    "nameAr": "جدول ميزانية شهرية",
    "descEn": "A spreadsheet that tracks income, spending, and savings with charts",
    "descAr": "جدول بيانات يتتبع الدخل والمصروفات والمدخرات برسوم بيانية",
    "rating": 4.7,
    "reviews": 203,
    "stock": 999,
    "specs": [
      {
        "labelEn": "Format",
        "labelAr": "الصيغة",
        "valueEn": "XLSX, Sheets",
        "valueAr": "XLSX، شيتس"
      },
      {
        "labelEn": "Sheets",
        "labelAr": "الأوراق",
        "valueEn": "6",
        "valueAr": "6"
      },
      {
        "labelEn": "Size",
        "labelAr": "الحجم",
        "valueEn": "0.8 MB",
        "valueAr": "0.8 ميجابايت"
      },
      {
        "labelEn": "Charts",
        "labelAr": "الرسوم",
        "valueEn": "Included",
        "valueAr": "مرفقة"
      }
    ],
    "extra": {
      "format": "XLSX"
    }
  },
  {
    "id": "d12",
    "category": "ebooks",
    "icon": "BookOpen",
    "color": "#0E7C6B",
    "image": "https://images.pexels.com/photos/17894539/pexels-photo-17894539/free-photo-of-sunset-sunlight-over-trees-in-forest.jpeg?cs=tinysrgb&dpr=1&w=500",
    "price": 419.41,
    "nameEn": "Photography field notes",
    "nameAr": "ملاحظات التصوير الميدانية",
    "descEn": "An 84 page field guide to light, composition, and editing on the go",
    "descAr": "دليل ميداني من 84 صفحة عن الإضاءة والتكوين والتعديل أثناء التنقل",
    "rating": 4.6,
    "reviews": 79,
    "stock": 999,
    "specs": [
      {
        "labelEn": "Format",
        "labelAr": "الصيغة",
        "valueEn": "PDF, EPUB",
        "valueAr": "PDF، EPUB"
      },
      {
        "labelEn": "Pages",
        "labelAr": "الصفحات",
        "valueEn": "84 pages",
        "valueAr": "84 صفحة"
      },
      {
        "labelEn": "Size",
        "labelAr": "الحجم",
        "valueEn": "12.1 MB",
        "valueAr": "12.1 ميجابايت"
      },
      {
        "labelEn": "Language",
        "labelAr": "اللغة",
        "valueEn": "English",
        "valueAr": "إنجليزي"
      }
    ],
    "badge": "new",
    "extra": {
      "format": "PDF, EPUB"
    }
  }
]
export const CATEGORIES = [
  {
    "id": "all",
    "en": "All",
    "ar": "الكل"
  },
  {
    "id": "templates",
    "en": "Templates",
    "ar": "قوالب"
  },
  {
    "id": "ebooks",
    "en": "Ebooks",
    "ar": "كتب إلكترونية"
  },
  {
    "id": "assets",
    "en": "Assets",
    "ar": "أصول"
  }
]
export const CREATORS: Creator[] = []
export const BRANDS: string[] = []
