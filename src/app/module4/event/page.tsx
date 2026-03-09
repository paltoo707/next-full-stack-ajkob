'use client'

import { useState } from "react"

export default function Event() {
    const [name, setName] = useState('')

    return (
        <div>
            <input
                className="border border-gray-300 rounded" 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <button 
                className="bg-red-400 py-2 px-4 ms-2 mt-2 rounded-2xl
                hover:bg-red-600 cursor-pointer text-white"
                onClick={() => setName('')}
            >
                Clear
            </button>
            <p>Hello {name}</p>
        </div>
    )
}