'use client'
import { useState } from 'react'
import './ResidenceItem.css'
import Link from 'next/link'

interface Residence {
  id: number
  name: string
  average_ratings: number
  reviews: number
  price: number
  capacity: number
  number_rooms: number
  image: string
  alt: string
  province: string
  city: string
}

type Image = {
  src: string
  alt: string
}

interface ResidenceItemProps extends Residence {
  className?: string
  likeEnabled?: boolean;
}

const images: Image[] = [
  { src: "https://picsum.photos/200/300?random=1", alt: "تصویر ۱" },
  { src: "https://picsum.photos/200/300?random=2", alt: "تصویر ۲" },
  { src: "https://picsum.photos/200/300?random=3", alt: "تصویر ۳" },
  { src: "https://picsum.photos/200/300?random=4", alt: "تصویر ۴" },
  { src: "https://picsum.photos/200/300?random=5", alt: "تصویر ۵" },
  { src: "https://picsum.photos/200/300?random=6", alt: "تصویر ۶" },
  { src: "https://picsum.photos/200/300?random=7", alt: "تصویر ۷" },
  { src: "https://picsum.photos/200/300?random=8", alt: "تصویر ۸" },
  { src: "https://picsum.photos/200/300?random=9", alt: "تصویر ۹" },
  { src: "https://picsum.photos/200/300?random=10", alt: "تصویر ۱۰" },
]

function ResidenceItem({ className = "", ...props }: ResidenceItemProps) {
  const [like, setLike] = useState(false)
  const [showArrow, setShowArrow] = useState(false)
  const [image, setImage] = useState<Image>(images[0])

  function setRandomImage() {
    const randomIndex = Math.floor(Math.random() * images.length)
    setImage(images[randomIndex])
  }

  return (
    <article className={`residence-card ${className}`}>
      <div
        className={`residence-image-wrapper`}
        onMouseEnter={() => setShowArrow(true)}
        onMouseLeave={() => setShowArrow(false)}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="residence-image" src={image.src} alt={image.alt} />

        {showArrow && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            onClick={setRandomImage}
            className="arrow-icon arrow-right"
            src="arrow-right.png"
            alt="right"
          />
        )}
        {showArrow && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            onClick={setRandomImage}
            className="arrow-icon arrow-left"
            src="arrow-left.png"
            alt="left"
          />
        )}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {props.likeEnabled !== false && (
        <img 
            onClick={()=>setLike(prev=>!prev)}
            className='like-icon'
            src={like ? "like-active.png" : "like-deactive.png"}
            alt='like'
        />
        )}
      </div>

      <Link href={`/residences-list/${props.id}`} className="customLink">
        <div className="residence-info">
        <div className="residence-rating">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="star-icon" src="/star.png" alt="ستاره" />
          <p>
            <strong className="average-rating">{props.average_ratings} </strong>
            <span className="reviews-count">({props.reviews} دیدگاه)</span>
          </p>
        </div>
        <h3 className="residence-title">{props.name}</h3>
        <p className="residence-location">
          استان {props.province}، {props.city}، {props.number_rooms} اتاق {props.capacity} نفر پایه
        </p>
        <span className="residence-price">
          شروع قیمت از: <strong>{props.price} تومان</strong> / <small>هرشب</small>
        </span>
      </div>
      </Link>
    </article>
  )
}

export default ResidenceItem
