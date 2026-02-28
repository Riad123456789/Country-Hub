import React, { Suspense } from 'react'
import SingleCountry from './SingleCountry'

const countriesPromise = fetch(
  'https://openapi.programming-hero.com/api/all'
).then(res => res.json())

const Countries = () => {
  return (
    <div className='max-w-7xl mx-auto'>
      <div>
        <Suspense fallback={<p>LOADING.....</p>}>
          <SingleCountry countriesPromise={countriesPromise}></SingleCountry>
        </Suspense>
      </div>
    </div>
  )
}

export default Countries
