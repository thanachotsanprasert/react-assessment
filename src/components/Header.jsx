import { Link } from 'react-router-dom'

export default function Header() {
    return (
        <header className="w-full flex justify-end gap-6 px-10 py-6 border-b border-[var(--border)] bg-[var(--bg-card)]">
            <Link
                to="/"
                className="font-bold text-lg text-[var(--text-main)] hover:text-[var(--primary)] transition-colors"
            >
                Home
            </Link>
            <Link
                to="/owner"
                className="font-bold text-lg text-[var(--text-main)] hover:text-[var(--primary)] transition-colors"
            >
                Owner
            </Link>
        </header>
    )
}
