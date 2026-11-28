# Aktualizacja strony

- [x] Usunąć numery sekcji; dodać klikalny telefon obok menu mobilnego.
- [x] Naprawić wyznaczanie trasy i dodać mapę na dole strony.
- [x] Dodać dane przelewu ze starej strony oraz kopiowanie numeru konta.
- [x] Uzupełnić stronę zdjęciami obiektu i animacją pojawiania się sekcji.
- [x] Dodać opinie z konfiguracji: tekst, gwiazdki, źródło; losowa pierwsza opinia, potem kolejne po kolei w nieskończonej pętli.
- [x] Sprawdzić desktop, telefon, przełączniki modułów i ograniczenie animacji.
- [x] Dodać link Booking.com obok telefonu w cenniku.
- [x] Dodać pięć opinii przekazanych przez użytkownika z ocenami Booking.com w skali /10.
- [x] Pokazać ocenę Booking.com 8,3/10 z 54 opinii, aktualizowaną ręcznie w konfiguracji.
- [x] Dodać opis pracowni ceramicznej właścicielki i ceramicznych dekoracji ścian oraz ogrodu.
- [x] Zmienić sekcję ogrodu na „Ogród i sztuka”: ręcznie robiona sztuka na posesji, nie tylko ceramika.
- [x] Zaktualizować odległości (2026-11-28, dane od użytkownika): las 50 m, port 350 m, plaża 700 m, dworzec PKP 850 m, ruchome wydmy 8 km.
- [x] Baner: „8 km do wydm” zamiast „50 m do lasu” (las zostaje w sekcji dojazdu).
- [x] Mapa bez karty wizytówki Google z nazwą i oceną (zapytanie po współrzędnych).
- [x] Nagłówek „O miejscu” zamiast „Miejsce z oddechem”; tekst o wieloletnim przyjmowaniu gości, zieleni ogrodu i przeszklonej kuchni w altanie (bez zdania o wyglądzie pokoi).
- [x] Usunąć małe nadtytuły nad nagłówkami sekcji (zostaje tylko „Łeba · pokoje gościnne” w banerze).
- [x] Wersja 1.0.0 (tag `v1.0.0`) — strona tylko po polsku.
- [x] Tłumaczenie całej strony na angielski i niemiecki: przełącznik PL | EN | DE, `?lang=`, zapamiętany wybór, hreflang, mapa i Booking w języku strony.
- [x] Pokoje: mała karuzela zdjęć pokoi i łazienki bez podpisów; galeria: 18 zdjęć reszty obiektu.
- [x] Nazwa „AGRA Zielony Ogród” w nagłówku, banerze, stopce, tytule strony i danych dla Google (opisy zdjęć bez zmian).
- [x] Baner: „Zielony Ogród” (EN „Green Garden”, DE „Grüner Garten”); nagłówek strony i stopka: „AGRA Zielony Ogród” bez tłumaczenia.
- [x] SEO: tytuł i opis pod „pokoje/noclegi/wakacje w Łebie”, H1 z frazą, sekcja „Wakacje w Łebie”, rozszerzone dane strukturalne, znaczniki geo, lastmod w sitemap.
- [x] Galeria pokoi: usunięte zdjęcia `pokoj-09`, `pokoj-10`, `pokoj-11` (zostaje 9 zdjęć); przełącznik języka jako flagi.
- [x] Naprawione puste białe pola na iPhonie po szybkim przewinięciu (sekcje nie pojawiały się).
- [ ] Po publikacji: zgłosić sitemap w Google Search Console, uzupełnić i zweryfikować profil firmy w Google.
- [ ] Tłumaczenia EN/DE do przejrzenia przez osobę biegle znającą język.
- [ ] Potwierdzić aktualność rachunku.

Zmiany dotyczą wersji lokalnej, bez wdrożenia i bez commita.

## Udogodnienia i galeria

- [x] Zastąpić dwie karty pokojów jednym zdjęciem po lewej i listą udogodnień po prawej.
- [x] Zebrać w galerii pozostałe zdjęcia, bez powtarzania ujęć z innych sekcji.
- [x] Pokazywać jedno zdjęcie naraz, z przewijaniem palcem i strzałkami oraz powiększeniem.
- [x] Użyć lazy loading i dostępnych wariantów desktop/mobile.
- [x] Sprawdzić przewijanie, klawiaturę, zdjęcia i układ na telefonie oraz desktopie.

