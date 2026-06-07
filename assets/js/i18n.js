/* =====================================================================
   SIBO ESTATE — Praha 6 landing — translations (CZ · EN · RU · DE · UA)
   --------------------------------------------------------------------
   To edit copy: change the strings below. Every visible text on the page
   is keyed here. `cap.*` and `room.*` feed the gallery and floor plan.
   Strings ending in markup (<em>, <span>, <a>) are rendered as HTML.
   ===================================================================== */
window.I18N = {
  // language switcher order + labels
  langs: [
    { code: 'cs', label: 'Čeština',     short: 'CZ' },
    { code: 'en', label: 'English',     short: 'EN' },
    { code: 'ru', label: 'Русский',     short: 'RU' },
    { code: 'de', label: 'Deutsch',     short: 'DE' },
    { code: 'uk', label: 'Українська',  short: 'UA' }
  ],

  dict: {
    /* =============================== CZ =============================== */
    cs: {
      'nav.cta': 'Domluvit prohlídku',
      'nav.gallery': 'Galerie', 'nav.layout': 'Dispozice', 'nav.params': 'Parametry',
      'nav.location': 'Lokalita', 'nav.contact': 'Kontakt',

      'hero.eyebrow': 'Praha 6 · Areál Hvězda · Na vyžádání exkluzivně',
      'hero.h1': 'Prostorný byt <em>5+1</em> v uzavřeném areálu se zelení',
      'hero.fact1': '5+1 s balkonem', 'hero.fact3': '3. patro / 5', 'hero.fact4': 'Praha 6',
      'price.label': 'Cena', 'price.request': 'Cena na vyžádání',
      'hero.cta': 'Domluvit prohlídku', 'hero.gallery': 'Prohlédnout galerii', 'hero.scroll': 'Procházet',

      'intro.eyebrow': 'O nemovitosti',
      'intro.h2': 'Velkorysý rodinný domov v jednom z nejžádanějších míst Prahy 6',
      'intro.hl1': 'm² užitné plochy', 'intro.hl2': 'dispozice s balkonem',
      'intro.hl3': 'ložnice + pracovna', 'intro.hl4': 'koupelna + samostatné WC',
      'intro.p1': 'Byt 5+1 o ploše 173 m² se nachází v oblíbeném rezidenčním Areálu Hvězda — uzavřeném soukromém areálu se zelení, klidem a bezpečím přímo nad oborou Hvězda. Celý byt leží v jednom podlaží, což přináší pohodlné každodenní fungování pro celou rodinu.',
      'intro.p2': 'Dispozice nabízí velkorysý obývací pokoj s jídelnou, samostatnou kuchyni, tři ložnice, pracovnu, koupelnu a samostatné WC. Interiér byl realizován z kvalitních a nadstandardních materiálů a jeho charakter umožňuje snadnou úpravu do moderního bydlení podle vkusu nového majitele.',
      'intro.p3': 'Ke komfortu patří balkon s výhledem do zeleně, parkování v podzemní garáži, klimatizace, sklep a dostatek úložného prostoru. Pár kroků k metru Petřiny, tramvaji i kompletní občanské vybavenosti.',

      'gallery.eyebrow': 'Galerie', 'gallery.title': 'Prohlídka interiéru',
      'gallery.lead': 'Klikněte na libovolnou fotografii pro zvětšení. Reprezentativní pokoje, denní světlo a poctivé materiály.',

      'fp.eyebrow': 'Dispozice', 'fp.title': 'Interaktivní půdorys',
      'fp.lead': 'Půdorys celého bytu a náhled jednotlivých místností. Vyberte místnost a prohlédněte si ji.',
      'fp.plan_caption': 'Půdorys bytu — 5+1, 173 m²',

      'params.eyebrow': 'Parametry', 'params.title': 'Klíčové údaje',
      'params.dispozice': 'Dispozice', 'params.plocha': 'Užitná plocha',
      'params.balkon': 'Balkon', 'params.balkon_v': 'Ano, výhled do zeleně',
      'params.patro': 'Patro', 'params.patro_v': '3. z 5',
      'params.konstrukce': 'Konstrukce', 'params.konstrukce_v': 'Cihlová',
      'params.stav': 'Stav', 'params.stav_v': 'Velmi dobrý',
      'params.koupelny': 'Koupelna', 'params.koupelny_v': '1', 'params.wc': 'WC', 'params.wc_v': 'Samostatné',
      'params.kuchyne': 'Kuchyně', 'params.kuchyne_v': 'Samostatná',
      'params.parkovani': 'Parkování', 'params.parkovani_v': 'Podzemní garáž',
      'params.sklep': 'Sklep', 'params.ano': 'Ano',
      'params.klimatizace': 'Klimatizace', 'params.penb': 'PENB', 'params.penb_v': 'Nehospodárná',

      'loc.eyebrow': 'Lokalita', 'loc.title': 'Praha 6 — Petřiny &amp; obora Hvězda',
      'loc.lead': 'Z důvodu soukromí zobrazujeme pouze širší lokalitu, nikoli přesnou adresu. Tu rádi sdělíme při prohlídce.',
      'loc.mapnote': 'Orientační lokalita — Praha 6, Petřiny',
      'loc.p1h': 'Zeleň na dosah', 'loc.p1p': 'Obora Hvězda a Divoká Šárka pár minut chůze — lesy, vyhlídky a klid uprostřed města.',
      'loc.p2h': 'Metro &amp; doprava', 'loc.p2p': 'Stanice metra Petřiny (linka A) a tramvaj v pěší vzdálenosti, rychlé spojení na Letnou i letiště.',
      'loc.p3h': 'Školy a vybavenost', 'loc.p3p': 'Mateřské i základní školy, gymnázia, fakulty ČVUT a kompletní občanská vybavenost v okolí.',
      'loc.p4h': 'Prestiž a bezpečí', 'loc.p4p': 'Vyhledávaná rezidenční adresa Prahy 6 v uzavřeném areálu — diskrétní, klidné a bezpečné prostředí.',

      'agent.eyebrow': 'Váš makléř', 'agent.title': 'Osobní průvodce nemovitostí',
      'agent.photo_ph': 'Místo pro fotografii makléře — /assets/images/agent.jpg',
      'agent.role': 'Realitní makléř', 'agent.more': 'Více o Sibo Estate',

      'contact.eyebrow': 'Kontakt', 'contact.h2': 'Domluvte si nezávaznou prohlídku',
      'contact.lead': 'Napište nám a ozveme se vám zpravidla do 24 hodin. Rádi zodpovíme dotazy a sdělíme přesnou adresu.',
      'form.name': "Jméno a příjmení <span class='req'>*</span>", 'form.name_ph': 'Vaše jméno',
      'form.phone': "Telefon <span class='req'>*</span>", 'form.phone_ph': '+420 …',
      'form.email': "E-mail <span class='req'>*</span>", 'form.email_ph': 'vas@email.cz',
      'form.message': 'Zpráva', 'form.message_ph': 'Mám zájem o prohlídku bytu 5+1 v Areálu Hvězda…',
      'form.consent': "Souhlasím se zpracováním osobních údajů za účelem vyřízení mé poptávky v souladu se <a href='https://www.sibo-estate.com' target='_blank' rel='noopener'>zásadami ochrany osobních údajů</a>. <span class='req'>*</span>",
      'form.submit': 'Odeslat poptávku',
      'form.note': '* Povinné údaje. Vaše údaje použijeme výhradně pro vyřízení této poptávky.',
      'success.title': 'Děkujeme!', 'success.p': 'Vaše poptávka byla odeslána. Ozveme se vám co nejdříve, zpravidla do 24 hodin.',

      'pdf.h3': 'Kompletní prezentace nemovitosti',
      'pdf.p': 'Jednostránková prezentace formátu A4 s fotografiemi, parametry a cenou — ke stažení.',
      'pdf.btn': 'Stáhnout prezentaci (PDF)',

      'footer.brand': 'L.F.SIBO s.r.o. — prémiová realitní kancelář v Praze. 17 let na českém a evropském trhu. Správa, prodej a investice do nemovitostí.',
      'footer.col1': 'Nemovitost', 'footer.col2': 'Kontakt',
      'footer.rights': 'Všechna práva vyhrazena.',
      'footer.privacy': 'Z důvodu ochrany soukromí neuvádíme přesnou adresu nemovitosti. · Fotografie ilustrační.',

      'cap.living_dining': 'Obývací pokoj s jídelnou', 'cap.dining': 'Jídelna', 'cap.living': 'Obývací pokoj',
      'cap.kitchen': 'Kuchyně', 'cap.bedroom': 'Ložnice', 'cap.study': 'Pracovna / knihovna',
      'cap.bathroom': 'Koupelna', 'cap.hall': 'Vstupní hala', 'cap.corridor': 'Chodba',
      'cap.kids': 'Dětský pokoj', 'cap.wc': 'Samostatné WC', 'cap.balcony': 'Balkon', 'cap.garage': 'Podzemní garáž', 'cap.exterior': 'Pohled na dům', 'cap.aerial': 'Letecký pohled', 'cap.connectivity': 'Doprava a vybavenost',
      'room.kitchen_sep': 'Samostatná kuchyně', 'room.bed1': 'Ložnice I', 'room.bed2': 'Ložnice II', 'room.bed3': 'Ložnice III',
      'room.kids': 'Dětský pokoj', 'room.wc': 'Samostatné WC', 'room.parking': 'Parkovací místo',
      'room.study': 'Pracovna', 'room.bathrooms2': 'Koupelny (2×)', 'room.hall': 'Vstupní hala'
    },

    /* =============================== EN =============================== */
    en: {
      'nav.cta': 'Book a viewing',
      'nav.gallery': 'Gallery', 'nav.layout': 'Layout', 'nav.params': 'Details',
      'nav.location': 'Location', 'nav.contact': 'Contact',

      'hero.eyebrow': 'Prague 6 · Areál Hvězda · Exclusively on request',
      'hero.h1': 'A spacious <em>5+1</em> apartment in a gated green estate',
      'hero.fact1': '5+1 with balcony', 'hero.fact3': '3rd floor / 5', 'hero.fact4': 'Prague 6',
      'price.label': 'Price', 'price.request': 'Price on request',
      'hero.cta': 'Book a viewing', 'hero.gallery': 'View gallery', 'hero.scroll': 'Scroll',

      'intro.eyebrow': 'The residence',
      'intro.h2': "A generous family home in one of Prague 6's most coveted addresses",
      'intro.hl1': 'm² living area', 'intro.hl2': 'layout with balcony',
      'intro.hl3': 'bedrooms + study', 'intro.hl4': 'bathroom + separate WC',
      'intro.p1': 'This 173 m² five-room apartment sits within the sought-after Areál Hvězda residence — a gated, private estate of greenery, calm and security right beside the Hvězda game reserve. The entire home is on a single level, making everyday family life effortless.',
      'intro.p2': "The layout offers a grand living room with dining area, a separate kitchen, three bedrooms, a study, a bathroom and a separate WC. The interior was built with quality, above-standard materials, and its character allows an easy transformation into contemporary living to suit a new owner's taste.",
      'intro.p3': 'Comfort comes with a balcony overlooking greenery, parking in the underground garage, air-conditioning, a cellar and ample storage. A few steps from Petřiny metro, the tram and full amenities.',

      'gallery.eyebrow': 'Gallery', 'gallery.title': 'Inside the residence',
      'gallery.lead': 'Click any photograph to enlarge. Gracious rooms, daylight and honest materials.',

      'fp.eyebrow': 'Layout', 'fp.title': 'Interactive floor plan',
      'fp.lead': 'The plan of the whole apartment plus a preview of each room. Pick a room to see it.',
      'fp.plan_caption': 'Floor plan — 5+1, 173 m²',

      'params.eyebrow': 'Specification', 'params.title': 'Key facts',
      'params.dispozice': 'Layout', 'params.plocha': 'Living area',
      'params.balkon': 'Balcony', 'params.balkon_v': 'Yes, green outlook',
      'params.patro': 'Floor', 'params.patro_v': '3rd of 5',
      'params.konstrukce': 'Construction', 'params.konstrukce_v': 'Brick',
      'params.stav': 'Condition', 'params.stav_v': 'Very good',
      'params.koupelny': 'Bathroom', 'params.koupelny_v': '1', 'params.wc': 'WC', 'params.wc_v': 'Separate',
      'params.kuchyne': 'Kitchen', 'params.kuchyne_v': 'Separate',
      'params.parkovani': 'Parking', 'params.parkovani_v': 'Underground garage',
      'params.sklep': 'Cellar', 'params.ano': 'Yes',
      'params.klimatizace': 'Air-conditioning', 'params.penb': 'Energy class', 'params.penb_v': 'Inefficient',

      'loc.eyebrow': 'Location', 'loc.title': 'Prague 6 — Petřiny &amp; Hvězda park',
      'loc.lead': "For privacy we show only the wider neighbourhood, not the exact address. We'll gladly share it at the viewing.",
      'loc.mapnote': 'Approximate area — Prague 6, Petřiny',
      'loc.p1h': 'Green on your doorstep', 'loc.p1p': 'The Hvězda reserve and Divoká Šárka are minutes away — woods, vistas and calm in the heart of the city.',
      'loc.p2h': 'Metro &amp; transport', 'loc.p2p': 'Petřiny metro (line A) and the tram within walking distance, fast links to the centre and the airport.',
      'loc.p3h': 'Schools &amp; amenities', 'loc.p3p': 'Nurseries, primary schools, grammar schools, CTU faculties and full amenities all nearby.',
      'loc.p4h': 'Prestige &amp; safety', 'loc.p4p': 'A coveted Prague 6 residential address in a gated estate — discreet, quiet and secure.',

      'agent.eyebrow': 'Your agent', 'agent.title': 'A personal guide to this home',
      'agent.photo_ph': 'Agent photo slot — /assets/images/agent.jpg',
      'agent.role': 'Real-estate advisor', 'agent.more': 'More about Sibo Estate',

      'contact.eyebrow': 'Contact', 'contact.h2': 'Arrange a no-obligation viewing',
      'contact.lead': "Send us a message and we'll typically reply within 24 hours, answer your questions and share the exact address.",
      'form.name': "Full name <span class='req'>*</span>", 'form.name_ph': 'Your name',
      'form.phone': "Phone <span class='req'>*</span>", 'form.phone_ph': '+420 …',
      'form.email': "Email <span class='req'>*</span>", 'form.email_ph': 'you@email.com',
      'form.message': 'Message', 'form.message_ph': "I'd like to view the 5+1 apartment in Areál Hvězda…",
      'form.consent': "I consent to the processing of my personal data to handle my enquiry in line with the <a href='https://www.sibo-estate.com' target='_blank' rel='noopener'>privacy policy</a>. <span class='req'>*</span>",
      'form.submit': 'Send enquiry',
      'form.note': '* Required fields. Your data is used solely to handle this enquiry.',
      'success.title': 'Thank you!', 'success.p': "Your enquiry has been sent. We'll be in touch shortly, usually within 24 hours.",

      'pdf.h3': 'Full property presentation',
      'pdf.p': 'A one-page A4 presentation with photos, key facts and price — ready to download.',
      'pdf.btn': 'Download presentation (PDF)',

      'footer.brand': 'L.F.SIBO s.r.o. — a premium real-estate office in Prague. 17 years on the Czech and European markets. Property management, sales and investment.',
      'footer.col1': 'Property', 'footer.col2': 'Contact',
      'footer.rights': 'All rights reserved.',
      'footer.privacy': 'For privacy reasons the exact address is not published. · Photos are illustrative.',

      'cap.living_dining': 'Living & dining room', 'cap.dining': 'Dining room', 'cap.living': 'Living room',
      'cap.kitchen': 'Kitchen', 'cap.bedroom': 'Bedroom', 'cap.study': 'Study / library',
      'cap.bathroom': 'Bathroom', 'cap.hall': 'Entrance hall', 'cap.corridor': 'Corridor',
      'cap.kids': "Children's room", 'cap.wc': 'Separate WC', 'cap.balcony': 'Balcony', 'cap.garage': 'Underground garage', 'cap.exterior': 'Building exterior', 'cap.aerial': 'Aerial view', 'cap.connectivity': 'Transport & amenities',
      'room.kitchen_sep': 'Separate kitchen', 'room.bed1': 'Bedroom I', 'room.bed2': 'Bedroom II', 'room.bed3': 'Bedroom III',
      'room.kids': "Children's room", 'room.wc': 'Separate WC', 'room.parking': 'Parking space',
      'room.study': 'Study', 'room.bathrooms2': 'Bathrooms (2×)', 'room.hall': 'Entrance hall'
    },

    /* =============================== RU =============================== */
    ru: {
      'nav.cta': 'Записаться на просмотр',
      'nav.gallery': 'Галерея', 'nav.layout': 'Планировка', 'nav.params': 'Параметры',
      'nav.location': 'Локация', 'nav.contact': 'Контакты',

      'hero.eyebrow': 'Прага 6 · Areál Hvězda · Эксклюзивно по запросу',
      'hero.h1': 'Просторная квартира <em>5+1</em> в закрытом зелёном комплексе',
      'hero.fact1': '5+1 с балконом', 'hero.fact3': '3-й этаж из 5', 'hero.fact4': 'Прага 6',
      'price.label': 'Цена', 'price.request': 'Цена по запросу',
      'hero.cta': 'Записаться на просмотр', 'hero.gallery': 'Смотреть галерею', 'hero.scroll': 'Листать',

      'intro.eyebrow': 'О недвижимости',
      'intro.h2': 'Просторная семейная квартира в одном из самых востребованных районов Праги 6',
      'intro.hl1': 'м² жилой площади', 'intro.hl2': 'планировка с балконом',
      'intro.hl3': 'спальни + кабинет', 'intro.hl4': 'ванная комната + отдельный туалет',
      'intro.p1': 'Квартира 5+1 площадью 173 м² расположена в престижном жилом комплексе Areál Hvězda — на закрытой частной территории с зеленью, тишиной и безопасностью, непосредственно рядом с парком Гвезда. Вся квартира находится на одном уровне, что делает повседневную жизнь особенно комфортной для всей семьи.',
      'intro.p2': 'Планировка включает просторную гостиную со столовой зоной, отдельную кухню, три спальни, кабинет, ванную комнату и отдельный туалет. Интерьер выполнен с использованием качественных материалов высокого класса. Его характер позволяет как сохранить элегантную классическую атмосферу, так и легко адаптировать пространство под современный стиль нового владельца.',
      'intro.p3': 'Квартира предлагает высокий уровень комфорта: балкон с видом на зелень, парковочное место в подземном гараже, кондиционирование, подвал и большое количество мест для хранения. В пешей доступности находятся станция метро «Петржины», трамвайные остановки и вся необходимая городская инфраструктура.',

      'gallery.eyebrow': 'Галерея', 'gallery.title': 'Осмотр интерьера',
      'gallery.lead': 'Нажмите на любую фотографию, чтобы увеличить. Просторные представительные комнаты, много дневного света и качественные материалы создают атмосферу спокойного городского жилья высокого уровня.',

      'fp.eyebrow': 'Планировка', 'fp.title': 'Интерактивный план',
      'fp.lead': 'План всей квартиры с возможностью просмотра отдельных комнат. Выберите помещение, чтобы увидеть его подробнее.',
      'fp.plan_caption': 'План квартиры 5+1, 173 м², Areál Hvězda',

      'params.eyebrow': 'Параметры', 'params.title': 'Ключевые данные',
      'params.dispozice': 'Планировка', 'params.plocha': 'Жилая площадь',
      'params.balkon': 'Балкон', 'params.balkon_v': 'Да, с видом на зелень',
      'params.patro': 'Этаж', 'params.patro_v': '3-й из 5',
      'params.konstrukce': 'Конструкция', 'params.konstrukce_v': 'Кирпичная',
      'params.stav': 'Состояние', 'params.stav_v': 'Очень хорошее',
      'params.koupelny': 'Ванная комната', 'params.koupelny_v': '1', 'params.wc': 'Туалет', 'params.wc_v': 'Отдельный',
      'params.kuchyne': 'Кухня', 'params.kuchyne_v': 'Отдельная',
      'params.parkovani': 'Парковка', 'params.parkovani_v': 'Парковочное место в подземном гараже',
      'params.sklep': 'Подвал', 'params.ano': 'Да',
      'params.klimatizace': 'Кондиционер', 'params.penb': 'Энергетический класс', 'params.penb_v': 'Неэкономичный',

      'loc.eyebrow': 'Локация', 'loc.title': 'Прага 6 — Петржины и парк Гвезда',
      'loc.lead': 'В целях конфиденциальности мы указываем только район, без точного адреса. Точный адрес с удовольствием сообщим при организации просмотра.',
      'loc.mapnote': 'Ориентировочно — Прага 6, Петржины',
      'loc.p1h': 'Зелень рядом', 'loc.p1p': 'Парк Гвезда и природный парк Дивока Шарка находятся в нескольких минутах ходьбы. Это лесные тропы, открытые виды и редкая для города тишина.',
      'loc.p2h': 'Метро и транспорт', 'loc.p2p': 'Станция метро «Петржины» на линии A и трамвайные остановки находятся в пешей доступности. Отсюда удобно добираться как до центра Праги, так и до аэропорта.',
      'loc.p3h': 'Школы и инфраструктура', 'loc.p3p': 'Поблизости расположены детские сады, школы, гимназии, факультеты ЧВУТ, магазины, услуги и вся необходимая инфраструктура для комфортной повседневной жизни.',
      'loc.p4h': 'Престиж и безопасность', 'loc.p4p': 'Один из востребованных жилых адресов Праги 6. Закрытый комплекс предлагает приватную, спокойную и безопасную среду.',

      'agent.eyebrow': 'Ваш агент', 'agent.title': 'Личный консультант по недвижимости',
      'agent.photo_ph': 'Место для фото агента — /assets/images/agent.jpg',
      'agent.role': 'Агент по недвижимости', 'agent.more': 'Подробнее о Sibo Estate',

      'contact.eyebrow': 'Контакты', 'contact.h2': 'Запишитесь на просмотр без обязательств',
      'contact.lead': 'Напишите нам, и мы, как правило, ответим в течение 24 часов. С радостью ответим на ваши вопросы и сообщим точный адрес объекта.',
      'form.name': "Имя и фамилия <span class='req'>*</span>", 'form.name_ph': 'Ваше имя',
      'form.phone': "Телефон <span class='req'>*</span>", 'form.phone_ph': '+420 …',
      'form.email': "E-mail <span class='req'>*</span>", 'form.email_ph': 'you@email.com',
      'form.message': 'Сообщение', 'form.message_ph': 'Хочу посмотреть квартиру 5+1 в Areál Hvězda…',
      'form.consent': "Я согласен/согласна на обработку персональных данных для рассмотрения моего запроса в соответствии с <a href='https://www.sibo-estate.com' target='_blank' rel='noopener'>политикой конфиденциальности</a>. <span class='req'>*</span>",
      'form.submit': 'Отправить запрос',
      'form.note': '* Обязательные поля. Ваши данные используются исключительно для обработки данного запроса.',
      'success.title': 'Спасибо!', 'success.p': 'Ваш запрос отправлен. Мы свяжемся с вами в ближайшее время, как правило, в течение 24 часов.',

      'pdf.h3': 'Полная презентация объекта',
      'pdf.p': 'Одностраничная презентация формата A4 с фотографиями, параметрами и ценой — доступна для скачивания.',
      'pdf.btn': 'Скачать презентацию (PDF)',

      'footer.brand': 'L.F.SIBO s.r.o. — премиальное агентство недвижимости в Праге. 17 лет на чешском и европейском рынке. Управление, продажа и инвестиции в недвижимость.',
      'footer.col1': 'Объект', 'footer.col2': 'Контакты',
      'footer.rights': 'Все права защищены.',
      'footer.privacy': 'В целях конфиденциальности точный адрес не указывается. · Фотографии иллюстративные.',

      'cap.living_dining': 'Гостиная со столовой', 'cap.dining': 'Столовая', 'cap.living': 'Гостиная',
      'cap.kitchen': 'Кухня', 'cap.bedroom': 'Спальня', 'cap.study': 'Кабинет / библиотека',
      'cap.bathroom': 'Ванная комната', 'cap.hall': 'Прихожая', 'cap.corridor': 'Коридор',
      'cap.kids': 'Детская', 'cap.wc': 'Отдельный туалет', 'cap.balcony': 'Балкон', 'cap.garage': 'Подземный гараж', 'cap.exterior': 'Вид на дом', 'cap.aerial': 'Вид сверху', 'cap.connectivity': 'Транспорт и инфраструктура',
      'room.kitchen_sep': 'Отдельная кухня', 'room.bed1': 'Спальня I', 'room.bed2': 'Спальня II', 'room.bed3': 'Спальня III',
      'room.kids': 'Детская', 'room.wc': 'Отдельный туалет', 'room.parking': 'Парковочное место',
      'room.study': 'Кабинет', 'room.bathrooms2': 'Санузлы (2×)', 'room.hall': 'Прихожая'
    },

    /* =============================== DE =============================== */
    de: {
      'nav.cta': 'Besichtigung vereinbaren',
      'nav.gallery': 'Galerie', 'nav.layout': 'Grundriss', 'nav.params': 'Details',
      'nav.location': 'Lage', 'nav.contact': 'Kontakt',

      'hero.eyebrow': 'Prag 6 · Areál Hvězda · Exklusiv auf Anfrage',
      'hero.h1': 'Großzügige <em>5+1</em>-Wohnung in einer grünen Wohnanlage',
      'hero.fact1': '5+1 mit Balkon', 'hero.fact3': '3. Etage / 5', 'hero.fact4': 'Prag 6',
      'price.label': 'Preis', 'price.request': 'Preis auf Anfrage',
      'hero.cta': 'Besichtigung vereinbaren', 'hero.gallery': 'Galerie ansehen', 'hero.scroll': 'Scrollen',

      'intro.eyebrow': 'Die Immobilie',
      'intro.h2': 'Ein großzügiges Familienzuhause in einer der begehrtesten Lagen von Prag 6',
      'intro.hl1': 'm² Wohnfläche', 'intro.hl2': 'Grundriss mit Balkon',
      'intro.hl3': 'Schlafzimmer + Arbeitszimmer', 'intro.hl4': 'Bad + separates WC',
      'intro.p1': 'Die 5-Zimmer-Wohnung (5+1) mit 173 m² liegt in der beliebten Wohnanlage Areál Hvězda — einem geschlossenen, privaten Areal mit viel Grün, Ruhe und Sicherheit direkt oberhalb des Wildparks Hvězda. Die gesamte Wohnung befindet sich auf einer Ebene, was den Alltag der ganzen Familie besonders komfortabel macht.',
      'intro.p2': 'Der Grundriss bietet ein großzügiges Wohnzimmer mit Essbereich, eine separate Küche, drei Schlafzimmer, ein Arbeitszimmer, ein Badezimmer und ein separates WC. Der Innenausbau erfolgte mit hochwertigen Materialien und lässt sich problemlos in ein modernes Zuhause nach dem Geschmack des neuen Eigentümers umgestalten.',
      'intro.p3': 'Zum Komfort gehören ein Balkon mit Blick ins Grüne, ein Stellplatz in der Tiefgarage, eine Klimaanlage, ein Keller und reichlich Stauraum. Nur wenige Schritte bis zur Metrostation Petřiny, zur Straßenbahn und zur kompletten Infrastruktur.',

      'gallery.eyebrow': 'Galerie', 'gallery.title': 'Ein Blick ins Innere',
      'gallery.lead': 'Klicken Sie auf ein beliebiges Foto zum Vergrößern. Repräsentative Räume, Tageslicht und solide Materialien.',

      'fp.eyebrow': 'Grundriss', 'fp.title': 'Interaktiver Grundriss',
      'fp.lead': 'Der Grundriss der gesamten Wohnung sowie eine Vorschau jedes Raums. Wählen Sie einen Raum aus.',
      'fp.plan_caption': 'Grundriss — 5+1, 173 m²',

      'params.eyebrow': 'Ausstattung', 'params.title': 'Eckdaten',
      'params.dispozice': 'Zimmer', 'params.plocha': 'Wohnfläche',
      'params.balkon': 'Balkon', 'params.balkon_v': 'Ja, Blick ins Grüne',
      'params.patro': 'Etage', 'params.patro_v': '3. von 5',
      'params.konstrukce': 'Bauweise', 'params.konstrukce_v': 'Ziegelbau',
      'params.stav': 'Zustand', 'params.stav_v': 'Sehr gut',
      'params.koupelny': 'Badezimmer', 'params.koupelny_v': '1', 'params.wc': 'WC', 'params.wc_v': 'Separat',
      'params.kuchyne': 'Küche', 'params.kuchyne_v': 'Separat',
      'params.parkovani': 'Parken', 'params.parkovani_v': 'Tiefgarage',
      'params.sklep': 'Keller', 'params.ano': 'Ja',
      'params.klimatizace': 'Klimaanlage', 'params.penb': 'Energieklasse', 'params.penb_v': 'Unwirtschaftlich',

      'loc.eyebrow': 'Lage', 'loc.title': 'Prag 6 — Petřiny &amp; Wildpark Hvězda',
      'loc.lead': 'Aus Datenschutzgründen zeigen wir nur die weitere Umgebung, nicht die genaue Adresse. Diese teilen wir Ihnen gern bei der Besichtigung mit.',
      'loc.mapnote': 'Ungefähre Lage — Prag 6, Petřiny',
      'loc.p1h': 'Grün vor der Tür', 'loc.p1p': 'Der Wildpark Hvězda und Divoká Šárka sind wenige Gehminuten entfernt — Wälder, Ausblicke und Ruhe mitten in der Stadt.',
      'loc.p2h': 'Metro &amp; Verkehr', 'loc.p2p': 'Die Metrostation Petřiny (Linie A) und die Straßenbahn sind fußläufig erreichbar, schnelle Verbindung ins Zentrum und zum Flughafen.',
      'loc.p3h': 'Schulen &amp; Infrastruktur', 'loc.p3p': 'Kindergärten, Grund- und Gymnasialschulen, Fakultäten der TU Prag und vollständige Infrastruktur in der Nähe.',
      'loc.p4h': 'Prestige &amp; Sicherheit', 'loc.p4p': 'Eine begehrte Wohnadresse in Prag 6 in einer geschlossenen Anlage — diskret, ruhig und sicher.',

      'agent.eyebrow': 'Ihr Makler', 'agent.title': 'Ihr persönlicher Begleiter zur Immobilie',
      'agent.photo_ph': 'Platz für Maklerfoto — /assets/images/agent.jpg',
      'agent.role': 'Immobilienmakler', 'agent.more': 'Mehr über Sibo Estate',

      'contact.eyebrow': 'Kontakt', 'contact.h2': 'Vereinbaren Sie eine unverbindliche Besichtigung',
      'contact.lead': 'Schreiben Sie uns — wir melden uns in der Regel innerhalb von 24 Stunden, beantworten Ihre Fragen und nennen die genaue Adresse.',
      'form.name': "Vor- und Nachname <span class='req'>*</span>", 'form.name_ph': 'Ihr Name',
      'form.phone': "Telefon <span class='req'>*</span>", 'form.phone_ph': '+420 …',
      'form.email': "E-Mail <span class='req'>*</span>", 'form.email_ph': 'sie@email.com',
      'form.message': 'Nachricht', 'form.message_ph': 'Ich interessiere mich für die Besichtigung der 5+1-Wohnung im Areál Hvězda…',
      'form.consent': "Ich willige in die Verarbeitung meiner personenbezogenen Daten zur Bearbeitung meiner Anfrage gemäß der <a href='https://www.sibo-estate.com' target='_blank' rel='noopener'>Datenschutzerklärung</a> ein. <span class='req'>*</span>",
      'form.submit': 'Anfrage senden',
      'form.note': '* Pflichtfelder. Ihre Daten werden ausschließlich zur Bearbeitung dieser Anfrage verwendet.',
      'success.title': 'Vielen Dank!', 'success.p': 'Ihre Anfrage wurde gesendet. Wir melden uns so bald wie möglich, in der Regel innerhalb von 24 Stunden.',

      'pdf.h3': 'Vollständige Objektpräsentation',
      'pdf.p': 'Einseitige A4-Präsentation mit Fotos, Eckdaten und Preis — zum Herunterladen.',
      'pdf.btn': 'Präsentation herunterladen (PDF)',

      'footer.brand': 'L.F.SIBO s.r.o. — eine Premium-Immobilienagentur in Prag. 17 Jahre auf dem tschechischen und europäischen Markt. Verwaltung, Verkauf und Immobilieninvestitionen.',
      'footer.col1': 'Immobilie', 'footer.col2': 'Kontakt',
      'footer.rights': 'Alle Rechte vorbehalten.',
      'footer.privacy': 'Aus Datenschutzgründen wird die genaue Adresse nicht angegeben. · Fotos sind illustrativ.',

      'cap.living_dining': 'Wohn- und Esszimmer', 'cap.dining': 'Esszimmer', 'cap.living': 'Wohnzimmer',
      'cap.kitchen': 'Küche', 'cap.bedroom': 'Schlafzimmer', 'cap.study': 'Arbeitszimmer / Bibliothek',
      'cap.bathroom': 'Badezimmer', 'cap.hall': 'Eingangsdiele', 'cap.corridor': 'Flur',
      'cap.kids': 'Kinderzimmer', 'cap.wc': 'Separates WC', 'cap.balcony': 'Balkon', 'cap.garage': 'Tiefgarage', 'cap.exterior': 'Außenansicht', 'cap.aerial': 'Luftaufnahme', 'cap.connectivity': 'Verkehr & Infrastruktur',
      'room.kitchen_sep': 'Separate Küche', 'room.bed1': 'Schlafzimmer I', 'room.bed2': 'Schlafzimmer II', 'room.bed3': 'Schlafzimmer III',
      'room.kids': 'Kinderzimmer', 'room.wc': 'Separates WC', 'room.parking': 'Stellplatz',
      'room.study': 'Arbeitszimmer', 'room.bathrooms2': 'Badezimmer (2×)', 'room.hall': 'Eingangsdiele'
    },

    /* =============================== UK =============================== */
    uk: {
      'nav.cta': 'Записатися на перегляд',
      'nav.gallery': 'Галерея', 'nav.layout': 'Планування', 'nav.params': 'Параметри',
      'nav.location': 'Локація', 'nav.contact': 'Контакти',

      'hero.eyebrow': 'Прага 6 · Areál Hvězda · Ексклюзивно за запитом',
      'hero.h1': 'Простора квартира <em>5+1</em> у закритому зеленому комплексі',
      'hero.fact1': '5+1 з балконом', 'hero.fact3': '3-й поверх / 5', 'hero.fact4': 'Прага 6',
      'price.label': 'Ціна', 'price.request': 'Ціна за запитом',
      'hero.cta': 'Записатися на перегляд', 'hero.gallery': 'Переглянути галерею', 'hero.scroll': 'Гортати',

      'intro.eyebrow': 'Про нерухомість',
      'intro.h2': 'Простора сімейна оселя в одному з найбажаніших місць Праги 6',
      'intro.hl1': 'м² житлової площі', 'intro.hl2': 'планування з балконом',
      'intro.hl3': 'спальні + кабінет', 'intro.hl4': 'ванна + окремий туалет',
      'intro.p1': 'Квартира 5+1 площею 173 м² розташована у престижному житловому комплексі «Areál Hvězda» — закритій приватній території із зеленню, тишею та безпекою просто над парком Гвезда. Уся квартира розташована на одному рівні, що робить щоденне життя всієї родини комфортним.',
      'intro.p2': "Планування включає простору вітальню зі їдальнею, окрему кухню, три спальні, кабінет, ванну кімнату та окремий туалет. Інтер'єр виконано з якісних матеріалів високого класу, а його характер дозволяє легко перетворити його на сучасне житло за смаком нового власника.",
      'intro.p3': 'До комфорту додаються балкон із видом на зелень, паркування в підземному гаражі, кондиціювання, підвал та достатньо місця для зберігання. За кілька кроків — метро «Петржини», трамвай і повна інфраструктура.',

      'gallery.eyebrow': 'Галерея', 'gallery.title': "Огляд інтер'єру",
      'gallery.lead': 'Натисніть на будь-яке фото, щоб збільшити. Презентабельні кімнати, денне світло та добротні матеріали.',

      'fp.eyebrow': 'Планування', 'fp.title': 'Інтерактивний план',
      'fp.lead': 'План усієї квартири та перегляд кожної кімнати. Виберіть кімнату, щоб побачити її.',
      'fp.plan_caption': 'План квартири — 5+1, 173 м²',

      'params.eyebrow': 'Параметри', 'params.title': 'Ключові дані',
      'params.dispozice': 'Планування', 'params.plocha': 'Житлова площа',
      'params.balkon': 'Балкон', 'params.balkon_v': 'Так, вид на зелень',
      'params.patro': 'Поверх', 'params.patro_v': '3-й з 5',
      'params.konstrukce': 'Конструкція', 'params.konstrukce_v': 'Цегляна',
      'params.stav': 'Стан', 'params.stav_v': 'Дуже добрий',
      'params.koupelny': 'Ванна кімната', 'params.koupelny_v': '1', 'params.wc': 'Туалет', 'params.wc_v': 'Окремий',
      'params.kuchyne': 'Кухня', 'params.kuchyne_v': 'Окрема',
      'params.parkovani': 'Паркування', 'params.parkovani_v': 'Підземний гараж',
      'params.sklep': 'Підвал', 'params.ano': 'Так',
      'params.klimatizace': 'Кондиціонер', 'params.penb': 'Енергоклас', 'params.penb_v': 'Неекономічний',

      'loc.eyebrow': 'Локація', 'loc.title': 'Прага 6 — Петржини та парк Гвезда',
      'loc.lead': 'З міркувань конфіденційності ми показуємо лише район, а не точну адресу. Її ми залюбки повідомимо під час перегляду.',
      'loc.mapnote': 'Орієнтовно — Прага 6, Петржини',
      'loc.p1h': 'Зелень поруч', 'loc.p1p': 'Парк Гвезда та Дивока Шарка — за кілька хвилин ходьби: ліси, краєвиди й тиша посеред міста.',
      'loc.p2h': 'Метро і транспорт', 'loc.p2p': 'Станція метро «Петржини» (лінія A) і трамвай у пішій доступності, швидке сполучення з центром та аеропортом.',
      'loc.p3h': 'Школи та інфраструктура', 'loc.p3p': 'Дитячі садки, школи, гімназії, факультети ЧВУТ та повна інфраструктура поблизу.',
      'loc.p4h': 'Престиж і безпека', 'loc.p4p': 'Затребувана житлова адреса Праги 6 у закритому комплексі — приватне, тихе й безпечне середовище.',

      'agent.eyebrow': 'Ваш агент', 'agent.title': 'Особистий консультант з нерухомості',
      'agent.photo_ph': 'Місце для фото агента — /assets/images/agent.jpg',
      'agent.role': 'Агент з нерухомості', 'agent.more': 'Докладніше про Sibo Estate',

      'contact.eyebrow': 'Контакти', 'contact.h2': "Запишіться на перегляд без зобов'язань",
      'contact.lead': 'Напишіть нам, і ми відповімо, як правило, протягом 24 годин. Залюбки відповімо на запитання та повідомимо точну адресу.',
      'form.name': "Ім'я та прізвище <span class='req'>*</span>", 'form.name_ph': "Ваше ім'я",
      'form.phone': "Телефон <span class='req'>*</span>", 'form.phone_ph': '+420 …',
      'form.email': "E-mail <span class='req'>*</span>", 'form.email_ph': 'you@email.com',
      'form.message': 'Повідомлення', 'form.message_ph': 'Хочу переглянути квартиру 5+1 в Areál Hvězda…',
      'form.consent': "Я погоджуюся на обробку персональних даних для опрацювання мого запиту відповідно до <a href='https://www.sibo-estate.com' target='_blank' rel='noopener'>політики конфіденційності</a>. <span class='req'>*</span>",
      'form.submit': 'Надіслати запит',
      'form.note': "* Обов'язкові поля. Ваші дані використовуються виключно для опрацювання цього запиту.",
      'success.title': 'Дякуємо!', 'success.p': "Ваш запит надіслано. Ми зв'яжемося з вами найближчим часом, як правило, протягом 24 годин.",

      'pdf.h3': "Повна презентація об'єкта",
      'pdf.p': 'Односторінкова презентація формату A4 з фотографіями, параметрами та ціною — доступна для завантаження.',
      'pdf.btn': 'Завантажити презентацію (PDF)',

      'footer.brand': 'L.F.SIBO s.r.o. — преміальне агентство нерухомості в Празі. 17 років на чеському та європейському ринку. Управління, продаж та інвестиції в нерухомість.',
      'footer.col1': "Об'єкт", 'footer.col2': 'Контакти',
      'footer.rights': 'Усі права захищені.',
      'footer.privacy': 'З міркувань конфіденційності точна адреса не вказується. · Фотографії ілюстративні.',

      'cap.living_dining': 'Вітальня зі їдальнею', 'cap.dining': 'Їдальня', 'cap.living': 'Вітальня',
      'cap.kitchen': 'Кухня', 'cap.bedroom': 'Спальня', 'cap.study': 'Кабінет / бібліотека',
      'cap.bathroom': 'Ванна кімната', 'cap.hall': 'Передпокій', 'cap.corridor': 'Коридор',
      'cap.kids': 'Дитяча', 'cap.wc': 'Окремий туалет', 'cap.balcony': 'Балкон', 'cap.garage': 'Підземний гараж', 'cap.exterior': 'Вигляд на будинок', 'cap.aerial': 'Вигляд згори', 'cap.connectivity': 'Транспорт та інфраструктура',
      'room.kitchen_sep': 'Окрема кухня', 'room.bed1': 'Спальня I', 'room.bed2': 'Спальня II', 'room.bed3': 'Спальня III',
      'room.kids': 'Дитяча', 'room.wc': 'Окремий туалет', 'room.parking': 'Паркувальне місце',
      'room.study': 'Кабінет', 'room.bathrooms2': 'Санвузли (2×)', 'room.hall': 'Передпокій'
    }
  }
};
