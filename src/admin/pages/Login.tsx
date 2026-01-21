import { useState } from "react";
import { useAdminAuth } from "@/admin/context/AdminAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Lock } from "lucide-react";

const AdminLogin = () => {
    const [password, setPassword] = useState("");
    const { login } = useAdminAuth();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        login(password);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 px-4">
            <Card className="w-full max-w-md shadow-lg border-0 ring-1 ring-gray-200 dark:ring-gray-800">
                <CardHeader className="text-center space-y-2 pb-6">
                    <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-2">
                        <Lock className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-2xl font-bold tracking-tight">Admin Access</CardTitle>
                    <CardDescription>
                        Enter your credentials to access the dashboard
                    </CardDescription>
                </CardHeader>
                <form onSubmit={handleSubmit}>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Input
                                type="password"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="h-11"
                                autoFocus
                            />
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button type="submit" className="w-full h-11 text-base font-medium">
                            Sign In
                        </Button>
                    </CardFooter>
                </form>
                <div className="px-6 pb-6 text-center text-xs text-muted-foreground">
                    <p>Demo Password: <strong>admin123</strong></p>
                </div>
            </Card>
        </div>
    );
};

export default AdminLogin;
