"use client";

import { Button } from "@/components/ui/button";
import { Briefcase, ChevronDown, LayoutGrid } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "@/lib/auth/auth-client";
import SignOutButton from "./singout-btn";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "./avatar";
import { cn } from "@/lib/utils";

function getInitials(name?: string | null, email?: string | null) {
    const fromName = name
        ?.trim()
        .split(/\s+/)
        .map((part) => part[0])
        .join("")
        .slice(0, 2);
    return (fromName || email?.[0] || "?").toUpperCase();
}

export default function NavBar() {
    const { data: session } = useSession();
    const pathname = usePathname();
    const user = session?.user;
    const initials = getInitials(user?.name, user?.email);
    const onDashboard = pathname.startsWith("/dashboard");

    return (
        // keep h-16 + border-b: the dashboard height is calculated from it
        <nav className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur-md supports-[backdrop-filter]:bg-white/70">
            <div className="flex h-16 w-full items-center justify-between gap-5 px-4 md:px-6">
                {/* brand */}
                <Link
                    href={user ? "/dashboard" : "/"}
                    className="group flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                    <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm transition-transform group-hover:scale-105">
                        <Briefcase className="size-4.5" />
                    </span>
                    <span className="text-lg font-semibold tracking-tight text-slate-900 md:text-xl">
                        Job<span className="text-primary">Tracker</span>
                    </span>
                </Link>

                {user ? (
                    <div className="flex items-center gap-2 md:gap-3">
                        <Link
                            href="/dashboard"
                            aria-current={onDashboard ? "page" : undefined}
                            className={cn(
                                "inline-flex h-9 items-center gap-2 rounded-full px-3.5 text-sm font-medium transition-colors",
                                onDashboard
                                    ? "bg-primary/10 text-primary"
                                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
                            )}
                        >
                            <LayoutGrid className="size-4" />
                            <span className="hidden sm:inline">Board</span>
                        </Link>

                        <span aria-hidden className="hidden h-6 w-px bg-slate-200 sm:block" />

                        <DropdownMenu modal={false}>
                            <DropdownMenuTrigger asChild>
                                <button
                                    type="button"
                                    aria-label="Account menu"
                                    className="flex items-center gap-2 rounded-full p-1 pr-2 outline-none transition-colors hover:bg-slate-100 focus-visible:ring-3 focus-visible:ring-ring/50 data-[state=open]:bg-slate-100"
                                >
                                    <Avatar className="size-8">
                                        <AvatarFallback className="bg-primary text-xs font-semibold text-primary-foreground">
                                            {initials}
                                        </AvatarFallback>
                                    </Avatar>
                                    <span className="hidden max-w-32 truncate text-sm font-medium text-slate-700 md:block">
                                        {user.name}
                                    </span>
                                    <ChevronDown className="size-4 text-slate-400" />
                                </button>
                            </DropdownMenuTrigger>

                            <DropdownMenuContent align="end" sideOffset={8} className="w-60 rounded-xl p-1.5">
                                <div className="flex items-center gap-3 px-2 py-2">
                                    <Avatar className="size-9">
                                        <AvatarFallback className="bg-primary text-xs font-semibold text-primary-foreground">
                                            {initials}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div className="min-w-0">
                                        <p className="truncate text-sm font-medium text-foreground">{user.name}</p>
                                        <p className="truncate text-xs text-muted-foreground">{user.email}</p>
                                    </div>
                                </div>
                                <DropdownMenuSeparator />
                                <SignOutButton />
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                ) : (
                    <div className="flex items-center gap-2">
                        <Button asChild variant="ghost" className="h-9 rounded-full px-4 text-slate-600 hover:text-slate-900">
                            <Link href="/sign-in">Log in</Link>
                        </Button>
                        <Button asChild className="h-9 rounded-full px-4 shadow-sm hover:bg-primary/90">
                            <Link href="/sign-up">Start for free</Link>
                        </Button>
                    </div>
                )}
            </div>
        </nav>
    );
}
