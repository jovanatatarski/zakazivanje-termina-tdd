# UML dijagrami i model baze

Dijagrami su nacrtani u alatu draw.io (diagrams.net). Izvorni fajlovi su u folderu `dijagrami`.

## Dijagram slučajeva korišćenja

Prikazuje ko koristi aplikaciju i šta može da uradi.

![Dijagram slučajeva korišćenja](dijagrami/slucajevi-koriscenja.png)

| Oznaka | Opis | Akter | Preduslov | Rezultat |
|---|---|---|---|---|
| SK1 | Registracija unosom emaila i lozinke | Gost | Email nije već registrovan | Kreiran je nalog |
| SK2 | Zakazivanje termina izborom usluge, datuma i vremena | Klijent | Klijent je prijavljen | Termin je sačuvan i vidi se u listi |
| SK3 | Otkazivanje termina iz liste | Klijent | Klijent je prijavljen i ima zakazan termin | Termin je obrisan i vreme je ponovo slobodno |

Provera termina se izvršava pri svakom zakazivanju, pa je veza `include`. Poruka o grešci se prikazuje samo kada termin ne može da se zakaže, pa je veza `extend`.

## Dijagram klasa

Prikazuje od čega se aplikacija sastoji i kako su delovi povezani.

![Dijagram klasa](dijagrami/klase.png)

- `Korisnik`, `Termin` i `Usluga` predstavljaju podatke koji se čuvaju u bazi.
- `KorisnikServis` sadrži pravila za registraciju i prijavu.
- `TerminServis` sadrži pravila za zakazivanje, pregled i otkazivanje.
- Jedan korisnik može da ima nula ili više termina, a svaki termin pripada tačno jednom korisniku i jednoj usluzi.

## Dijagram aktivnosti

Prikazuje tok zakazivanja termina od izbora do potvrde.

![Dijagram aktivnosti](dijagrami/aktivnosti.png)

Ako je termin u prošlosti ili je zauzet, klijent dobija poruku o grešci i bira ponovo. U suprotnom se termin čuva i prikazuje u listi.

## ER dijagram

Prikazuje tabele u bazi, njihove ključeve i veze.

![ER dijagram](dijagrami/er.png)

- `korisnici`: nalozi. Email je jedinstven, pa ne mogu da postoje dva ista naloga.
- `usluge`: spisak usluga sa cenom, upisan pri kreiranju baze.
- `termini`: zakazani termini. Strani ključevi `korisnik_id` i `usluga_id` povezuju termin sa korisnikom i uslugom. Početak je jedinstven, pa isto vreme ne može da se zakaže dva puta.

Izabrana je relaciona baza SQLite jer su podaci jasno povezani, a cela baza je jedan fajl i ne zahteva poseban server.
