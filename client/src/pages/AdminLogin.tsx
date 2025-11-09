import { useState } from "react";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Link } from "wouter";

export default function AdminLogin() {
  const [, setLocation] = useLocation();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  
  const loginMutation = trpc.boardMembers.login.useMutation({
    onSuccess: (data) => {
      // Store member data in sessionStorage
      sessionStorage.setItem("boardMember", JSON.stringify(data.member));
      toast.success("Zalogowano pomyślnie!");
      setLocation("/admin/panel");
    },
    onError: (error) => {
      toast.error(error.message || "Nieprawidłowe dane logowania");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginMutation.mutate({ username, password });
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(91,91,255,0.1),transparent_60%),radial-gradient(circle_at_80%_80%,rgba(159,83,255,0.1),transparent_60%)]" />
      
      <div className="glass rounded-3xl p-8 sm:p-12 max-w-md w-full relative z-10">
        <div className="text-center mb-8">
          <Link href="/">
            <img src="/burgutowo.png" alt="Burgutowo" className="h-16 mx-auto mb-4 cursor-pointer" />
          </Link>
          <h1 className="text-3xl font-bold gradient-text mb-2">Panel Zarządu</h1>
          <p className="text-muted-foreground">Zaloguj się, aby zarządzać artykułami</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="username">Nazwa użytkownika</Label>
            <Input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Wprowadź nazwę użytkownika"
              required
              className="bg-background/50"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Hasło</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Wprowadź hasło"
              required
              className="bg-background/50"
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-[#5b5bff] to-[#9f53ff] hover:shadow-lg hover:shadow-purple-500/30"
            disabled={loginMutation.isPending}
          >
            {loginMutation.isPending ? "Logowanie..." : "Zaloguj się"}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <Link href="/">
            <Button variant="ghost" size="sm">
              Powrót do strony głównej
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
