'use client'

import Image from "next/image"

export default function Preview() {
  return (
    <div>
        <h1>Preview</h1>
        <Image 
            src="https://res.cloudinary.com/de8udlxbk/image/upload/v1772078448/next-full-stack-ajkob/1772078446897.png.png" 
            alt="" 
            width={500} 
            height={500} 
            priority 
        />
    </div>
  )
}