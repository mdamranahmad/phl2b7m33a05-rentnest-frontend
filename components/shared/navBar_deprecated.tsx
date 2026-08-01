"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    LayoutDashboard,
    LogOut,
    Settings,
    User,
    CreditCard,
    Menu,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
// import { logOut } from "@/service/logout";
import { toast } from "sonner";
import { NavBarProps } from "@/lib/types";
// import { NavBarProps } from "@/lib/types";

type NavLink = {
    label: string;
    href: string;
};

type UserMenuItem = {
    label: string;
    href?: string;
    icon: React.ComponentType<{ className?: string }>;
    action: string;
};

const navLinks: NavLink[] = [
    { label: "Home", href: "/" },
    { label: "Dashboard", href: "/dashboard" },
    { label: "About", href: "/about" },
    { label: "Pricing", href: "/payment" },
    { label: "Contact", href: "/contact" },
    { label: "News", href: "/news" },
    { label: "Premium", href: "/premium" },
];

const userMenuItems: UserMenuItem[] = [
    { label: "Profile", icon: User, action: "profile" },
    { label: "Dashboard", icon: LayoutDashboard, action: "dashboard" },
    { label: "Billing", icon: CreditCard, action: "billing" },
    { label: "Settings", icon: Settings, action: "settings" },
];

export function Navbar({ user }: NavBarProps) {
    const pathname = usePathname();
    const router = useRouter();

    const handleUserMenuAction = async (action: string) => {
        if (action === "dashboard") {
            if (user?.data?.profile?.role === "USER") {
                router.push("/dashboard");
            } else if (user?.data?.profile?.role === "ADMIN") {
                router.push("/admin-dashboard");
            } else if (user?.data?.profile?.role === "AUTHOR") {
                router.push("/author-dashboard");
            }
            return;
        }

        if (action === "logout") {
            // await logOut();
            toast.success("User Logged Out Successfully!");
            router.push("/login");
        }
    };

    return (
        <header className="sticky top-0 z-50 w-full border-b border-border bg-background">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-sm font-bold text-primary-foreground">
                        P
                    </span>
                    <span className="text-lg font-semibold tracking-tight text-foreground">
                        PrismaPress
                    </span>
                </Link>

                {/* Nav links */}
                <nav className="hidden items-center gap-1 md:flex">
                    {navLinks.map((link) => {
                        const isActive = pathname === link.href;
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={cn(
                                    "rounded-md px-3 py-2 text-sm font-medium transition-colors",
                                    isActive
                                        ? "bg-muted text-foreground"
                                        : "text-muted-foreground hover:bg-muted hover:text-foreground",
                                )}
                            >
                                {link.label}
                            </Link>
                        );
                    })}
                </nav>

                {/* Right side: user dropdown */}
                <div className="flex items-center gap-2">
                    {user.success ? (
                        <DropdownMenu>
                            <DropdownMenuTrigger
                                render={
                                    <Button
                                        variant="ghost"
                                        className="relative h-9 w-9 rounded-full p-0"
                                    >
                                        <Avatar className="h-9 w-9">
                                            <AvatarImage
                                                src="/diverse-avatars.png"
                                                alt="User avatar"
                                            />
                                            <AvatarFallback>
                                                {user.data?.profile.name.slice(
                                                    0,
                                                    2,
                                                )}
                                            </AvatarFallback>
                                        </Avatar>
                                        <span className="sr-only">
                                            Open user menu
                                        </span>
                                    </Button>
                                }
                            />
                            <DropdownMenuContent align="end" className="w-56">
                                <div className="flex flex-col gap-0.5 px-1.5 py-1">
                                    <span className="text-sm font-medium text-foreground">
                                        {user.data?.profile.name}
                                    </span>
                                    <span className="text-xs font-normal text-muted-foreground">
                                        {user.data?.profile.email}
                                    </span>
                                </div>
                                <DropdownMenuSeparator />
                                {userMenuItems.map((item) => {
                                    const Icon = item.icon;
                                    return (
                                        <DropdownMenuItem
                                            key={item.label}
                                            onClick={() =>
                                                handleUserMenuAction(
                                                    item.action,
                                                )
                                            }
                                        >
                                            <Icon className="mr-2 h-4 w-4" />
                                            {item.label}
                                        </DropdownMenuItem>
                                    );
                                })}
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                    variant="destructive"
                                    onClick={async () => {
                                        await handleUserMenuAction("logout");
                                    }}
                                >
                                    <LogOut className="mr-2 h-4 w-4" />
                                    Log out
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    ) : (
                        <Link href={"/login"}>
                            <Button
                                variant={"default"}
                                className="cursor-pointer"
                            >
                                Login
                            </Button>
                        </Link>
                    )}

                    {/* Mobile menu trigger for nav links */}
                    <DropdownMenu>
                        <DropdownMenuTrigger
                            render={
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="md:hidden"
                                >
                                    <Menu className="h-5 w-5" />
                                    <span className="sr-only">
                                        Open navigation menu
                                    </span>
                                </Button>
                            }
                        />
                        <DropdownMenuContent align="end" className="w-48">
                            {navLinks.map((link) => (
                                <DropdownMenuItem key={link.href}>
                                    <Link className="w-full" href={link.href}>
                                        {link.label}
                                    </Link>
                                </DropdownMenuItem>
                            ))}
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>
        </header>
    );
}
