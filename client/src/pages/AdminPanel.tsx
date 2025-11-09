import { useState, useEffect, lazy, Suspense } from "react";
import { useLocation, Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { LogOut, Send } from "lucide-react";

interface BoardMember {
  id: number;
  name: string;
  role: string;
  roleColor: string;
  avatarFilename: string;
}

export default function AdminPanel() {
  const [, setLocation] = useLocation();
  const [member, setMember] = useState<BoardMember | null>(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [excerpt, setExcerpt] = useState("");

  const utils = trpc.useUtils();

  useEffect(() => {
    const storedMember = sessionStorage.getItem("boardMember");
    if (!storedMember) {
      setLocation("/admin/login");
      return;
    }
    setMember(JSON.parse(storedMember));
  }, [setLocation]);

  const createArticleMutation = trpc.articles.create.useMutation({
    onSuccess: () => {
      toast.success("Artykuł został opublikowany!");
      setTitle("");
      setContent("");
      setExcerpt("");
      utils.articles.list.invalidate();
    },
    onError: (error) => {
      toast.error(error.message || "Nie udało się opublikować artykułu");
    },
  });

  const handleLogout = () => {
    sessionStorage.removeItem("boardMember");
    setLocation("/admin/login");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!member) {
      toast.error("Błąd sesji. Zaloguj się ponownie.");
      return;
    }

    if (!title.trim() || !content.trim()) {
      toast.error("Tytuł i treść są wymagane");
      return;
    }

    createArticleMutation.mutate({
      title: title.trim(),
      content: content,
      excerpt: excerpt.trim() || undefined,
      authorId: member.id,
      authorName: member.name,
      authorRole: member.role,
      authorRoleColor: member.roleColor,
      authorAvatar: member.avatarFilename,
    });
  };

  if (!member) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-muted-foreground">Ładowanie...</div>
      </div>
    );
  }

  const modules = {
    toolbar: [
      [{ header: [1, 2, 3, 4, 5, 6, false] }],
      [{ font: [] }],
      [{ size: [] }],
      ["bold", "italic", "underline", "strike", "blockquote"],
      [{ list: "ordered" }, { list: "bullet" }, { indent: "-1" }, { indent: "+1" }],
      ["link", "image", "video"],
      [{ color: [] }, { background: [] }],
      [{ align: [] }],
      ["clean"],
    ],
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 w-full z-50 bg-background/70 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 sm:px-16 py-4 flex justify-between items-center">
          <Link href="/">
            <img src="/burgutowo.png" alt="Burgutowo" className="h-10 sm:h-12 cursor-pointer" />
          </Link>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <img 
                src={`/${member.avatarFilename}`} 
                alt={member.name}
                className="w-10 h-10 rounded-full"
              />
              <div className="text-right hidden sm:block">
                <div className="text-sm font-semibold">{member.name}</div>
                <div className="text-xs" style={{ color: `#${member.roleColor}` }}>
                  {member.role}
                </div>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container max-w-5xl mx-auto px-4 pt-32 pb-20">
        <div className="glass rounded-3xl p-8 sm:p-12">
          <h1 className="text-3xl sm:text-4xl font-bold gradient-text mb-2">
            Utwórz nowy artykuł
          </h1>
          <p className="text-muted-foreground mb-8">
            Wypełnij poniższy formularz, aby opublikować artykuł w sekcji The Hardest News
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Tytuł artykułu *</Label>
              <Input
                id="title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Wprowadź tytuł artykułu"
                required
                className="bg-background/50"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="excerpt">Krótki opis (opcjonalnie)</Label>
              <Textarea
                id="excerpt"
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                placeholder="Krótki opis artykułu wyświetlany na liście"
                rows={3}
                className="bg-background/50"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="content">Treść artykułu *</Label>
              <Textarea
                id="content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Napisz treść artykułu..."
                rows={15}
                className="bg-background/50 font-mono text-sm"
              />
              <p className="text-xs text-muted-foreground">Obsługiwane: tekst zwykły, HTML, markdown</p>
            </div>

            <div className="flex gap-4">
              <Button
                type="submit"
                className="bg-gradient-to-r from-[#5b5bff] to-[#9f53ff] hover:shadow-lg hover:shadow-purple-500/30"
                disabled={createArticleMutation.isPending}
              >
                <Send className="mr-2 h-4 w-4" />
                {createArticleMutation.isPending ? "Publikowanie..." : "Opublikuj artykuł"}
              </Button>
              <Link href="/">
                <Button variant="outline" type="button">
                  Anuluj
                </Button>
              </Link>
            </div>
          </form>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-10 text-center text-sm text-muted-foreground border-t border-border bg-background/50 backdrop-blur-sm">
        © 2025 Burgutowo — Społeczność Majestic RP • Współpraca z LND
      </footer>
    </div>
  );
}
