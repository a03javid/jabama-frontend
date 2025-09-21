import './CategoryItem.css'
import { useRouter } from "next/navigation";
export default function CategoryItem(props: { img: string ; name: string ; slug: string; id: number}){
    const router = useRouter();
    const handleClick = () => {
    router.push(`residences-list/?category=${props.id}`);
    console.log(props)
  }
    return(
        <>
            <button 
            onClick={handleClick}
            className="category-item">
                {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
                <img 
                className='category-image'
                src={props.img}/>
                <h3
                className='category-name'
                >{props.name}</h3>
            </button>
        </>
    )
}