Galeria zawiera teraz 29 unikatowych zdjęć: 14 nowych i 15 wcześniejszych. Dawny dziewiąty slajd (plik `ogrod-02.jpg`, „Nasz obiekt”) jest pełnoszerokim tłem sekcji „Kontakt i dojazd”, z przyciemnieniem 58% i jasnym tekstem. Wysokość tła dopasowuje się do treści. Zdjęcie nr 1 jest przy udogodnieniach. Sekcja ogrodu pokazuje wskazane przez użytkownika zdjęcia `ogrod-09.jpg`, `ceramika-02.jpg` i `ogrod-05.jpg` w pionowych kadrach 2:3; środkowy kadr przesunięty na ceramikę (80% center). Na telefonie zdjęcia są jedno pod drugim. Poprzednie trzy zdjęcia sekcji są w galerii. Test po podmianie przy 390/1440 px: poprawne proporcje, warianty mobilne i desktopowe, brak powtórzeń i poziomego przepełnienia. Pierwotne testy galerii: 320/390/768/1440 px, gest dotykowy w emulacji Chromium, strzałki, Home/End, powiększenie i Escape. Zachowanie na fizycznym telefonie pozostaje do sprawdzenia.

### Nowe fotografie i SEO

- [x] Przenieść 16 nowych zdjęć do `assets/images`, przygotować warianty 1800/900 px i usunąć EXIF z kopii internetowych.
- [x] Zachować oryginały poza repozytorium: `/Users/macbook/Projects/agraleba-original-photos-J0qW37` (kopie porównane bajt po bajcie; przeniesiony folder importu w `import-folder`).
- [x] Sprawdzić 31 zdjęć ogrodu i galerii przy 390/1440 px: poprawne warianty mobile/desktop, bez powtórzeń, błędów JavaScript i poziomego przepełnienia.
- [x] Dodać favicon ICO/PNG, ikonę Apple i grafikę udostępniania 1200 x 630.
- [x] Dodać statyczne metadane, canonical, Open Graph, Twitter Card, JSON-LD obiektu, robots.txt i sitemap.xml.
- [ ] Po zatwierdzonym wdrożeniu sprawdzić przekierowania domeny i dawnych adresów, odpowiedzi HTTP, Search Console i podglądy udostępniania.

## Weryfikacja lokalna

### Odstępy i typografia

- [x] Ujednolicić pionowe odstępy sekcji: 80 px desktop, 64 px tablet, 48 px telefon; zachować mniejszy odstęp wprowadzenia pod hero.
- [x] Zmniejszyć główne nagłówki do 48/40/34 px (32 px na najmniejszych ekranach), uporządkować odstępy pod nagłówkami i przy opiniach.
- [x] Powiększyć podpisy zdjęć na telefonie do 13 px i tekst przycisków; zachować minimum 44 px wysokości kontrolek.
- [x] Usunąć przycinanie rachunku na tablecie: jedna kolumna do 1000 px, pole 16 px, przenoszenie przycisku kopiowania do nowego wiersza na najwęższych ekranach.
- [x] Ustabilizować mobilny układ podpisu galerii i kontrolek.

Pomiary przy 320/390/701/768/1000/1024/1440/1920 px: brak poziomego przepełnienia, cały rachunek mieści się w polu. Kontrola przy 320/390/768/1024/1440 px: brak nakładania elementów nagłówka strony, przycisków cennika, galerii i udogodnień. Menu mobilne i przejście do drugiego slajdu działają. Edytor nie zgłasza błędów CSS. Zrzuty wbudowanego podglądu mają niestabilny rozmiar, więc pełna ocena wizualna w zwykłej przeglądarce i na fizycznym telefonie pozostaje do wykonania.

### Pozostałe testy

- Opinie Booking.com: pięć cytatów i oceny 10/10, 10/10, 9/10, 8/10, 8/10; podsumowanie 8,3/10 i 54 opinie. Dane przekazane 2026-09-24 przez użytkownika, bez niezależnej weryfikacji serwisu. Sekcja i link menu widoczne; przełączanie działa; brak poziomego przepełnienia przy 320/390/1024/1440 px.
- Układ bez poziomego przewijania przy 320, 390, 768 i 1440 px; telefon widoczny obok menu mobilnego.
- Rotacja opinii (2026-11-28): losowy start, potem kolejność cykliczna; nie zatrzymuje się po najechaniu kursorem, kliknięciu ani przewinięciu; wstrzymana tylko w karcie w tle. Pusta lista ukrywa moduł; pojedynczy wpis nie ma kontrolek; niepoprawne oceny są pomijane.
- Sprawdzone wyłączanie nowych modułów, ograniczone animacje, menu i wczytywanie zdjęć ogrodu.
- Kopiowanie rachunku i awaryjne zaznaczenie tekstu przetestowane z kontrolowanym API schowka; uprawnienia rzeczywistego schowka zależą od przeglądarki.
- Sprawdzone adresy Booking.com i trasy. Mapa Google jest teraz tworzona automatycznie bez przycisku, zgodnie z prośbą użytkownika; zoom 10, środek 54.735, 17.50 dla widoku Łeby z jeziorami. Test przy 390/1440 px: ramka powstaje bez interakcji, poprawne parametry, brak błędów JavaScript i poziomego przepełnienia. Pod mapą pozostaje informacja o przekazaniu adresu IP do Google; wymagania prywatności należy ocenić przed publikacją.