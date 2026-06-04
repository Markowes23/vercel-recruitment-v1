(() => {
  const root = document.documentElement;
  const rolePalettes = {
    production: ['#2175d9', '#9dd7ff'],
    warehouse: ['#0b153f', '#7cc7ff'],
    warehousing: ['#0b153f', '#7cc7ff'],
    logistics: ['#146c94', '#8fe3cf'],
    construction: ['#f4b23b', '#2175d9'],
    default: ['#2175d9', '#0b153f']
  };
  const textTranslations = {
    nl: {
      'Submissions': 'Inzendingen',
      'Apply now': 'Nu solliciteren',
      'Register to Apply': 'Registreren om te solliciteren',
      'View details': 'Bekijk details',
      'Back to all jobs': 'Terug naar alle vacatures',
      'Salary': 'Salaris',
      'Hourly pay': 'Uurloon',
      'We offer': 'Wij bieden',
      'Interested?': 'Interesse?',
      'Access key': 'Toegangscode',
      'Key': 'Code',
      'Enter the submissions access key. Local default:': 'Voer de toegangscode voor inzendingen in. Lokale standaard:',
      'Private view for applicant details collected from the registration form.': 'Privéweergave van kandidaatgegevens verzameld via het registratieformulier.',
      'Open submissions': 'Inzendingen openen',
      'Refresh': 'Vernieuwen',
      'No submissions yet.': 'Nog geen inzendingen.',
      'Application submissions': 'Sollicitatie-inzendingen',
      'Application submitted': 'Sollicitatie verzonden',
      'Your application has been successfully submited. Thank You!': 'Je sollicitatie is succesvol verzonden. Bedankt!',
      'Back to jobs': 'Terug naar vacatures',
      'Production': 'Productie',
      'Warehousing': 'Magazijn',
      'Construction': 'Bouw',
      'Full-time': 'Fulltime',
      'hour': 'uur',
      'gross': 'bruto',
      'Production Operator': 'Productieoperator',
      'Assembly Line Worker': 'Assemblagelijnmedewerker',
      'Machine Operator': 'Machineoperator',
      'Quality Control Assistant': 'Kwaliteitscontrole-assistent',
      'Production Packer': 'Productieverpakker',
      'Manufacturing Assistant': 'Productieassistent',
      'Line Support Worker': 'Lijnondersteuner',
      'Food Production Operative': 'Voedingsproductiemedewerker',
      'Print Production Assistant': 'Printproductie-assistent',
      'Production Team Leader': 'Productieteamleider',
      'Shift Production Worker': 'Ploegproductiemedewerker',
      'Process Assistant': 'Procesassistent',
      'Warehouse Picker': 'Magazijnpicker',
      'Warehouse Packer': 'Magazijnverpakker',
      'Parcel Sorter': 'Pakketsorteerder',
      'Order Picker': 'Orderpicker',
      'Logistics Operative': 'Logistiek medewerker',
      'Goods-In Assistant': 'Inkomende-goederen assistent',
      'Dispatch Worker': 'Expeditiemedewerker',
      'Stockroom Assistant': 'Voorraadkamerassistent',
      'Packing Line Worker': 'Verpakkingslijnmedewerker',
      'Forklift Support Operative': 'Heftruckondersteuner',
      'E-commerce Picker': 'E-commerce picker',
      'Earthworks Laborer': 'Grondwerker',
      'Steel Structure Installer': 'Monteur staalconstructies',
      'Bridge Construction Worker': 'Brugbouwmedewerker',
      'Drywall Installer': 'Gipsplaatmonteur',
      'Roofing Worker': 'Dakwerker',
      'Paver': 'Stratenmaker',
      'Sewer Pipe Installer': 'Rioolbuismonteur',
      'Construction work in the Netherlands': 'Bouwwerk in Nederland',
      'Work in the Netherlands': 'Werk in Nederland',
      'Dutch employment contract': 'Nederlands arbeidscontract',
      'Accommodation arranged by the employer': 'Huisvesting geregeld door de werkgever',
      'Health insurance': 'Zorgverzekering',
      'Support from Polish-speaking consultants': 'Ondersteuning van Pools sprekende consultants',
      'Responsibilities': 'Verantwoordelijkheden',
      'Requirements': 'Vereisten',
      'Operate production equipment, monitor output and keep products moving safely through the line. This role reflects common production operator duties: preparing the workstation, watching machine performance, checking quality and reporting faults before they slow down the shift.': 'Bedien productieapparatuur, bewaak de output en zorg dat producten veilig door de lijn blijven bewegen. Deze functie omvat typische taken van een productieoperator: de werkplek voorbereiden, machineprestaties controleren, kwaliteit bewaken en storingen melden voordat ze de dienst vertragen.',
      'Start and stop assigned equipment where trained, feed materials, check product quality, clear minor line issues and keep accurate basic production records. Maintain a clean work area, follow safety procedures and communicate shortages, damage or technical issues quickly.': 'Start en stop toegewezen apparatuur waar je hiervoor bent ingewerkt, voer materialen aan, controleer productkwaliteit, los kleine lijnproblemen op en houd basisproductieregistraties nauwkeurig bij. Houd de werkplek schoon, volg veiligheidsprocedures en meld tekorten, schade of technische problemen snel.',
      'You must be reliable, punctual, able to follow safety instructions and comfortable working on your feet during active shifts. Basic English for safety briefings, respect for PPE rules and willingness to follow supervisor instructions are required. Previous factory, line or machine experience is helpful, but site-specific training can be provided.': 'Je bent betrouwbaar, stipt, kunt veiligheidsinstructies volgen en vindt het prettig om tijdens actieve diensten staand te werken. Basis Engels voor veiligheidsinstructies, respect voor PBM-regels en bereidheid om instructies van de leidinggevende te volgen zijn vereist. Ervaring in fabriek, lijnwerk of machinewerk is nuttig, maar training op locatie kan worden gegeven.',
      'Assemble components at a workstation or line using hand tools, fixtures or simple production equipment. The role focuses on accurate fitting, repeatable quality and careful handling of parts, similar to common assembly vacancies in manufacturing and electronics environments.': 'Monteer onderdelen aan een werkstation of lijn met handgereedschap, mallen of eenvoudige productieapparatuur. De functie draait om nauwkeurig passen, constante kwaliteit en zorgvuldig omgaan met onderdelen, zoals gebruikelijk in assemblagefuncties binnen productie- en elektronicaomgevingen.',
      'Run and monitor industrial machinery in a structured production environment. This role matches typical machine operator work: checking settings, watching output, identifying faults and supporting consistent production quality throughout the shift.': 'Bedien en bewaak industriële machines in een gestructureerde productieomgeving. Deze functie past bij typisch machineoperatorwerk: instellingen controleren, output volgen, storingen herkennen en constante productiekwaliteit tijdens de dienst ondersteunen.',
      'Support quality standards by inspecting products, components, packaging or labels before goods move forward. The role reflects common quality control assistant duties, with emphasis on observation, accurate records and clear escalation of defects.': 'Ondersteun kwaliteitsnormen door producten, onderdelen, verpakkingen of labels te controleren voordat goederen doorgaan. De functie omvat typische taken van kwaliteitscontrole, met nadruk op observatie, nauwkeurige registratie en duidelijke melding van afwijkingen.',
      'Pack, label and prepare finished goods for storage or dispatch in a busy production or warehouse setting. The work follows typical packing vacancies: checking quantities, protecting product quality and maintaining a steady pace.': 'Verpak, label en bereid afgewerkte goederen voor opslag of verzending in een drukke productie- of magazijnomgeving. Het werk bestaat uit typische verpakkingstaken: aantallen controleren, productkwaliteit beschermen en een stabiel werktempo aanhouden.',
      'Move parts and finished goods, supply workstations, assist with changeovers, prepare materials and support simple production tasks. Report shortages, keep walkways clear and follow instructions from the line lead.': 'Verplaats onderdelen en afgewerkte goederen, bevoorraad werkstations, help bij omstellingen, bereid materialen voor en ondersteun eenvoudige productietaken. Meld tekorten, houd looproutes vrij en volg instructies van de lijnleider.',
      'Support food processing, packing and hygiene-controlled production. This role reflects common food production operative duties: handling products carefully, following food safety procedures and keeping the line clean and productive.': 'Ondersteun voedselverwerking, verpakking en hygiënegestuurde productie. Deze functie omvat typische taken in voedselproductie: zorgvuldig met producten omgaan, voedselveiligheidsprocedures volgen en de lijn schoon en productief houden.',
      'Support practical industrial work in production, warehousing or construction with clear shift routines and agency support. The role is suited to reliable applicants who want steady work and practical onboarding.': 'Ondersteun praktisch industrieel werk in productie, magazijn of bouw met duidelijke dienstroosters en begeleiding van het bureau. De functie is geschikt voor betrouwbare kandidaten die stabiel werk en praktische inwerking zoeken.',
      'Follow supervisor instructions, complete assigned tasks accurately, keep the work area clean and report issues quickly. Work safely with colleagues and support busy periods or handovers.': 'Volg instructies van de leidinggevende, voer toegewezen taken nauwkeurig uit, houd de werkplek schoon en meld problemen snel. Werk veilig met collega’s en ondersteun drukke periodes of overdrachten.',
      'Support warehouse operations by picking, packing, scanning, sorting or moving goods accurately. The role reflects common warehouse vacancies where order accuracy, safe manual handling and reliable attendance are central to daily performance.': 'Ondersteun magazijnwerkzaamheden door goederen nauwkeurig te picken, verpakken, scannen, sorteren of verplaatsen. Deze functie past bij veel magazijnfuncties waar ordernauwkeurigheid, veilig handmatig werken en betrouwbare aanwezigheid centraal staan.',
      'Pack products into boxes, trays or cartons, check labels and quantities, replenish packaging materials and remove damaged items. Keep the packing station clean, follow lifting and hygiene rules and support the line during busy periods.': 'Verpak producten in dozen, trays of kartons, controleer labels en aantallen, vul verpakkingsmateriaal aan en verwijder beschadigde items. Houd de pakplek schoon, volg til- en hygiëneregels en ondersteun de lijn tijdens drukke periodes.',
      'Pick orders from locations, scan or label items, check quantities, pack goods for dispatch and keep aisles or benches tidy. Report stock differences, damaged items or equipment issues and support replenishment, returns or dispatch when needed.': 'Pick orders op locatie, scan of label artikelen, controleer aantallen, verpak goederen voor verzending en houd gangpaden of werkbanken netjes. Meld voorraadverschillen, beschadigde artikelen of apparatuurproblemen en ondersteun aanvulling, retouren of verzending waar nodig.'
    },
    pl: {
      'Submissions': 'Zgłoszenia',
      'Apply now': 'Aplikuj teraz',
      'Register to Apply': 'Zarejestruj się, aby aplikować',
      'View details': 'Zobacz szczegóły',
      'Back to all jobs': 'Wróć do ofert',
      'Salary': 'Wynagrodzenie',
      'Hourly pay': 'Stawka godzinowa',
      'We offer': 'Oferujemy',
      'Interested?': 'Zainteresowany?',
      'Access key': 'Klucz dostępu',
      'Key': 'Klucz',
      'Enter the submissions access key. Local default:': 'Wpisz klucz dostępu do zgłoszeń. Lokalny domyślny:',
      'Private view for applicant details collected from the registration form.': 'Prywatny widok danych kandydatów zebranych z formularza rejestracji.',
      'Open submissions': 'Otwórz zgłoszenia',
      'Refresh': 'Odśwież',
      'No submissions yet.': 'Nie ma jeszcze zgłoszeń.',
      'Application submissions': 'Zgłoszenia kandydatów',
      'Application submitted': 'Zgłoszenie wysłane',
      'Your application has been successfully submited. Thank You!': 'Twoje zgłoszenie zostało pomyślnie wysłane. Dziękujemy!',
      'Back to jobs': 'Wróć do ofert',
      'Production': 'Produkcja',
      'Warehousing': 'Magazyn',
      'Construction': 'Budownictwo',
      'Full-time': 'Pełny etat',
      'hour': 'godz.',
      'gross': 'brutto',
      'Production Operator': 'Operator produkcji',
      'Assembly Line Worker': 'Pracownik linii montażowej',
      'Machine Operator': 'Operator maszyn',
      'Quality Control Assistant': 'Asystent kontroli jakości',
      'Production Packer': 'Pakowacz produkcyjny',
      'Manufacturing Assistant': 'Asystent produkcji',
      'Line Support Worker': 'Pracownik wsparcia linii',
      'Food Production Operative': 'Pracownik produkcji spożywczej',
      'Print Production Assistant': 'Asystent produkcji druku',
      'Production Team Leader': 'Lider zespołu produkcyjnego',
      'Shift Production Worker': 'Pracownik produkcji zmianowej',
      'Process Assistant': 'Asystent procesu',
      'Warehouse Picker': 'Picker magazynowy',
      'Warehouse Packer': 'Pakowacz magazynowy',
      'Parcel Sorter': 'Sorter paczek',
      'Order Picker': 'Order picker',
      'Logistics Operative': 'Pracownik logistyki',
      'Goods-In Assistant': 'Asystent przyjęcia towaru',
      'Dispatch Worker': 'Pracownik wysyłki',
      'Stockroom Assistant': 'Asystent magazynu',
      'Packing Line Worker': 'Pracownik linii pakowania',
      'Forklift Support Operative': 'Pracownik wsparcia wózka widłowego',
      'E-commerce Picker': 'Picker e-commerce',
      'Earthworks Laborer': 'Pracownik robót ziemnych',
      'Steel Structure Installer': 'Monter konstrukcji stalowych',
      'Bridge Construction Worker': 'Pracownik budowy mostów',
      'Drywall Installer': 'Monter zabudowy suchej',
      'Roofing Worker': 'Pracownik dekarski',
      'Paver': 'Brukarz',
      'Sewer Pipe Installer': 'Monter rur kanalizacyjnych',
      'Construction work in the Netherlands': 'Praca budowlana w Holandii',
      'Work in the Netherlands': 'Praca w Holandii',
      'Dutch employment contract': 'Holenderska umowa o pracę',
      'Accommodation arranged by the employer': 'Zakwaterowanie organizowane przez pracodawcę',
      'Health insurance': 'Ubezpieczenie zdrowotne',
      'Support from Polish-speaking consultants': 'Wsparcie polskojęzycznych konsultantów',
      'Responsibilities': 'Obowiązki',
      'Requirements': 'Wymagania',
      'Operate production equipment, monitor output and keep products moving safely through the line. This role reflects common production operator duties: preparing the workstation, watching machine performance, checking quality and reporting faults before they slow down the shift.': 'Obsługuj urządzenia produkcyjne, monitoruj wydajność i dbaj o bezpieczny przepływ produktów przez linię. Rola obejmuje typowe obowiązki operatora produkcji: przygotowanie stanowiska, kontrolę pracy maszyn, sprawdzanie jakości i zgłaszanie usterek zanim spowolnią zmianę.',
      'Start and stop assigned equipment where trained, feed materials, check product quality, clear minor line issues and keep accurate basic production records. Maintain a clean work area, follow safety procedures and communicate shortages, damage or technical issues quickly.': 'Uruchamiaj i zatrzymuj przypisane urządzenia po przeszkoleniu, podawaj materiały, kontroluj jakość produktów, usuwaj drobne problemy na linii i prowadź podstawową dokumentację produkcji. Utrzymuj czyste stanowisko, przestrzegaj procedur bezpieczeństwa i szybko zgłaszaj braki, uszkodzenia lub problemy techniczne.',
      'You must be reliable, punctual, able to follow safety instructions and comfortable working on your feet during active shifts. Basic English for safety briefings, respect for PPE rules and willingness to follow supervisor instructions are required. Previous factory, line or machine experience is helpful, but site-specific training can be provided.': 'Musisz być osobą rzetelną, punktualną, umieć przestrzegać instrukcji bezpieczeństwa i komfortowo pracować na stojąco podczas aktywnych zmian. Wymagany jest podstawowy angielski do instruktaży BHP, przestrzeganie zasad PPE oraz gotowość do wykonywania poleceń przełożonego. Doświadczenie w fabryce, na linii lub przy maszynach jest pomocne, ale możliwe jest szkolenie na miejscu.',
      'Assemble components at a workstation or line using hand tools, fixtures or simple production equipment. The role focuses on accurate fitting, repeatable quality and careful handling of parts, similar to common assembly vacancies in manufacturing and electronics environments.': 'Montuj komponenty na stanowisku lub linii przy użyciu narzędzi ręcznych, uchwytów lub prostego sprzętu produkcyjnego. Rola koncentruje się na dokładnym dopasowaniu, powtarzalnej jakości i ostrożnym obchodzeniu się z częściami, jak w typowych ofertach montażowych w produkcji i elektronice.',
      'Run and monitor industrial machinery in a structured production environment. This role matches typical machine operator work: checking settings, watching output, identifying faults and supporting consistent production quality throughout the shift.': 'Obsługuj i monitoruj maszyny przemysłowe w uporządkowanym środowisku produkcyjnym. To typowa praca operatora maszyn: sprawdzanie ustawień, obserwowanie wyników, wykrywanie usterek i wspieranie stałej jakości produkcji przez całą zmianę.',
      'Support quality standards by inspecting products, components, packaging or labels before goods move forward. The role reflects common quality control assistant duties, with emphasis on observation, accurate records and clear escalation of defects.': 'Wspieraj standardy jakości poprzez kontrolę produktów, komponentów, opakowań lub etykiet przed dalszym etapem. Rola obejmuje typowe obowiązki asystenta kontroli jakości, z naciskiem na obserwację, dokładne zapisy i jasne zgłaszanie wad.',
      'Pack, label and prepare finished goods for storage or dispatch in a busy production or warehouse setting. The work follows typical packing vacancies: checking quantities, protecting product quality and maintaining a steady pace.': 'Pakuj, etykietuj i przygotowuj gotowe towary do magazynowania lub wysyłki w środowisku produkcyjnym albo magazynowym. Praca obejmuje typowe zadania pakowania: kontrolę ilości, ochronę jakości produktu i utrzymanie stałego tempa.',
      'Move parts and finished goods, supply workstations, assist with changeovers, prepare materials and support simple production tasks. Report shortages, keep walkways clear and follow instructions from the line lead.': 'Przenoś części i gotowe towary, zaopatruj stanowiska pracy, pomagaj przy przezbrojeniach, przygotowuj materiały i wspieraj proste zadania produkcyjne. Zgłaszaj braki, utrzymuj drogi przejścia wolne i wykonuj instrukcje lidera linii.',
      'Support food processing, packing and hygiene-controlled production. This role reflects common food production operative duties: handling products carefully, following food safety procedures and keeping the line clean and productive.': 'Wspieraj przetwarzanie żywności, pakowanie i produkcję objętą zasadami higieny. Rola obejmuje typowe obowiązki pracownika produkcji spożywczej: ostrożne obchodzenie się z produktami, przestrzeganie procedur bezpieczeństwa żywności i utrzymywanie linii w czystości oraz produktywności.',
      'Support practical industrial work in production, warehousing or construction with clear shift routines and agency support. The role is suited to reliable applicants who want steady work and practical onboarding.': 'Wspieraj praktyczne prace przemysłowe w produkcji, magazynie lub budownictwie, z jasnym rytmem zmian i wsparciem agencji. Rola jest odpowiednia dla rzetelnych kandydatów szukających stabilnej pracy i praktycznego wdrożenia.',
      'Follow supervisor instructions, complete assigned tasks accurately, keep the work area clean and report issues quickly. Work safely with colleagues and support busy periods or handovers.': 'Przestrzegaj instrukcji przełożonego, dokładnie wykonuj przydzielone zadania, utrzymuj czyste stanowisko i szybko zgłaszaj problemy. Pracuj bezpiecznie z zespołem i wspieraj okresy wzmożonej pracy lub przekazania zmiany.',
      'Support warehouse operations by picking, packing, scanning, sorting or moving goods accurately. The role reflects common warehouse vacancies where order accuracy, safe manual handling and reliable attendance are central to daily performance.': 'Wspieraj pracę magazynu poprzez dokładne kompletowanie, pakowanie, skanowanie, sortowanie lub przenoszenie towarów. Rola odpowiada typowym ofertom magazynowym, gdzie dokładność zamówień, bezpieczna praca manualna i punktualna obecność są kluczowe.',
      'Pack products into boxes, trays or cartons, check labels and quantities, replenish packaging materials and remove damaged items. Keep the packing station clean, follow lifting and hygiene rules and support the line during busy periods.': 'Pakuj produkty do pudełek, tacek lub kartonów, sprawdzaj etykiety i ilości, uzupełniaj materiały opakowaniowe i usuwaj uszkodzone towary. Utrzymuj czyste stanowisko pakowania, przestrzegaj zasad podnoszenia i higieny oraz wspieraj linię w okresach dużego obciążenia.',
      'Pick orders from locations, scan or label items, check quantities, pack goods for dispatch and keep aisles or benches tidy. Report stock differences, damaged items or equipment issues and support replenishment, returns or dispatch when needed.': 'Kompletuj zamówienia z lokalizacji, skanuj lub etykietuj artykuły, sprawdzaj ilości, pakuj towary do wysyłki i utrzymuj porządek w alejkach lub na stanowiskach. Zgłaszaj różnice magazynowe, uszkodzone towary lub problemy ze sprzętem oraz wspieraj uzupełnianie, zwroty lub wysyłkę w razie potrzeby.'
    },
    ro: {
      'Submissions': 'Aplicații',
      'Apply now': 'Aplică acum',
      'Register to Apply': 'Înregistrează-te pentru aplicare',
      'View details': 'Vezi detalii',
      'Back to all jobs': 'Înapoi la joburi',
      'Salary': 'Salariu',
      'Hourly pay': 'Plată pe oră',
      'We offer': 'Oferim',
      'Interested?': 'Interesat?',
      'Access key': 'Cheie de acces',
      'Key': 'Cheie',
      'Enter the submissions access key. Local default:': 'Introdu cheia de acces pentru aplicații. Valoare locală implicită:',
      'Private view for applicant details collected from the registration form.': 'Vizualizare privată a detaliilor candidaților colectate din formularul de înregistrare.',
      'Open submissions': 'Deschide aplicațiile',
      'Refresh': 'Reîmprospătează',
      'No submissions yet.': 'Nu există aplicații încă.',
      'Application submissions': 'Aplicațiile candidaților',
      'Application submitted': 'Aplicație trimisă',
      'Your application has been successfully submited. Thank You!': 'Aplicația ta a fost trimisă cu succes. Mulțumim!',
      'Back to jobs': 'Înapoi la joburi',
      'Production': 'Producție',
      'Warehousing': 'Depozitare',
      'Construction': 'Construcții',
      'Full-time': 'Normă întreagă',
      'hour': 'oră',
      'gross': 'brut',
      'Production Operator': 'Operator producție',
      'Assembly Line Worker': 'Lucrător linie de asamblare',
      'Machine Operator': 'Operator mașini',
      'Quality Control Assistant': 'Asistent control calitate',
      'Production Packer': 'Ambalator producție',
      'Manufacturing Assistant': 'Asistent producție',
      'Line Support Worker': 'Lucrător suport linie',
      'Food Production Operative': 'Lucrător producție alimentară',
      'Print Production Assistant': 'Asistent producție print',
      'Production Team Leader': 'Lider echipă producție',
      'Shift Production Worker': 'Lucrător producție în schimburi',
      'Process Assistant': 'Asistent proces',
      'Warehouse Picker': 'Picker depozit',
      'Warehouse Packer': 'Ambalator depozit',
      'Parcel Sorter': 'Sortator colete',
      'Order Picker': 'Order picker',
      'Logistics Operative': 'Lucrător logistică',
      'Goods-In Assistant': 'Asistent recepție marfă',
      'Dispatch Worker': 'Lucrător expediere',
      'Stockroom Assistant': 'Asistent stocuri',
      'Packing Line Worker': 'Lucrător linie ambalare',
      'Forklift Support Operative': 'Lucrător suport stivuitor',
      'E-commerce Picker': 'Picker e-commerce',
      'Earthworks Laborer': 'Lucrător terasamente',
      'Steel Structure Installer': 'Montator structuri metalice',
      'Bridge Construction Worker': 'Lucrător construcții poduri',
      'Drywall Installer': 'Montator gips-carton',
      'Roofing Worker': 'Lucrător acoperișuri',
      'Paver': 'Pavator',
      'Sewer Pipe Installer': 'Montator conducte canalizare',
      'Construction work in the Netherlands': 'Muncă în construcții în Țările de Jos',
      'Work in the Netherlands': 'Muncă în Țările de Jos',
      'Dutch employment contract': 'Contract de muncă olandez',
      'Accommodation arranged by the employer': 'Cazare organizată de angajator',
      'Health insurance': 'Asigurare medicală',
      'Support from Polish-speaking consultants': 'Suport din partea consultanților vorbitori de poloneză',
      'Responsibilities': 'Responsabilități',
      'Requirements': 'Cerințe',
      'Operate production equipment, monitor output and keep products moving safely through the line. This role reflects common production operator duties: preparing the workstation, watching machine performance, checking quality and reporting faults before they slow down the shift.': 'Operează echipamente de producție, monitorizează rezultatele și menține fluxul produselor în siguranță pe linie. Rolul include sarcini obișnuite de operator producție: pregătirea postului, supravegherea performanței utilajelor, verificarea calității și raportarea defecțiunilor înainte ca acestea să încetinească schimbul.',
      'Start and stop assigned equipment where trained, feed materials, check product quality, clear minor line issues and keep accurate basic production records. Maintain a clean work area, follow safety procedures and communicate shortages, damage or technical issues quickly.': 'Pornește și oprește echipamentele alocate după instruire, alimentează materiale, verifică produsul, rezolvă mici probleme de linie și păstrează evidențe de bază ale producției. Menține zona curată, respectă procedurile de siguranță și comunică rapid lipsurile, daunele sau problemele tehnice.',
      'You must be reliable, punctual, able to follow safety instructions and comfortable working on your feet during active shifts. Basic English for safety briefings, respect for PPE rules and willingness to follow supervisor instructions are required. Previous factory, line or machine experience is helpful, but site-specific training can be provided.': 'Trebuie să fii de încredere, punctual, capabil să urmezi instrucțiuni de siguranță și confortabil cu munca în picioare în timpul schimburilor active. Sunt necesare cunoștințe de bază de engleză pentru instructaje, respectarea regulilor PPE și disponibilitatea de a urma instrucțiunile supervizorului. Experiența în fabrică, pe linie sau la mașini este utilă, dar se poate oferi instruire la locul de muncă.',
      'Assemble components at a workstation or line using hand tools, fixtures or simple production equipment. The role focuses on accurate fitting, repeatable quality and careful handling of parts, similar to common assembly vacancies in manufacturing and electronics environments.': 'Asamblează componente la un post de lucru sau pe linie folosind unelte manuale, dispozitive sau echipamente simple de producție. Rolul se concentrează pe potrivire precisă, calitate constantă și manipulare atentă a pieselor, ca în posturile obișnuite de asamblare din producție și electronică.',
      'Run and monitor industrial machinery in a structured production environment. This role matches typical machine operator work: checking settings, watching output, identifying faults and supporting consistent production quality throughout the shift.': 'Operează și monitorizează utilaje industriale într-un mediu de producție structurat. Rolul corespunde muncii tipice de operator mașini: verificarea setărilor, urmărirea rezultatelor, identificarea defecțiunilor și susținerea calității constante pe durata schimbului.',
      'Support quality standards by inspecting products, components, packaging or labels before goods move forward. The role reflects common quality control assistant duties, with emphasis on observation, accurate records and clear escalation of defects.': 'Susține standardele de calitate prin inspectarea produselor, componentelor, ambalajelor sau etichetelor înainte ca bunurile să avanseze. Rolul include sarcini obișnuite de asistent control calitate, cu accent pe observație, evidențe exacte și raportarea clară a defectelor.',
      'Pack, label and prepare finished goods for storage or dispatch in a busy production or warehouse setting. The work follows typical packing vacancies: checking quantities, protecting product quality and maintaining a steady pace.': 'Ambalează, etichetează și pregătește produsele finite pentru depozitare sau expediere într-un mediu aglomerat de producție sau depozit. Munca include sarcini tipice de ambalare: verificarea cantităților, protejarea calității produsului și menținerea unui ritm constant.',
      'Move parts and finished goods, supply workstations, assist with changeovers, prepare materials and support simple production tasks. Report shortages, keep walkways clear and follow instructions from the line lead.': 'Mută piese și produse finite, aprovizionează posturile de lucru, ajută la schimbări, pregătește materiale și susține sarcini simple de producție. Raportează lipsurile, menține căile de acces libere și urmează instrucțiunile liderului de linie.',
      'Support food processing, packing and hygiene-controlled production. This role reflects common food production operative duties: handling products carefully, following food safety procedures and keeping the line clean and productive.': 'Susține procesarea alimentelor, ambalarea și producția controlată igienic. Rolul include sarcini obișnuite de producție alimentară: manipularea atentă a produselor, respectarea procedurilor de siguranță alimentară și menținerea liniei curate și productive.',
      'Support practical industrial work in production, warehousing or construction with clear shift routines and agency support. The role is suited to reliable applicants who want steady work and practical onboarding.': 'Susține munca industrială practică în producție, depozitare sau construcții, cu rutine clare de schimb și suport din partea agenției. Rolul este potrivit pentru candidați de încredere care doresc muncă stabilă și integrare practică.',
      'Follow supervisor instructions, complete assigned tasks accurately, keep the work area clean and report issues quickly. Work safely with colleagues and support busy periods or handovers.': 'Urmează instrucțiunile supervizorului, finalizează sarcinile alocate cu acuratețe, menține zona de lucru curată și raportează rapid problemele. Lucrează în siguranță cu colegii și susține perioadele aglomerate sau predările de schimb.',
      'Support warehouse operations by picking, packing, scanning, sorting or moving goods accurately. The role reflects common warehouse vacancies where order accuracy, safe manual handling and reliable attendance are central to daily performance.': 'Susține operațiunile de depozit prin picking, ambalare, scanare, sortare sau mutarea precisă a bunurilor. Rolul reflectă posturi obișnuite de depozit unde acuratețea comenzilor, manipularea manuală sigură și prezența fiabilă sunt esențiale.',
      'Pack products into boxes, trays or cartons, check labels and quantities, replenish packaging materials and remove damaged items. Keep the packing station clean, follow lifting and hygiene rules and support the line during busy periods.': 'Ambalează produse în cutii, tăvi sau cartoane, verifică etichetele și cantitățile, completează materialele de ambalare și elimină articolele deteriorate. Menține stația de ambalare curată, respectă regulile de ridicare și igienă și susține linia în perioade aglomerate.',
      'Pick orders from locations, scan or label items, check quantities, pack goods for dispatch and keep aisles or benches tidy. Report stock differences, damaged items or equipment issues and support replenishment, returns or dispatch when needed.': 'Pregătește comenzi din locații, scanează sau etichetează articole, verifică cantități, ambalează bunuri pentru expediere și menține culoarele sau mesele ordonate. Raportează diferențe de stoc, articole deteriorate sau probleme cu echipamentele și susține reaprovizionarea, retururile sau expedierea când este necesar.'
    }
  };

  function escapeXml(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[char]);
  }

  function translateDynamicText(value, lang) {
    if (lang === 'en') return value;
    const dictionary = textTranslations[lang] || {};
    const normalized = String(value).replace(/\s+/g, ' ').trim();
    if (!normalized) return value;
    if (dictionary[normalized]) return dictionary[normalized];

    const applyMatch = normalized.match(/^Register online for (.+)\. Add your contact details, availability, preferred shift pattern and CV if you have one\. Vercel Recruitment BV will review your application and contact you about the next steps\. Client company names and site details are not published on this advert\.$/);
    if (applyMatch) {
      const role = translateDynamicText(applyMatch[1], lang);
      if (lang === 'nl') return `Registreer online voor ${role}. Voeg je contactgegevens, beschikbaarheid, gewenste ploegendienst en CV toe als je die hebt. Vercel Recruitment BV beoordeelt je sollicitatie en neemt contact met je op over de volgende stappen. Namen van klantbedrijven en locatiedetails worden niet in deze advertentie gepubliceerd.`;
      if (lang === 'pl') return `Zarejestruj się online na stanowisko ${role}. Dodaj dane kontaktowe, dostępność, preferowany system zmianowy oraz CV, jeśli je masz. Vercel Recruitment BV sprawdzi Twoje zgłoszenie i skontaktuje się z Tobą w sprawie kolejnych kroków. Nazwy firm klientów i szczegóły lokalizacji nie są publikowane w tym ogłoszeniu.`;
      if (lang === 'ro') return `Înregistrează-te online pentru ${role}. Adaugă datele de contact, disponibilitatea, schimbul preferat și CV-ul dacă îl ai. Vercel Recruitment BV îți va analiza aplicația și te va contacta pentru pașii următori. Numele companiilor client și detaliile locației nu sunt publicate în acest anunț.`;
    }

    let translated = normalized;
    Object.entries(dictionary)
      .filter(([source]) => source.length > 2 && translated.includes(source))
      .sort((a, b) => b[0].length - a[0].length)
      .forEach(([source, target]) => {
        translated = translated.split(source).join(target);
      });

    translated = translated
      .replace(/\bNetherlands\b/g, lang === 'nl' ? 'Nederland' : (lang === 'pl' ? 'Holandia' : 'Țările de Jos'))
      .replace(/\bTilburg\b/g, 'Tilburg')
      .replace(/\bWaalwijk\b/g, 'Waalwijk')
      .replace(/€([0-9.,]+)\/hour/g, (_match, amount) => `€${amount}/${dictionary.hour || 'hour'}`)
      .replace(/([0-9.,]+) € gross \/ hour/g, (_match, amount) => `${amount} € ${dictionary.gross || 'gross'} / ${dictionary.hour || 'hour'}`)
      .replace(/([0-9.,]+) € gross\/hour/g, (_match, amount) => `${amount} € ${dictionary.gross || 'gross'}/${dictionary.hour || 'hour'}`);

    return translated;
  }

  function translatePage(lang) {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        if (parent.closest('script, style, noscript, stripe-buy-button')) return NodeFilter.FILTER_REJECT;
        if (parent.closest('.brand, .language-switcher')) return NodeFilter.FILTER_REJECT;
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((node) => {
      if (!node.parentElement.dataset.i18nSource) {
        node.parentElement.dataset.i18nSource = node.nodeValue.replace(/\s+/g, ' ').trim();
      }
      node.nodeValue = translateDynamicText(node.parentElement.dataset.i18nSource, lang);
    });

    document.querySelectorAll('[aria-label], img[alt], input[placeholder], button[title]').forEach((element) => {
      ['aria-label', 'alt', 'placeholder', 'title'].forEach((attribute) => {
        if (!element.hasAttribute(attribute)) return;
        const sourceKey = `i18n${attribute.replace(/(^|-)([a-z])/g, (_m, _sep, char) => char.toUpperCase())}`;
        if (!element.dataset[sourceKey]) element.dataset[sourceKey] = element.getAttribute(attribute);
        element.setAttribute(attribute, translateDynamicText(element.dataset[sourceKey], lang));
      });
    });
  }

  function roleKey(title, category) {
    const text = `${title} ${category}`.toLowerCase();
    if (text.includes('construction') || text.includes('site') || text.includes('road') || text.includes('ground') || text.includes('demolition')) return 'construction';
    if (text.includes('warehouse') || text.includes('picker') || text.includes('packer') || text.includes('sorter') || text.includes('stock') || text.includes('dispatch')) return 'warehouse';
    if (text.includes('logistics') || text.includes('forklift') || text.includes('loader') || text.includes('pallet')) return 'logistics';
    if (text.includes('production') || text.includes('assembly') || text.includes('machine') || text.includes('manufacturing') || text.includes('quality') || text.includes('line')) return 'production';
    return 'default';
  }

  function iconPath(key) {
    if (key === 'construction') {
      return '<path d="M204 286h232" stroke="#fff" stroke-width="18" stroke-linecap="round"/><path d="M238 286l52-112h60l52 112" fill="none" stroke="#fff" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/><path d="M264 232h112" stroke="#fff" stroke-width="14" stroke-linecap="round"/>';
    }
    if (key === 'warehouse') {
      return '<path d="M214 190h212v128H214z" fill="none" stroke="#fff" stroke-width="18" stroke-linejoin="round"/><path d="M214 230h212M282 190v128M358 190v128" stroke="#fff" stroke-width="14" stroke-linecap="round"/>';
    }
    if (key === 'logistics') {
      return '<path d="M178 242h232v72H178zM410 266h46l34 48h-80z" fill="none" stroke="#fff" stroke-width="18" stroke-linejoin="round"/><circle cx="232" cy="326" r="20" fill="#fff"/><circle cx="434" cy="326" r="20" fill="#fff"/>';
    }
    return '<path d="M204 236h232v74H204z" fill="none" stroke="#fff" stroke-width="18" stroke-linejoin="round"/><circle cx="260" cy="236" r="40" fill="none" stroke="#fff" stroke-width="16"/><circle cx="380" cy="236" r="40" fill="none" stroke="#fff" stroke-width="16"/><path d="M260 196v80M220 236h80M380 196v80M340 236h80" stroke="#fff" stroke-width="12" stroke-linecap="round"/>';
  }

  function generatedThumb(title, category) {
    const key = roleKey(title, category);
    const [start, end] = rolePalettes[key] || rolePalettes.default;
    const safeTitle = escapeXml(title || 'Open role');
    const safeCategory = escapeXml(category || 'Recruitment');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" role="img" aria-label="${safeTitle} generated advert image"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${start}"/><stop offset="1" stop-color="${end}"/></linearGradient><filter id="s" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="16" stdDeviation="16" flood-color="#0b153f" flood-opacity=".22"/></filter></defs><rect width="640" height="360" rx="28" fill="#f8fbff"/><rect x="34" y="34" width="572" height="292" rx="28" fill="url(#g)"/><circle cx="92" cy="78" r="72" fill="#fff" opacity=".14"/><circle cx="560" cy="312" r="120" fill="#fff" opacity=".12"/><g filter="url(#s)">${iconPath(key)}</g><rect x="54" y="52" width="138" height="34" rx="17" fill="#fff" opacity=".92"/><text x="76" y="75" font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="700" fill="#0b153f">${safeCategory}</text><text x="54" y="310" font-family="Arial, Helvetica, sans-serif" font-size="24" font-weight="700" fill="#fff">${safeTitle}</text></svg>`;
    return `data:image/png;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  function cardInfo(card) {
    const title = card.querySelector('h3')?.textContent?.trim()
      || document.querySelector('.job-hero-detail h1')?.textContent?.trim()
      || 'Open role';
    const category = card.querySelector('.badge')?.textContent?.trim()
      || document.querySelector('.job-hero-detail .lead')?.textContent?.split('•')?.[2]?.trim()
      || 'Recruitment';
    return { title, category };
  }

  function applyGeneratedThumb(img, title, category) {
    if (!img || img.dataset.generatedThumb === 'true') return;
    img.dataset.generatedThumb = 'true';
    img.src = generatedThumb(title, category);
    img.alt = `${title} generated advert image`;
    img.classList.add('generated-job-thumb');
  }

  function ensureJobThumbnails() {
    document.querySelectorAll('.job-card').forEach((card) => {
      const { title, category } = cardInfo(card);
      let thumb = card.querySelector('.job-thumb');
      if (!thumb) {
        thumb = document.createElement('img');
        thumb.className = 'job-thumb generated-job-thumb';
        card.prepend(thumb);
        applyGeneratedThumb(thumb, title, category);
      } else {
        thumb.addEventListener('error', () => applyGeneratedThumb(thumb, title, category), { once: true });
        if (!thumb.getAttribute('src')) applyGeneratedThumb(thumb, title, category);
      }
    });

    document.querySelectorAll('.job-hero-image').forEach((img) => {
      const { title, category } = cardInfo(document);
      img.addEventListener('error', () => applyGeneratedThumb(img, title, category), { once: true });
      if (!img.getAttribute('src')) applyGeneratedThumb(img, title, category);
    });
  }

  function ensureAdditionalJobCards() {
    const grid = document.querySelector('.job-grid');
    if (!grid) return;

    const jobs = [
      {
        href: '/jobs/job-26-pracownik-produkcji-prefabrykatow.html',
        image: '/assets/images/jobs/bud6.png',
        title: 'Precast Concrete Production Worker',
        category: 'Production',
        metaEn: 'Tilburg, Eindhoven, Haga • Full-time • 20,06 €/hour',
        metaPl: 'Tilburg, Eindhoven, Haga • Full-time • 20,06 €/hour'
      },
      {
        href: '/jobs/job-27-pracownik-robot-ziemnych.html',
        image: '/assets/images/jobs/bud1.png',
        title: 'Earthworks Laborer',
        category: 'Construction',
        metaEn: 'Netherlands • Full-time • 18,65 €/hour',
        metaPl: 'Netherlands • Full-time • 18,65 €/hour'
      },
      {
        href: '/jobs/job-28-monter-konstrukcji-stalowych.html',
        image: '/assets/images/jobs/bud2.png',
        title: 'Steel Structure Installer',
        category: 'Construction',
        metaEn: 'Netherlands • Full-time • 22,54 €/hour',
        metaPl: 'Netherlands • Full-time • 22,54 €/hour'
      },
      {
        href: '/jobs/job-29-pracownik-budowy-mostow.html',
        image: '/assets/images/jobs/bud3.png',
        title: 'Bridge Construction Worker',
        category: 'Construction',
        metaEn: 'Netherlands • Full-time • 21,35 €/hour',
        metaPl: 'Netherlands • Full-time • 21,35 €/hour'
      },
      {
        href: '/jobs/job-30-monter-zabudowy-suchej.html',
        image: '/assets/images/jobs/bud4.png',
        title: 'Drywall Installer',
        category: 'Construction',
        metaEn: 'Netherlands • Full-time • 19,20 €/hour',
        metaPl: 'Netherlands • Full-time • 19,20 €/hour'
      },
      {
        href: '/jobs/job-31-pracownik-dekarski.html',
        image: '/assets/images/jobs/bud5.png',
        title: 'Roofing Worker',
        category: 'Construction',
        metaEn: 'Netherlands • Full-time • 20,75 €/hour',
        metaPl: 'Netherlands • Full-time • 20,75 €/hour'
      },
      {
        href: '/jobs/job-32-brukarz.html',
        image: '/assets/images/jobs/bud7.png',
        title: 'Paver',
        category: 'Construction',
        metaEn: 'Netherlands • Full-time • 19,85 €/hour',
        metaPl: 'Netherlands • Full-time • 19,85 €/hour'
      },
      {
        href: '/jobs/job-33-monter-rur-kanalizacyjnych.html',
        image: '/assets/images/jobs/bud8.png',
        title: 'Sewer Pipe Installer',
        category: 'Construction',
        metaEn: 'Netherlands • Full-time • 21,90 €/hour',
        metaPl: 'Netherlands • Full-time • 21,90 €/hour'
      }
    ];

    jobs.forEach((job) => {
      if (document.querySelector(`[data-href="${job.href}"]`)) return;
      const card = document.createElement('article');
      card.className = 'job-card';
      card.dataset.href = job.href;
      card.tabIndex = 0;
      card.role = 'link';
      card.setAttribute('aria-label', `View details for ${job.title}`);
      card.innerHTML = `<img class="job-thumb" loading="eager" decoding="async" src="${job.image}" alt="${job.title} thumbnail"/><span class="badge">${job.category}</span><h3>${job.title}</h3><p><span class="lang-copy lang-en">${job.metaEn}</span><span class="lang-copy lang-nl">${job.metaEn}</span><span class="lang-copy lang-pl">${job.metaPl}</span><span class="lang-copy lang-ro">${job.metaEn}</span></p><a class="link" href="${job.href}"><span class="lang-copy lang-en">View details</span><span class="lang-copy lang-nl">View details</span><span class="lang-copy lang-pl">View details</span><span class="lang-copy lang-ro">View details</span></a>`;
      grid.append(card);
    });
  }

  function ensureJobCardNavigation() {
    document.querySelectorAll('.job-card[data-href]').forEach((card) => {
      card.addEventListener('click', (event) => {
        if (event.target.closest('a, button, input, select, textarea')) return;
        window.location.href = card.dataset.href;
      });
      card.addEventListener('keydown', (event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        window.location.href = card.dataset.href;
      });
    });
  }

  function ensureRegistrationRedirect() {
    document.querySelectorAll('.registration-form').forEach((form) => {
      const submitButton = form.querySelector('.submit-application');
      const stripeButton = form.querySelector('stripe-buy-button');
      let stripeClicked = false;

      if (submitButton && stripeButton) {
        submitButton.disabled = true;
        submitButton.setAttribute('aria-disabled', 'true');
        submitButton.title = 'Press the Stripe Subscribe button first';

        const enableSubmit = () => {
          stripeClicked = true;
          submitButton.disabled = false;
          submitButton.setAttribute('aria-disabled', 'false');
          submitButton.removeAttribute('title');
        };

        stripeButton.addEventListener('click', enableSubmit, { once: true, capture: true });
        stripeButton.addEventListener('keydown', (event) => {
          if (event.key === 'Enter' || event.key === ' ') enableSubmit();
        }, { once: true, capture: true });
      }

      form.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (submitButton?.disabled || (stripeButton && !stripeClicked)) return;
        if (!form.reportValidity()) return;

        const formData = new FormData(form);
        const cvFile = formData.get('cv');
        const payload = {
          name: formData.get('name') || '',
          surname: formData.get('surname') || '',
          email: formData.get('email') || '',
          phone: formData.get('phone') || '',
          dateOfBirth: formData.get('date_of_birth') || '',
          address: formData.get('address') || '',
          driversLicence: formData.get('drivers_licence_yes') ? 'yes' : (formData.get('drivers_licence_no') ? 'no' : ''),
          bsnNumber: formData.get('bsn_number') || '',
          accountName: formData.get('account_name') || '',
          iban: formData.get('iban') || '',
          accountVerificationConfirmed: Boolean(formData.get('account_verification_confirmation')),
          dataProcessingAuthorized: Boolean(formData.get('data_processing_authorization')),
          cv: cvFile && cvFile.name ? {
            name: cvFile.name,
            type: cvFile.type,
            size: cvFile.size,
            lastModified: cvFile.lastModified
          } : null
        };

        try {
          const response = await fetch('/api/submissions', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });
          if (!response.ok) throw new Error('Submission could not be saved.');
          window.location.href = '/application-success.html';
        } catch {
          alert('Your application could not be saved. Please try again or contact info@vercelrecruitment.nl.');
        }
      });
    });
  }

  function setLang(lang) {
    root.dataset.lang = lang;
    root.lang = lang;
    localStorage.setItem('vrb-lang', lang);
    document.querySelectorAll('[data-set-lang]').forEach((button) => {
      button.classList.toggle('active', button.dataset.setLang === lang);
      button.setAttribute('aria-pressed', String(button.dataset.setLang === lang));
    });
    translatePage(lang);
  }
  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-set-lang]');
    if (button) setLang(button.dataset.setLang);
  });
  ensureAdditionalJobCards();
  ensureJobThumbnails();
  ensureJobCardNavigation();
  ensureRegistrationRedirect();
  setLang(localStorage.getItem('vrb-lang') || 'en');
})();
