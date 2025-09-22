import React from 'react'

const page = () => {
  return (
    <div>
       <div className="bg-gray-900 text-white min-h-screen">
      <div className="p-4 bg-red-600">Gaming World</div>

      <div className="flex flex-col md:flex-row p-6 gap-4">
        <img src="/shari.jpg" className="flex-1" />
        <div className="flex-1 p-4">Best PC Games</div>
      </div>

      <div className="flex flex-col md:flex-row p-6 gap-4">
        <div className="flex-1 p-4">Best Console Games</div>
        <img src="/shari.jpg" className="flex-1" />
      </div>

      <div className="flex flex-col md:flex-row p-6 gap-4">
        <img src="/shari.jpg" className="flex-1" />
        <div className="flex-1 p-4">Virtual Reality</div>
      </div>
    </div>
    </div>
  )
}

export default page
