"use client";

import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { type User } from "@supabase/supabase-js";

interface HeaderProps {
    user: User;
}

export default function Header({ user }: HeaderProps) {
    const router = useRouter();
    const supabase = createClient();

    const handleSignOut = async () => {
        await supabase.auth.signOut();
        router.push("/login");
        router.refresh();
    };

    const avatarUrl = user.user_metadata?.avatar_url;
    const name = user.user_metadata?.full_name || user.email;

    return (
        <header className="w-full border-b border-white/10 bg-white/5 backdrop-blur-xl sticky top-0 z-50">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center shadow-md shadow-violet-500/20">
                        <svg
                            className="w-5 h-5 text-white"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                            />
                        </svg>
                    </div>
                    <h1 className="text-xl font-bold text-white tracking-tight">
                        Smart Bookmark
                    </h1>
                </div>

                {/* User Info & Sign Out */}
                <div className="flex items-center gap-4">
                    <div className="hidden sm:flex items-center gap-3">
                        {avatarUrl && (
                            <img
                                src={avatarUrl}
                                alt="Avatar"
                                className="w-8 h-8 rounded-full border border-white/20"
                                referrerPolicy="no-referrer"
                            />
                        )}
                        <span className="text-sm text-gray-300 max-w-[200px] truncate">
                            {name}
                        </span>
                    </div>
                    <button
                        onClick={handleSignOut}
                        className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-all duration-200 hover:border-white/20"
                    >
                        Sign out
                    </button>
                </div>
            </div>
        </header>
    );
}
