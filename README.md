# Budget Beheer België

![CI](https://github.com/tiwu/budget-planner-belgie/actions/workflows/playwright.yml/badge.svg)

Compleet Programma voor Budget Beheer van een Gezin in België

Dit is een open source webapplicatie die Belgische gezinnen helpt hun financiën te beheren, met een gestructureerd 7-fasenplan, interactieve tools en relevante bronnen.

## Functionaliteit

- **Overzicht**: Introductie, voordelen en snelle acties om te starten.
- **Fasen**: 7 stappen naar financiële vrijheid, met uitleg, tips, tools en voortgangstracking.
- **Tools**: Interactieve calculators voor budget, noodfonds, spaardoelen en beleggen.
- **Bronnen**: Podcasts, video's en websites over geldzaken in België.
- **Voortgang**: Persoonlijke voortgang, voltooiing van fasen, en export/reset van data.

## Gebruik

1. **Open de app**  
   Open `index.html` in je browser. Er is geen installatie nodig.

2. **Navigatie**  
   Gebruik de navigatiebalk bovenaan om tussen Overzicht, Fasen, Tools, Bronnen en Voortgang te wisselen.

3. **Voortgang opslaan**  
   Je voortgang wordt automatisch lokaal opgeslagen in je browser (localStorage).

4. **Tools gebruiken**  
   Open een tool via het Tools-menu of vanuit een fase. Vul je gegevens in en bekijk de resultaten.

5. **Voortgang exporteren**  
   Op de Voortgang-pagina kun je je voortgang exporteren als JSON-bestand of resetten.

## Ontwikkeling

### Structuur

- `index.html` — Hoofdpagina en UI.
- `style.css` — Stijlen, inclusief dark mode.
- `app.js` — Alle logica, rendering en interactie.
- `README.md` — Deze uitleg.

### Lokale ontwikkeling

1. Clonen

   ```bash
   git clone <repo-url>
   cd budget-planner-belgie
   ```

2. **Starten**
   Open `index.html` direct in je browser. Er is geen build-stap of server nodig.

3. **Aanpassen**
   - **UI**: Pas `index.html` en `style.css` aan.
   - **Logica/data**: Bewerk `app.js` voor nieuwe functionaliteit of data.

4. **Opslaan**
   Wijzigingen zijn direct zichtbaar na refresh.

### Belangrijk

- De app werkt volledig client-side, er is geen backend.
- Data wordt alleen lokaal opgeslagen (privacyvriendelijk).
- Voor nieuwe tools of fasen: voeg toe in `app.js` bij de data-structuren.

## Bijdragen

Pull requests zijn welkom! Voeg duidelijke beschrijvingen toe en houd de code eenvoudig en toegankelijk.

## Licentie

MIT-licentie.

---
*Gemaakt voor Belgische gezinnen die hun financiële toekomst in eigen handen willen nemen.*
