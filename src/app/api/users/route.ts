import { NextResponse } from "next/server"

const users = [
    {id: 1, name: "John Doe"},
    {id: 2, name: "Harry Potter"},
    {id: 3, name: "Hermione Granger"},
]

export async function GET() {
    return NextResponse.json(users)
}

export async function POST(req: Request) {
    const body = await req.json()

    const newUser = { 
        id: Date.now(),
        name: body.name
    }

    users.push(newUser)

    return NextResponse.json(newUser)
}