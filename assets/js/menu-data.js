// منيو مطعم الدمشقي — الأسعار بالجنيه المصري كما هي على منيو المطعم المنشور على صفحته.
export const categories = [
 {
  "id": "shawarma",
  "name": "سندوتشات شاورما",
  "sizes": "",
  "en": "Shawarma sandwiches"
 },
 {
  "id": "fatta",
  "name": "الفتة",
  "sizes": "",
  "en": "Fatta"
 },
 {
  "id": "boxes",
  "name": "بوكسات شاورما",
  "sizes": "",
  "en": "Shawarma boxes"
 },
 {
  "id": "amaraya",
  "name": "العماريا",
  "sizes": "",
  "en": "Amaraya"
 }
];

export const items = [
 {
  "id": "sw-1",
  "cat": "shawarma",
  "name": "شاورما سوري فراخ",
  "desc": "تقدم مع تومية",
  "sizes": [
   {
    "label": "",
    "price": 110
   }
  ],
  "photo": "assets/img/menu/shawarma-chicken.jpg",
  "available": true
 },
 {
  "id": "sw-2",
  "cat": "shawarma",
  "name": "شاورما سوري لحمة",
  "desc": "تقدم مع تومية",
  "sizes": [
   {
    "label": "",
    "price": 140
   }
  ],
  "photo": "assets/img/menu/shawarma-beef.jpg",
  "available": true
 },
 {
  "id": "sw-3",
  "cat": "shawarma",
  "name": "شاورما ميكس لحمة / فراخ",
  "desc": "تقدم مع تومية",
  "sizes": [
   {
    "label": "",
    "price": 140
   }
  ],
  "photo": "assets/img/menu/shawarma-beef.jpg",
  "available": true
 },
 {
  "id": "sw-4",
  "cat": "shawarma",
  "name": "شاورما مصري فراخ",
  "desc": "تقدم مع تومية",
  "sizes": [
   {
    "label": "",
    "price": 55
   }
  ],
  "photo": "assets/img/menu/wraps.jpg",
  "available": true
 },
 {
  "id": "sw-5",
  "cat": "shawarma",
  "name": "شاورما مصري لحمة",
  "desc": "تقدم مع تومية",
  "sizes": [
   {
    "label": "",
    "price": 65
   }
  ],
  "photo": "assets/img/menu/wraps.jpg",
  "available": true
 },
 {
  "id": "sw-6",
  "cat": "shawarma",
  "name": "شاورما فراخ خبز سمون",
  "desc": "تقدم مع تومية",
  "sizes": [
   {
    "label": "",
    "price": 100
   }
  ],
  "photo": "assets/img/menu/shawarma-chicken.jpg",
  "available": true
 },
 {
  "id": "sw-7",
  "cat": "shawarma",
  "name": "شاورما لحمة خبز سمون",
  "desc": "تقدم مع تومية",
  "sizes": [
   {
    "label": "",
    "price": 115
   }
  ],
  "photo": "assets/img/menu/shawarma-beef.jpg",
  "available": true
 },
 {
  "id": "ft-1",
  "cat": "fatta",
  "name": "فتة شاورما فراخ",
  "desc": "تقدم مع تومية عادي أو سبيشل ومخلل",
  "sizes": [
   {
    "label": "",
    "price": 140
   }
  ],
  "photo": "assets/img/menu/table.jpg",
  "available": true
 },
 {
  "id": "ft-2",
  "cat": "fatta",
  "name": "فتة شاورما لحمة",
  "desc": "تقدم مع تومية عادي أو سبيشل ومخلل",
  "sizes": [
   {
    "label": "",
    "price": 180
   }
  ],
  "photo": "assets/img/menu/table.jpg",
  "available": true
 },
 {
  "id": "ft-3",
  "cat": "fatta",
  "name": "فتة ميكس لحمة / فراخ",
  "desc": "تقدم مع تومية عادي أو سبيشل ومخلل",
  "sizes": [
   {
    "label": "",
    "price": 180
   }
  ],
  "photo": "assets/img/menu/table.jpg",
  "available": true
 },
 {
  "id": "ft-4",
  "cat": "fatta",
  "name": "فتة كرسيني",
  "desc": "تقدم مع تومية عادي أو سبيشل ومخلل",
  "sizes": [
   {
    "label": "",
    "price": 140
   }
  ],
  "photo": "assets/img/menu/table.jpg",
  "available": true
 },
 {
  "id": "ft-5",
  "cat": "fatta",
  "name": "فتة زنجر",
  "desc": "تقدم مع تومية عادي أو سبيشل ومخلل",
  "sizes": [
   {
    "label": "",
    "price": 140
   }
  ],
  "photo": "assets/img/menu/table.jpg",
  "available": true
 },
 {
  "id": "ft-6",
  "cat": "fatta",
  "name": "فتة ميكس كرسيني / شاورما",
  "desc": "تقدم مع تومية عادي أو سبيشل ومخلل",
  "sizes": [
   {
    "label": "",
    "price": 140
   }
  ],
  "photo": "assets/img/menu/table.jpg",
  "available": true
 },
 {
  "id": "bx-1",
  "cat": "boxes",
  "name": "وجبة شاورما عربي فراخ سنجل",
  "desc": "مع بطاطس فرايز وتومية عادي أو سبيشل ومخلل",
  "sizes": [
   {
    "label": "",
    "price": 135
   }
  ],
  "photo": "assets/img/menu/shawarma-chicken.jpg",
  "available": true
 },
 {
  "id": "bx-2",
  "cat": "boxes",
  "name": "وجبة شاورما عربي فراخ دبل",
  "desc": "مع بطاطس فرايز وتومية عادي أو سبيشل ومخلل",
  "sizes": [
   {
    "label": "",
    "price": 230
   }
  ],
  "photo": "assets/img/menu/shawarma-chicken.jpg",
  "available": true
 },
 {
  "id": "bx-3",
  "cat": "boxes",
  "name": "وجبة شاورما عربي لحمة سنجل",
  "desc": "مع بطاطس فرايز وتومية عادي أو سبيشل ومخلل",
  "sizes": [
   {
    "label": "",
    "price": 160
   }
  ],
  "photo": "assets/img/menu/shawarma-beef.jpg",
  "available": true
 },
 {
  "id": "bx-4",
  "cat": "boxes",
  "name": "وجبة شاورما عربي لحمة دبل",
  "desc": "مع بطاطس فرايز وتومية عادي أو سبيشل ومخلل",
  "sizes": [
   {
    "label": "",
    "price": 260
   }
  ],
  "photo": "assets/img/menu/shawarma-beef.jpg",
  "available": true
 },
 {
  "id": "bx-5",
  "cat": "boxes",
  "name": "وجبة عربي ميكس لحمة / فراخ دبل",
  "desc": "مع بطاطس فرايز وتومية عادي أو سبيشل ومخلل",
  "sizes": [
   {
    "label": "",
    "price": 260
   }
  ],
  "photo": "assets/img/menu/crew-2.jpg",
  "available": true
 },
 {
  "id": "bx-6",
  "cat": "boxes",
  "name": "وجبة شاورما مصري",
  "desc": "مع بطاطس فرايز وتومية عادي أو سبيشل ومخلل",
  "sizes": [
   {
    "label": "",
    "price": 220
   }
  ],
  "photo": "assets/img/menu/wraps.jpg",
  "available": true
 },
 {
  "id": "am-1",
  "cat": "amaraya",
  "name": "عماريا شاورما فراخ",
  "desc": "مع بطاطس فرايز وتومية عادي أو سبيشل",
  "sizes": [
   {
    "label": "",
    "price": 135
   }
  ],
  "photo": "assets/img/menu/crew-wraps.jpg",
  "available": true
 },
 {
  "id": "am-2",
  "cat": "amaraya",
  "name": "عماريا شاورما لحمة",
  "desc": "مع بطاطس فرايز وتومية عادي أو سبيشل",
  "sizes": [
   {
    "label": "",
    "price": 155
   }
  ],
  "photo": "assets/img/menu/crew-wraps.jpg",
  "available": true
 },
 {
  "id": "am-3",
  "cat": "amaraya",
  "name": "ميكس عماريا لحمة / فراخ",
  "desc": "مع بطاطس فرايز وتومية عادي أو سبيشل",
  "sizes": [
   {
    "label": "",
    "price": 155
   }
  ],
  "photo": "assets/img/menu/crew-wraps.jpg",
  "available": true
 },
 {
  "id": "am-4",
  "cat": "amaraya",
  "name": "عماريا كرسيني",
  "desc": "مع بطاطس فرايز وتومية عادي أو سبيشل",
  "sizes": [
   {
    "label": "",
    "price": 135
   }
  ],
  "photo": "assets/img/menu/wraps.jpg",
  "available": true
 },
 {
  "id": "am-5",
  "cat": "amaraya",
  "name": "ميكس عماريا كرسيني / شاورما",
  "desc": "مع بطاطس فرايز وتومية عادي أو سبيشل",
  "sizes": [
   {
    "label": "",
    "price": 135
   }
  ],
  "photo": "assets/img/menu/wraps.jpg",
  "available": true
 }
];
