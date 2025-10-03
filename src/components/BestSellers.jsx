import React, { useEffect, useState } from 'react'
import ProductCard from './Common/ProductCard'
import axios from 'axios'
import Slider from 'react-slick';
import CommonHead from './Common/CommonHead';

const BestSellers = () => {


    const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: false
  };



  const [bestProductes, setBestProduces] = useState([])

  useEffect(()=>{
      axios.get('https://dummyjson.com/products')
      .then((res)=>{setBestProduces(res.data.products)})
      .catch((err)=>{console.log(err)})
  },[])



  return (
    <>

    <section className='explore mt-22'>
    <div className="container">

      <CommonHead text1={'Best Sellers. '} text2={'Best selling of the month'}/>


      <Slider className='mt-10' {...settings}>
        {
          bestProductes.slice(9,18).map((item)=>(
            <div>
              <ProductCard key={item.id} title={item.title} price={item.price} category={item.category} discount={item.discountPercentage} rating={item.rating} stock={item.stock} image={item.thumbnail}/>
            </div>


          ))
        }
      </Slider>
    </div>

    </section>
    
    </>
  )
}

export default BestSellers