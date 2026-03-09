'use client'

import { useState } from "react"
import { loginAction, getProfileAction, logoutAction } from "@/app/actions/auth"
import type { ProfileResult } from "@/app/actions/auth.types"


export default function Signin() {
    const [profile, setProfile] = useState<ProfileResult>({ loggedIn: false })

    const Login = async () => {
        await loginAction("admin", "123456")
        const data = await getProfileAction()
        setProfile(data)
    }

    const Logout = async () => {
        await logoutAction()
        setProfile({ loggedIn: false })
    }

    return (
        <div className="p-6">
            <div className="flex gap-4">
                <button onClick={Login} className="bg-green-500 text-white px-4 py-2 rounded">
                Login
                </button>
                <button onClick={Logout} className="bg-red-500 text-white px-4 py-2 rounded">
                Logout
                </button>
            </div>

            {profile.loggedIn && <p>Logged in as {profile.user.username}</p>}

            <pre className="mt-4 bg-gray-300 p-4 text-xl rounded-xl">
                {JSON.stringify(profile, null, 2)}
            </pre>
        </div>
    )
}