import React from 'react'
import { FaRegFileAlt } from "react-icons/fa";
import { MdOutlineFileDownload } from "react-icons/md";
import { IoMdClose } from "react-icons/io";
import { motion } from "motion/react"
const Card = ({ data }) => {
    return (
        <motion.div  drag dragConstraints={{
    top: -0,
    left: -0,
    right: 0,
    bottom: 0,
  }} dragElastic={.8} whileDrag={{
    scale: 1.1
  }}  className='w-75 h-85 bg-zinc-900 rounded-[40px] relative overflow-hidden cursor-pointer '>
            <div className=' py-8 px-10 '>
                <div className='text-white text-2xl  '>
                    <FaRegFileAlt />
                    <p className='leading-5 text-lg my-5 font-medium'>{data.desc}</p>

                </div>
               <div className='footer absolute bottom-0 w-full py-3  left-0 '>
                 <div className=' flex justify-between  items-center px-8 text-white  text-lg font-medium '>
                    <span>{data.fileSize}</span>
                    <span className='w-7 h-7 bg-zinc-400 flex justify-center items-center rounded-full'>
                        {data.close ? <IoMdClose /> : <MdOutlineFileDownload />}

                    </span>

                </div>
                 {data.tag.isOpen && (
                <div className={` absolute bottom-0  w-full h-15 ${data.tag.tagColor === "green" ?"bg-green-600" : "bg-blue-600"} flex justify-center items-center text-white`}>
                    <h5 className='font-medium text-lg'>{data.tag.tagTitle}</h5>
                </div>
            )}
               </div>
               
            </div>
           
            
        </motion.div>
    )
}

export default Card
