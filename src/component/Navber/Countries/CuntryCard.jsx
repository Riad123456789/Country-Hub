import React, { useState } from 'react'

const CuntryCard = ({ country, HandleVisitedFlag }) => {
  const [visited, setVisited] = useState(false)

  const HandelVisited = () => {
    setVisited(!visited)
    HandleVisitedFlag(country)
  }

  return (
    <div
      className={`border p-4 flex gap-4 rounded-md ${visited && 'bg-amber-400'}`}
    >
      <p className='font-medium'>{country.name.common}</p>
      <img className='w-10 h-10' src={country.flags.flags.png} alt='' />
      <div>
        <button
          onClick={HandelVisited}
          className='bg-red-700 rounded-md text-xs text-white p-3 cursor-pointer ml-8'
        >
          {visited ? 'visited' : ' Not visited'}
        </button>
      </div>
    </div>
  )
}

export default CuntryCard
