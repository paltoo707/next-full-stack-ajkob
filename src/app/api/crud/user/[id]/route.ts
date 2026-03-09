// route.ts
// GET /api/crud/user/[id]
// PUT /api/crud/user/[id]
// DELETE /api/crud/user/[id]

import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function GET(
    req: Request,
    { params }: { params: Promise<{ id: string}> }
) {
    const { id } = await params
    const user = await prisma.user.findUnique({
        where: {id: parseInt(id)}
    })
    return NextResponse.json(user)
}

export async function PUT(
    req: Request,
    { params }: { params: Promise<{ id: string}> }
) {
    const body = await req.json()
    const { id } = await params
    const user = await prisma.user.update({
        where: { id: parseInt(id) },
        data: body
    })
    return NextResponse.json(user)
}

export async function DELETE(
    req: Request,
    { params }: { params: Promise<{ id: string}> }
) {
    const { id } = await params
    await prisma.user.delete({
        where: { id: parseInt(id) }
    })
    return NextResponse.json({ success: true })
}