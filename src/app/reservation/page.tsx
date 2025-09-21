'use client'
import styles from './page.module.css'
import Steper from '../components/Steper/Steper'
import { useSelector} from "react-redux";
import {RootState} from '../../../lib/store'
import NotFound from '../not-found'
import Cookies from 'js-cookie';
import { useEffect, useState } from 'react';
import api from '../../../lib/axios';
import { addDays, subDays, format, differenceInDays } from "date-fns";

function Reservation(){
        const numberPeople = useSelector((state: RootState) => state.counter.numberPeople)
        const { from, to } = useSelector((state: RootState) => state.date);
        const fromDate = from && new Date(from).toISOString().split("T")[0];
        const toDate = to && new Date(to).toISOString().split("T")[0];
        const isLoggedIn = useSelector((state: RootState) => state.user.isLoggedIn)
        const user = useSelector((state: RootState) => state.user.user)
        const token = Cookies.get("token")
        const userId = user.id
        const [loading, setLoading] = useState<boolean>(false)
        const [requestRegistration ,setRequestRegistration] = useState<boolean>(true)
        const [isReserved,setIsReserved] = useState<boolean>(false)
        const theDayBefore = from? format(new Date(subDays(from, 10)), "d MMM").toLowerCase():'';
        const aDayBefore = from? format(new Date(subDays(from, 1)), "d MMM").toLowerCase():'';
        const dateOfArrival = from? format(new Date(from), "d MMM").toLowerCase():'';
        const departureDate = to? format(new Date(to), "d MMM").toLowerCase():'';
        const nights = (from && to) ? differenceInDays(new Date(to), new Date(from)) : 0;
        const residence = useSelector((state: RootState) => state.residence.selectedResidence)
        const residenceId = residence?.id ?? null;
        const pricePerNight = residence?.price ?? null
        const name = residence?.name ?? null

        const handleClick = async () => {   
            if (!isLoggedIn) {
                alert("شما لاگین نکرده‌اید!");
                return;
            }

            if (!fromDate || !toDate) {
                alert("تاریخ ورود و خروج را مشخص نکرده‌اید!");
                return;
            }

            if (!residenceId) {
                alert("اقامتگاهی انتخاب نشده!");
                return;
            }

            setLoading(true);

            try {
                const data = {
                user: Number(userId),
                residence: Number(residenceId),
                check_in: String(fromDate),
                check_out: String(toDate),
                };
                console.log('this is data=>',data)
                const response = await api.post("/reserve/", data, {
                headers: {
                    "Authorization": `Token ${token}`,
                    "Content-Type": "application/json",
                },
                });
                console.log("before setIsReserved >>>", isReserved)
                setIsReserved(true)
                console.log("after setIsReserved >>>", isReserved)
                setRequestRegistration(false)
                alert("رزرو با موفقیت انجام شد ✅");
                }catch(error: any) {
                    console.log('رزرو به درستی انجام نشد!')
                    console.log("Axios error response:", error.response?.data);
                    alert('رزرو به درستی انجام نشد!')
                } finally {
                    setLoading(false);
                }
            };




        return(
        <>
            <div className={styles.header}>
                <img src='jabama-logo.svg'/>
            </div>
                        {isLoggedIn?(
            <div className={styles.ReservationBodyContainer}>
                <div className={styles.ReservationInfoRightContainer}>
                    <div className={styles.ReservationInfoImgNmCt}>
                        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
                        <img src='/ri03.jpg/' />
                        <div className={styles.ReservationInfoNmCt}>
                            <h2>{name}</h2>
                            <span>تهران تهران</span>
                        </div>
                    </div>
                    <hr />
                    <div className={styles.ReservationInfoDetailPaid}>
                        <h3>جزییات پرداخت</h3>
                            {Array.from({ length: nights }).map((_, i) => (
                            <div className={styles.PriceOneNight} key={i}>
                                <span>{`1 شب * ${pricePerNight?.toLocaleString()} تومان`}</span>
                                <p>{pricePerNight?.toLocaleString()} تومان</p>
                            </div>
                            ))}
                        <div className={styles.Fee}>
                            <span>کارمزد خدمات پلتفرم</span>
                            <p>1,600,000 تومان</p>
                        </div>
                    </div>
                    <hr/>
                    <div className={styles.TotalPriceAndPaid}>
                        <div className={styles.TotalPrice}>
                            <span>جمع مبلغ قابل پرداخت:</span>
                            <p>{(nights * pricePerNight).toLocaleString()} تومان</p>
                        </div>
                        <button
                        onClick={handleClick}
                        // onClick={aliClick}
                        >مشاهده صورت حساب و پرداخت</button>
                    </div>
                </div>
                <div className={styles.ReservationInfoLeftContainer}>
                    <Steper requestRegistration={requestRegistration} isReserved={isReserved}/>
                    <div className={styles.Detail}>
                        <div className={styles.DetailDate}>
                            <div className={styles.DisplyInfo}>
                                {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
                                <img src='/date.png/'/>
                                <div>
                                    <p>تاریخ سفر</p>
                                    <span>از {from ? format(new Date(from), "d MMM").toLowerCase() : ""} الی {to ? format(new Date(to), "d MMM").toLowerCase() : ""}</span>
                                </div>
                            </div>
                            <button className={styles.Edite}>ویرایش</button>
                        </div>
                        <div className={styles.DetailPeopleCount}>
                            <div className={styles.DisplyInfo}>
                                {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
                                <img src='/date.png/'/>
                                <div>
                                    <p>تعداد مسافران</p>
                                    <span>{numberPeople?`${numberPeople} نفر`:'تعداد مسافران را انتخاب نکرده اید'}</span>
                                </div>
                            </div>
                            <button className={styles.Edite}>ویرایش</button>
                        </div>
                        <div className={styles.DetailPeopleInformation}>
                            <div className={styles.DisplyInfo}>
                                {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
                                <img src='/date.png/'/>
                                <div>
                                    <p>اطلاعات مسافر</p>
                                    <span> {user?.firstName} {user?.lastName} {user?.phone}</span>
                                </div>
                            </div>
                            <button className={styles.Edite}>ویرایش</button>
                        </div>
                    </div>
                    <hr />
                    <div className={styles.Low}>
                        <div className={styles.LowInfo}>
                            <h2>قوانین لغو</h2>
                            <span>سخت گیرانه</span>
                        </div>
                        <div className={styles.Lowers}>
                            <p>تا {String(theDayBefore)} </p>
                            <span>20٪ مبلغ شب اول</span>
                        </div>
                        <div className={styles.Lowers}>
                            <p>از {String(theDayBefore)} تا {String(aDayBefore)}</p>
                            <span>100٪ مبلغ شب اول</span>
                        </div>
                        <div className={styles.Lowers}>
                            <p>از {dateOfArrival}  تا {departureDate}</p>
                            <span>100٪ مبلغ شب های سپری شده </span>
                        </div>

                    </div>
                </div>
            </div>):
            <div className={styles.pageNotFound}>
                <NotFound />
            </div>}

        </>
    )
}
export default Reservation;