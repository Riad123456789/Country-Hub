import React, { use, useState } from 'react'
import CuntryCard from './CuntryCard'
import { addFlagToLocalstorag } from '../../../Utlities/AddLocalstoreg'

const SingleCountry = ({ countriesPromise }) => {
  const CountriesData = use(countriesPromise)
  const [VisitedFlag, setVisitedFlag] = useState([])

  const HandleVisitedFlag = country => {
    const exists = VisitedFlag.find(c => c.cca3.cca3 === country.cca3.cca3)

    if (!exists) {
      setVisitedFlag([...VisitedFlag, country])
    }

    addFlagToLocalstorag(country.ccn3.ccn3)
    console.log(country.ccn3.ccn3)
  
  }

  return (
    <div className=''>
      <p className='text-3xl font-bold uppercase mt-5'>
        Countries : {CountriesData.countries.length}
      </p>

      <div className='my-10 bg-blue-400 p-12 rounded-md'>
        <p className='text-2xl font-bold'>count : {VisitedFlag.length}</p>
        <div className='flex gap-5 mt-4'>
          {VisitedFlag.map(flag => (
            <img className='w-5 h-5' src={flag.flags.flags.png}></img>
          ))}
        </div>
      </div>
      <div className='mt-4 grid grid-cols-4 gap-3 '>
        {CountriesData.countries.map(country => (
          <CuntryCard
            key={country.cca3.cca3}
            HandleVisitedFlag={HandleVisitedFlag}
            country={country}
          ></CuntryCard>
        ))}
      </div>
    </div>
  )
}

export default SingleCountry
