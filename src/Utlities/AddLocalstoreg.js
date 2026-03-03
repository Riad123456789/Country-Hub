const getLocalStoreg = () => {
  const storedString = localStorage.getItem('flag')

  if (storedString) {
    return JSON.parse(storedString)
  } else {
    return []
  }
}

const saveTolocalStoreg = flag => {
  localStorage.setItem('flag', JSON.stringify(flag))
}

const addFlagToLocalstorag = id => {
  const flag = getLocalStoreg()
  if (!flag.includes(id)) {
    flag.push(id)
    saveTolocalStoreg(flag)
  }
}

export { getLocalStoreg, addFlagToLocalstorag }