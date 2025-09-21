import './Steper.css'
import clsx from 'clsx';
interface SteperProps {
  requestRegistration: boolean;
  isReserved: boolean;
}
function Steper({requestRegistration,isReserved}:SteperProps){
    console.log('isReserved',isReserved)
    return(
        <div className="steper-container">
            <div className="registration">
                <div className='circle-by-text-registration'>
                    <div className={clsx(requestRegistration?'circle-registration':'circle-registration-new')}></div>
                    <span>ثبت درخواست</span>
                </div>
                <div className={clsx(requestRegistration?'horizontal-line-registration':'horizontal-line-registration-new')}></div>
            </div>
            <div className="confirmation">
                <div className='circle-by-text-confirmation'>
                    <div className={clsx(!isReserved?'circle-confirmation':'circle-confirmation-new')}></div>
                    <span>تایید میزبان</span>
                </div>
                <div className={clsx(!isReserved?"horizontal-line-confirmation":"horizontal-line-confirmation-new")}></div>
            </div>
            <div className='payment'>
                <div className="circle-by-text-payment">
                <div className="circle-payment"></div>
                <span>پرداخت</span>
                </div>
            </div>
        </div>
    )
}
export default Steper;