'use client'
import styles from'./page.module.css'
import ResidenceItem from '@/app/components/ResidenceItem/ResidenceItem'
import { useState, useEffect } from 'react'
import api from '../../../lib/axios'
import Header from '../components/header/Header'
import Filter from '../components/FilterComponent/FilterComponent'
import { useSearchParams } from 'next/navigation'
interface Residence {
  id: number
  name: string
  average_ratings: number
  reviews: number
  price: number
  capacity: number
  number_rooms:number
  image:string
  alt:string
  province:string
  city:string
}
function ResidencesList(){
    const [residences, setResidences] = useState<Residence[]>([])
    const [loading, setLoading] = useState(false);
    const [noData, setNoData] = useState<boolean>(false);
    const searchParams = useSearchParams()
    const queryString = Array.from(searchParams.entries()).map(([key, value])=>`${key}=${value}`).join('&')
    console.log(queryString)
    useEffect(()=>{
        const fetchResidences = async ()=>{
            try {
            setLoading(true);
            setNoData(false);             
            const url = queryString ? `/residences-list/?${queryString}` : `/residences-list/`;
            const res = await api.get<Residence[]>(`${url}`);    
            setResidences(res.data);
            setNoData(res.data.length === 0)
            }
            catch (err) {
                console.error("خطا در دریافت پست‌ها:", err);
            }
            finally {
                setLoading(false);
            }
        }
    fetchResidences();
    },[queryString]);

    return(
        <main>
            <div className={styles.header}><Header /></div>
            {loading? <div><p>درحال بارگزاری...</p></div>
            :<section className={styles.residences‌Box}>
                <Filter />
            <div className={styles.categoryInfo}>
                <h1 className={styles.categoryName}>اجاره ویلا و سوئیت در سراسر کشور</h1>
                <h2 className={styles.count}>9319 اقامتگاه</h2>
            </div>
            {noData?
            <h1>هیچ داده ای یافت نشد</h1>
            :<section className={styles.residencesList}>
                {residences.map((item:Residence) => (
                    <ResidenceItem
                        key={item.id} 
                        {...item}
                    />
                ))}
            </section>}
            </section>}
        </main>
    )
}
export default ResidencesList;