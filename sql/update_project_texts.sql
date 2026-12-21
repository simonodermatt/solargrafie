-- Aktualisiert die beiden Projekt-Modal-Texte (ohne feste Angabe "bis zu 222 Tage")
-- in allen 7 Sprachen (de, en, fr, it, uk, ru, es).

INSERT INTO public.translations (key, de, en, fr, it, uk, ru, es)
VALUES
  (
    'projectDescText',
    'Eine Solargrafie ist das radikalste Konzentrat von Dauer. Durch eine winzige Lochblende brennt sich das Sonnenlicht über Tage schichtweise in photoempfindliches Silberpapier ein – ohne Akku, ohne Linse, ohne chemische Dunkelkammerentwicklung.',
    'A solarigraph is the most radical concentrate of duration. Through a tiny pinhole, sunlight burns itself layer by layer into light-sensitive silver paper over days – without a battery, without a lens, and without chemical darkroom development.',
    'Une solarigraphie est le concentré le plus radical de la durée. À travers un minuscule sténopé, la lumière du soleil s''inscrit couche par couche sur du papier argentique photosensible pendant des jours – sans batterie, sans objectif et sans développement chimique en chambre noire.',
    'Una solargrafia è il concentrato più radicale della durata. Attraverso un minuscolo foro stenopeico, la luce solare si imprime strato dopo strato su carta fotografica all''argento fotosensibile per giorni – senza batteria, senza obiettivo e senza sviluppo chimico in camera oscura.',
    'Солярографія — це найрадикальніший концентрат тривалості. Через крихітний отвір сонячне світло день за днем пошарово випалюється на світлочутливому срібному папері — без акумулятора, без об''єктива й без хімічного проявлення в темній кімнаті.',
    'Солярография — это самый радикальный концентрат длительности. Через крошечное отверстие солнечный свет день за днём послойно впечатывается в светочувствительную серебряную бумагу — без аккумулятора, без объектива и без химической проявки в тёмной комнате.',
    'Una solargrafía es el concentrado más radical de la duración. A través de un diminuto agujero estenopeico, la luz del sol se graba capa a capa en papel de plata fotosensible durante días – sin batería, sin lente y sin revelado químico en cuarto oscuro.'
  ),
  (
    'pillar2Text',
    'Reine Direktbelichtung auf analoges Schwarzweiss-Silbergelatine-Fotopapier über Tage ohne Dunkelkammer-Chemiebad. Durch monatelange UV-Bestrahlung spaltet sich das Silberhalogenid im Papier physikalisch selbstständig ab (Photolyse). Die Spuren werden im Anschluss zerstörungsfrei hochauflösend digitalisiert.',
    'Pure direct exposure onto analog black-and-white silver gelatin photo paper over days without any darkroom chemical bath. Through months of UV radiation, the silver halide in the paper physically breaks down on its own (photolysis). The traces are subsequently digitized non-destructively in high resolution.',
    'Exposition directe pure sur papier photo argentique noir et blanc à la gélatine d''argent pendant des jours, sans aucun bain chimique en chambre noire. Sous l''effet de mois de rayonnement UV, l''halogénure d''argent contenu dans le papier se décompose physiquement de lui-même (photolyse). Les traces sont ensuite numérisées en haute résolution sans destruction.',
    'Esposizione diretta pura su carta fotografica analogica in bianco e nero alla gelatina d''argento per giorni, senza alcun bagno chimico in camera oscura. Attraverso mesi di radiazioni UV, l''alogenuro d''argento nella carta si scompone fisicamente da solo (fotolisi). Le tracce vengono poi digitalizzate in alta risoluzione in modo non distruttivo.',
    'Чиста пряма експозиція на аналоговий чорно-білий срібно-желатиновий фотопапір протягом днів без хімічних ванн у темній кімнаті. Під дією багатомісячного УФ-випромінювання галогенід срібла в папері фізично розкладається самостійно (фотоліз). Після цього сліди без пошкоджень оцифровуються у високій роздільності.',
    'Чистая прямая экспозиция на аналоговую чёрно-белую серебряно-желатиновую фотобумагу в течение дней без химических ванн в тёмной комнате. Под действием многомесячного УФ-излучения галогенид серебра в бумаге физически разлагается самостоятельно (фотолиз). Затем следы бережно оцифровываются в высоком разрешении.',
    'Exposición directa pura sobre papel fotográfico analógico en blanco y negro de gelatina de plata durante días, sin ningún baño químico en cuarto oscuro. Tras meses de radiación UV, el haluro de plata del papel se descompone físicamente por sí solo (fotólisis). Posteriormente, las trazas se digitalizan de forma no destructiva en alta resolución.'
  )
ON CONFLICT (key) DO UPDATE SET
  de = EXCLUDED.de,
  en = EXCLUDED.en,
  fr = EXCLUDED.fr,
  it = EXCLUDED.it,
  uk = EXCLUDED.uk,
  ru = EXCLUDED.ru,
  es = EXCLUDED.es;
