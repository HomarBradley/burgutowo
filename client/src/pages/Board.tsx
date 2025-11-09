import { Link } from "wouter";
import { trpc } from "@/lib/trpc";

export default function Board() {
  const { data: members, isLoading } = trpc.boardMembers.list.useQuery();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 w-full z-50 bg-background/70 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 sm:px-16 py-4 flex justify-between items-center">
          <Link href="/">
            <img src="/burgutowo.png" alt="Burgutowo" className="h-10 sm:h-12 cursor-pointer" />
          </Link>
          <nav className="flex gap-6 sm:gap-9">
            <Link href="/">
              <a className="text-muted-foreground hover:text-accent-foreground transition-colors font-medium">
                Strona główna
              </a>
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="container max-w-6xl mx-auto px-4 pt-32 pb-20">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold gradient-text mb-4">
            Zarząd Burgutowa
          </h1>
          <p className="text-muted-foreground text-lg">
            Poznaj nasz zespół zarządzający społecznością
          </p>
        </div>

        {isLoading ? (
          <div className="text-center text-muted-foreground">Ładowanie...</div>
        ) : members && members.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {members.map((member) => (
              <div
                key={member.id}
                className="glass rounded-2xl p-6 text-center hover:shadow-lg hover:shadow-purple-500/20 transition-all hover:-translate-y-1"
              >
                <img
                  src={`/${member.avatarFilename}`}
                  alt={member.name}
                  className="w-32 h-32 rounded-full mx-auto mb-4 border-2"
                  style={{ borderColor: `#${member.roleColor}` }}
                />
                <h3 className="text-xl font-bold mb-2">{member.name}</h3>
                <p
                  className="text-sm font-semibold"
                  style={{ color: `#${member.roleColor}` }}
                >
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center text-muted-foreground">
            Brak członków zarządu do wyświetlenia.
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="py-10 text-center text-sm text-muted-foreground border-t border-border bg-background/50 backdrop-blur-sm">
        © 2025 Burgutowo — Społeczność Majestic RP • Współpraca z LND
      </footer>
    </div>
  );
}
