'use client'

import { useEffect } from "react";

export default function UseEffect() {
    useEffect(() => {
        console.log('useEffect');
    }, [])

    return (
        <div>UseEffect</div>
    )
}