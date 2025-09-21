"use client";
import styles from "./page.module.css";
import { useState, useEffect } from "react";
import api from "../../lib/axios";
import CategoryItem from "./components/CategoryItem/CategoryItem";
import CityItem from "./components/CityItem/CityItem";
import ResidenceItem from "./components/ResidenceItem/ResidenceItem";
import Header from "./components/header/Header";
import HeaderHome from "./components/headerHome/HeaderHome";
import HeaderHomeClicked from "./components/headerHome/HeaderHomeClicked";

interface Category {
  id: number;
  category_name: string;
  slug: string;
}
interface City {
  id: number;
  category_name: string;
  slug: string;
}
interface Residence {
  id: number;
  name: string;
  average_ratings: number;
  reviews: number;
  price: number;
  capacity: number;
  number_rooms: number;
  image: string;
  alt: string;
  province: string;
  city: string;
}
export default function Home() {
  const [categoreis, setCategoreis] = useState<Category[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [citeis, setCiteis] = useState<City[]>([]);
  const [residences, setResidences] = useState<Residence[]>([]);

  useEffect(() => {
    const fetchCategoreis = async () => {
      try {
        setLoading(true);
        const res = await api.get<Category[]>("/category-list/");
        setCategoreis(res.data);
      } catch (err) {
        console.error("خطا در دریافت دسته بندی ها:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCategoreis();
  }, []);

  useEffect(() => {
    const fetchCiteis = async () => {
      try {
        setLoading(true);
        const res = await api.get<City[]>("/category-sub-location-list/");
        setCiteis(res.data);
      } catch (err) {
        console.error("خطا در دریافت شهر  ها:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCiteis();
  }, []);
  useEffect(() => {
    const fetchResidences = async () => {
      try {
        setLoading(true);
        // const res = await api.get<Residence[]>("/residences-list/?category_location=5");
        const res = await api.get<Residence[]>("/residences-list/");
        setResidences(res.data);
      } catch (err) {
        console.error("خطا در دریافت پست‌ها:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchResidences();
  }, []);
  return (
    <>
      <header>
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img className={styles.backgroundImage} src="background.jpg" />
        <HeaderHome />
        <div className={styles.hello}>
          <p>اجاره ویلا، سوئیت و اقامتگاه در شمال و سراسر ایران</p>
          <span>
            چون دماوند امیدوار و استوار
            <br />
            در خانه‌ای به وسعت ایران
          </span>
        </div>
        {/* <div className={styles.headerHome}>
          <HeaderHome />
        </div> */}
      </header>
      <main className={styles.main}>
        {loading ? (
          <div className={styles.loading}>
            <p>درحال بارگزاری</p>
          </div>
        ) : (
          <div className={styles.categoryContainer}>
            {categoreis.map((item: Category) => (
              <CategoryItem
                key={item.id}
                id={item.id}
                name={item.category_name}
                slug={item.slug}
                img="feature07.png"
              />
            ))}
            {Array.from({ length: 12 }).map((_, index) => (
              <button key={index} className={styles.categoryItemFake}>
                {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
                <img
                  className={styles.categoryImageFake}
                  src="feature07.png"
                  alt="تصویر فیک"
                />
                <h3 className={styles.categoryNameFake}>فیک</h3>
              </button>
            ))}
          </div>
        )}
        <div className={styles.mainLists}>
          <div className={styles.popularCitiesContainer}>
            <div>
              <h1>اجاره ویلا در محبوب‌ترین شهرها</h1>
              <h2>اقامتگاه در شهرهای پرطرفدار با ما</h2>
            </div>
            {loading ? (
              <section className={styles.loading}>
                <p>درحال بارگزاری</p>
              </section>
            ) : (
              <section className={styles.cityList}>
                {citeis.map((item: Category) => (
                  <CityItem
                    key={item.id}
                    id={item.id}
                    name={item.category_name}
                    slug={item.slug}
                    img="citytest.jpg"
                  />
                ))}
              </section>
            )}
          </div>
          <div className={styles.mainLists}>
            <div className={styles.tehranContainer}>
              <div>
                <h1>اجاره روزانه آپارتمان و خانه مبله تهران</h1>
                <h2>اقامتِ با کیفیت تو پایتخت با ما</h2>
              </div>
              <section className={styles.residencesList}>
                {residences.map((item: Residence) => (
                  <ResidenceItem
                    key={item.id}
                    id={item.id}
                    name={item.name}
                    image="https://picsum.photos/400/300?random=1"
                    alt="نمایی از هتل ساحلی"
                    city="همدان"
                    province="همدان"
                    average_ratings={item.average_ratings}
                    reviews={item.reviews}
                    price={item.price}
                    number_rooms={item.number_rooms}
                    capacity={item.capacity}
                    className="bg-blue"
                    likeEnabled={false}
                  />
                ))}
              </section>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
