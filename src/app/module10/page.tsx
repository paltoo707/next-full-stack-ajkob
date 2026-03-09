'use client'

import { useState, useEffect, use } from "react"

type User = {
    id: number
    name: string
    email: string
    userGroup: {
        id: string
        name: string
    }
}

export default function UserCrud() {
    const [users, setUsers] = useState<User[]>([])
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [editId, setEditId] = useState<number| null>(null)

    const [searchId, setSearchId] = useState('')
    const [searchedUser, setSearchedUser] = useState<User | null>(null)

    // 1. GET /api/crud/user
    const fetchUsers = async () => {
        try{
            const res = await fetch('/api/crud/user')
            if (!res.ok) throw new Error('Failed to load users')
            const data = await res.json()
            setUsers(data)
        } catch (error) {
            console.log(error)
            alert('Error fetching users')
        }
    }

    useEffect(() => {
        fetchUsers()
    }, [])

    // 2. POST /api/crud/user 4. PUT /api/crud/user
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        try {
            const body = JSON.stringify({ name, email })
            const headers = { 'Content-Type': 'application/json' }

            if (editId) {
                const res = await fetch(`/api/crud/user/${editId}`, {
                    method: 'PUT',
                    headers: headers,
                    body: body
                })
                if (!res.ok) throw new Error('Failed to update user')
                setEditId(null)
            } else {
                const res = await fetch('/api/crud/user', {
                    method: 'POST',
                    headers: headers,
                    body: body
                })
                if (!res.ok) throw new Error('Failed to create user')
            }

            setName('')
            setEmail('')
            fetchUsers() 
        } catch (error) {
            console.log(error)
            alert('Error saving user')
        }
    }

    // 3. DELETE /api/crud/user
    const handleDelete = async (id: number) => {
        if (!confirm('Are you sure you want to delete this user?')) return
        try {
            const res = await fetch(`/api/crud/user/${id}`, {
                method: 'DELETE'
            })
            if (!res.ok) throw new Error('Failed to delete user')
            fetchUsers()
        } catch (error) {
            console.log(error)
            alert('Error deleting user')
        }
    }

    // 5. GET /api/crud/user/[id]
    const handleSearch = async () => {
        if (!searchId) return alert('Please enter an ID')
        try {
            const res = await fetch(`/api/crud/user/${searchId}`)
            if (!res.ok) throw new Error('Failed to search user')
            const data = await res.json()
            setSearchedUser(data)
        } catch (error) {
            console.log(error)
            alert('Error searching user')
        }
    }   

    const handleEdit = (user: User) => {
        setEditId(user.id)
        setName(user.name)
        setEmail(user.email)
    }

    return (
        <div className="p-10 max-w-2xl ma-auto">
            <h1 className="text-2xl font-bold mb-6">User CRUD Example </h1>
            <div className="bg-gray-100 p-6 rounded-lg mb-8 shadow-sm">
                <h2 className="text-lg font-semibold mb-4">
                    {editId ? 'Edit User' : 'Create User'}
                </h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Name
                        </label>
                        <input 
                            type="text"
                            value={name}
                            onChange={e => setName(e.target.value)}
                            className="w-full px-4 py-2 bg-white border border-gray-300"
                            required
                            placeholder="Enter Name" 
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Email
                        </label>
                        <input 
                            type="text"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            className="w-full px-4 py-2 bg-white border border-gray-300"
                            required
                            placeholder="Enter Email" 
                        />
                    </div>
                    <div className="flex gap-4">
                        <button
                            type="submit"
                            className="bg-blue-500 text-white px-4 py-2 rounded"
                        >
                            {editId ? 'Update User' : 'Create User'}
                        </button>
                        {editId && (
                            <button 
                                type="submit"
                                className="bg-blue-500 text-white px-4 py-2 rounded"
                                onClick={() => {
                                    setEditId(null)
                                    setName('')
                                    setEmail('')
                                }}
                            >
                                Cancel
                            </button>
                        )}
                    </div>
                </form>
            </div>

            <div className="mb-8">
                <h2 className="text-lg font-semibold mb-4">All Users</h2>
                <div className="space-y-2">
                    {users.length === 0 && <p className="text-gray-500">No Users found.</p>}
                    {users.map(user => (
                        <div 
                            key={user.id}
                            className="flex justify-between items-center bg-white border p-3 rounded hover:shadow-sm transition-shadow"
                        >
                            <div>
                                <div className="font-bold text-gray-800">
                                    {user.name}
                                    <span
                                        className="text-blue-800 font-normal ms-2"
                                    >
                                        #{user.id}
                                    </span>
                                </div>
                                <div className="text-sm text-gray-600">{user.email}</div>
                                <div>ระดับ : {user.userGroup?.name}</div>
                            </div>
                            <div>
                                <button
                                    onClick={() => handleEdit(user)}
                                    className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded text-sm transition-conlor"
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(user.id)}
                                    className="bg-red-500 hoverLbg-red-600 text-white px-3 py-1 rounded text-sm ms-2 transition-colors"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            {/* search box */}
            <div className="border-t pt-6">
                <h2 className="text-lg font-semibold"></h2>
                <div className="flex gap-2 mb-4">
                    <input 
                        className="border p-2 rounded w-40"
                        placeholder="Enter user ID"
                        defaultValue={searchId}
                        onChange={(e) => setSearchId(e.target.value)}
                    />
                    <button
                        onClick={handleSearch}
                        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded transition-colors"
                    >
                        Search
                    </button>
                </div>
                {searchedUser && (
                    <div className="bg-green-50 border border-green-200 p-2 rounded text-green-900">
                        <p><strong>ID</strong>{searchedUser.id}</p>
                        <p><strong>Name</strong>{searchedUser.name}</p>
                        <p><strong>Email</strong>{searchedUser.email}</p>
                    </div>
                )}
            </div>
        </div>
    )
}