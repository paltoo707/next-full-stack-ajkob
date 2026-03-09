'use client'

import { useState } from "react"

export default function Condition() {
    const [name, setName] = useState('')

    return (
        <div>
            <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border border-gray-300 rounded"
            />
            {name.length > 0 && <p>Hello {name}</p>}
            {name === 'admin' ? <p>Admin</p> : <p>User</p>}
        </div>
    )
}