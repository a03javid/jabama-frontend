"use client";

import { useState, useRef, useEffect } from "react";
import "./HeaderHome.css";
import {
  DateEntryPopover,
  DateExitPopver,
  AllDestinationsPopver,
  NumberPeoplePopver2,
  ProfilePopver,
} from "../Popovers/Popovers";
import { useSelector } from "react-redux";
import { RootState } from "../../../../lib/store";
import ButtonSearch from "../ButtonSearch/ButtonSearch";
import LoginModal from "../modals/LoginModal";
import RegisterModal from "../modals/RegisterModal";
import VerifyModal from "../modals/VerifyModal";
import Link from "next/link";
function HeaderHome() {
  const headerRef = useRef<HTMLDivElement>(null);
  const [openPopoverId, setOpenPopoverId] = useState<number | null>(null);
  // state from Redux
  const { from, to } = useSelector((state: RootState) => state.date);
  const { numberPeople } = useSelector((state: RootState) => state.counter);
  const { selectedCity } = useSelector((state: RootState) => state.city);
  const NumberPassengers = numberPeople
    ? ` ${numberPeople}مسافر `
    : "تعداد نفرات";
  const fromDate = from ? new Date(from).toLocaleDateString() : "انتخاب تاریخ";
  const toDate = to ? new Date(to).toLocaleDateString() : "انتخاب تاریخ";
  const user = useSelector((state: any) => state.user.user);
  const isLoggedIn = useSelector((state: any) => state.user.isLoggedIn);
  const [isLoginOpen, setIsLoginOpen] = useState<boolean>(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState<boolean>(false);
  const [isVerifyOpen, setIsVerifyOpen] = useState<boolean>(false);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const popoverRefs = [
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
  ];

  const togglePopover = (id: number) => {
    setOpenPopoverId((prev) => (prev === id ? null : id));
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
    return () =>
      document.removeEventListener("mousedown", handleClickOutsidePopover);
  }, [openPopoverId]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setIsExpanded(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    console.log("*/*/*/*/*/**/");
    console.log(user);
  }, [user]);

  return (
    <div className="new-header-container">
      {/* LOGO */}
      <div className="new-logo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <Link href="http://localhost:3000/">
          <img
            className="new-jabama-logo"
            src="/jabama-logo.svg/"
            alt="جاباما"
          />
        </Link>
      </div>

      {/* SEARCH SECTION  */}
      <div className="new-search-bar">
        <div className="new-filter">
          {/* DISTANCE */}
          <div className="popover-wrapper">
            <button onClick={() => togglePopover(0)} className="new-loc-filter">
              <p>مقصد سفرت کجاست؟</p>
              {selectedCity ? (
                <p>{selectedCity.category_name}</p>
              ) : (
                <span>اجاره ویلا سوییت در سراسر کشور</span>
              )}
            </button>
            {openPopoverId === 0 && (
              <div
                style={{
                  position: "absolute",
                  top: "120px",
                }}
              >
                <AllDestinationsPopver innerRef={popoverRefs[0]} />
              </div>
            )}
          </div>

          <div className="new-divider"></div>

          {/* DATE IN */}
          <div className="popover-wrapper">
            <button onClick={() => togglePopover(1)} className="new-in-filter">
              <p>تاریخ ورود</p>
              <span>{fromDate}</span>
            </button>
            {openPopoverId === 1 && (
              <div
                style={{
                  position: "absolute",
                  top: "120px",
                }}
              >
                <DateEntryPopover innerRef={popoverRefs[1]} />
              </div>
            )}
          </div>

          <div className="new-divider"></div>

          {/* DATE OUT */}
          <div className="popover-wrapper">
            <button onClick={() => togglePopover(2)} className="new-out-filter">
              <p>تاریخ خروج</p>
              <span>{toDate}</span>
            </button>
            {openPopoverId === 2 && (
              <div
                style={{
                  position: "absolute",
                  top: "120px",
                }}
              >
                <DateExitPopver innerRef={popoverRefs[2]} />
              </div>
            )}
          </div>

          <div className="new-divider"></div>

          {/* COUNT PEOPLE */}
          <div className="popover-wrapper">
            <button
              onClick={() => togglePopover(3)}
              className="new-count-filter"
            >
              <p>تعداد نفرات</p>
              <span>{NumberPassengers}</span>
            </button>
            {openPopoverId === 3 && (
              <div
                style={{
                  position: "absolute",
                  top: "120px",
                }}
              >
                <NumberPeoplePopver2 innerRef={popoverRefs[3]} />
              </div>
            )}
          </div>
        </div>

        {/* SEARCH CLICK */}
        <ButtonSearch
          minCapacity={0}
          maxCapacity={numberPeople ? numberPeople : null}
          cityId={selectedCity ? selectedCity.id : null}
        />
      </div>

      {/*  PROFILE/REGISTER/LOGIN  */}
      {isLoggedIn ? (
        <div className="new-profile">
          <button onClick={() => togglePopover(4)} className="new-btn-profile">
            <strong>
              {user?.firstName} {user?.lastName}
            </strong>
          </button>
          {openPopoverId === 4 && <ProfilePopver innerRef={popoverRefs[4]} />}
        </div>
      ) : (
        <div className="new-login">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="new-human-logo" src="/human-logo.svg/" alt="" />
          <button
            onClick={() => setIsLoginOpen(true)}
            className="new-btn-login"
          >
            <strong>ورود یا ثبت نام</strong>
          </button>
          <LoginModal
            isOpen={isLoginOpen}
            onClose={() => setIsLoginOpen(false)}
            onSwitchToRegister={() => {
              setIsLoginOpen(false);
              setIsRegisterOpen(true);
            }}
          />

          <RegisterModal
            isOpen={isRegisterOpen}
            onClose={() => setIsRegisterOpen(false)}
            onSwitchToLogin={() => {
              setIsRegisterOpen(false);
              setIsLoginOpen(true);
            }}
            onSwitchToVerify={() => {
              setIsRegisterOpen(false);
              setIsVerifyOpen(true);
            }}
          />

          <VerifyModal
            isOpen={isVerifyOpen}
            onClose={() => setIsVerifyOpen(false)}
          />
        </div>
      )}
    </div>
  );
}

export default HeaderHome;
