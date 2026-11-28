// Translations. Polish content lives in site.config.js; each language's `content`
// overrides matching fields there. Arrays of objects merge by index, so keep
// the same order and length as in site.config.js. `ui` holds interface strings.
window.SITE_I18N = {
  defaultLanguage: "pl",
  languages: {
    pl: {
      label: "PL",
      name: "Polski",
      locale: "pl-PL",
      ogLocale: "pl_PL",
      ui: {
        "meta.title": "Pokoje w Łebie blisko plaży | AGRA Zielony Ogród",
        "meta.description": "Noclegi w Łebie: pokoje gościnne z łazienkami 700 m od plaży, w zielonym ogrodzie z bezpłatnym parkingiem. Zaplanuj wakacje w Łebie i zapytaj o wolny termin.",
        "meta.imageAlt": "Dom gościnny Zielony Ogród w Łebie otoczony zielenią i kwitnącą lawendą",
        skipLink: "Przejdź do treści",
        brandHome: "AGRA Zielony Ogród, strona główna",
        menuOpen: "Otwórz menu",
        menuClose: "Zamknij menu",
        mainNav: "Główna nawigacja",
        languageSwitch: "Wybór języka",
        "nav.about": "O nas",
        "nav.rooms": "Pokoje",
        "nav.pricing": "Cennik",
        "nav.gallery": "Galeria",
        "nav.reviews": "Opinie",
        "nav.contact": "Kontakt",
        heroImageAlt: "Ogród i wejście do obiektu Zielony Ogród w Łebie",
        seeRooms: "Zobacz pokoje",
        factsLabel: "Najważniejsze informacje",
        "facts.beach": "do plaży",
        "facts.port": "do portu",
        "facts.dunes": "do wydm",
        exploreLocation: "Poznaj lokalizację",
        callToCheck: "Zadzwoń i sprawdź termin",
        checkBooking: "Sprawdź na Booking.com",
        galleryRegion: "Zdjęcia obiektu",
        galleryRole: "karuzela",
        galleryTrack: "Galeria zdjęć",
        roomGallery: "Zdjęcia pokoi",
        galleryPrev: "Poprzednie zdjęcie",
        galleryNext: "Następne zdjęcie",
        gallerySlide: "Zdjęcie {index} z {total}. Powiększ: {caption}",
        galleryEnlarge: "Powiększ zdjęcie: {caption}",
        reviewsLink: "Zobacz opinie na Booking.com",
        reviewsGroup: "Opinie gości",
        reviewsSummary: "{source}: {score}/{max} · Liczba opinii: {count}",
        reviewScore: "Ocena {score} na {max}",
        reviewStars: "{stars} z 5 gwiazdek",
        reviewTranslated: "",
        addressLabel: "Adres",
        directions: "Wyznacz trasę",
        accountLabel: "Numer rachunku",
        copyAccount: "Kopiuj numer rachunku",
        copied: "Numer rachunku skopiowany.",
        copyFallback: "Zaznaczono numer. Skopiuj go z pola rachunku.",
        mapTitle: "Mapa Łeby i jezior Łebsko oraz Sarbsko z lokalizacją Zielonego Ogrodu",
        mapPrivacy: "Mapa jest wczytywana automatycznie z Google, co przekazuje Google Twój adres IP.",
        mapPrivacyLink: "Polityka prywatności Google",
        mapPrivacyUrl: "https://policies.google.com/privacy?hl=pl",
        backToTop: "Na górę",
        lightbox: "Podgląd zdjęcia",
        lightboxClose: "Zamknij podgląd"
      }
    },
    en: {
      label: "EN",
      name: "English",
      locale: "en-GB",
      ogLocale: "en_GB",
      ui: {
        "meta.title": "Guest rooms in Łeba near the beach | AGRA Zielony Ogród",
        "meta.description": "Accommodation in Łeba: guest rooms with private bathrooms 700 m from the beach, in a green garden with free parking. Plan your holiday in Łeba and ask about availability.",
        "meta.imageAlt": "Zielony Ogród guest house in Łeba surrounded by greenery and flowering lavender",
        skipLink: "Skip to content",
        brandHome: "AGRA Zielony Ogród, home page",
        menuOpen: "Open menu",
        menuClose: "Close menu",
        mainNav: "Main navigation",
        languageSwitch: "Choose language",
        "nav.about": "About",
        "nav.rooms": "Rooms",
        "nav.pricing": "Prices",
        "nav.gallery": "Gallery",
        "nav.reviews": "Reviews",
        "nav.contact": "Contact",
        heroImageAlt: "Garden and entrance of Zielony Ogród in Łeba",
        seeRooms: "See the rooms",
        factsLabel: "Key facts",
        "facts.beach": "to the beach",
        "facts.port": "to the port",
        "facts.dunes": "to the dunes",
        exploreLocation: "Explore the location",
        callToCheck: "Call to check availability",
        checkBooking: "View on Booking.com",
        galleryRegion: "Photos of the property",
        galleryRole: "carousel",
        galleryTrack: "Photo gallery",
        roomGallery: "Room photos",
        galleryPrev: "Previous photo",
        galleryNext: "Next photo",
        gallerySlide: "Photo {index} of {total}. Enlarge: {caption}",
        galleryEnlarge: "Enlarge photo: {caption}",
        reviewsLink: "See reviews on Booking.com",
        reviewsGroup: "Guest reviews",
        reviewsSummary: "{source}: {score}/{max} · {count} reviews",
        reviewScore: "Rated {score} out of {max}",
        reviewStars: "{stars} out of 5 stars",
        reviewTranslated: "translated from Polish",
        addressLabel: "Address",
        directions: "Get directions",
        accountLabel: "Account number",
        copyAccount: "Copy account number",
        copied: "Account number copied.",
        copyFallback: "Number selected. Copy it from the account field.",
        mapTitle: "Map of Łeba and lakes Łebsko and Sarbsko showing the location of Zielony Ogród",
        mapPrivacy: "The map loads automatically from Google, which passes your IP address to Google.",
        mapPrivacyLink: "Google Privacy Policy",
        mapPrivacyUrl: "https://policies.google.com/privacy?hl=en",
        backToTop: "Back to top",
        lightbox: "Photo preview",
        lightboxClose: "Close preview"
      },
      content: {
        site: { tagline: "Guest rooms in Łeba" },
        booking: {
          url: "https://www.booking.com/hotel/pl/agra-zielony-ogrod.en-gb.html",
          callToAction: "Ask about availability"
        },
        hero: {
          eyebrow: "Guest rooms in Łeba",
          heading: "Green Garden",
          lead: "Guest rooms 700 metres from the beach, with a garden and free parking."
        },
        about: {
          heading: "About the place",
          text: "For many years we have been welcoming guests into our home. The rooms are simple, clean and well kept, and the green garden is a place to unwind after a day at the beach. The port, the beach and the forest are just a short walk away."
        },
        area: {
          heading: "Holidays in Łeba",
          text: "Łeba is one of the most popular holiday destinations on the Baltic coast. From our guest house you can walk to the wide, sandy beach (700 m) and the port (350 m), and the forest begins just 50 m away. The moving dunes of Słowiński National Park are 8 km away and the railway station is 850 m from us, so it is easy to come for your holiday in Łeba by train too."
        },
        garden: {
          heading: "Garden and art",
          text: "Handmade art awaits you all around the property: ceramics from the owner's studio, sculptures and ornaments tucked among the greenery. Every corner of the garden is worth a look.",
          images: [
            { alt: "Decorative bird figures among flowers in front of the balconies", caption: "Garden sculptures" },
            { alt: "Ceramic flower decoration on the wall by the room doors", caption: "Ceramics on the walls" },
            { alt: "Wooden ornament among plants and flowering shrubs in the garden", caption: "Close to nature" }
          ]
        },
        rooms: {
          heading: "Rooms and amenities",
          images: [
            { alt: "Guest room with a double bed, a small table and a TV" },
            { alt: "Room with a double bed and a small table" },
            { alt: "Bathroom with a shower cubicle" },
            { alt: "Room with a double bed and an extra bed" },
            { alt: "Interior of a guest room with beds" },
            { alt: "Bright interior of a guest room" },
            { alt: "Room with a bed, a TV and a small table" },
            { alt: "Room with a round table and a sofa" },
            { alt: "Bed and sofa by the window in a guest room" },
            { alt: "Room interior with wooden furniture" },
            { alt: "Guest room furnishings" },
            { alt: "Room with a sofa and doors open to the outside" }
          ],
          amenityGroups: [
            { heading: "In the room", items: ["Private bathroom", "TV", "Fridge", "Wi-Fi", "Kettle", "Key safe"] },
            { heading: "On site", items: ["Free parking", "Shared kitchen", "Barbecue and garden", "Baby cot"] }
          ]
        },
        pricing: {
          heading: "Prices",
          note: "Prices depend on the dates and length of stay. Call us for an exact quote.",
          rows: [
            { name: "Price of stay", price: "Ask by phone", unit: "individual quote" }
          ]
        },
        gallery: {
          heading: "Gallery",
          lead: "Garden, handicrafts and shared spaces.",
          images: [
            { alt: "Guest house and garden path with flowering lavender", caption: "A home among the greenery" },
            { alt: "Close-up of colourful ceramic flowers on the facade", caption: "Ceramic flowers" },
            { alt: "Hammock in the garden overlooking the building and gazebo", caption: "Relaxing in the hammock" },
            { alt: "Ceramic cats and birds on the wall of the passage between the buildings", caption: "A small open-air gallery" },
            { alt: "Butterfly with spread wings on flowering lavender", caption: "Lavender corner" },
            { alt: "Ceramic decorations on a white wall by a stone path", caption: "Ceramics on the walls" },
            { alt: "Building with balconies surrounded by shrubs and a stone path", caption: "Zielony Ogród up close" },
            { alt: "Two decorated ceramic spheres among plants by the garden path", caption: "Handicraft among the greenery" },
            { alt: "Path to the garden along a wall with ceramic decorations", caption: "A walk among handicrafts" },
            { alt: "Flowering lavender with a butterfly among the flowers", caption: "Summer colours" },
            { alt: "Close-up of a garden bird figure against flowers", caption: "Garden ornaments" },
            { alt: "Ceramic spheres and greenery along the path by the gazebo", caption: "Green paths" },
            { alt: "View of the passage with ceramic cats on the facade", caption: "Ceramics and architecture" },
            { alt: "Wooden pergola covered in white flowers in the garden", caption: "A moment in the garden" },
            { alt: "Guest house surrounded by greenery and flowers", caption: "Zielony Ogród" },
            { alt: "Tables and benches in a roofed gazebo", caption: "Time together in the gazebo" },
            { alt: "Entrance with the Zielony Ogród sign", caption: "Welcome inside" },
            { alt: "Garden by the guest house", caption: "Among the greenery" }
          ]
        },
        location: {
          distances: [
            { label: "Forest" },
            { label: "Port" },
            { label: "Beach" },
            { label: "Railway station" },
            { label: "Moving dunes" }
          ]
        },
        reviews: {
          heading: "Guest reviews",
          items: [
            { text: "Close to the sea, in the centre, pleasant. A very kind host and a beautiful handicraft gallery next door. I was charmed." },
            { text: "A nice place and everything is close by." },
            { text: "A successful stay, everything was fine. I recommend this property." },
            { text: "Great location, close to the beach." },
            { text: "It was calm and quiet. Everything was close by." }
          ]
        },
        map: { heading: "Your holiday starts here" },
        payment: {
          heading: "Bank transfer details",
          note: "Before paying, please confirm the dates, amount and account details by phone. The payment reference will be agreed when you book."
        },
        contact: {
          heading: "See you in Łeba",
          text: "The easiest way to book is by phone. We are happy to answer your questions and help you choose a room.",
          image: { alt: "View of the building, garden, gazebo and car park" },
          hours: "We look forward to your call"
        }
      }
    },
    de: {
      label: "DE",
      name: "Deutsch",
      locale: "de-DE",
      ogLocale: "de_DE",
      ui: {
        "meta.title": "Gästezimmer in Łeba in Strandnähe | AGRA Zielony Ogród",
        "meta.description": "Unterkunft in Łeba: Gästezimmer mit eigenem Bad, 700 m vom Strand, in einem grünen Garten mit kostenlosem Parkplatz. Planen Sie Ihren Urlaub in Łeba und fragen Sie nach freien Terminen.",
        "meta.imageAlt": "Gästehaus Zielony Ogród in Łeba, umgeben von Grün und blühendem Lavendel",
        skipLink: "Zum Inhalt springen",
        brandHome: "AGRA Zielony Ogród, Startseite",
        menuOpen: "Menü öffnen",
        menuClose: "Menü schließen",
        mainNav: "Hauptnavigation",
        languageSwitch: "Sprache wählen",
        "nav.about": "Über uns",
        "nav.rooms": "Zimmer",
        "nav.pricing": "Preise",
        "nav.gallery": "Galerie",
        "nav.reviews": "Bewertungen",
        "nav.contact": "Kontakt",
        heroImageAlt: "Garten und Eingang des Zielony Ogród in Łeba",
        seeRooms: "Zimmer ansehen",
        factsLabel: "Das Wichtigste",
        "facts.beach": "zum Strand",
        "facts.port": "zum Hafen",
        "facts.dunes": "zu den Dünen",
        exploreLocation: "Lage entdecken",
        callToCheck: "Anrufen und Termin prüfen",
        checkBooking: "Auf Booking.com ansehen",
        galleryRegion: "Fotos der Unterkunft",
        galleryRole: "Karussell",
        galleryTrack: "Fotogalerie",
        roomGallery: "Zimmerfotos",
        galleryPrev: "Vorheriges Foto",
        galleryNext: "Nächstes Foto",
        gallerySlide: "Foto {index} von {total}. Vergrößern: {caption}",
        galleryEnlarge: "Foto vergrößern: {caption}",
        reviewsLink: "Bewertungen auf Booking.com ansehen",
        reviewsGroup: "Gästebewertungen",
        reviewsSummary: "{source}: {score}/{max} · {count} Bewertungen",
        reviewScore: "Bewertung {score} von {max}",
        reviewStars: "{stars} von 5 Sternen",
        reviewTranslated: "aus dem Polnischen übersetzt",
        addressLabel: "Adresse",
        directions: "Route planen",
        accountLabel: "Kontonummer",
        copyAccount: "Kontonummer kopieren",
        copied: "Kontonummer kopiert.",
        copyFallback: "Nummer markiert. Bitte aus dem Kontofeld kopieren.",
        mapTitle: "Karte von Łeba und den Seen Łebsko und Sarbsko mit der Lage des Zielony Ogród",
        mapPrivacy: "Die Karte wird automatisch von Google geladen; dabei wird Ihre IP-Adresse an Google übermittelt.",
        mapPrivacyLink: "Datenschutzerklärung von Google",
        mapPrivacyUrl: "https://policies.google.com/privacy?hl=de",
        backToTop: "Nach oben",
        lightbox: "Fotovorschau",
        lightboxClose: "Vorschau schließen"
      },
      content: {
        site: { tagline: "Gästezimmer in Łeba" },
        booking: {
          url: "https://www.booking.com/hotel/pl/agra-zielony-ogrod.de.html",
          callToAction: "Freie Termine anfragen"
        },
        hero: {
          eyebrow: "Gästezimmer in Łeba",
          heading: "Grüner Garten",
          lead: "Gästezimmer 700 Meter vom Strand, mit Garten und kostenlosem Parkplatz."
        },
        about: {
          heading: "Über unser Haus",
          text: "Seit vielen Jahren empfangen wir Gäste in unserem Haus. Die Zimmer sind schlicht, sauber und gepflegt, und im grünen Garten können Sie sich nach einem Tag am Strand erholen. Hafen, Strand und Wald erreichen Sie in wenigen Gehminuten."
        },
        area: {
          heading: "Urlaub in Łeba",
          text: "Łeba ist einer der beliebtesten Urlaubsorte an der polnischen Ostsee. Von uns aus erreichen Sie zu Fuß den breiten Sandstrand (700 m) und den Hafen (350 m), und der Wald beginnt nur 50 m vom Haus entfernt. Die Wanderdünen des Slowinzischen Nationalparks liegen 8 km entfernt, der Bahnhof nur 850 m – für Ihren Urlaub in Łeba können Sie also auch bequem mit dem Zug anreisen."
        },
        garden: {
          heading: "Garten und Kunst",
          text: "Überall auf dem Grundstück erwartet Sie handgemachte Kunst: Keramik aus dem Atelier der Eigentümerin, Skulpturen und Dekorationen zwischen den Pflanzen. Es lohnt sich, in jede Ecke des Gartens zu schauen.",
          images: [
            { alt: "Dekorative Vogelfiguren zwischen Blumen vor den Balkonen", caption: "Gartenskulpturen" },
            { alt: "Keramikdekoration mit Blumen an der Wand neben den Zimmertüren", caption: "Keramik an den Wänden" },
            { alt: "Holzdekoration zwischen Pflanzen und blühenden Sträuchern im Garten", caption: "Mitten im Grünen" }
          ]
        },
        rooms: {
          heading: "Zimmer und Ausstattung",
          images: [
            { alt: "Gästezimmer mit Doppelbett, Tisch und Fernseher" },
            { alt: "Zimmer mit Doppelbett und Tisch" },
            { alt: "Bad mit Duschkabine" },
            { alt: "Zimmer mit Doppelbett und zusätzlichem Schlafplatz" },
            { alt: "Gästezimmer mit Betten" },
            { alt: "Helles Gästezimmer" },
            { alt: "Zimmer mit Bett, Fernseher und Tisch" },
            { alt: "Zimmer mit rundem Tisch und Sofa" },
            { alt: "Bett und Sofa am Fenster eines Gästezimmers" },
            { alt: "Zimmer mit Holzmöbeln" },
            { alt: "Ausstattung eines Gästezimmers" },
            { alt: "Zimmer mit Sofa und offener Tür nach draußen" }
          ],
          amenityGroups: [
            { heading: "Im Zimmer", items: ["Eigenes Bad", "Fernseher", "Kühlschrank", "WLAN", "Wasserkocher", "Schlüsselsafe"] },
            { heading: "Auf dem Grundstück", items: ["Kostenloser Parkplatz", "Gemeinschaftsküche", "Grill und Garten", "Kinderbett"] }
          ]
        },
        pricing: {
          heading: "Preise",
          note: "Der Preis hängt vom Termin und von der Aufenthaltsdauer ab. Rufen Sie uns an, um ein genaues Angebot zu erhalten.",
          rows: [
            { name: "Preis des Aufenthalts", price: "Telefonisch anfragen", unit: "individuelles Angebot" }
          ]
        },
        gallery: {
          heading: "Galerie",
          lead: "Garten, Kunsthandwerk und Gemeinschaftsbereiche.",
          images: [
            { alt: "Gästehaus und Gartenweg mit blühendem Lavendel", caption: "Ein Haus im Grünen" },
            { alt: "Nahaufnahme bunter Keramikblumen an der Fassade", caption: "Keramikblumen" },
            { alt: "Hängematte im Garten mit Blick auf das Haus und die Laube", caption: "Entspannen in der Hängematte" },
            { alt: "Keramikkatzen und -vögel an der Wand im Durchgang zwischen den Gebäuden", caption: "Eine kleine Galerie unter freiem Himmel" },
            { alt: "Schmetterling mit ausgebreiteten Flügeln auf blühendem Lavendel", caption: "Lavendelecke" },
            { alt: "Keramikdekorationen an einer weißen Wand neben einem Steinweg", caption: "Keramik an den Wänden" },
            { alt: "Gebäude mit Balkonen, umgeben von Sträuchern und einem Steinweg", caption: "Zielony Ogród aus der Nähe" },
            { alt: "Zwei verzierte Keramikkugeln zwischen Pflanzen am Gartenweg", caption: "Kunsthandwerk im Grünen" },
            { alt: "Weg zum Garten entlang einer Wand mit Keramikdekorationen", caption: "Spaziergang zwischen Kunsthandwerk" },
            { alt: "Blühender Lavendel mit einem Schmetterling zwischen den Blüten", caption: "Farben des Sommers" },
            { alt: "Nahaufnahme einer Vogelfigur im Garten vor Blumen", caption: "Gartendekorationen" },
            { alt: "Keramikkugeln und Grün entlang des Weges an der Laube", caption: "Grüne Wege" },
            { alt: "Blick auf den Durchgang mit Keramikkatzen an der Fassade", caption: "Keramik und Architektur" },
            { alt: "Holzpergola mit weißen Blüten im Garten", caption: "Ein Moment im Garten" },
            { alt: "Gästehaus umgeben von Grün und Blumen", caption: "Zielony Ogród" },
            { alt: "Tische und Bänke in einer überdachten Laube", caption: "Gemeinsame Zeit in der Laube" },
            { alt: "Eingang mit dem Schild Zielony Ogród", caption: "Herzlich willkommen" },
            { alt: "Garten am Gästehaus", caption: "Im Grünen" }
          ]
        },
        location: {
          distances: [
            { label: "Wald" },
            { label: "Hafen" },
            { label: "Strand" },
            { label: "Bahnhof" },
            { label: "Wanderdünen" }
          ]
        },
        reviews: {
          heading: "Gästebewertungen",
          items: [
            { text: "Nah am Meer, im Zentrum, angenehm. Eine sehr nette Gastgeberin und eine wunderschöne Galerie mit Kunsthandwerk nebenan. Das hat mich begeistert." },
            { text: "Ein schöner Ort, und alles ist in der Nähe." },
            { text: "Gelungener Aufenthalt, alles in Ordnung. Ich empfehle diese Unterkunft." },
            { text: "Tolle Lage, nah am Strand." },
            { text: "Es war still und ruhig. Alles war in der Nähe." }
          ]
        },
        map: { heading: "Hier beginnt Ihr Urlaub" },
        payment: {
          heading: "Bankverbindung",
          note: "Bitte bestätigen Sie vor der Zahlung telefonisch Termin, Betrag und Kontodaten. Den Verwendungszweck vereinbaren wir bei der Buchung."
        },
        contact: {
          heading: "Bis bald in Łeba",
          text: "Am einfachsten buchen Sie telefonisch. Wir beantworten gerne Ihre Fragen und helfen Ihnen bei der Zimmerwahl.",
          image: { alt: "Blick auf das Gebäude, den Garten, die Laube und den Parkplatz" },
          hours: "Wir freuen uns auf Ihren Anruf"
        }
      }
    }
  }
};
