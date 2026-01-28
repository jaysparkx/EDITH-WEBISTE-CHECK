'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { TrendingUp, ShoppingCart, Activity, Receipt, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
    { name: 'EXPLORER', href: '/explorer', icon: TrendingUp },
    { name: 'MARKETPLACE', href: '/marketplace', icon: ShoppingCart },
    { name: 'ASSET MONITORING', href: '/monitoring', icon: Activity },
    { name: 'TRANSACTIONS', href: '/transactions', icon: Receipt },
];

export function Sidebar() {
    const pathname = usePathname();
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <aside
            className={cn(
                "bg-sidebar flex flex-col h-full border-r border-[#3a3228] transition-all duration-300 ease-in-out",
                isExpanded ? "w-56" : "w-16"
            )}
            onMouseEnter={() => setIsExpanded(true)}
            onMouseLeave={() => setIsExpanded(false)}
        >
            {/* Logo */}
            <div className="h-14 flex items-center px-3 border-b border-[#3a3228]">
                <div className="flex items-center gap-2 overflow-hidden">
                    <div className="w-6 h-6 bg-white rounded-sm flex-shrink-0" />
                    <span
                        className={cn(
                            "font-bold text-sm tracking-tight text-sidebar-text whitespace-nowrap transition-opacity duration-300",
                            isExpanded ? "opacity-100" : "opacity-0"
                        )}
                    >
                        USD.AI
                    </span>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 py-4 px-2 space-y-0.5">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-3 py-2.5 rounded text-xs font-medium transition-all duration-200 ease-in-out group",
                                isActive
                                    ? "bg-white/10 text-[#a89f94]"
                                    : "text-[#a89f94] hover:bg-white/10 hover:translate-x-1"
                            )}
                        >
                            <item.icon className={cn(
                                "w-4 h-4 flex-shrink-0 transition-transform duration-200",
                                !isActive && "group-hover:scale-110"
                            )} />
                            <span
                                className={cn(
                                    "whitespace-nowrap transition-opacity duration-300",
                                    isExpanded ? "opacity-100" : "opacity-0 w-0"
                                )}
                            >
                                {item.name}
                            </span>
                        </Link>
                    );
                })}
            </nav>

            {/* Settings */}
            <div className="p-2 border-t border-[#3a3228]">
                <div className="flex items-center gap-3 px-3 py-2.5 text-xs text-[#a89f94] hover:bg-white/10 hover:translate-x-1 cursor-pointer rounded transition-all duration-200 ease-in-out">
                    <Settings className="w-4 h-4 flex-shrink-0 transition-transform duration-200 hover:rotate-45" />
                    <span
                        className={cn(
                            "font-medium whitespace-nowrap transition-opacity duration-300",
                            isExpanded ? "opacity-100" : "opacity-0 w-0"
                        )}
                    >
                        SETTINGS
                    </span>
                </div>
            </div>
        </aside>
    );
}
