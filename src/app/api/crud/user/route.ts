//route.ts
//Get /api/crud/user
//POST /api/crud/user

import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"
import { z } from "zod"

const userSchema = z.object({
    name: z.string().trim(),
    email: z.string().trim()
})

export async function GET() {
    const users = await prisma.user.findMany({
        select: {
            id: true,
            name: true,
            email: true,
            userGroup: true
        }
    })
    return NextResponse.json(users)
}

export async function POST(req: Request) {
    try{
        const body = await req.json()
        const newUser = userSchema.parse(body)
        await prisma.user.create({
            data: newUser
        })
        return NextResponse.json({ success: true })
    } catch (error) {
        return NextResponse.json(
            { error: "Error creating user"  + error },
            { status: 500 }
        )
    }
}

