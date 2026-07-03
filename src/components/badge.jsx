import React from 'react'



const content=[
    {
        title:"Book For All",
        description:"We believe reading is a right, not a privilege."
    },
    {
        title:"No Membership Fees",
        description:"100% free access to thousands of books."
    },
    {
        title:"Accessible For Everyone",
        description:"Designed for all devices and reading needs."
    },
    {
        title:"Spread Knowledge",
        description:"Share books. Inspire minds. Build a better world."
    }
]
const badge = () => {
  return (
    <div>
        <div>
            {content.map((item,index)=>(
                <div key={index} className="flex flex-row items-center gap-4">
                    <div className="w-14 h-14 rounded-full border border-gray-300 bg-gray-200 flex items-center justify-center">
                        <BookOpenText size={30} className="w-6 h-6 text-gray-700"/>
                    </div>
                    <div className="flex flex-col">
                        <h3>{item.title}</h3>
                        <h3>{item.description}</h3>
                    </div>
                </div>
            ))}
        </div>
    </div>
  )
}

export default badge