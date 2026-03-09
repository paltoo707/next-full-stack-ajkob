'use client'

import { useState } from "react"

export default function ClientSideCode() {
    const [customers, setCustomers] = useState([
        {id: 1, name: "John Doe"},
        {id: 2, name: "Harry Potter"},
        {id: 3, name: "Hermione Granger"},
    ])

    return (
        <>
            <h1>Client Side Code</h1>
            <ul>
                {customers.map((customer) => (
                    <li key={customer.id}>{customer.name}</li>
                ))}
            </ul>
        </>
    )
}