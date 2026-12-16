# Zahtevi – Zakazivanje termina u salonu

Jednostavna veb-aplikacija preko koje klijent zakazuje i otkazuje termine u salonu.

## Kategorije korisnika

| Kategorija | Prava |
|---|---|
| Gost | Može da se registruje i prijavi. |
| Klijent | Zakazuje termin, vidi svoje termine i otkazuje ih. |

## Funkcionalni zahtevi

| Oznaka | Naziv | Opis |
|---|---|---|
| FZ1 | Registracija | Gost može da kreira nalog unosom emaila i lozinke. |
| FZ2 | Prijava i odjava | Korisnik može da se prijavi emailom i lozinkom i da se odjavi. |
| FZ3 | Zakazivanje termina | Klijent bira uslugu, datum i vreme i zakazuje termin. |
| FZ4 | Pregled termina | Klijent vidi spisak svojih termina. |
| FZ5 | Otkazivanje termina | Klijent može da otkaže svoj termin. |

## Pravila

| Oznaka | Zahtev | Pravilo |
|---|---|---|
| P1 | FZ1 | Lozinka ima najmanje 8 znakova. |
| P2 | FZ1 | Dva naloga ne mogu imati isti email. |
| P3 | FZ2 | Prijava se odbija ako su email ili lozinka pogrešni ili prazni. |
| P4 | FZ3 | Termin ne može da se zakaže u prošlosti. |
| P5 | FZ3 | Zauzet termin ne može ponovo da se zakaže. |
| P6 | FZ5 | Klijent može da otkaže samo svoj termin. |

Svaki termin traje jedan sat. Počinje na pun sat, a vreme se bira sa ponuđene liste od 09:00 do 16:00.

## Nefunkcionalni zahtevi

| Oznaka | Oblast | Opis |
|---|---|---|
| NFZ1 | Bezbednost | Lozinke se u bazi čuvaju kao heš, a ne kao običan tekst. |
| NFZ2 | Performanse | Stranica se pri lokalnom radu učitava za manje od 1 sekunde. |
| NFZ3 | Upotrebljivost | Interfejs i poruke o greškama su na srpskom jeziku. |
| NFZ4 | Pouzdanost | Neispravan unos ne prekida rad aplikacije. |
| NFZ5 | Održavanje | Pravila su odvojena od stranica i pokrivena automatizovanim testovima. |
| NFZ6 | Sistemski preduslovi | Node.js 22 ili noviji i veb-pregledač. Baza je SQLite. |
