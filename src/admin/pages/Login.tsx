import { useState } from "react";
import { useAdminAuth } from "@/admin/context/AdminAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Lock, User, KeyRound } from "lucide-react";

const AdminLogin = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const { login } = useAdminAuth();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await login(email, password);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden" style={{ backgroundColor: '#2f3541' }}>
            {/* Animated background elements */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full opacity-10" style={{ backgroundColor: '#209aa0' }}></div>
                <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full opacity-10" style={{ backgroundColor: '#209aa0' }}></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full opacity-5" style={{ backgroundColor: '#209aa0' }}></div>
            </div>

            <Card className="w-full max-w-md shadow-2xl border-0 relative z-10 bg-white dark:bg-gray-800">
                <CardHeader className="text-center space-y-3 pb-6 pt-8">
                    <div className="mx-auto w-16 h-16 rounded-full flex items-center justify-center mb-2 shadow-lg" style={{ backgroundColor: '#209aa0' }}>
                        <Lock className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-3xl font-bold tracking-tight" style={{ color: '#2f3541' }}>
                        Admin Portal
                    </CardTitle>
                    <CardDescription className="text-base">
                        Enter your credentials to access the dashboard
                    </CardDescription>
                </CardHeader>
                <form onSubmit={handleSubmit}>
                    <CardContent className="space-y-5 px-8">
                        <div className="space-y-2">
                            <label className="text-sm font-medium" style={{ color: '#2f3541' }}>
                                Email
                            </label>
                            <div className="relative">
                                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <Input
                                    type="email"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="h-12 pl-11 border-2 focus:border-[#209aa0] focus:border-opacity-100 transition-all"
                                    style={{ 
                                        borderColor: '#e5e7eb'
                                    }}
                                    autoFocus
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium" style={{ color: '#2f3541' }}>
                                Password
                            </label>
                            <div className="relative">
                                <KeyRound className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <Input
                                    type="password"
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="h-12 pl-11 border-2 focus:border-[#209aa0] focus:border-opacity-100 transition-all"
                                    style={{ 
                                        borderColor: '#e5e7eb'
                                    }}
                                />
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter className="px-8 pb-8 pt-2">
                        <Button 
                            type="submit" 
                            disabled={loading}
                            className="w-full h-12 text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-[1.02] gap-2"
                            style={{ 
                                backgroundColor: '#209aa0',
                                color: 'white'
                            }}
                        >
                            {loading ? (
                                <div className="h-4 w-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                            ) : null}
                            Sign In
                        </Button>
                    </CardFooter>
                </form>
                <div className="px-8 pb-6 pt-2">
                    <div className="p-4 rounded-lg" style={{ backgroundColor: '#f3f4f6' }}>
                        <p className="text-sm text-center font-medium mb-2" style={{ color: '#2f3541' }}>
                            Demo Credentials
                        </p>
                        <div className="space-y-1 text-xs text-center text-gray-600">
                            <p><span className="font-semibold">Username:</span> admin</p>
                            <p><span className="font-semibold">Password:</span> admin123</p>
                        </div>
                    </div>
                </div>
            </Card>
        </div>
    );
};

export default AdminLogin;