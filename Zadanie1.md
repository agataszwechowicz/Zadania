<!DOCTYPE html>
<html lang="pl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>CV — [Imię i nazwisko]</title>

  <style>
    :root {
      --kolor: #2457a7;
      --tekst: #222;
      --tlo: #f2f4f7;
    }

    * {
      box-sizing: border-box;
    }

    body {
      margin: 0;
      padding: 32px 16px;
      background: var(--tlo);
      color: var(--tekst);
      font-family: Arial, sans-serif;
      line-height: 1.6;
    }

    main {
      max-width: 800px;
      margin: 0 auto;
      padding: 40px;
      background: white;
      border-radius: 12px;
      box-shadow: 0 4px 18px #00000012;
    }

    header {
      padding-bottom: 20px;
      border-bottom: 3px solid var(--kolor);
    }

    h1 {
      margin: 0;
      color: var(--kolor);
      font-size: 2.2rem;
    }

    header p {
      margin: 8px 0 0;
      color: #555;
    }

    h2 {
      margin-top: 28px;
      padding-bottom: 6px;
      color: var(--kolor);
      border-bottom: 1px solid #ddd;
      font-size: 1.2rem;
    }

    .wpis {
      margin: 14px 0;
    }

    .wpis h3 {
      margin: 0;
      font-size: 1rem;
    }

    .data {
      color: #666;
      font-size: 0.9rem;
    }

    ul {
      padding-left: 20px;
    }

    @media (max-width: 600px) {
      body {
        padding: 12px;
      }

      main {
        padding: 24px 18px;
      }
    }

    @media print {
      body {
        padding: 0;
        background: white;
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
      <h1>[Imię i nazwisko]</h1>
      <p>[E-mail] · [Telefon — opcjonalnie] · [Miasto — opcjonalnie]</p>
    </header>

    <section>
      <h2>O mnie</h2>
      <p>
        Jestem [krótko opisz swoje zainteresowania, mocne strony lub cel].
        Chcę rozwijać się w [dziedzina lub rodzaj pracy].
      </p>
    </section>

    <section>
      <h2>Wykształcenie</h2>
      <div class="wpis">
        <h3>[Nazwa szkoły]</h3>
        <div class="data">[Rok rozpoczęcia] – [obecnie lub rok zakończenia]</div>
        <p>[Profil, kierunek albo ważne informacje]</p>
      </div>
    </section>

    <section>
      <h2>Doświadczenie i projekty</h2>
      <div class="wpis">
        <h3>[Nazwa projektu, wolontariatu lub pracy]</h3>
        <div class="data">[Okres]</div>
        <ul>
          <li>[Co robiłeś lub czego się nauczyłeś]</li>
          <li>[Osiągnięcie albo zakres obowiązków]</li>
        </ul>
      </div>
    </section>

    <section>
      <h2>Umiejętności</h2>
      <ul>
        <li>[Umiejętność, np. HTML i CSS]</li>
        <li>[Język obcy i poziom]</li>
        <li>[Inna przydatna umiejętność]</li>
      </ul>
    </section>

    <section>
      <h2>Zainteresowania</h2>
      <p>[Wpisz kilka zainteresowań]</p>
    </section>
  </main>
</body>
</html>
