import Link from "next/link"

export default function Navbar() {
    return (
        <nav className="flex gap-4 p-4 bg-slate-500 m-4 rounded-2xl text-gray-100">
            <Link href="/module1/hello" className="font-bold text-lg">
                Hello
            </Link>
            <Link href="/module1/home" className="font-bold text-lg">
                Home
            </Link>
            <Link href="/module1/product" className="font-bold text-lg">
                Product
            </Link>
        </nav>
    )
}