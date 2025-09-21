import "./SelectCity.css";
import { useEffect, useState } from "react";
import api from "../../../../lib/axios";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../../lib/store";
import { citySlice } from "../../../../lib/slices/citySlice";
interface City {
  id: number;
  is_sub: boolean;
  category_name: string;
  slug: string;
  sub_category: number;
}

function SelectCity() {
  const [cities, setCities] = useState<City[]>([]);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const selectedCity = useSelector(
    (state: RootState) => state.city.selectedCity
  );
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

  // useEffect(() => {
  //   console.log("selectedCity=>", selectedCity);
  // }, [selectedCity]);

  return (
    <div className="select-city-box">
      <div className="select-city-box-header">
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img src="/city-logo.png/" />
        <p>انتخاب شهر</p>
      </div>

      <div className="select-city-container">
        {loading ? (
          <p>در حال بارگذاری...</p>
        ) : cities.length > 0 ? (
          <ul>
            {cities.map((item: City) => (
              <li key={item.id}>
                <div className="city-item">
                  <label className="custom-checkbox">
                    <input
                      type="checkbox"
                      value={item.id}
                      checked={selectedCity?.id === item.id}
                      onChange={() =>
                        dispatch(citySlice.actions.setSelectedCity(item))
                      }
                    />
                    <span className="checkmark"></span>
                    {item.category_name}
                  </label>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p>شهری یافت نشد.</p>
        )}
      </div>

      <hr />
    </div>
  );
}

export default SelectCity;
