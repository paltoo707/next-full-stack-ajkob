// proxy.ts

import { NextResponse } from "next/server"
import type { NextRequest, NextFetchEvent } from "next/server"

let count = 0

export function proxy(req: NextRequest, ev: NextFetchEvent) {
    count += 1

    if (count > 5) {
        // return new NextResponse(
        //     JSON.stringify({
        //         error: "Too many requests",
        //     }),
        //     {
        //         status: 429,
        //         headers: {
        //             "Content-Type": "application/json",
        //         },
        //     }
        // )
    }

    return NextResponse.next()
}

export const config = {
    matcher: ["/api/:path*"],
}