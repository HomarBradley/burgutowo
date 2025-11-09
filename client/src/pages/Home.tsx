import { Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";

export default function Home() {
  const { data: articles, isLoading } = trpc.articles.list.useQuery();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 w-full z-50 bg-background/70 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 sm:px-16 py-4 flex justify-between items-center">
          <img src="/burgutowo.png" alt="Burgutowo" className="h-10 sm:h-12" />
          <nav className="flex gap-6 sm:gap-9">
            <a href="#burgutowo" className="text-muted-foreground hover:text-accent-foreground transition-colors font-medium">
              Burgutowo
            </a>
            <a href="#lnd" className="text-muted-foreground hover:text-accent-foreground transition-colors font-medium">
              Legends Never Die
            </a>
            <a href="#news" className="text-muted-foreground hover:text-accent-foreground transition-colors font-medium">
              The Hardest News
            </a>
            <Link href="/board" className="text-muted-foreground hover:text-accent-foreground transition-colors font-medium">
              Zarząd
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-4 pt-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(91,91,255,0.1),transparent_60%),radial-gradient(circle_at_80%_80%,rgba(159,83,255,0.1),transparent_60%)]" />
        <div className="relative z-10">
          <h1 className="text-5xl sm:text-6xl font-bold gradient-text mb-4">
            Burgutowo
          </h1>
          <p className="text-muted-foreground text-lg sm:text-xl max-w-2xl mb-10">
            Społeczność Majestic RP — połączenie pasji, wspólnych historii i legendy.
          </p>
          <a href="https://discord.gg/yourserverlink" target="_blank" rel="noopener noreferrer">
            <Button size="lg" className="bg-gradient-to-r from-[#5b5bff] to-[#9f53ff] hover:shadow-lg hover:shadow-purple-500/30 transition-all">
              Dołącz na Discord
            </Button>
          </a>
        </div>
      </section>

      {/* Burgutowo Section */}
      <section id="burgutowo" className="min-h-screen flex flex-col justify-center items-center text-center px-4 py-20">
        <div className="glass rounded-3xl p-8 sm:p-12 max-w-3xl shadow-lg shadow-purple-500/10">
          <img src="/burgutowo.png" alt="Logo Burgutowo" className="max-w-[180px] rounded-xl mx-auto mb-6" />
          <h2 className="text-3xl sm:text-4xl font-bold gradient-text mb-4">
            Burgutowo
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Burgutowo to społeczność, która powstała z miłości do roleplay'u i dobrego klimatu.
            Nasz serwer to miejsce, gdzie możesz grać, tworzyć historie i poznawać ludzi, którzy żyją tym samym światem.
            Stawiamy na szacunek, zabawę i wspólną pasję do Majestic RP.
          </p>
        </div>
      </section>

      {/* Legends Never Die Section */}
      <section id="lnd" className="min-h-screen flex flex-col justify-center items-center text-center px-4 py-20">
        <div className="glass rounded-3xl p-8 sm:p-12 max-w-3xl shadow-lg shadow-purple-500/10">
          <img src="/lnd.png" alt="Logo Legends Never Die" className="max-w-[180px] rounded-xl mx-auto mb-6" />
          <h2 className="text-3xl sm:text-4xl font-bold gradient-text mb-4">
            Legends Never Die
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Legends Never Die to rodzina, z którą współpracujemy od samego początku.
            Wspólne akcje, eventy i nieśmiertelny duch legendy — to właśnie LND.
            Razem tworzymy coś więcej niż serwer. Tworzymy historię Majestic RP.
          </p>
        </div>
      </section>

      {/* The Hardest News Section */}
      <section id="news" className="min-h-screen flex flex-col justify-center items-center px-4 py-20">
        <h2 className="text-3xl sm:text-4xl font-bold gradient-text mb-8 text-center">
          The Hardest News
        </h2>
        
        {isLoading ? (
          <div className="text-muted-foreground">Ładowanie artykułów...</div>
        ) : articles && articles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl w-full">
            {articles.map((article) => (
              <Link key={article.id} href={`/article/${article.id}`}>
                <div className="glass rounded-2xl p-6 hover:shadow-lg hover:shadow-purple-500/20 transition-all hover:-translate-y-1 cursor-pointer">
                  <h3 className="text-xl font-semibold gradient-text mb-3">
                    {article.title}
                  </h3>
                  <p className="text-muted-foreground text-sm line-clamp-3 mb-4">
                    {article.excerpt || article.content.substring(0, 150) + '...'}
                  </p>
                  <div className="flex items-center gap-3 mt-4 pt-4 border-t border-border">
                    <img 
                      src={`/${article.authorAvatar}`} 
                      alt={article.authorName}
                      className="w-10 h-10 rounded-full"
                    />
                    <div className="text-left">
                      <div className="text-sm font-medium">{article.authorName}</div>
                      <div className="text-xs" style={{ color: `#${article.authorRoleColor}` }}>
                        {article.authorRole}
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="glass rounded-2xl p-8 max-w-2xl text-center">
            <p className="text-muted-foreground mb-4">Brak artykułów do wyświetlenia.</p>
            <p className="text-sm text-muted-foreground">
              Członkowie zarządu mogą dodawać artykuły po zalogowaniu.
            </p>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="py-10 text-center text-sm text-muted-foreground border-t border-border bg-background/50 backdrop-blur-sm">
        © 2025 Burgutowo
      </footer>
    </div>
  );
}
