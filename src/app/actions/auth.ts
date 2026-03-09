'use server'

import { cookies } from 'next/headers'
import { signToken, verifyToken } from '@/lib/auth'
import type { ProfileResult, DecodedUser } from "./auth.types"

export async function loginAction(username: string, password: string) {
    if (username !== 'admin' || password !== '123456') {
        return { success: false, message: 'Invalid username or password' }
    }

    const token = signToken({ username })
    const cookieStore = await cookies()

    cookieStore.set('token', token, {
        httpOnly: true,
        path: '/',
        secure: true,
        maxAge: 60 * 60 * 24
    })

    return { success: true }
}


export async function getProfileAction(): Promise<ProfileResult> {
    const cookieStore = await cookies()
    const token = cookieStore.get("token")?.value
    if (!token) return { loggedIn: false }

    const decoded = verifyToken(token)
    if (!decoded || typeof decoded === "string") return { loggedIn: false }

    const payload = decoded as Record<string, unknown>

    const username = typeof payload.username === "string" ? payload.username : ""
    if (!username) return { loggedIn: false }

    const user: DecodedUser = {
        username,
        iat: typeof payload.iat === "number" ? payload.iat : undefined,
        exp: typeof payload.exp === "number" ? payload.exp : undefined,
    }

    return { loggedIn: true, user }
}


export async function logoutAction() {
    const cookieStore = await cookies()
    cookieStore.delete('token')

    return { logout: true }
}