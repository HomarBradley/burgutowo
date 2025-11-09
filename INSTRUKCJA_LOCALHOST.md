# Instrukcja uruchomienia strony Burgutowo na localhost

## Wymagania wstępne

Przed rozpoczęciem upewnij się, że masz zainstalowane:

1. **Node.js** (wersja 22 lub nowsza)
   - Pobierz z: https://nodejs.org/
   - Sprawdź instalację: `node --version`

2. **pnpm** (menedżer pakietów)
   - Zainstaluj globalnie: `npm install -g pnpm`
   - Sprawdź instalację: `pnpm --version`

## Krok po kroku - uruchomienie strony

### 1. Pobierz projekt

Jeśli masz plik ZIP z projektem:
- Rozpakuj go do wybranego folderu na swoim komputerze
- Otwórz terminal/wiersz poleceń w tym folderze

### 2. Zainstaluj zależności

W terminalu wpisz:

```bash
pnpm install
```

To polecenie pobierze wszystkie potrzebne biblioteki i narzędzia. Może to potrwać kilka minut.

### 3. Uruchom serwer deweloperski

Po zakończeniu instalacji wpisz:

```bash
pnpm dev
```

### 4. Otwórz stronę w przeglądarce

Po uruchomieniu serwera zobaczysz komunikat podobny do:

```
Server running on http://localhost:3000/
```

Otwórz przeglądarkę (Chrome, Firefox, Edge) i wpisz w pasku adresu:

```
http://localhost:3000
```

**Gotowe!** Strona Burgutowo powinna się załadować.

## Dostępne strony

Po uruchomieniu możesz odwiedzić:

- **Strona główna**: http://localhost:3000/
- **Zarząd Burgutowa**: http://localhost:3000/board
- **Strona Zeus**: http://localhost:3000/zeus
- **Panel logowania**: http://localhost:3000/admin/login

## Logowanie do panelu administracyjnego

Aby dodawać artykuły, zaloguj się jako członek zarządu:

- **Nazwa użytkownika**: Misia
- **Hasło**: 123

Po zalogowaniu zostaniesz przekierowany do panelu, gdzie możesz tworzyć nowe artykuły.

## Zatrzymanie serwera

Aby zatrzymać serwer deweloperski:
- Naciśnij `Ctrl + C` w terminalu
- Potwierdź zamknięcie (jeśli pojawi się pytanie)

## Ponowne uruchomienie

Aby ponownie uruchomić stronę:
1. Otwórz terminal w folderze projektu
2. Wpisz: `pnpm dev`
3. Otwórz http://localhost:3000 w przeglądarce

## Rozwiązywanie problemów

### Problem: "pnpm: command not found"
**Rozwiązanie**: Zainstaluj pnpm: `npm install -g pnpm`

### Problem: Port 3000 jest zajęty
**Rozwiązanie**: Zamknij inne aplikacje używające portu 3000 lub zmień port w pliku konfiguracyjnym

### Problem: Strona się nie ładuje
**Rozwiązanie**: 
1. Sprawdź czy serwer działa (w terminalu powinien być komunikat "Server running")
2. Sprawdź czy używasz poprawnego adresu: http://localhost:3000
3. Wyczyść cache przeglądarki (Ctrl + Shift + Delete)

### Problem: Błędy podczas instalacji
**Rozwiązanie**: 
1. Usuń folder `node_modules`
2. Usuń plik `pnpm-lock.yaml`
3. Uruchom ponownie `pnpm install`

## Wsparcie

Jeśli masz problemy z uruchomieniem strony, sprawdź:
- Czy wszystkie wymagania wstępne są spełnione
- Czy jesteś w poprawnym folderze projektu
- Czy terminal/wiersz poleceń ma uprawnienia do instalacji pakietów

---

© 2025 Burgutowo — Społeczność Majestic RP
