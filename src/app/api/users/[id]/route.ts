import { NextResponse } from "next/server"

let users = [
    {id: 1, name: "John Doe"},
    {id: 2, name: "Harry Potter"},
    {id: 3, name: "Hermione Granger"},
]

// GET /api/users/[id]
export async function GET(
    req: Request,
    { params }: { params: Promise<{ id: string}> }
) {
    const { id } = await params

    const user = users.find((u) => u.id === parseInt(id))

    return NextResponse.json(user)
}

// PUT /api/users/[id]
export async function PUT(
    req: Request,
    { params }: { params: Promise<{ id: string}> }
) {
    const { id } = await params
    const body = await req.json()
    const index = users.findIndex((u) => u.id === parseInt(id))

    if (index === -1) return NextResponse.json({}, { status: 404 })

    users[index].name = body.name

    return NextResponse.json(users[index])
}

// DELETE /api/users/[id]
export async function DELETE(
    req: Request,
    { params }: { params: Promise<{ id: string}> }
) {
    const { id } = await params
    
    users = users.filter((u) => u.id !== parseInt(id))

    return NextResponse.json({ success: true })
}