import React from 'react'
import GalleryArrangements from '../components/GalleryArrangements'
import ListingServices from '../components/ListingServices'
import WorkWithUs from '../components/WorkWithUs'

const Gallery = () => {
  return (
    <div className='w-full flex flex-col'>
      <h2 className='text-8xl font-dancing font-extrabold text-center m-4 p-2'>Gallery</h2>

      <div className='flex flex-col lg:flex-row'>
        <h4 className='uppercase text-gray-500 font-semibold w-full lg:w-52 px-5 pt-5'>Seasonal Arrangements</h4>
        <GalleryArrangements />
      </div>

      <div className='flex flex-col lg:flex-row'>
        <h4 className='uppercase text-gray-500 font-semibold w-full lg:w-52 px-5 pt-5'>Services</h4>
        <ListingServices />
      </div>
      <WorkWithUs />
    </div>
  )
}

export default Gallery
