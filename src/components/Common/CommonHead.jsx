import React from 'react'

const CommonHead = ({text1, text2}) => {
  return (
    <>
    <h2 className='text-[35px] text-black font-popppind font-semibold'>{text1}<span className='text-[rgba(75,85,99,0.80)]'>{text2}</span></h2>
    
    </>
  )
}

export default CommonHead