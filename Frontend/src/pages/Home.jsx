import React from 'react'
import { Navbar } from '../component/Navbar'
import { Hero } from '../component/Hero'
import { Specialties } from '../component/Specialties'
import { TopDoctors } from '../component/TopDoctors'
import { BrowseCity } from '../component/BrowseCity'
import { Testimonial } from '../component/Testimonial'

const Home = () => {
  return (
    <>
    <Hero/>
    <Specialties/>
    <TopDoctors/>
    <BrowseCity/>
    <Testimonial/>
    </>
  )
}


export default Home