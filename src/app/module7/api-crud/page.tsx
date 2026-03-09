'use client'

import { useState } from "react"

export default function ApiCrud() {
    const [ users, setUsers ] = useState([])
    const [ name, setName ] = useState('')
    const [ updateName, setUpdateName ] = useState('')
    const [ id, setId ] = useState('')
    const [ oneUser, setOneUser ] = useState(null)

    // GET call
    const load = async () => {
        const res = await fetch('/api/users')
        if (!res.ok) throw new Error('Failed to load users')
        setUsers(await res.json())
    }

    //GET one
    const loadOne = async () => {
        if (!id) return alert('No ID')
        const res = await fetch(`/api/users/${id}`)
        const data = await res.json()
        setOneUser(data)
    }

    //POST call
    const add = async () => {
        await fetch('/api/users', {
            method: 'POST',
            body: JSON.stringify({ name }),
            headers: { 'Content-Type': 'application/json' }
        })
        load()
    }

    //UPDATE call
    const update = async () => {
        await fetch(`/api/users/${id}`, {
            method: 'PUT',
            body: JSON.stringify({ name: updateName }),
            headers: { 'Content-Type': 'application/json' }
        })
        load()
    }

    //DELETE call
    const remove = async () => {
        await fetch(`/api/users/${id}`, { 
            method: 'DELETE' 
        })
        setOneUser(null)
        load()
    }

    return (
        <div style={{ padding: 30 }}>
            <h1>Module 7 - CRUD TEST</h1>
            <button
                onClick={load}
                className="px-4 py-2 bg-blue-500 text-white"
            >
                Load Users
            </button>
            <pre className="bg-gray-300 mt-2 p-2 rounded-xl">
                {JSON.stringify(users, null, 2)}
            </pre>

            <h3>Load One User</h3>
            <input 
                value={id}
                onChange={(e) => setId(e.target.value)}
                className="px-4 py-2 border border-gray-400 rounded-md mr-2"
            />
            <button
                onClick={loadOne}
                className="px-4 py-2 bg-blue-500 text-white"
            >
                Load One User
            </button>
            <pre>{oneUser ? JSON.stringify(oneUser, null, 2) : ''}</pre>

            <h3>Add User</h3>
            <input 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="px-4 py-2 border border-gray-400 rounded-md mr-2"
            />
            <button
                onClick={add}
                className="px-4 py-2 bg-green-500 text-white"
            >
                Add User
            </button>

            <h3>Update User</h3>
            <input
                value={id}
                onChange={(e) => setId(e.target.value)}
                placeholder="ID"
                className="px-4 py-2 border border-gray-400 rounded-md mr-2"
            />
            <input 
                value={updateName}
                onChange={(e) => setUpdateName(e.target.value)}
                placeholder="Name"
                className="px-4 py-2 border border-gray-400 rounded-md mr-2"
            />
            <button
                onClick={update}
                className="px-4 py-2 bg-yellow-500 text-white"
            >
                Update User
            </button>

            <h3>Delete User</h3>
            <input
                value={id}
                onChange={(e) => setId(e.target.value)}
                placeholder="ID"
                className="px-4 py-2 border border-gray-400 rounded-md mr-2"
            />
            <button
                onClick={remove}
                className="px-4 py-2 bg-red-500 text-white"
            >
                Delete User
            </button>
        </div>
    )
}