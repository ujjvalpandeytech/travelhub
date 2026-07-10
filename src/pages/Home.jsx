import React from 'react'
import Hero from '../components/Hero'
import Blog from './Blogs'
import HomeBlogs from '../components/HomeBlogs'
import OurTeam from '../components/OurTeam'

const Home = () => {
  return (
    <>
    <Hero/>
    <HomeBlogs/>
    <OurTeam/>
    </>
  )
}

export default Home