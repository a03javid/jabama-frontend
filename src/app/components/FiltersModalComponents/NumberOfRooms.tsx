import './NumberOfPeople.css'
import { counterSlice } from '../../../../lib/slices/counterSlice'
import { useSelector, useDispatch } from "react-redux"

function NumberOfRooms() {
  const numberRooms = useSelector((state: any) => state.counter.numberRooms)
  const dispatch = useDispatch()

  return (
    <div className='number-of-people-container'>
      <div className='number-of-people'>
        <div className='diplay'>
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img src='/rooms.png'/>
          <div className='info'>
            <p>تعداد اتاق ها</p>
            <span>{numberRooms ? numberRooms : 'مهم نیست'}</span>
          </div>
        </div>
        <div className='changer'>
          <button onClick={() => dispatch(counterSlice.actions.incrementRooms())}>
            +
          </button>
          <span>{numberRooms}</span>
          <button onClick={() => dispatch(counterSlice.actions.decrementRooms())}>
            -
          </button>
        </div>
      </div>
      <hr/>
    </div>
  )
}

export default NumberOfRooms
