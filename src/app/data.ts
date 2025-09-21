export type Residence ={
  id: number
  image: string
  alt: string
  name: string
  city: string
  province: string
  rating: number
  reviews: number
  price: number
  rooms: number
  capacity: number
}
const ResidenceList:Array<Residence>=[
  {
    "id": 1,
    "image": "https://picsum.photos/400/300?random=1",
    "alt": "نمایی از هتل ساحلی",
    "name": "هتل ساحلی پارس",
    "city": "کیش",
    "province": "هرمزگان",
    "rating": 4.5,
    "reviews": 230,
    "price": 1200000,
    "rooms": 80,
    "capacity": 240
  },
  {
    "id": 2,
    "image": "https://picsum.photos/400/300?random=2",
    "alt": "نمایی از اقامتگاه بوم‌گردی",
    "name": "بوم‌گردی خانه خشتی",
    "city": "یزد",
    "province": "یزد",
    "rating": 4.8,
    "reviews": 150,
    "price": 450000,
    "rooms": 12,
    "capacity": 36
  },
  {
    "id": 3,
    "image": "https://picsum.photos/400/300?random=3",
    "alt": "کلبه چوبی جنگلی",
    "name": "کلبه‌های جنگلی البرز",
    "city": "چالوس",
    "province": "مازندران",
    "rating": 4.6,
    "reviews": 310,
    "price": 850000,
    "rooms": 20,
    "capacity": 60
  },
  {
    "id": 4,
    "image": "https://picsum.photos/400/300?random=4",
    "alt": "ویلا لوکس با استخر",
    "name": "ویلا ساحلی نیلوفر",
    "city": "رامسر",
    "province": "مازندران",
    "rating": 4.9,
    "reviews": 95,
    "price": 2500000,
    "rooms": 6,
    "capacity": 18
  },
  {
    "id": 5,
    "image": "https://picsum.photos/400/300?random=5",
    "alt": "خانه سنتی کاشان",
    "name": "خانه سنتی عباسی",
    "city": "کاشان",
    "province": "اصفهان",
    "rating": 4.7,
    "reviews": 210,
    "price": 600000,
    "rooms": 15,
    "capacity": 45
  },
  {
    "id": 6,
    "image": "https://picsum.photos/400/300?random=6",
    "alt": "هتل پنج ستاره تهران",
    "name": "هتل استقلال",
    "city": "تهران",
    "province": "تهران",
    "rating": 4.3,
    "reviews": 540,
    "price": 1800000,
    "rooms": 200,
    "capacity": 600
  },
  {
    "id": 7,
    "image": "https://picsum.photos/400/300?random=7",
    "alt": "اقامتگاه روستایی گیلان",
    "name": "اقامتگاه بوم‌گردی گالش‌ها",
    "city": "لاهیجان",
    "province": "گیلان",
    "rating": 4.4,
    "reviews": 170,
    "price": 350000,
    "rooms": 10,
    "capacity": 30
  },
  {
    "id": 8,
    "image": "https://picsum.photos/400/300?random=8",
    "alt": "هتل کوهستانی",
    "name": "هتل اترک",
    "city": "مشهد",
    "province": "خراسان رضوی",
    "rating": 4.1,
    "reviews": 720,
    "price": 950000,
    "rooms": 160,
    "capacity": 480
  },
  {
    "id": 9,
    "image": "https://picsum.photos/400/300?random=9",
    "alt": "ویلای مدرن شمال",
    "name": "ویلا سبز",
    "city": "نور",
    "province": "مازندران",
    "rating": 4.6,
    "reviews": 85,
    "price": 2200000,
    "rooms": 8,
    "capacity": 24
  },
  {
    "id": 10,
    "image": "https://picsum.photos/400/300?random=10",
    "alt": "خانه تاریخی زنجان",
    "name": "کاروانسرای سنگی",
    "city": "زنجان",
    "province": "زنجان",
    "rating": 4.2,
    "reviews": 90,
    "price": 500000,
    "rooms": 18,
    "capacity": 54
  },
  {
    "id": 11,
    "image": "https://picsum.photos/400/300?random=11",
    "alt": "چادر عشایری",
    "name": "کمپ عشایری قشقایی",
    "city": "شیراز",
    "province": "فارس",
    "rating": 4.5,
    "reviews": 65,
    "price": 300000,
    "rooms": 6,
    "capacity": 20
  },
  {
    "id": 12,
    "image": "https://picsum.photos/400/300?random=12",
    "alt": "هتل مدرن شهری",
    "name": "هتل آسمان",
    "city": "اصفهان",
    "province": "اصفهان",
    "rating": 4.3,
    "reviews": 260,
    "price": 1100000,
    "rooms": 120,
    "capacity": 360
  },
  {
    "id": 13,
    "image": "https://picsum.photos/400/300?random=13",
    "alt": "خانه بومی گلی",
    "name": "خانه بومی کلاردشت",
    "city": "کلاردشت",
    "province": "مازندران",
    "rating": 4.7,
    "reviews": 140,
    "price": 400000,
    "rooms": 9,
    "capacity": 27
  },
  {
    "id": 14,
    "image": "https://picsum.photos/400/300?random=14",
    "alt": "سوئیت لوکس",
    "name": "سوئیت الماس",
    "city": "تبریز",
    "province": "آذربایجان شرقی",
    "rating": 4.4,
    "reviews": 180,
    "price": 1350000,
    "rooms": 50,
    "capacity": 150
  },
  {
    "id": 15,
    "image": "https://picsum.photos/400/300?random=15",
    "alt": "کاخ سنتی",
    "name": "کاخ مهمان‌سرا گلستان",
    "city": "گرگان",
    "province": "گلستان",
    "rating": 4.6,
    "reviews": 75,
    "price": 1250000,
    "rooms": 22,
    "capacity": 66
  },
  {
    "id": 16,
    "image": "https://picsum.photos/400/300?random=16",
    "alt": "کلبه کوهستانی",
    "name": "کلبه‌های بام لرستان",
    "city": "خرم‌آباد",
    "province": "لرستان",
    "rating": 4.8,
    "reviews": 130,
    "price": 700000,
    "rooms": 14,
    "capacity": 42
  }
]
export default ResidenceList;