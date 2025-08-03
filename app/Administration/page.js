import React from 'react'
import AdminFooter from '../../components/AdminFooter'

const page = () => {
  return (
    <>       <div className='   mx-auto h-screen w-screen pb-5 bg-slate-200 md:w-[50%]'>
              <div className='h-[88vh]  bg-slate-50 overflow-scroll overflow-y-auto overflow-x-hidden'>
                <div className="header flex flex-col ">
                    <div className="text-center  bg-slate-300 rounded-xl m-4 py-7 "> 
                        <h1 className='text-black font-extrabold text-2xl '><span className='text-green-600'>Smart</span>city-Municiple for People</h1>
                    </div> 
                    <div className=" text-center   mx-4 ">
                    <h1 className='text-xl font-bold text-red-700'>Administration Panel</h1>
                    </div>
                </div>
               
              {/* add Anouncement  */}
                <div className="  flex flex-col gap-3 bg-slate-200 rounded-xl m-4 py-7">
                    <h1 className='text-xl text-center font-bold'>Add Anouncement</h1>
                    <input type="text"  className="bg-white justify-center flex h-12  rounded-md mx-5 p-5 mt-5"  placeholder='Anouncement'/>
                    <button className="bg-green-600 justify-center flex h-14  rounded-md px-5 pt-4 mx-5 font-bold text-xl mt-5 text-white">Add</button>
                </div>
                
                <div className="  flex flex-col gap-3 bg-slate-200 rounded-xl m-4 py-7 h-screen">
                    <h1 className='text-xl text-center font-bold'>Important Announcements</h1>
                    <p className='font-semibold mx-5'>Today there will be no electricity in sector 9 for 10am-1pm 📢📢</p>
                    <p className='font-semibold mx-5'>Today there will be no electricity in sector 9 for 10am-1pm 📢📢</p>
                </div>

                </div>



           
    <div className=' footer bottom-0 w-full sticky m-0' >
       <AdminFooter />
    </div>
    </div>
    </>
  )
}

export default page
