import './ButtonSearch.css'
import { useRouter } from "next/navigation";
interface ResidenceFilter{
    minCapacity:number|null
    maxCapacity:number|null
    cityId:number|null
}
function ButtonSearch({ minCapacity, maxCapacity, cityId }: ResidenceFilter) {
    const router = useRouter();
    // const handleClick = () => {router.push(`residences-list/?category_location=${cityId?cityId:''}&number_people_min=${maxCapacity?minCapacity:''}&number_people_max=${maxCapacity?maxCapacity:''}`);}
    // ریکویست من به بک اند بدون مشکل بود اما مشکل از بک اند بود
    const handleClick = () => {router.push(`residences-list?category_location=${cityId?cityId:''}`);}
    return(
        <div className='new-submit'>
          <button 
          onClick={ handleClick}
          className='new-btn-search'>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className='new-search-logo' src='/search.png/' alt='search' />
          </button>
        </div>
    )
}
export default ButtonSearch;