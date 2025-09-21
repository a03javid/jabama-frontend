'use client'
import { useState, useRef, useEffect, createContext } from 'react';
import './Header.css';
import ClickeHeader from '../clicke-header/ClickeHeader';
import LoginModal from '../modals/LoginModal'
import RegisterModal from '../modals/RegisterModal'
import VerifyModal from '../modals/VerifyModal'
import {ProfilePopver} from '../Popovers/Popovers'
import { useSelector } from 'react-redux';
import {RootState} from '../../../../lib/store'
import Link from 'next/link';
interface City {
  id: number
  is_sub: boolean
  category_name:string
  slug:string
  sub_category:number
}
interface HeaderContextType {
  selectedCity: City | null;
  setSelectedCity: (city: City | null) => void;
}

export const HeaderContext = createContext<HeaderContextType>({
  selectedCity: null,
  setSelectedCity:()=>{}
});
function Header() {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [isLoginOpen, setIsLoginOpen] = useState<boolean>(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState<boolean>(false);
  const [isVerifyOpen, setIsVerifyOpen] = useState<boolean>(false);
  const headerRef = useRef<HTMLDivElement>(null);
  const [openPopoverId, setOpenPopoverId] = useState<number | null>(null);
  const [selectedCity, setSelectedCity] = useState<City|null>(null)
  const handleCloseLogin = () => setIsLoginOpen(false);
  const user = useSelector((state: RootState) => state.user.user)
  const isLoggedIn = useSelector((state: RootState) => state.user.isLoggedIn)
  console.log("*/*/*/*/*/**/")
  console.log(isLoggedIn)
  
  
  const popoverRefs = [
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
  ];
  
  const togglePopover = (id: number) => {
    setOpenPopoverId(prev => (prev === id ? null : id));
  };
  
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setIsExpanded(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect (()=>{
      console.log("*/*/*/*/*/**/")
      console.log(user)
  },[user])

  return (
    <HeaderContext.Provider value={{ selectedCity, setSelectedCity }}>
      {isExpanded ? (
        <header ref={headerRef}>
          <ClickeHeader />
        </header>
      ) : (
        <header className="header" ref={headerRef}>       
            <div className="header__logo">
              {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
              <Link href='http://localhost:3000/'><img src="/jabama-logo.svg/" alt="جاباما" className="header__logo-img" /></Link>
            </div>

            {/* نوار جستجو */}
            <form className="search-bar" role="search">
              <div className="search-bar__filters">
                <button onClick={() => setIsExpanded(true)} className="search-bar__btn">مقصد</button>
                <span className="search-bar__divider"></span>
                <button onClick={() => setIsExpanded(true)} className="search-bar__btn">تاریخ ورود</button>
                <span className="search-bar__divider"></span>
                <button onClick={() => setIsExpanded(true)} className="search-bar__btn">تاریخ خروج</button>
                <span className="search-bar__divider"></span>
                <button onClick={() => setIsExpanded(true)} className="search-bar__btn">نفرات</button>
              </div>

              <div className="search-bar__submit">
                <button onClick={() => setIsExpanded(true)} className="search-bar__btn-search">
                  {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
                  <img src="/search.png/" alt="جستجو" className="search-bar__icon" />
                </button>
              </div>
            </form>

            
            {isLoggedIn ? (
              <nav className="header__profile">
                <button 
                onClick={() => togglePopover(1)}
                className="header__btn-profile">
                  <strong>{user?.firstName} {user?.lastName}</strong>
                </button>
                {openPopoverId === 1 && <ProfilePopver innerRef={popoverRefs[1]} />}
              </nav>
            ) : (
              <nav className="header__login" aria-label="ورود یا ثبت نام">
                {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
                <img src="/human-logo.svg/" alt="کاربر" className="header__login-icon" />
                <button className="header__btn-login" onClick={() => setIsLoginOpen(true)}>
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
              </nav>
            )}
        </header>
      )}
    </HeaderContext.Provider>
  );
}

export default Header;
