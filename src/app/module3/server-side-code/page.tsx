export default function ServerSideCode() {
    const customer = [
        {id: 1, name: "John Doe"},
        {id: 2, name: "Harry Potter"},
        {id: 3, name: "Hermione Granger"},
    ]

    return (
        <>
            <h1>Server Side Code</h1>
            <ul>
                {customer.map((customer) => (
                    <li key={customer.id}>{customer.name}</li>
                ))}
            </ul>
        </>
    )
}