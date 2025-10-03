import React, { useEffect, useState } from 'react'
import ProductCard from './Common/ProductCard'
import axios from 'axios'
import Slider from 'react-slick';
import CommonHead from './Common/CommonHead';
import { useNavigate } from 'react-router';

const Recommendations = () => {

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: false
  };

  const [allProductes, setAllProduces] = useState([])
  useEffect(()=>{
    axios.get('https://dummyjson.com/products')
    .then((res)=>{setAllProduces(res.data.products)})
    .catch((err)=>{console.log(err)})
  },[])
  
    const navigate =useNavigate()
    const handleDetails = (productId)=>{
      navigate(`/productdetails/${productId}`)
    }




  return (
    <>

    <section className='explore mt-22'>
    <div className="container">

      <CommonHead text1={'Recommendations. '} text2={'Best matching products for you'}/>


      <Slider className='mt-10' {...settings}>
        {
          allProductes.slice(0,9).map((item)=>(
            <div  key={item.id}>

              <ProductCard className="px-3" 
              title={item.title} 
              price={item.price} 
              category={item.category} 
              discount={item.discountPercentage} 
              rating={item.rating} 
              stock={item.stock} 
              image={item.thumbnail} 
              detailsClick={()=>handleDetails(item.id)}/>
            </div>


          ))
        }
      </Slider>
    </div>

    </section>

    
    </>
  )
}

export default Recommendations