'use client'

import { useState } from "react"

export default function DataBinding() {
    const [name, setName] = useState('')
    const [isAdmin, setIsAdmin] = useState(true)
    const listColor = ["red", "green", "blue"]
    const [selectedColor, setSelectedColor] = useState(listColor[2])

    return (
        <div>
            <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border border-gray-300 rounded"
            />
            <input 
                type="checkbox" 
                checked={isAdmin}
                onChange={(e) => setIsAdmin(e.target.checked)}
                className="border border-gray-300 rounded"
            />
            <select
                value={selectedColor}
                onChange={(e) => setSelectedColor(e.target.value)}
                className="border border-gray-300 rounded"
            >
                {listColor.map((color) => (
                    <option key={color} value={color}>{color}</option>
                ))}
            </select>
            <p>Hello {name}</p>
            <p>Admin: {isAdmin ? 'true' : 'false'}</p>
            <p>Color: {selectedColor}</p>
        </div>
    )
}