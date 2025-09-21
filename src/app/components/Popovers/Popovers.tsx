import { useState, useEffect } from "react";
import "./Popovers.css";
import api from "../../../../lib/axios";
import { useSelector, useDispatch } from "react-redux";
import { counterSlice } from "../../../../lib/slices/counterSlice";
import { citySlice } from "../../../../lib/slices/citySlice";
import DatePickerCustomize from "../DatePickerCustomize/DatePickerCustomize";
import { CSSProperties } from "react";
import { useRouter } from "next/navigation";
import { RootState } from "../../../../lib/store";
import { residenceTypeSlice } from "../../../../lib/slices/residenceTypeSlice";
import { userSlice } from "../../../../lib/slices/userSlice";
import Cookies from "js-cookie";
interface PopoverProps {
  innerRef?: React.Ref<HTMLDivElement>;
  style?: CSSProperties;
  className?: string;
}

interface ChildProps {
  setOpenPopoverId: React.Dispatch<React.SetStateAction<number | null>>;
}
type NumberPeoplePopoverProps = PopoverProps & ChildProps;

interface City {
  id: number;
  is_sub: boolean;
  category_name: string;
  slug: string;
  sub_category: number;
}
// -------------------------------------------------------------------------------
export function AllDestinationsPopver({ innerRef }: PopoverProps) {
  const [cities, setCities] = useState<City[]>([]);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchCities = async () => {
      try {
        setLoading(true);
        const res = await api.get<City[]>("/category-sub-location-list/");
        setCities(res.data);
      } catch (err) {
        console.error("خطا در دریافت شهر ها:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCities();
  }, []);
  return (
    <div ref={innerRef} className="most-popular-cities-popover">
      <span>آخرین جستجوها</span>
      <div className="latest-searches-container">
        <button>اصفهان</button>
        <button>همه ویلا ها</button>
      </div>
      <span>محبوب ترین مقاصد</span>
      {loading ? (
        <p>در حال بارگذاری...</p>
      ) : cities.length > 0 ? (
        <div className="most-popular-cities-container">
          {cities.map((item: City) => (
            <button
              onClick={() => dispatch(citySlice.actions.setSelectedCity(item))}
              // onClick={() => {
              // cty?.setSelectedCity(item)
              // handleClick(item.id)
              // }}
              key={item.id}
            >
              {item.category_name}
            </button>
          ))}
        </div>
      ) : (
        <p>شهری یافت نشد.</p>
      )}
    </div>
  );
}
// -------------------------------------------------------------------------------
export function NumberPeoplePopver2({ innerRef }: PopoverProps) {
  const numberPeople = useSelector((state: any) => state.counter.numberPeople);
  const dispatch = useDispatch();

  return (
    <div ref={innerRef} className="new-number-people-popover">
      <div className="people-box">
        <div className="people-count-box">
          <div className="display-people-count">
            {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
            <img className="count-logo" src="two-human-logo.svg" />
          </div>
          <div className="tedad">
            <h3 className="count-peoples">تعداد نفرات</h3>
            <span className="n-person">{numberPeople} نفر</span>
          </div>
        </div>
        <div className="counter-box">
          <button
            onClick={() => dispatch(counterSlice.actions.incrementPeople())}
            className="btn-increase"
          >
            +
          </button>
          <span className="counter">{numberPeople}</span>
          <button
            onClick={() => dispatch(counterSlice.actions.decrementPeople())}
            className="btn-decrease"
          >
            -
          </button>
        </div>
      </div>
    </div>
  );
}
// -------------------------------------------------------------------------------
export function DateEntryPopover({ innerRef, style }: PopoverProps) {
  return (
    <div style={style} ref={innerRef} className="date-entry-popover">
      <DatePickerCustomize type="from" />
    </div>
  );
}

// -------------------------------------------------------------------------------
export function DateExitPopver({ innerRef, style }: PopoverProps) {
  return (
    <div style={style} ref={innerRef} className="date-exit-popover">
      <DatePickerCustomize type="to" />
    </div>
  );
}

// -------------------------------------------------------------------------------
export function DateChoicePopver({ innerRef }: PopoverProps) {
  return (
    <div ref={innerRef} className="date-choice-popover">
      <DatePickerCustomize type="from" />
      <div className="vertical-line"></div>
      <DatePickerCustomize type="to" />
    </div>
  );
}

// -------------------------------------------------------------------------------
export function NumberPeoplePopver({ innerRef }: NumberPeoplePopoverProps) {
  const numberPeople = useSelector((state: any) => state.counter.numberPeople);
  const dispatch = useDispatch();

  return (
    <div ref={innerRef} className="number-people-popover">
      <div className="people-box">
        <div className="people-count-box">
          <div className="display-people-count">
            {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
            <img className="count-logo" src="two-human-logo.svg" />
          </div>
          <div className="tedad">
            <h3 className="count-peoples">تعداد نفرات</h3>
            <span className="n-person">{numberPeople} نفر</span>
          </div>
        </div>
        <div className="counter-box">
          <button
            onClick={() => dispatch(counterSlice.actions.incrementPeople())}
            className="btn-increase"
          >
            +
          </button>
          <span className="counter">{numberPeople}</span>
          <button
            onClick={() => dispatch(counterSlice.actions.decrementPeople())}
            className="btn-decrease"
          >
            -
          </button>
        </div>
      </div>
      <div className="npp-divider"></div>
      <div className="status-box">
        <button
          onClick={() => dispatch(counterSlice.actions.resetPeople())}
          className="btn-remove-the-filter"
        >
          حذف فیلتر
        </button>
        <button className="btn-apply-changes">ثبت تعداد نفرات</button>
      </div>
    </div>
  );
}

// -------------------------------------------------------------------------------

// -------------------------------------------------------------------------------
export function CityChoicePopver({ innerRef }: PopoverProps) {
  const [cities, setCities] = useState<City[]>([]);
  const [loading, setLoading] = useState(false);
  const [city, setCity] = useState<City | null>();
  const router = useRouter();
  const selectedCity = useSelector((state: any) => state.city.selectedCity);
  // const handleClick = () => {
  //     if(city){
  //         dispatch(citySlice.actions.setSelectedCity(city));
  //         router.push(`residences-list/?category_location=${city?.id}`);
  //     }
  // }
  const handleClick = () => {
    if (city) {
      const searchParams = new URLSearchParams(window.location.search);
      searchParams.set("category_location", city.id.toString());
      router.push(`/residences-list?${searchParams.toString()}`);
      dispatch(citySlice.actions.setSelectedCity(city));
    }
  };

  const handleReset = () => {
    const searchParams = new URLSearchParams(window.location.search);
    searchParams.delete("category_location");
    router.push(`/residences-list?${searchParams.toString()}`);
    dispatch(citySlice.actions.clearSelectedCity());
  };
  const dispatch = useDispatch();
  useEffect(() => {
    const fetchCities = async () => {
      try {
        setLoading(true);
        const res = await api.get<City[]>("/category-sub-location-list/");
        setCities(res.data);
      } catch (err) {
        console.error("خطا در دریافت شهر ها:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCities();
  }, []);
  useEffect(() => {
    setCity(selectedCity || null);
  }, [selectedCity]);
  // const handleReset = () => {
  //     dispatch(citySlice.actions.clearSelectedCity());
  //     router.push("/residences-list");
  // };
  return (
    <div ref={innerRef} className="city-choice-popover">
      <div className="list-of-cities">
        {loading ? (
          <p>در حال بارگذاری...</p>
        ) : cities.length > 0 ? (
          <ul>
            {cities.map((item: City) => (
              <li key={item.id}>
                <label className="custom-checkbox">
                  <input
                    type="radio"
                    value={item.id}
                    checked={city?.id === item.id}
                    onChange={() => setCity(item)}
                  />
                  <span className="checkmark"></span>
                  {item.category_name}
                </label>
              </li>
            ))}
          </ul>
        ) : (
          <p>شهری یافت نشد.</p>
        )}
      </div>

      <div className="ccp-divider"></div>

      <div className="status-box">
        <button onClick={handleReset} className="btn-remove-the-filter">
          حذف فیلتر
        </button>
        <button onClick={handleClick} className="btn-apply-changes">
          اعمال تغییرات
        </button>
      </div>
    </div>
  );
}

// -------------------------------------------------------------------------------
interface ResidenceType {
  id: number;
  category_name: string;
  slug: string;
}
export function ResidenceTypePopver({ innerRef }: PopoverProps) {
  const [loading, setLoading] = useState(false);
  const [residencesTypes, setResidencesTypes] = useState<ResidenceType[]>([]);
  const router = useRouter();
  const dispatch = useDispatch();

  const selectedResidenceType = useSelector(
    (state: RootState) => state.residenceType.selectedResidenceType
  );
  //   const handleClick = () => {
  //     if (selectedResidenceType?.id) {
  //       router.push(`residences-list/?category=${selectedResidenceType.id}`);
  //     }
  //   };
  const handleClick = () => {
    if (selectedResidenceType?.id) {
      const searchParams = new URLSearchParams(window.location.search);
      searchParams.set("category", selectedResidenceType.id.toString());
      router.push(`/residences-list?${searchParams.toString()}`);
    }
  };

  const handleReset = () => {
    const searchParams = new URLSearchParams(window.location.search);
    searchParams.delete("category");
    router.push(`/residences-list?${searchParams.toString()}`);
    dispatch(residenceTypeSlice.actions.clearSelectedResidenceType());
  };
  useEffect(() => {
    const fetchResidencesTypes = async () => {
      try {
        setLoading(true);
        const res = await api.get<ResidenceType[]>("/category-list/");
        setResidencesTypes(res.data);
      } catch (err) {
        console.error("خطا در دریافت نوع اقامت‌گاه‌ها:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchResidencesTypes();
  }, []);

  //   const handleReset = () => {
  //         dispatch(residenceTypeSlice.actions.clearSelectedResidenceType());
  //         router.push("/residences-list");
  //     };
  return (
    <div ref={innerRef} className="residence-type-popover">
      <div className="list-of-cities">
        {loading ? (
          <p>در حال بارگذاری...</p>
        ) : residencesTypes.length > 0 ? (
          <ul>
            {residencesTypes.map((item) => (
              <li key={item.id}>
                <label className="custom-checkbox">
                  <input
                    type="radio"
                    name="residenceType"
                    value={item.id}
                    checked={selectedResidenceType?.id === item.id}
                    onChange={() =>
                      dispatch(
                        residenceTypeSlice.actions.setSelectedResidenceType(
                          item
                        )
                      )
                    }
                  />
                  <span className="checkmark"></span>
                  {item.category_name}
                </label>
              </li>
            ))}
          </ul>
        ) : (
          <p>دسته‌بندی برای اقامت‌گاه‌ها یافت نشد</p>
        )}
      </div>

      <div className="ccp-divider"></div>

      <div className="residence-status-box">
        <button onClick={handleReset} className="btn-remove-the-filter">
          حذف فیلتر
        </button>
        <button onClick={handleClick} className="btn-apply-changes">
          اعمال تغییرات
        </button>
      </div>
    </div>
  );
}
// فقط باید بتونه کوکی رو پاک کنه یعنی لاگ اوت کنه
// -------------------------------------------------------------------------------
export function ProfilePopver({ innerRef }: PopoverProps) {
  const dispatch = useDispatch();
  const handleLogout = () => {
    Cookies.remove("token");
    console.log("My Cookies after log out=>", Cookies.get("token"));
    dispatch(userSlice.actions.logout());
    alert("شما خارج شدید");
  };

  return (
    <div ref={innerRef} className="profile-popover">
      <button>
        <span>اطلاعات کاربری</span>
      </button>
      <div className="divider-items-profile"></div>
      <button>
        <span>سفر های من</span>
      </button>
      <div className="divider-items-profile"></div>
      <button>
        <span>تراکنش های من</span>
      </button>
      <div className="divider-items-profile"></div>
      <button>
        <span>مورد علاقه ها</span>
      </button>
      <div className="divider-items-profile"></div>
      <button>
        <span>جاباما تجربه</span>
      </button>
      <div className="divider-items-profile"></div>
      <button>
        <span>پرسش های متداول</span>
      </button>
      <div className="divider-items-profile"></div>
      <button onClick={handleLogout} className="logout-profile-btn">
        <span>خروج از حساب کاربری</span>
      </button>
    </div>
  );
}
