'use client'
import { use, useEffect, useState, useRef} from 'react';
import api from '../../../../lib/axios';
import styles from './page.module.css';
import Header from '@/app/components/header/Header';
import { useSelector, useDispatch } from "react-redux";
import {counterSlice} from '../../../../lib/slices/counterSlice'
import { dateSlice } from '../../../../lib/slices/dateSlice';
import {DateEntryPopover, DateExitPopver} from '../../components/Popovers/Popovers'
import {RootState} from '../../../../lib/store'
import { useRouter } from 'next/navigation'
import { residenceSlice } from '../../../../lib/slices/residenceSlice';
interface Residence {
  id: number;
  name: string;
  description: string;
  slug: string;
  price: number;
  number_rooms: number;
  capacity: number;
  average_ratings: number;
  created_at: string;
  updated: string;
  category: number;
  category_location: number[];
}

interface IResidenceProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{}>;
}

function ResidenceDetail({ params }: IResidenceProps) {
  const { id } = use(params);

  const [residence, setResidence] = useState<Residence>();
  const [openPopoverId, setOpenPopoverId] = useState<number | null>(null);
  const numberPeople = useSelector((state: RootState) => state.counter.numberPeople)
  const router = useRouter()
  const user = useSelector((state: RootState) => state.user.user)
  const isLoggedIn = useSelector((state: RootState) => state.user.isLoggedIn)
  const { from, to } = useSelector((state: RootState) => state.date);
  const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' };
  const fromDate = from ? new Date(from).toLocaleDateString('en-US', options) : "";
  const toDate = to ? new Date(to).toLocaleDateString('en-US', options) : "";
  const fromDateDisplay = (fromDate)?`${fromDate}`:'انتخاب تاریخ'
  const toDateDisplay = (toDate)?`${toDate}`:'انتخاب تاریخ'
  const [loading, setLoading] = useState<boolean>(false)
  const [isReserved,setIsReserved] = useState<boolean>(false)
  const handleClick = () => {
  if (!isLoggedIn) {
    alert("شما لاگین نکرده‌اید!");
    return;
  }
  if(!from){
    alert('شما تاریخ ورود را انتخاب نکرده اید!')
    return;
  }
  if(!to){
    alert('شما تاریخ خروج را انتخاب نکرده اید!')
    return;
  }
  dispatch(residenceSlice.actions.setSelectedResidence({
    id:residence?.id ?? null,
    name:residence?.name ?? null,
    price:residence?.price ?? null,
  }))
  router.push("/reservation");
};
  const dispatch= useDispatch()
      const popoverRefs = [
          useRef<HTMLDivElement>(null),
          useRef<HTMLDivElement>(null),
      ];
  useEffect(() => {
    const fetchResidence = async () => {
      try {
        const res = await api.get<Residence>(`/residence-detail/${id}/`);
        setResidence(res.data);
      } catch (err) {
        console.error("خطا در دریافت جزییات اقامتگاه", err);
      }
    };
    fetchResidence();
  }, [id]);

  const togglePopover = (id: number) => {
      setOpenPopoverId(prev => (prev === id ? null : id));
      };
              useEffect(() => {
        const handleClickOutsidePopover = (event: MouseEvent) => {
          if (openPopoverId !== null) {
            const ref = popoverRefs[openPopoverId];
            if (ref.current && !ref.current.contains(event.target as Node)) {
              setOpenPopoverId(null);
            }
          }
        };
    
        document.addEventListener("mousedown", handleClickOutsidePopover);
        return () => document.removeEventListener("mousedown", handleClickOutsidePopover);
      }, [openPopoverId]);

    
  return (
    <>
    <Header />
    <article className={styles.detailPageContainer}>
      <div className={styles.detailPageSubImageContainer}>
        <div className={styles.detailPageSubRightImageContainer}>
          <h2 className={styles.detailPageSubRightImageTitle}>
            {residence?.name}
          </h2>
          <div className={styles.detailPageSubRightImageInfo}>
            <div className={styles.detailPageSubRightImageRating}>
              {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
              <img src="/star.png" className={styles.detailPageImageLogoStar}/>
              <span>
                {residence?.average_ratings} (201 نظر ثبت شده)
              </span>
            </div>
            <div className={styles.detailPageSubRightImageloc}>
              {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
              <img src="/placeholder.png" className={styles.detailPagelocationLogoLoc}/>
              <span>استان البرز کردان</span>
            </div>
          </div>
        </div>

        <div className={styles.detailPageSubLeftImageContainer}>
          <button className={styles.detailPageSubLeftImageShareBtn}>
            {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
            <img src="/share.png" className={styles.detailPageSubLeftImageShareLogo}/>
            <div className={styles.divider}></div>
            <span>اشتراک گذاری</span>
          </button>
          <button className={styles.detailPageSubLeftImageFaveBtn}>
            {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
            <img src="/heart.png" className={styles.detailPageSubLeftImageFaveLogo}/>
            <div className={styles.divider}></div>
            <span>افزودن به مورد علاقه ها</span>
          </button>
        </div>
      </div>





      <div className={styles.detailPageImageContainer}>
        <div className={styles.detailPageMainImage}>
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img src='/ri01.jpg/'/>
        </div>
        <div className={styles.detailPageOthersImage}>
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img src='/ri02.jpg/'/>
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img src='/ri03.jpg/' className={styles.img02}/>
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img src='/ri04.jpg/'/>
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img src='/ri05.jpg/' className={styles.img04}/>
        </div>
      </div>
      <button className={styles.allIamgesBtn}>مشاهده همه تصاویر</button>




      <div className={styles.detailPageBottomImageContainer}>
        <div className={styles.descriptionBox}>
          <div className={styles.residenseTiteBox}>
            <div className={styles.residenseTiteInfoBox}>
              <h3>ویلا</h3>
              <span>{residence?.description}</span>
            </div>
            <div className={styles.residenseMBox}>م</div>
          </div>
          <div className={styles.horizontalLine}></div>


          <div>

            <div className={styles.feacher}>
              {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
              <img 
              className={styles.feacherImage}
              src='/aghsat.png/' />
              <div className={styles.feacherInfo}>
                <h2>امکان پرداخت اقساطی</h2>
                <span>بدون دغدغه رزرو کن</span>
              </div>
            </div>
              <div className={styles.feacher}>
              {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
              <img 
              className={styles.feacherImage}
              src='/aghsat.png/' />
              <div className={styles.feacherInfo}>
                <h2>امکان پرداخت اقساطی</h2>
                <span>بدون دغدغه رزرو کن</span>
              </div>
            </div>
          </div>
          <div className={styles.horizontalLine}></div>



          <div className={styles.allDescription}>
            <h1>مشخصات کلی وبلا</h1>
            <div className={styles.feacher}>
              {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
              <img className={styles.feacherImage} 
              src='/aghsat.png/' />
              <div className={styles.feacherInfo}>
                <h2>امکان پرداخت اقساطی</h2>
                <span>بدون دغدغه رزرو کن</span>
              </div>
            </div>
            <div className={styles.feacher}>
              {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
              <img className={styles.feacherImage} 
              src='/aghsat.png/' />
              <div className={styles.feacherInfo}>
                <h2>بدون دغدغه رزرو کن</h2>
                <span>در صورت ایجاد شرایط اضطراری در کشور مبلغ رزرو شما به‌طور کامل و بدون قید و شرط بازگشت داده خواهد شد.</span>
              </div>
            </div>
            <div className={styles.feacher}>
              {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
              <img className={styles.feacherImage} 
              src='/aghsat.png/' />
              <div className={styles.feacherInfo}>
                <h2>امکان پرداخت اقساطی</h2>
                <span>بدون دغدغه رزرو کن</span>
              </div>
            </div>
            <div className={styles.feacher}>
              {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
              <img className={styles.feacherImage} 
              src='/aghsat.png/' />
              <div className={styles.feacherInfo}>
                <h2>امکان پرداخت اقساطی</h2>
                <span>بدون دغدغه رزرو کن</span>
              </div>
            </div>
          </div>
          <div className={styles.horizontalLine}></div>
        </div>
        <div className={styles.reservationBox}>
          
          
          
          <div className={styles.reservationBoxBottomSub}>
            <p className={styles.reservationBoxBottomSubPrice}>شروع از : <strong>{residence?.price}</strong> تومان<span>/هرشب</span></p>
              <div className={styles.reservationBoxBottomSubRate}>
                {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
                <img src="/star.png" className={styles.detailPageImageLogoStar}/>
                <span>
                <strong>{residence?.average_ratings}</strong> (201)
                </span>
              </div>
          </div>

{/* ------------------------------------------------------------------------------------------------------- */}


          <div className={styles.reservationBoxBottomCenter}>
              <div className={styles.reservationBoxDate}>
                  <button 
                  onClick={() => togglePopover(0)}
                  className={styles.reservationBoxBottomCenterIn}>
                  {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
                  <img src="/date.png" className={styles.detailPageImageLogoStar}/>
                  <span>{fromDateDisplay}</span>
                </button>
                {openPopoverId === 0 && <DateEntryPopover innerRef={popoverRefs[0]} style={{ position: "absolute", top: "540px", left: "530px" }}/>}
                <button 
                onClick={() => togglePopover(1)}
                className={styles.reservationBoxBottomCenterOut}>
                  {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
                  <img src="/date.png" className={styles.detailPageImageLogoStar}/>
                <span>{toDateDisplay}</span>
                </button>
                {openPopoverId === 1 && <DateExitPopver innerRef={popoverRefs[1]} style={{ position: "absolute", top: "540px", left: "530px" }}/>}
          </div>
          
{/* ------------------------------------------------------------------------------------------------------ */}
          
          
          <div className={styles.reservationBoxCounter}>
            <div className={styles.counterDisplay}>
              {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
              <img src='/user.png/'/>
              <div className={styles.counterInfo}>
                <p>تعداد مسافران</p>
                <span>{numberPeople} نفر</span>
              </div>
            </div>
            <div className={styles.counterBox}>
              <button 
              onClick={()=>dispatch(counterSlice.actions.incrementPeople())}
              className={styles.incrementBtn}>+</button>
              <span className={styles.valueCounter}>{numberPeople}</span>
              <button 
              onClick={() => dispatch(counterSlice.actions.decrementPeople())}
              className={styles.decrementBtn}>-</button>
            </div>
          </div>
          </div>
          <div className={styles.reservationBoxBottom}>
            <button
            onClick={handleClick}
            >انتخاب تاریخ رزرو</button>
            <span>ارسال درخواست رزرو برای شما هزینه‌ای ندارد!</span>
          </div>
        </div>
      </div>
    </article></>
  );
}

export default ResidenceDetail;
