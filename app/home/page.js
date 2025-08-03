"use client";
import React from 'react'
import Footer from '@/components/Footer'
import { useSession } from 'next-auth/react'
import { CopilotPopup } from "@copilotkit/react-ui";
const home = () => {
    const { data: session, status } = useSession();

    return (
        <div className='relative w-full  mx-auto md:w-[50%] '>
            <div className='h-[88vh] bg-slate-50 overflow-scroll overflow-y-auto overflow-x-hidden'>
                <div className="header flex justify-between mx-4 mt-2 ">
                    <h1 className='text-2xl font-bold'><span className='text-green-600 mr-2'>Hey,</span>{session?.user?.name}👋</h1>
                    <div className="notify">
                        <img src="/alarm.png" className='h-8 w-8 ' alt="notification" />
                    </div>
                </div>
                <div className="count text-center flex flex-col gap-3 bg-slate-200 rounded-xl m-4 py-7">
                    <h1 className='text-xl font-bold'>Municipal for People</h1>
                    <p className='font-semibold text-lg'>Total Complaints Resolved <span className='text-green-600'>10000+</span></p>
                </div>
                <div className="count  flex overflow-x-auto overflow-y-hidden  gap-3 bg-slate-200 rounded-xl m-4  ">
                <img src="https://static.toiimg.com/thumb/msid-96894898,width-1280,height-720,resizemode-72/96894898.jpg" className=' rounded-xl object-fill' alt="" />
                <img src="https://images.news18.com/ibnlive/uploads/2022/06/bmc-elections-165509150116x9.jpg" className='  rounded-xl object-fill' alt="" />
                <img src="https://superbcollections.com/wp-content/uploads/2023/10/municipal-corporation-building-mumbai-located-south-maharashtra-india-grade-iia-heritage-opposite-78265203.webp" className=' rounded-xl object-fill' alt="" />
                <img src="https://www.shutterstock.com/image-photo/victorian-gothic-brihanmumbai-municipal-corporation-600nw-2505071573.jpg" className=' rounded-xl object-fill' alt="" />

                </div>

                <div className="emergency flex flex-col gap-3 bg-slate-200 rounded-xl m-4 py-7">
                    <h1 className='text-xl text-center font-bold '>Emergency Contacts</h1>
                    <a href="tel:102"> <p className='font-semibold mx-5 hover:underline'>Call Ambulance 🚨🚑</p> </a>
                    <a href="tel:100"><p className='font-semibold mx-5 hover:underline' >Call Police 👮‍♂️🚔 </p></a>
                    <a href="tel:101">  <p className='font-semibold mx-5 hover:underline'>Call Fire Brigade 👨‍🚒🚒</p></a>
                    <a href="tel:9999999999" ><p className='font-semibold mx-5 hover:underline'>Call Municiple 🏢</p></a>
                </div>
                <div className="  flex flex-col gap-3 bg-slate-200 rounded-xl m-4 py-7">
                    <h1 className='text-xl text-center font-bold'>Important Announcements</h1>
                    <p className='font-semibold mx-5'>Today there will be no electricity in sector 69 for 10am-1pm 📢📢</p>
                    <p className='font-semibold mx-5'>Today there will be no electricity in sector 69 for 10am-1pm 📢📢</p>
                </div>



            </div>
            <div className="footer bottom-0 w-full sticky  m-0 z-50">

            <Footer />
            </div>
            <CopilotPopup
  instructions={"You are assisting the user as best as you can. Answer in the best way possible given the data you have."}
  labels={{
    title: "Municipal Assistant",
    initial: "Need any help?",
  }}
  className="fixed top-3/4 rigt-0 md:left-2/3 z-50"
/>


            </div>
    )
}

export default home
