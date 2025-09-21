import "./ResidenceType.css";
import api from "../../../../lib/axios";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../../lib/store";
import { residenceTypeSlice } from "../../../../lib/slices/residenceTypeSlice";
interface CategoryType {
  id: number;
  category_name: string;
}
function ResidenceType() {
  const [categoreis, setCategoreis] = useState<CategoryType[]>([]);
  const [loading, setLoading] = useState(false);

  // const router = useRouter();
  const dispatch = useDispatch();

  const selectedResidenceType = useSelector(
    (state: RootState) => state.residenceType.selectedResidenceType
  );
  //اینو پاک کنم ببرم توی کامپوننت پدر
  // useEffect(() => {
  //   const fetchCategoreis = async () => {
  //     try {
  //       setLoading(true);
  //       const res = await api.get<CategoryType[]>("/category-list/");
  //       setCategoreis(res.data);
  //     } catch (err) {
  //       console.error("خطا در دریافت نوع اقامت گاه ها:", err);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };
  //   fetchCategoreis();
  // }, []);

  // const handleClick = () => {
  //   if (selectedResidenceType?.id) {
  //     const searchParams = new URLSearchParams(window.location.search);
  //     searchParams.set("category", selectedResidenceType.id.toString());
  //     router.push(`/residences-list?${searchParams.toString()}`);
  //   }
  // };

  // const handleReset = () => {
  //   const searchParams = new URLSearchParams(window.location.search);
  //   searchParams.delete("category");
  //   router.push(`/residences-list?${searchParams.toString()}`);
  //   dispatch(residenceTypeSlice.actions.clearSelectedResidenceType());
  // };

  useEffect(() => {
    const fetchResidencesTypes = async () => {
      try {
        setLoading(true);
        const res = await api.get<CategoryType[]>("/category-list/");
        setCategoreis(res.data);
      } catch (err) {
        console.error("خطا در دریافت نوع اقامت‌گاه‌ها:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchResidencesTypes();
  }, []);

  // useEffect(() => {
  //   console.log("selectedResidenceType=>", selectedResidenceType);
  // }, [selectedResidenceType]);

  return (
    <div className="select-city-box">
      <div className="select-city-box-header">
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img src="/city-logo.png/" />
        <p>نوع اقامتگاه</p>
      </div>

      <div className="select-city-container">
        {loading ? (
          <p>در حال بارگذاری...</p>
        ) : categoreis.length > 0 ? (
          <ul>
            {categoreis.map((item: CategoryType) => (
              <li key={item.id}>
                <div className="city-item">
                  <label className="custom-checkbox">
                    <input
                      type="checkbox"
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
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p>هیچ نوع اقامت گاهی یافت نشد.</p>
        )}
      </div>

      <hr />
    </div>
  );
}
export default ResidenceType;
