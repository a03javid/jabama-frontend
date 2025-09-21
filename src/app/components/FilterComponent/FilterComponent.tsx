"use client";
import { useState, useRef, useEffect } from "react";
import {
  DateChoicePopver,
  NumberPeoplePopver,
  CityChoicePopver,
  ResidenceTypePopver,
} from "../Popovers/Popovers";
import FiltersModal from "../modals/FiltersModal";
import "./FilterComponent.css";
import { useSelector } from "react-redux";
import { RootState } from "../../../../lib/store";
import { citySlice } from "../../../../lib/slices/citySlice";
import { useDispatch } from "react-redux";
import clsx from "clsx";
import { dateSlice } from "../../../../lib/slices/dateSlice";
import { counterSlice } from "../../../../lib/slices/counterSlice";
import { useRouter } from "next/navigation";
export default function Filter() {
  const [openPopoverId, setOpenPopoverId] = useState<number | null>(null);
  const [isFiltersOpen, setIsFiltersOpen] = useState<boolean>(false);
  const { selectedCity } = useSelector((state: RootState) => state.city);

  const city = selectedCity && selectedCity.category_name;

  const { from, to } = useSelector((state: RootState) => state.date);
  const options: Intl.DateTimeFormatOptions = {
    day: "numeric",
    month: "short",
  };
  const fromDate = from
    ? new Date(from).toLocaleDateString("en-US", options)
    : "";
  const toDate = to ? new Date(to).toLocaleDateString("en-US", options) : "";
  const dateDisplay =
    fromDate && toDate ? `${fromDate} تا ${toDate}` : "انتخاب تاریخ";
  const { numberPeople } = useSelector((state: RootState) => state.counter);
  const { selectedResidenceType } = useSelector(
    (state: RootState) => state.residenceType
  );
  const dispatch = useDispatch();
  const router = useRouter();

  const popoverRefs = [
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
  ];

  // بستن پاپ‌اورها هنگام کلیک بیرون
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (openPopoverId !== null) {
        const ref = popoverRefs[openPopoverId].current;
        if (ref && !ref.contains(event.target as Node)) {
          setOpenPopoverId(null);
        }
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [openPopoverId]);

  const togglePopover = (id: number) => {
    setOpenPopoverId((prev) => (prev === id ? null : id));
  };

  const openFiltersModal = () => {
    setIsFiltersOpen(true);
  };

  return (
    <>
      <section className="filter-container">
        {/* دکمه مربوط به انتخاب تاریخ رزرو */}
        <div className="popover-wrapper">
          <div
            className={clsx(
              !(fromDate && toDate)
                ? "selection-date-button-item"
                : "selection-date-button-item-clicked"
            )}
          >
            <button
              onClick={() => togglePopover(0)}
              className={clsx(
                !(fromDate && toDate)
                  ? "open-date-popover-btn"
                  : "open-date-popover-btn-clicked"
              )}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="date.png" alt="تاریخ" width="10px" />
              <span>{dateDisplay}</span>
            </button>
            {openPopoverId === 0 && (
              <DateChoicePopver innerRef={popoverRefs[0]} />
            )}
            {fromDate && toDate && (
              <button
                className={clsx(
                  !city ? "delete-date-btn" : "delete-date-btn-clicked"
                )}
                onClick={() => dispatch(dateSlice.actions.clearDateRange())}
              >
                | {"\u00D7"}
              </button>
            )}
          </div>
        </div>
        {/* پایان دکمه مربوط به انتخاب تاریخ رزرو */}
        {/* دکمه مربوط به انتخاب تعداد نفرات */}
        <div className="popover-wrapper">
          <div
            className={clsx(
              !numberPeople
                ? "selection-counter-button-item"
                : "selection-counter-button-item-clicked"
            )}
          >
            <button
              onClick={() => togglePopover(1)}
              className={clsx(
                !numberPeople
                  ? "open-counter-popover-btn"
                  : "open-counter-popover-btn-clicked"
              )}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="user.png" alt="تعداد نفرات" width="10px" />
              <span>
                {numberPeople ? `${numberPeople} نفر` : "تعداد نفرات"}
              </span>
            </button>
            {openPopoverId === 1 && (
              <NumberPeoplePopver
                innerRef={popoverRefs[1]}
                setOpenPopoverId={setOpenPopoverId}
              />
            )}
            {numberPeople > 0 && (
              <button
                className={clsx(
                  !numberPeople
                    ? "delete-counter-btn"
                    : "delete-counter-btn-clicked"
                )}
                onClick={() => dispatch(counterSlice.actions.resetPeople())}
              >
                | {"\u00D7"}
              </button>
            )}
          </div>
        </div>
        {/* پایان دکمه مربوط به انتخاب تعداد نفرات */}
        <div className="vertical-line"></div>
        {/* دکمه مودال فیلتر ها */}
        <div className="popover-wrapper">
          <button
            onClick={openFiltersModal}
            className={clsx(
              !(
                city ||
                numberPeople ||
                (fromDate && toDate) ||
                selectedResidenceType
              )
                ? "selection-modal-button-item"
                : "selection-modal-button-item-clicked"
            )}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="filter.png" alt="فیلترها" width="10px" height="10px" />
            <span>فیلتر ها</span>
          </button>
        </div>
        {isFiltersOpen && (
          <FiltersModal
            isOpen={isFiltersOpen}
            onClose={() => setIsFiltersOpen(false)}
          />
        )}
        {/* پایان دکمه مودال فیلتر ها */}
        {/* دکمه مربوط به انتخاب شهر */}
        <div className="popover-wrapper">
          <div
            className={clsx(
              !city
                ? "selection-city-button-item"
                : "selection-city-button-item-clicked"
            )}
          >
            <button
              onClick={() => togglePopover(3)}
              className={clsx(
                !city
                  ? "open-city-popover-btn"
                  : "open-city-popover-btn-clicked"
              )}
            >
              {city ? `${city}` : "انتخاب شهر"}
            </button>
            {openPopoverId === 3 && (
              <CityChoicePopver innerRef={popoverRefs[3]} />
            )}
            {city && (
              <button
                className={clsx(
                  !city ? "delete-city-btn" : "delete-city-btn-clicked"
                )}
                onClick={() => {
                  dispatch(citySlice.actions.clearSelectedCity()),
                    router.push("/residences-list");
                }}
              >
                | {"\u00D7"}
              </button>
            )}
          </div>
        </div>
        {/* پایان دکمه مربوط به انتخاب شهر  */}
        {/* دکمه مربوط به انتخاب نوع اقامتگاه */}
        <div className="popover-wrapper">
          <button
            onClick={() => togglePopover(4)}
            className={clsx(
              !selectedResidenceType
                ? "selection-residence-type-button-item"
                : "selection-residence-type-button-item-clicked"
            )}
          >
            <span>نوع اقامت گاه</span>
          </button>
          {openPopoverId === 4 && (
            <ResidenceTypePopver innerRef={popoverRefs[4]} />
          )}
        </div>
        {/* پایان دکمه مربوط به نوع اقامت گاه */}
      </section>
      <div className="horizontal-line"></div>
    </>
  );
}
