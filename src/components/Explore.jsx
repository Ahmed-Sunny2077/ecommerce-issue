import React from 'react'
import CommonHead from './Common/CommonHead'
import CommonExplore from './Common/CommonExplore'
import Slider from 'react-slick';

const Explore = () => {

    const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false,
  };



  return (
    <>
    <section className='explore my-22'>
        <div className="container">
            <CommonHead text1={'Start exploring.'} text2={' Good things are waiting for you'}/>

            <div className="mt-10">

            <Slider {...settings}>
            <div>
                <CommonExplore text={'For Mens'} startPrice={'Starting at $24'}/>
            </div>

            <div>
                <CommonExplore text={'Accessories'} startPrice={'Explore accessories'}/>
            </div>

            <div>
                <CommonExplore text={'For Mens'} startPrice={'Starting at $24'}/>
            </div>

            <div>
                <CommonExplore text={'For Mens'} startPrice={'Starting at $24'}/>
            </div>
            </Slider>
            
            </div>


        </div>
    </section>
    
    </>
  )
}

export default Explore
