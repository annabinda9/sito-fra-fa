# Sito FRA.FA SRLS

Sito vetrina statico (HTML/CSS/JS), pronto per GitHub Pages — stessa impostazione usata per il sito di Lavanda e Rosmarino.

## Come pubblicarlo

1. Crea un nuovo repository su GitHub (es. `sito-frafa-srls`), pubblico.
2. Carica tutto il contenuto di questa cartella nella root del repo (compreso il file `.nojekyll`, che è nascosto ma necessario — senza quello GitHub Pages può bloccare la pubblicazione).
3. Vai su **Settings → Pages** e imposta "Deploy from branch" → branch `main`, cartella `/root`.
4. Il sito sarà online su `https://TUO-USERNAME.github.io/sito-frafa-srls`.

## Cose da completare

- **Immagini**: sostituisci i colori di sfondo con foto reali di cantieri/restauri nella cartella `immagini/` (hero e, se vuoi, una sezione portfolio). Dimmi quando le hai pronte e le integriamo.
- **Logo**: se vuoi il logo nell'header al posto della scritta "FRA.FA SRLS", caricalo in `immagini/logo.png` e lo aggiungo.
- **Formspree**: il form di contatto punta a `https://formspree.io/f/YOUR_FORM_ID` — devi creare un account gratuito su formspree.io, creare un form collegato a Frafaimpresaedile@gmail.com, e sostituire `YOUR_FORM_ID` nel file `index.html` (cerca `contatti-form`) con l'ID reale.
- **Feed Instagram live** (sezione "In cantiere"): il sito è già predisposto per mostrare gli ultimi post di @fra.farec, aggiornati automaticamente. Per attivarlo:
  1. Vai su [snapwidget.com](https://snapwidget.com) e crea un account gratuito
  2. Collega l'account Instagram @fra.farec
  3. Crea un widget "Photo grid" o simile, copia il codice embed che ti danno
  4. In `index.html` cerca `WIDGET_ID` e sostituiscilo con l'ID reale che ti fornisce SnapWidget (dentro l'URL tipo `snapwidget.com/embed/123456`)
- **Feed Facebook live** (stessa sezione): usa il Page Plugin ufficiale di Meta, gratuito, senza bisogno di account terzi.
  1. In `index.html` cerca `FRAFA_PAGE_URL` (dentro `data-href`) e sostituiscilo con l'URL completo della pagina Facebook di FRA.FA (es. `https://www.facebook.com/frafasrls`)
  2. La pagina Facebook deve essere pubblica perché il plugin funzioni
- **Dominio personalizzato** (facoltativo): se in futuro volete un dominio tipo frafasrls.it, si può collegare da Settings → Pages.

## Struttura

```
index.html      → pagina unica con sezioni: Chi siamo, Servizi, Certificazione SOA OG2, Contatti
css/style.css    → stile del sito
js/script.js     → anno automatico in footer + invio form
.nojekyll        → necessario per GitHub Pages
immagini/        → cartella per le foto (vuota per ora)
```
