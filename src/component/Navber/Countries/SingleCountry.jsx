import React, { use } from 'react'

const SingleCountry = ({ countriesPromise }) => {
  const CountriesData = use(countriesPromise)

  return (
    <div className=''>
      <p className='text-3xl font-bold uppercase'>
        Countries : {CountriesData.countries.length}
      </p>

      <div className='mt-4 grid grid-cols-4 gap-3 '>
        {CountriesData.countries.map(country => (
          <div className='border p-4 flex gap-4'>
            <p className='font-medium'>{country.name.common}</p>
            <img className='w-10 h-10' src={country.flags.flags.png} alt="" />
          </div>
        ))}
      </div>
    </div>
  )
}

export default SingleCountry
