import React,{useRef,useState} from 'react'
import Card from './Card'


const Foreground = () => {
 
  const data =[
    {
      desc:"If you are working on something exciting, it will keep you motivated!",
      fileSize:"5 mb",
      close:false,
      tag:{ isOpen:true,tagTitle:"Download Now",tagColor:"green"}
    },
    {
      desc:"Hardships often prepare ordinary people for an extraordinary destiny",
      fileSize:"3.9 mb",
      close:false,
      tag:{ isOpen:true,tagTitle:"Download Now",tagColor:"green"}
    },
    {
      desc:"Do something today that your future self will thank you for.",
      fileSize:"2.5 mb",
      close:true,
      tag:{ isOpen:true,tagTitle:"Download Now",tagColor:"blue"}
    },
    {
      desc:"It’s not whether you get knocked down, it’s whether you get up.",
      fileSize:".4 mb",
      close:false,
      tag:{ isOpen:true,tagTitle:"Download Now",tagColor:"green"}
    },
    {
      desc:"Your limitation—it’s only your imagination.",
      fileSize:"3 mb",
      close:true,
      tag:{ isOpen:false,tagTitle:"Download Now",tagColor:"blue"}
    },
  ]
  return (
    <>
      <div  className='w-full h-screen bg-zinc-600/50  absolute top-0 z-[2] p-10 flex justify-strat items-start gap-50 flex-wrap'>
   
    {data.map((item,index)=>(
      < Card data={item}/>
    ))}
      </div>
    </>
  )
}

export default Foreground
