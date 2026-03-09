'use client'

import { useState } from "react"

export default function Input() {
    const [name, setName] = useState('')

    return (
        <div>
            <input
                className="border border-gray-300 rounded" 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <p>Hello {name}</p>
        </div>
    )
}
