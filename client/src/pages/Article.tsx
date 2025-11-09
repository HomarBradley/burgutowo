import { useRoute, Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function Article() {
  const [, params] = useRoute("/article/:id");
  const articleId = params?.id ? parseInt(params.id) : 0;
  
  const { data: article, isLoading, error } = trpc.articles.getById.useQuery({ id: articleId });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-muted-foreground">Ładowanie artykułu...</div>
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Artykuł nie został znaleziony</h1>
          <Link href="/">
            <Button>Powrót do strony głównej</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 w-full z-50 bg-background/70 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 sm:px-16 py-4 flex justify-between items-center">
          <Link href="/">
            <img src="/burgutowo.png" alt="Burgutowo" className="h-10 sm:h-12 cursor-pointer" />
          </Link>
          <Link href="/">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Powrót
            </Button>
          </Link>
        </div>
      </header>

      {/* Article Content */}
      <main className="container max-w-4xl mx-auto px-4 pt-32 pb-20">
        <article className="glass rounded-3xl p-8 sm:p-12">
          <h1 className="text-4xl sm:text-5xl font-bold gradient-text mb-6">
            {article.title}
          </h1>
          
          {/* Author Info */}
          <div className="flex items-center gap-4 mb-8 pb-6 border-b border-border">
            <img 
              src={`/${article.authorAvatar}`} 
              alt={article.authorName}
              className="w-16 h-16 rounded-full"
            />
            <div>
              <div className="text-lg font-semibold">{article.authorName}</div>
              <div className="text-sm font-medium" style={{ color: `#${article.authorRoleColor}` }}>
                {article.authorRole}
              </div>
              <div className="text-xs text-muted-foreground mt-1">
                {new Date(article.createdAt).toLocaleDateString('pl-PL', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </div>
            </div>
          </div>

          {/* Article Content */}
          <div 
            className="prose prose-invert max-w-none"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />
        </article>
      </main>

      {/* Footer */}
      <footer className="py-10 text-center text-sm text-muted-foreground border-t border-border bg-background/50 backdrop-blur-sm">
        © 2025 Burgutowo — Społeczność Majestic RP • Współpraca z LND
      </footer>
    </div>
  );
}
