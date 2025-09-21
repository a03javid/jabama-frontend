import './CityItem.css'
export default function CityItem(props: { img: string ; name: string }){
    //fetch
    
    return(
        <>
            <button className="city-item">
                {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
                <img 
                className='city-image'
                src={props.img}/>
                <h3
                className='city-name'
                >اجاره ویلا در {props.name}</h3>
            </button>
        </>
    )
}