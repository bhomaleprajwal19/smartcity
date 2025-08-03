import React from 'react'
import Link from 'next/link'
const Footer = () => {
  return (
    <div className='w-full  '>
      <div className="footer flex gap-5 justify-around px-2 pt-1  bg-white  ">
        <Link href="/Administration"><img src="hut.png" alt="Home"  className='h-6 w-6 mt-5 '  /></Link>  
        <Link href="/admincommunity"> <img src="group.png" alt="community"  className='h-7 w-7 mt-5 ' /></Link>
      </div>
    </div>
  )
}

export default Footer
