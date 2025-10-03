import React from 'react'
import { Link } from 'react-router';
import "slick-carousel/slick/slick.css";
import Slider from "react-slick";
import banImg from '../assets/images/hero.png'

const Banner = () => {

    const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    };


  return (
    <>

    <div className="slider-container banner-slider">
    <Slider {...settings}>
        <div>
            <Link to={'/'}>
            <img className='w-full' src={banImg} alt="BannnerImag" />
            </Link>
        </div>

        <div>
            <Link to={'/'}>
            <img className='w-full' src={banImg} alt="BannnerImag" />
            </Link>
        </div>

        <div>
            <Link to={'/'}>
            <img className='w-full' src={banImg} alt="BannnerImag" />
            </Link>
        </div>
    </Slider>
    </div>
    
    </>
  )
}

export default Banner