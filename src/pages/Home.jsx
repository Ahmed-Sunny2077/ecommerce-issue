import React from 'react'
import logo from '../assets/images/logo.png'
import Banner from '../components/Banner'
import Services from '../components/Services'
import Explore from '../components/Explore'
import Recommendations from '../components/Recommendations'
import BestSellers from '../components/BestSellers'
import OrgBanner from '../components/OrgBanner'

const Home = () => {
  return (
    <>
    <Banner/>
    <Services/>
    <Explore/>
    <Recommendations/>
    <BestSellers/>
    <OrgBanner/>
    </>
  )
}

export default Home