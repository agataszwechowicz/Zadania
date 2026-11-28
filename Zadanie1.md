<!DOCTYPE html>
<html lang="pl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>CV — Jan Kowalski</title>

  <style>
    * {
      box-sizing: border-box;
    }

    body {
      margin: 0;
      padding: 32px 16px;
      background: #eef2f7;
      color: #252b36;
      font-family: Arial, sans-serif;
      line-height: 1.6;
    }

    main {
      max-width: 850px;
      margin: 0 auto;
      padding: 40px;
      background: #fff;
      border-radius: 12px;
      box-shadow: 0 6px 24px #1d2b3a1a;
    }

    header {
      padding-bottom: 24px;
      border-bottom: 3px solid #2463a6;
    }

    h1 {
      margin: 0;
      color: #174a7e;
      font-size: 2.4rem;
    }

    header p {
      margin: 6px 0;
    }

    h2 {
      margin-top: 28px;
      padding-bottom: 6px;
      color: #174a7e;
      border-bottom: 1px solid #d7e0ea;
      font-size: 1.25rem;
    }

    .stanowisko {
      color: #526477;
      font-size: 1.1rem;
    }

    .pozycja {
      margin: 18px 0;
    }

    .pozycja h3 {
      margin: 0;
      font-size: 1.05rem;
    }

    .data {
      color: #64748b;
      font-size: 0.92rem;
    }

    ul {
      padding-left: 22px;
    }

    @media (max-width: 600px) {
      body {
        padding: 12px;
      }

      main {
        padding: 24px 18px;
      }

      h1 {
        font-size: 2rem;
      }
    }

    @media print {
      body {
        padding: 0;
        background: #fff;
      }

      main {
        max-width: none;
        padding: 20px;
        box-shadow: none;
      }
    }
  </style>
</head>

<body>
  <main>
    <header>
      <h1>Jan Kowalski</h1>
      <p class="stanowisko">Młodszy specjalista ds. obsługi klienta</p>
      <p>
        jan.kowalski@example.com |
        +48 000 000 000 |
        Warszawa
      </p>
    </header>

    <section>
      <h2>Profil zawodowy</h2>
      <p>
        Jestem komunikatywną i dobrze zorganizowaną osobą, która lubi pomagać
        innym. Szybko uczę się nowych narzędzi i potrafię pracować samodzielnie
        oraz w zespole. Szukam możliwości rozwoju w obszarze obsługi klienta.
      </p>
    </section>

    <section>
      <h2>Doświadczenie zawodowe</h2>

      <article class="pozycja">
        <h3>Asystent obsługi klienta — Przykładowa Firma</h3>
        <p class="data">Warszawa | 2024–2025</p>
        <ul>
          <li>Odpowiadałem na pytania klientów przez e-mail i telefon.</li>
          <li>Pomagałem rozwiązywać typowe problemy z zamówieniami.</li>
          <li>Porządkowałem dokumenty i aktualizowałem dane w systemie.</li>
        </ul>
      </article>

      <article class="pozycja">
        <h3>Wolontariusz — Lokalna Akcja Sąsiedzka</h3>
        <p class="data">Warszawa | 2023</p>
        <ul>
          <li>Pomagałem w organizacji wydarzeń dla mieszkańców.</li>
          <li>Współpracowałem z zespołem wolontariuszy.</li>
        </ul>
      </article>
    </section>

    <section>
      <h2>Wykształcenie</h2>
      <article class="pozycja">
        <h3>Technikum Ekonomiczne</h3>
        <p class="data">Warszawa | 2021–2025</p>
        <p>Profil: technik ekonomista</p>
      </article>
    </section>

    <section>
      <h2>Umiejętności</h2>
      <ul>
        <li>Komunikacja z klientem</li>
        <li>Microsoft Word i Excel — poziom podstawowy</li>
        <li>Organizacja pracy i współpraca w zespole</li>
        <li>Język angielski — poziom B1</li>
      </ul>
    </section>

    <section>
      <h2>Zainteresowania</h2>
      <p>Technologie, fotografia, piłka nożna i podróże.</p>
    </section>
  </main>
</body>
</html>
