import './NumberOfPeople.css'
import { counterSlice } from '../../../../lib/slices/counterSlice';
import { useSelector, useDispatch } from "react-redux";
function NumberOfPeople(){
    const numberPeople = useSelector((state: any) => state.counter.numberPeople)
    const dispatch= useDispatch()
    return(
        <div className='number-of-people-container'>
            <div className='number-of-people'>
                <div className='diplay'>
                    {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
                    <img src='/users.svg/'/>
                    <div className='info'>
                        <p>تعداد نفرات</p>
                        <span>{numberPeople?numberPeople:'مهم نیست'}</span>
                    </div>
                </div>
                <div className='changer'>
                    <button
                    onClick={()=>dispatch(counterSlice.actions.incrementPeople())}
                    >+</button>
                    <span>{numberPeople}</span>
                    <button
                    onClick={()=>dispatch(counterSlice.actions.decrementPeople())}
                    >-</button>
                </div>
            </div>
            <hr/>
        </div>
    )
}
export default NumberOfPeople;