# 🚀 Poradnik Wdrażania Burgutowo na Vercel - Krok po Kroku

## Część 1: Przygotowanie (15 minut)

### Krok 1: Zainstaluj Git
Git to narzędzie do zarządzania kodem. Potrzebujesz go do wysłania projektu na GitHub.

1. Przejdź na https://git-scm.com/download/win (dla Windows)
2. Pobierz instalator
3. Uruchom instalator i klikaj "Next" aż do końca
4. Po instalacji otwórz **Command Prompt** (Szukaj "cmd" w Windows)
5. Wpisz: `git --version` i naciśnij Enter
6. Jeśli zobaczysz numer wersji (np. "git version 2.42.0") - Git jest zainstalowany ✅

---

### Krok 2: Utwórz konto GitHub
GitHub to serwis do przechowywania kodu. Vercel będzie stamtąd pobierać Twój projekt.

1. Przejdź na https://github.com
2. Kliknij **"Sign up"** (zarejestruj się)
3. Wpisz:
   - Email (np. twoj.email@gmail.com)
   - Hasło (zapamiętaj je!)
   - Nazwa użytkownika (np. burgutowo-admin)
4. Kliknij **"Create account"**
5. Potwierdź email (GitHub wyśle Ci link)
6. Gotowe! ✅

---

### Krok 3: Utwórz nowe repozytorium na GitHub
Repozytorium to folder na GitHub gdzie będzie Twój kod.

1. Zaloguj się na GitHub (https://github.com)
2. Kliknij **"+"** w górnym prawym rogu
3. Wybierz **"New repository"**
4. Wpisz nazwę: `burgutowo`
5. Opisanie (opcjonalnie): "Burgutowo - Społeczność Majestic RP"
6. Wybierz **"Public"** (publiczne)
7. Kliknij **"Create repository"**
8. Zobaczysz stronę z instrukcjami - nie zamykaj jej jeszcze! ✅

---

## Część 2: Wysłanie Projektu na GitHub (10 minut)

### Krok 4: Otwórz terminal w folderze projektu

1. Rozpakuj plik `burgutowo-project.zip` do wybranego folderu (np. `C:\Projekty\burgutowo`)
2. Otwórz **Command Prompt** (cmd)
3. Przejdź do folderu projektu:
   ```
   cd C:\Projekty\burgutowo
   ```
   (Zmień ścieżkę na Twoją!)
4. Wpisz: `dir` i naciśnij Enter
5. Powinieneś zobaczyć pliki projektu (client, server, drizzle, itp.) ✅

---

### Krok 5: Skonfiguruj Git

1. W terminalu wpisz (zamień na swoje dane):
   ```
   git config --global user.name "Twoja Nazwa"
   git config --global user.email "twoj.email@gmail.com"
   ```
2. Naciśnij Enter ✅

---

### Krok 6: Wyślij projekt na GitHub

1. W terminalu (w folderze burgutowo) wpisz po kolei:

   ```
   git init
   ```
   Naciśnij Enter

   ```
   git add .
   ```
   Naciśnij Enter

   ```
   git commit -m "Burgutowo - Initial commit"
   ```
   Naciśnij Enter

   ```
   git branch -M main
   ```
   Naciśnij Enter

2. Teraz musisz dodać link do repozytorium GitHub:
   - Przejdź na GitHub do swojego repozytorium `burgutowo`
   - Kliknij zielony przycisk **"Code"**
   - Skopiuj link (powinien wyglądać: `https://github.com/TWOJA_NAZWA/burgutowo.git`)

3. W terminalu wpisz:
   ```
   git remote add origin https://github.com/TWOJA_NAZWA/burgutowo.git
   ```
   (Wklej swój link zamiast przykładu)
   Naciśnij Enter

4. Wyślij projekt:
   ```
   git push -u origin main
   ```
   Naciśnij Enter

5. Poprosi Cię o login do GitHub - wpisz:
   - Nazwę użytkownika GitHub
   - Hasło GitHub
   
   (Jeśli się nie pojawi, może być wymagany token - poinstruuję Cię wtedy)

6. Czekaj aż się wysyła... Powinieneś zobaczyć komunikat o sukcesie ✅

---

## Część 3: Wdrożenie na Vercel (5 minut)

### Krok 7: Zaloguj się na Vercel

1. Przejdź na https://vercel.com
2. Kliknij **"Sign Up"**
3. Wybierz **"Continue with GitHub"**
4. Autoryzuj Vercel do dostępu do Twojego GitHub
5. Gotowe! ✅

---

### Krok 8: Wdróż projekt

1. Po zalogowaniu się na Vercel, zobaczysz dashboard
2. Kliknij **"New Project"**
3. Zobaczysz listę Twoich repozytoriów GitHub
4. Znajdź **"burgutowo"** i kliknij **"Import"**
5. Vercel pokaże ustawienia:
   - **Framework Preset**: Wybierz **"Other"**
   - **Root Directory**: Zostaw puste
   - **Build Command**: Zmień na `pnpm build`
   - **Output Directory**: Zmień na `dist`
   - **Install Command**: Zmień na `pnpm install`

6. Kliknij **"Deploy"** i czekaj! ⏳

---

### Krok 9: Skonfiguruj zmienne środowiskowe

Vercel będzie potrzebować zmiennych środowiskowych (tajne klucze do bazy danych itp.)

1. Po wdrożeniu, przejdź do **Settings** → **Environment Variables**
2. Dodaj zmienne (jeśli masz dostęp do nich):
   - `DATABASE_URL` - link do bazy danych
   - `JWT_SECRET` - tajny klucz
   - Itp.

3. Jeśli nie masz tych zmiennych, Vercel da Ci błąd - wtedy napisz do mnie!

---

### Krok 10: Gotowe! 🎉

Twoja strona będzie dostępna na:
```
https://burgutowo.vercel.app
```

Lub na domenie niestandardowej (jeśli ją kupisz).

---

## 🔧 Troubleshooting - Jeśli coś się nie udało

### Błąd: "git is not recognized"
- Git nie jest zainstalowany - zainstaluj go ponownie z https://git-scm.com

### Błąd: "fatal: could not read Username"
- Musisz użyć Personal Access Token zamiast hasła:
  1. Przejdź na GitHub → Settings → Developer settings → Personal access tokens
  2. Wygeneruj nowy token
  3. Wklej token zamiast hasła w terminalu

### Błąd: "Build failed on Vercel"
- Może być problem z bazą danych lub zmiennymi środowiskowymi
- Sprawdź logi na Vercel (Settings → Deployments → View logs)
- Napisz do mnie z komunikatem błędu!

### Strona się nie ładuje
- Czekaj 5-10 minut - Vercel czasem potrzebuje czasu na wdrożenie
- Odśwież stronę (Ctrl+F5)
- Sprawdź logi na Vercel

---

## 📞 Potrzebujesz pomocy?

Jeśli coś się nie udało, napisz mi:
- Jaki błąd widzisz?
- Na jakim kroku się zatrzymałeś?
- Zrzut ekranu błędu

Pomogę Ci! 💪
