"use client";

import { signOut } from "@/lib/auth/auth-client";
import { DropdownMenuItem } from "../ui/dropdown-menu";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

export default function SignOutButton() {
    const router = useRouter();

    return (
        <DropdownMenuItem
            variant="destructive"
            className="group/item gap-2.5 rounded-lg px-2 py-1.5"
            onSelect={async () => {
                const result = await signOut();
                if (result.data) {
                    router.replace("/sign-in");
                } else {
                    alert("Error signing out");
                }
            }}
        >
            <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-red-50 transition-colors group-focus/item:bg-white">
                <LogOut />
            </span>
            <span className="font-medium">Sign out</span>
        </DropdownMenuItem>
    );
}
