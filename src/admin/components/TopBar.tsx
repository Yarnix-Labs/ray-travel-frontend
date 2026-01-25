import { Bell, Moon, Sun, User, LogOut, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/admin/context/ThemeProvider";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAdminAuth } from "@/admin/context/AdminAuth";
import { Badge } from "@/components/ui/badge";

interface TopBarProps {
    pageTitle: string;
}

export function TopBar({ pageTitle }: TopBarProps) {
    const { theme, toggleTheme } = useTheme();
    const { logout } = useAdminAuth();

    return (
        <div className="flex items-center justify-between w-full px-1">
            <div>
                <h1 className="text-xl font-bold text-foreground tracking-tight">
                    {pageTitle}
                </h1>
            </div>
            
            <div className="flex items-center gap-2">
                {/* Notifications */}
                <div className="relative">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-10 w-10 rounded-xl text-muted-foreground hover:text-foreground hover:bg-accent transition-all duration-200 hover:scale-105"
                    >
                        <Bell className="h-5 w-5" />
                        <span className="sr-only">Notifications</span>
                    </Button>
                    <Badge 
                        className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-gradient-to-r from-blue-500 to-blue-600 border-2 border-background text-[10px] font-bold shadow-lg"
                    >
                        3
                    </Badge>
                </div>

                {/* Theme Toggle */}
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={toggleTheme}
                    className="h-10 w-10 rounded-xl text-muted-foreground hover:text-foreground hover:bg-accent transition-all duration-200 hover:scale-105 hover:rotate-12"
                >
                    {theme === "light" ? (
                        <Moon className="h-5 w-5" />
                    ) : (
                        <Sun className="h-5 w-5" />
                    )}
                    <span className="sr-only">Toggle theme</span>
                </Button>

                {/* Divider */}
                <div className="h-8 w-px bg-border/50 mx-1" />

                {/* Profile Dropdown */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button
                            variant="ghost"
                            className="relative h-10 gap-3 pl-2 pr-3 rounded-xl hover:bg-accent transition-all duration-200 hover:shadow-md group"
                        >
                            <Avatar className="h-8 w-8 ring-2 ring-blue-500/20 group-hover:ring-blue-500/40 transition-all duration-200">
                                <AvatarImage src="" alt="Admin" />
                                <AvatarFallback className="bg-gradient-to-br from-blue-500 to-blue-600 text-white text-sm font-bold shadow-inner">
                                    AD
                                </AvatarFallback>
                            </Avatar>
                            <div className="flex flex-col items-start">
                                <span className="text-sm font-semibold text-foreground">Admin</span>
                                <span className="text-xs text-muted-foreground">Rav Lanka Travels</span>
                            </div>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent 
                        className="w-64 rounded-xl shadow-xl border-2 p-2" 
                        align="end" 
                        forceMount
                    >
                        <DropdownMenuLabel className="font-normal px-3 py-2">
                            <div className="flex items-center gap-3">
                                <Avatar className="h-12 w-12 ring-2 ring-blue-500/30">
                                    <AvatarImage src="" alt="Admin" />
                                    <AvatarFallback className="bg-gradient-to-br from-blue-500 to-blue-600 text-white text-base font-bold">
                                        AD
                                    </AvatarFallback>
                                </Avatar>
                                <div className="flex flex-col space-y-1">
                                    <p className="text-sm font-bold leading-none">Admin User</p>
                                    <p className="text-xs leading-none text-muted-foreground font-medium">
                                        admin@ravlankatravels.com
                                    </p>
                                </div>
                            </div>
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator className="my-2" />
                        <DropdownMenuItem className="rounded-lg py-2.5 px-3 cursor-pointer transition-colors">
                            <User className="mr-3 h-4 w-4 text-blue-500" />
                            <span className="font-medium">My Profile</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem className="rounded-lg py-2.5 px-3 cursor-pointer transition-colors">
                            <Settings className="mr-3 h-4 w-4 text-blue-500" />
                            <span className="font-medium">Settings</span>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator className="my-2" />
                        <DropdownMenuItem 
                            onClick={logout} 
                            className="rounded-lg py-2.5 px-3 cursor-pointer text-red-600 focus:text-red-600 focus:bg-red-50 dark:focus:bg-red-950/20 transition-colors font-medium"
                        >
                            <LogOut className="mr-3 h-4 w-4" />
                            <span>Log out</span>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </div>
    );
}