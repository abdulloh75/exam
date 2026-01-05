import React from 'react'
import Navbar from '../../components/Navbar/Navbar'
import Banner from '../../components/Banner/Banner'
import Ordinary from '../../components/Ordinary/Ordinary'
import SaleBanner from '../../components/SaleBanner/SaleBanner'
import Card from '../../components/Card/Card'

const Home = () => {
  return (
    <div>
      <Navbar />
      <Banner />
      <Ordinary />
      <SaleBanner />
      <Card/>
    </div>
  )
}

export default Home