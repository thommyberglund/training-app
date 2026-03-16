# Installera träningsappen på din iPhone

Din träningsapp är nu en Progressive Web App (PWA) som kan installeras på din iPhone som en riktig app!

## Steg 1: Starta utvecklingsservern

Kör följande kommando i terminalen:

```bash
pnpm run dev -- --host
```

## Steg 2: Ta reda på din dators IP-adress

**På Mac:**
```bash
ifconfig | grep "inet " | grep -v 127.0.0.1
```

**På Windows:**
```bash
ipconfig
```

**På Linux:**
```bash
hostname -I
```

Du kommer få en IP-adress som t.ex. `192.168.1.100`

## Steg 3: Öppna appen på din iPhone

1. Se till att din iPhone och dator är på **samma WiFi-nätverk**
2. Öppna **Safari** på din iPhone
3. Skriv in: `http://[DIN-IP-ADRESS]:5173`
   - Exempel: `http://192.168.1.100:5173`

## Steg 4: Installera appen på hemskärmen

När appen är öppen i Safari:

1. Tryck på **Dela-knappen** längst ner (fyrkanten med pilen uppåt)
2. Scrolla ned och välj **"Lägg till på hemskärmen"**
3. Ge appen ett namn (t.ex. "Träning")
4. Tryck på **"Lägg till"**

## Klart! 🎉

Nu har du appen installerad på hemskärmen och kan öppna den som vilken app som helst!

## Fördelar med PWA

- ✅ Fungerar som en riktig app
- ✅ Fullskärmsläge (inget Safari-verktygsfält)
- ✅ Snabb åtkomst från hemskärmen
- ✅ Offline-stöd (service worker cacear viktiga filer)
- ✅ All data sparas lokalt på din telefon

## Troubleshooting

**Problem:** "Kan inte ansluta till servern"
- Kontrollera att båda enheterna är på samma WiFi
- Kontrollera att du har rätt IP-adress
- Kontrollera att servern körs (`pnpm run dev -- --host`)

**Problem:** "Lägg till på hemskärmen" syns inte
- Se till att du använder Safari (inte Chrome eller annan webbläsare)
- Vissa företags-WiFi kan blockera lokal anslutning

## Alternativ: Deploya till webben

För permanent åtkomst utan att behöva köra servern lokalt, kan du deploya appen till:
- **Vercel** (gratis, rekommenderas)
- **Netlify**
- **GitHub Pages**

Då får du en permanent URL som fungerar överallt!
