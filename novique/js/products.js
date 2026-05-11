// ===========================
// Novique — Product Catalogue
// ===========================
const products = [
  {
    id: 'serum-vitamin-c',
    slug: 'lumiere-vitamin-c-serum',
    category: 'skincare',
    badge: { en: 'Bestseller', pl: 'Bestseller' },
    badgeClass: 'gold',
    name: { en: 'Lumière Vitamin C 15% Serum', pl: 'Lumière Serum z Witaminą C 15%' },
    price: 289,
    volume: '30 ml',
    rating: 4.9,
    reviewCount: 247,
    featured: true,
    bestseller: true,
    new: false,
    images: [
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&q=80',
      'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=800&q=80',
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80',
      'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80'
    ],
    shortDesc: {
      en: 'A stabilised 15% L-ascorbic acid serum with vitamin E and ferulic acid — for radiance, even tone, and antioxidant defence against environmental ageing.',
      pl: 'Stabilizowane serum z 15% kwasem L-askorbinowym, witaminą E i kwasem ferulowym — dla blasku, równomiernego kolorytu i ochrony antyoksydacyjnej przed starzeniem środowiskowym.'
    },
    description: {
      en: 'A luminosity-restoring serum that combines pharmaceutical-grade 15% L-ascorbic acid with vitamin E and ferulic acid to neutralise free radicals, brighten pigmentation, and support collagen synthesis. Anhydrous formulation in amber glass ensures stability for the full 90 days of use. Suitable for normal, dry and combination skin from age 25 onwards.',
      pl: 'Serum przywracające blask, które łączy 15% kwas L-askorbinowy w jakości farmaceutycznej z witaminą E i kwasem ferulowym, aby neutralizować wolne rodniki, rozjaśniać przebarwienia i wspierać syntezę kolagenu. Bezwodna formuła w bursztynowym szkle zapewnia stabilność przez pełne 90 dni stosowania. Odpowiednie dla skóry normalnej, suchej i mieszanej od 25. roku życia.'
    },
    ingredients: {
      en: ['L-Ascorbic Acid 15%', 'Tocopherol (Vitamin E) 1%', 'Ferulic Acid 0.5%', 'Squalane', 'Sodium Hyaluronate', 'Niacinamide 2%'],
      pl: ['Kwas L-askorbinowy 15%', 'Tokoferol (Witamina E) 1%', 'Kwas Ferulowy 0,5%', 'Skwalan', 'Hialuronian Sodu', 'Niacynamid 2%']
    },
    howTo: {
      en: 'Apply 4–5 drops to clean, dry skin every morning. Follow with moisturiser and SPF 30+. Avoid combining with high-strength retinoids in the same routine.',
      pl: 'Nałóż 4–5 kropli na oczyszczoną, suchą skórę każdego ranka. Następnie zastosuj krem nawilżający i filtr SPF 30+. Unikaj łączenia z retinoidami o wysokim stężeniu w tej samej rutynie.'
    },
    reviews: [
      { name: 'Anna K.', city: 'Warszawa', rating: 5, date: '2026-04-18', text: { en: 'After three months my skin tone is visibly more even and my morning glow is real. The texture is light and never sticky.', pl: 'Po trzech miesiącach koloryt mojej skóry jest wyraźnie bardziej równomierny, a poranny blask jest realny. Konsystencja jest lekka i nigdy nie klei się.' } },
      { name: 'Magdalena W.', city: 'Kraków', rating: 5, date: '2026-03-22', text: { en: 'My dermatologist recommended a stable C serum and Novique delivered. Visible difference on pigmentation around six weeks in.', pl: 'Moja dermatolog poleciła stabilne serum z witaminą C i Novique nie zawiodło. Widoczna różnica na przebarwieniach po około sześciu tygodniach.' } },
      { name: 'Karolina T.', city: 'Gdańsk', rating: 4, date: '2026-02-10', text: { en: 'Beautiful packaging, gentle tingle on application but no irritation. Wish the dropper was a bit firmer.', pl: 'Piękne opakowanie, lekkie mrowienie przy aplikacji ale bez podrażnień. Chciałabym, żeby pipeta była nieco sztywniejsza.' } }
    ]
  },
  {
    id: 'retinol-night',
    slug: 'nuit-retinol-renewal-cream',
    category: 'skincare',
    badge: { en: 'New', pl: 'Nowość' },
    badgeClass: 'sage',
    name: { en: 'Nuit Retinol Renewal Cream 0.5%', pl: 'Nuit Krem Odnawiający z Retinolem 0,5%' },
    price: 349,
    volume: '50 ml',
    rating: 4.8,
    reviewCount: 162,
    featured: true,
    bestseller: false,
    new: true,
    images: [
      'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=800&q=80',
      'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800&q=80',
      'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80',
      'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=800&q=80'
    ],
    shortDesc: {
      en: 'Encapsulated 0.5% retinol with bisabolol and ceramides — for refined texture, smoothed fine lines, and renewed cell turnover without the sting.',
      pl: 'Enkapsulowany 0,5% retinol z bisabololem i ceramidami — dla wygładzonej tekstury, zniwelowanych drobnych zmarszczek i odnowionego cyklu komórkowego bez podrażnień.'
    },
    description: {
      en: 'Our gold-standard night cream pairs encapsulated 0.5% retinol with calming bisabolol and a ceramide complex to deliver the benefits of clinical retinol with markedly less irritation. Designed for nightly use after a four-week introduction phase.',
      pl: 'Nasz złoty standard wśród kremów na noc łączy enkapsulowany 0,5% retinol z kojącym bisabololem i kompleksem ceramidów, dostarczając korzyści klinicznego retinolu ze znacznie mniejszym podrażnieniem. Zaprojektowany do codziennego stosowania na noc po czterotygodniowej fazie wprowadzającej.'
    },
    ingredients: {
      en: ['Encapsulated Retinol 0.5%', 'Bisabolol', 'Ceramide NP, AP, EOP', 'Squalane', 'Panthenol', 'Tocopherol'],
      pl: ['Enkapsulowany Retinol 0,5%', 'Bisabolol', 'Ceramidy NP, AP, EOP', 'Skwalan', 'Pantenol', 'Tokoferol']
    },
    howTo: {
      en: 'Apply a pea-sized amount to clean, dry skin in the evening, two to three times per week for the first month, then nightly. Always use SPF 30+ in the morning.',
      pl: 'Nałóż ilość wielkości ziarna grochu na oczyszczoną, suchą skórę wieczorem, dwa lub trzy razy w tygodniu przez pierwszy miesiąc, następnie codziennie. Rano zawsze stosuj SPF 30+.'
    },
    reviews: [
      { name: 'Dorota P.', city: 'Wrocław', rating: 5, date: '2026-04-30', text: { en: 'I have tried five retinols in three years. This is the first one I can use nightly with no peeling. Lines around the eyes already softer.', pl: 'Próbowałam pięciu retinoli przez trzy lata. To pierwszy, który mogę stosować co noc bez łuszczenia. Zmarszczki wokół oczu już są wygładzone.' } },
      { name: 'Iwona M.', city: 'Poznań', rating: 5, date: '2026-04-02', text: { en: 'The texture is rich without being heavy. My skin looks rested in the morning. Worth the price.', pl: 'Konsystencja jest bogata, ale nie ciężka. Moja skóra wygląda wypoczęta rano. Wart swojej ceny.' } }
    ]
  },
  {
    id: 'hyaluronic-booster',
    slug: 'reserve-hyaluronic-booster',
    category: 'skincare',
    name: { en: 'Réserve Hyaluronic Acid Booster', pl: 'Réserve Booster z Kwasem Hialuronowym' },
    price: 219,
    volume: '30 ml',
    rating: 4.9,
    reviewCount: 318,
    featured: true,
    bestseller: true,
    new: false,
    badge: { en: 'Bestseller', pl: 'Bestseller' },
    badgeClass: 'gold',
    images: [
      'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=800&q=80',
      'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=800&q=80',
      'https://images.unsplash.com/photo-1608248511651-a26b27c00b67?w=800&q=80',
      'https://images.unsplash.com/photo-1556228841-a3c527ebefe5?w=800&q=80'
    ],
    shortDesc: {
      en: 'A multi-weight hyaluronic acid booster — five molecular sizes for deep, layered hydration that holds throughout the day.',
      pl: 'Booster z kwasem hialuronowym o pięciu wielkościach cząsteczkowych — głębokie, warstwowe nawilżenie utrzymujące się przez cały dzień.'
    },
    description: {
      en: 'A featherlight aqueous serum delivering five molecular weights of hyaluronic acid alongside polyglutamic acid and trehalose, plumping the skin from the deepest dermal layers up to the surface. Vegan, fragrance-free, suitable for all skin types including sensitive.',
      pl: 'Lekkie jak piórko serum wodne dostarczające pięć mas cząsteczkowych kwasu hialuronowego wraz z kwasem poliglutaminowym i trehalozą, wypełniające skórę od najgłębszych warstw skóry właściwej aż po powierzchnię. Wegańskie, bezzapachowe, odpowiednie dla wszystkich rodzajów skóry, w tym wrażliwej.'
    },
    ingredients: {
      en: ['Sodium Hyaluronate (5 molecular weights)', 'Polyglutamic Acid', 'Trehalose', 'Panthenol', 'Glycerin', 'Centella Asiatica Extract'],
      pl: ['Hialuronian Sodu (5 mas cząsteczkowych)', 'Kwas Poliglutaminowy', 'Trehaloza', 'Pantenol', 'Gliceryna', 'Wyciąg z Centella Asiatica']
    },
    howTo: {
      en: 'Apply 3–4 drops onto damp skin morning and evening before your moisturiser. Especially effective layered under occlusive creams.',
      pl: 'Nałóż 3–4 krople na wilgotną skórę rano i wieczorem przed kremem nawilżającym. Szczególnie skuteczne pod kremami okluzyjnymi.'
    },
    reviews: [
      { name: 'Agata L.', city: 'Sopot', rating: 5, date: '2026-05-01', text: { en: 'My skin feels like silk. I notice the difference within minutes — and the bottle lasts forever.', pl: 'Moja skóra czuje się jak jedwab. Różnicę widzę w ciągu kilku minut — a butelka starcza na bardzo długo.' } },
      { name: 'Joanna B.', city: 'Łódź', rating: 5, date: '2026-04-12', text: { en: 'Perfect under the retinol cream. My skin barrier has never been more resilient.', pl: 'Idealne pod krem z retinolem. Moja bariera skórna nigdy nie była bardziej odporna.' } }
    ]
  },
  {
    id: 'peptide-eye',
    slug: 'regard-peptide-eye-cream',
    category: 'skincare',
    name: { en: 'Regard Peptide Eye Cream', pl: 'Regard Krem pod Oczy z Peptydami' },
    price: 269,
    volume: '15 ml',
    rating: 4.7,
    reviewCount: 142,
    featured: true,
    bestseller: false,
    new: false,
    images: [
      'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80',
      'https://images.unsplash.com/photo-1556228852-80b6e5eeff06?w=800&q=80',
      'https://images.unsplash.com/photo-1620916566256-fc46a2c0b169?w=800&q=80',
      'https://images.unsplash.com/photo-1599751449128-eb7249c3d6b1?w=800&q=80'
    ],
    shortDesc: {
      en: 'A peptide-rich eye treatment with caffeine and niacinamide — targeting fine lines, puffiness and uneven tone with measured precision.',
      pl: 'Krem pod oczy bogaty w peptydy z kofeiną i niacynamidem — celuje w drobne zmarszczki, opuchnięcia i nierówny koloryt z mierzoną precyzją.'
    },
    description: {
      en: 'A clinical eye cream featuring Matrixyl 3000, Argireline and copper peptides alongside 3% caffeine to firm, smooth and decongest the delicate periocular area. Cool ceramic applicator for daily massage.',
      pl: 'Kliniczny krem pod oczy zawierający Matrixyl 3000, Argireline i peptydy miedziowe wraz z 3% kofeiną, ujędrniający, wygładzający i odprężający delikatną okolicę oczu. Chłodny ceramiczny aplikator do codziennego masażu.'
    },
    ingredients: {
      en: ['Palmitoyl Tripeptide-1', 'Acetyl Hexapeptide-8', 'Copper Tripeptide-1', 'Caffeine 3%', 'Niacinamide 4%', 'Hyaluronic Acid'],
      pl: ['Palmitoyl Tripeptide-1', 'Acetyl Hexapeptide-8', 'Copper Tripeptide-1', 'Kofeina 3%', 'Niacynamid 4%', 'Kwas Hialuronowy']
    },
    howTo: {
      en: 'Apply a small amount morning and evening, patting gently from the inner corner outwards using the ceramic applicator.',
      pl: 'Nakładaj niewielką ilość rano i wieczorem, wklepując delikatnie od wewnętrznego kącika na zewnątrz przy użyciu ceramicznego aplikatora.'
    },
    reviews: [
      { name: 'Małgorzata D.', city: 'Warszawa', rating: 5, date: '2026-04-25', text: { en: 'The ceramic tip is genius — instant decongestion in the morning. Lines noticeably softer after two months.', pl: 'Ceramiczna końcówka to genialny pomysł — natychmiastowe odprężenie rano. Zmarszczki wyraźnie wygładzone po dwóch miesiącach.' } }
    ]
  },
  {
    id: 'bakuchiol-oil',
    slug: 'origine-bakuchiol-face-oil',
    category: 'skincare',
    name: { en: 'Origine Bakuchiol Face Oil', pl: 'Origine Olejek do Twarzy z Bakuchiolem' },
    price: 239,
    volume: '30 ml',
    rating: 4.8,
    reviewCount: 96,
    featured: false,
    bestseller: false,
    new: true,
    badge: { en: 'New', pl: 'Nowość' },
    badgeClass: 'sage',
    images: [
      'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800&q=80',
      'https://images.unsplash.com/photo-1601612628452-9e99ced43524?w=800&q=80',
      'https://images.unsplash.com/photo-1571875257727-256c39da42af?w=800&q=80',
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80'
    ],
    shortDesc: {
      en: 'A gentle, retinol-alternative face oil featuring bakuchiol, rosehip and squalane — for sensitive skin seeking firmness without irritation.',
      pl: 'Łagodny olejek do twarzy, alternatywa dla retinolu, zawierający bakuchiol, róży dziką i skwalan — dla skóry wrażliwej szukającej jędrności bez podrażnień.'
    },
    description: {
      en: 'A nutrient-rich facial oil that pairs 2% bakuchiol — the gentle, plant-derived retinol alternative — with cold-pressed rosehip, squalane and sea buckthorn for nightly nourishment. Pregnancy-safe and suitable for the most reactive skin.',
      pl: 'Bogaty w składniki odżywcze olejek do twarzy łączący 2% bakuchiolu — łagodnej, roślinnej alternatywy dla retinolu — z tłoczoną na zimno różą dziką, skwalanem i rokitnikiem do nocnego odżywiania. Bezpieczny w ciąży i odpowiedni dla najbardziej reaktywnej skóry.'
    },
    ingredients: {
      en: ['Bakuchiol 2%', 'Rosa Canina Seed Oil', 'Squalane', 'Hippophae Rhamnoides Oil', 'Tocopherol', 'Helianthus Annuus Seed Oil'],
      pl: ['Bakuchiol 2%', 'Olej z Nasion Róży', 'Skwalan', 'Olej z Rokitnika', 'Tokoferol', 'Olej Słonecznikowy']
    },
    howTo: {
      en: 'Massage 3–5 drops onto cleansed, slightly damp skin in the evening, alone or layered as the last step of your routine.',
      pl: 'Wmasuj 3–5 kropli w oczyszczoną, lekko wilgotną skórę wieczorem, samodzielnie lub jako ostatni krok rutyny.'
    },
    reviews: [
      { name: 'Kasia J.', city: 'Gdynia', rating: 5, date: '2026-04-08', text: { en: 'Perfect for my pregnancy when I couldn\'t use retinol. Skin still looks healthy and bright.', pl: 'Idealny na czas ciąży, kiedy nie mogłam stosować retinolu. Skóra nadal wygląda zdrowo i jasno.' } }
    ]
  },
  {
    id: 'ceramide-moisturizer',
    slug: 'velours-ceramide-moisturizer',
    category: 'skincare',
    name: { en: 'Velours Ceramide Moisturiser', pl: 'Velours Krem Nawilżający z Ceramidami' },
    price: 199,
    volume: '50 ml',
    rating: 4.9,
    reviewCount: 213,
    featured: false,
    bestseller: true,
    new: false,
    badge: { en: 'Bestseller', pl: 'Bestseller' },
    badgeClass: 'gold',
    images: [
      'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=800&q=80',
      'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=800&q=80',
      'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80',
      'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80'
    ],
    shortDesc: {
      en: 'A barrier-rebuilding daily moisturiser with three biomimetic ceramides, cholesterol and fatty acids — the trio your skin already speaks.',
      pl: 'Krem dzienny odbudowujący barierę skórną z trzema biomimetycznymi ceramidami, cholesterolem i kwasami tłuszczowymi — trio, które Twoja skóra już zna.'
    },
    description: {
      en: 'A daily moisturiser that mirrors the natural lipid ratio of healthy skin — ceramide NP, AP and EOP, cholesterol and fatty acids — to restore the moisture barrier and lock in everything you put before it.',
      pl: 'Krem dzienny odzwierciedlający naturalny stosunek lipidów zdrowej skóry — ceramidy NP, AP i EOP, cholesterol i kwasy tłuszczowe — odbudowuje barierę nawilżającą i zatrzymuje wszystko, co nakładasz wcześniej.'
    },
    ingredients: {
      en: ['Ceramide NP, AP, EOP', 'Cholesterol', 'Fatty Acids', 'Niacinamide 4%', 'Glycerin', 'Squalane'],
      pl: ['Ceramidy NP, AP, EOP', 'Cholesterol', 'Kwasy Tłuszczowe', 'Niacynamid 4%', 'Gliceryna', 'Skwalan']
    },
    howTo: {
      en: 'Apply morning and evening to clean skin. As the final step in your routine, or under SPF in the morning.',
      pl: 'Nakładaj rano i wieczorem na oczyszczoną skórę. Jako ostatni krok rutyny lub pod krem z filtrem rano.'
    },
    reviews: [
      { name: 'Patrycja S.', city: 'Toruń', rating: 5, date: '2026-04-20', text: { en: 'My barrier was wrecked from years of harsh retinols. Three months in and it has never looked better.', pl: 'Moja bariera była zniszczona przez lata używania mocnych retinoli. Trzy miesiące z tym kremem i nigdy nie wyglądała lepiej.' } }
    ]
  },
  {
    id: 'collagen-peptides',
    slug: 'vitae-marine-collagen-peptides',
    category: 'supplements',
    name: { en: 'Vitae Marine Collagen Peptides', pl: 'Vitae Peptydy Kolagenu Morskiego' },
    price: 219,
    volume: '300 g',
    rating: 4.8,
    reviewCount: 184,
    featured: true,
    bestseller: true,
    new: false,
    badge: { en: 'Bestseller', pl: 'Bestseller' },
    badgeClass: 'gold',
    images: [
      'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=800&q=80',
      'https://images.unsplash.com/photo-1604077198223-c98e0e0c0b9f?w=800&q=80',
      'https://images.unsplash.com/photo-1556228994-a8e1c1da7d3b?w=800&q=80',
      'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=800&q=80'
    ],
    shortDesc: {
      en: 'Hydrolysed Type I & III marine collagen with vitamin C and biotin — daily support for skin firmness, hair density and joint comfort.',
      pl: 'Hydrolizowany kolagen morski typu I i III z witaminą C i biotyną — codzienne wsparcie dla jędrności skóry, gęstości włosów i komfortu stawów.'
    },
    description: {
      en: 'A clinically-dosed 10 g serving of hydrolysed marine collagen peptides (Naticol®) with vitamin C, biotin and silica — formulated to support endogenous collagen synthesis, hair density and connective tissue from within. Neutral taste, soluble in cold liquid.',
      pl: 'Klinicznie dawkowana porcja 10 g hydrolizowanych peptydów kolagenu morskiego (Naticol®) z witaminą C, biotyną i krzemem — opracowana w celu wspierania endogennej syntezy kolagenu, gęstości włosów i tkanki łącznej od wewnątrz. Neutralny smak, rozpuszczalny w zimnym płynie.'
    },
    ingredients: {
      en: ['Hydrolysed Marine Collagen Peptides (Naticol®) 10 g', 'Vitamin C 80 mg', 'Biotin 50 µg', 'Silica 30 mg', 'Hyaluronic Acid 50 mg'],
      pl: ['Hydrolizowane Peptydy Kolagenu Morskiego (Naticol®) 10 g', 'Witamina C 80 mg', 'Biotyna 50 µg', 'Krzem 30 mg', 'Kwas Hialuronowy 50 mg']
    },
    howTo: {
      en: 'Mix one 10 g scoop into water, juice or your morning coffee, once daily, ideally in the morning. Use for a minimum of 90 days for best results.',
      pl: 'Wymieszaj jedną miarkę 10 g w wodzie, soku lub porannej kawie, raz dziennie, najlepiej rano. Stosuj przez minimum 90 dni dla najlepszych efektów.'
    },
    reviews: [
      { name: 'Beata Z.', city: 'Katowice', rating: 5, date: '2026-04-15', text: { en: 'Three months of daily use and my nails are stronger than they have been in years. Easy to mix.', pl: 'Trzy miesiące codziennego stosowania i moje paznokcie są mocniejsze niż przez lata. Łatwo się rozpuszcza.' } }
    ]
  },
  {
    id: 'omega-3',
    slug: 'pure-omega-3-premium',
    category: 'supplements',
    name: { en: 'Pure Omega-3 Premium', pl: 'Pure Omega-3 Premium' },
    price: 169,
    volume: '60 kapsułek',
    rating: 4.9,
    reviewCount: 156,
    featured: false,
    bestseller: true,
    new: false,
    images: [
      'https://images.unsplash.com/photo-1550572017-edd951b55104?w=800&q=80',
      'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=800&q=80',
      'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=800&q=80',
      'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=800&q=80'
    ],
    shortDesc: {
      en: 'Triglyceride-form omega-3 from sustainably sourced wild fish — 1000 mg EPA + DHA per serving, third-party tested for purity.',
      pl: 'Omega-3 w formie trójglicerydów z dziko żyjących ryb ze zrównoważonych połowów — 1000 mg EPA + DHA w porcji, testowane przez niezależne laboratoria.'
    },
    description: {
      en: 'A high-purity omega-3 in triglyceride form (rTG), distilled from sustainably caught wild anchovies and sardines off the Peruvian coast. Each two-capsule serving delivers 1000 mg of EPA + DHA. Every batch is third-party tested for heavy metals, PCBs and oxidation.',
      pl: 'Wysoko oczyszczona omega-3 w formie trójglicerydów (rTG), destylowana z dziko żyjących sardeli i sardynek poławianych w sposób zrównoważony u wybrzeży Peru. Każda porcja dwóch kapsułek dostarcza 1000 mg EPA + DHA. Każda partia jest testowana przez niezależne laboratoria pod kątem metali ciężkich, PCB i utleniania.'
    },
    ingredients: {
      en: ['Fish Oil (rTG form) 2000 mg', 'EPA 660 mg', 'DHA 440 mg', 'Vitamin E 6 mg', 'Lemon Oil'],
      pl: ['Olej Rybi (forma rTG) 2000 mg', 'EPA 660 mg', 'DHA 440 mg', 'Witamina E 6 mg', 'Olej Cytrynowy']
    },
    howTo: {
      en: 'Take 2 softgels daily with a meal containing fat.',
      pl: 'Stosuj 2 kapsułki dziennie z posiłkiem zawierającym tłuszcz.'
    },
    reviews: [
      { name: 'Tomasz N.', city: 'Warszawa', rating: 5, date: '2026-04-28', text: { en: 'No fishy aftertaste, no burping. Clean omega-3 — my doctor approved.', pl: 'Brak rybnego posmaku, brak odbijania. Czysta omega-3 — moja lekarka pochwaliła.' } }
    ]
  },
  {
    id: 'resveratrol',
    slug: 'longue-vie-resveratrol',
    category: 'supplements',
    name: { en: 'Longue Vie Resveratrol + Quercetin', pl: 'Longue Vie Resweratrol + Kwercetyna' },
    price: 259,
    volume: '60 kapsułek',
    rating: 4.7,
    reviewCount: 89,
    featured: true,
    bestseller: false,
    new: true,
    badge: { en: 'New', pl: 'Nowość' },
    badgeClass: 'sage',
    images: [
      'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=800&q=80',
      'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=800&q=80',
      'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=800&q=80',
      'https://images.unsplash.com/photo-1550572017-edd951b55104?w=800&q=80'
    ],
    shortDesc: {
      en: 'Trans-resveratrol 500 mg with quercetin and piperine — longevity-focused antioxidant synergy in a single daily capsule.',
      pl: 'Trans-resweratrol 500 mg z kwercetyną i piperyną — synergia antyoksydantów skupiona na długowieczności w jednej kapsułce dziennie.'
    },
    description: {
      en: 'A longevity-focused antioxidant blend pairing 500 mg of trans-resveratrol with quercetin and BioPerine® for enhanced bioavailability. Inspired by emerging research on sirtuin activation and healthy ageing.',
      pl: 'Mieszanka antyoksydantów skupiona na długowieczności łącząca 500 mg trans-resweratrolu z kwercetyną i BioPerine® dla zwiększonej biodostępności. Inspirowana najnowszymi badaniami nad aktywacją sirtuin i zdrowym starzeniem.'
    },
    ingredients: {
      en: ['Trans-Resveratrol 500 mg', 'Quercetin 250 mg', 'BioPerine® (Piperine) 5 mg', 'Vitamin C 80 mg'],
      pl: ['Trans-Resweratrol 500 mg', 'Kwercetyna 250 mg', 'BioPerine® (Piperyna) 5 mg', 'Witamina C 80 mg']
    },
    howTo: {
      en: 'Take 1 capsule daily with breakfast.',
      pl: 'Stosuj 1 kapsułkę dziennie do śniadania.'
    },
    reviews: [
      { name: 'Ewa R.', city: 'Wrocław', rating: 5, date: '2026-04-19', text: { en: 'I take this alongside their omega-3. Energy and skin clarity both improved.', pl: 'Stosuję razem z ich omega-3. Energia i czystość skóry — obie się poprawiły.' } }
    ]
  },
  {
    id: 'magnesium',
    slug: 'calme-magnesium-complex',
    category: 'supplements',
    name: { en: 'Calme Magnesium Complex', pl: 'Calme Kompleks Magnezowy' },
    price: 149,
    volume: '90 kapsułek',
    rating: 4.8,
    reviewCount: 211,
    featured: false,
    bestseller: true,
    new: false,
    badge: { en: 'Bestseller', pl: 'Bestseller' },
    badgeClass: 'gold',
    images: [
      'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=800&q=80',
      'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=800&q=80',
      'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=800&q=80',
      'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=800&q=80'
    ],
    shortDesc: {
      en: 'Three bioavailable forms of magnesium — glycinate, malate and citrate — for sleep, muscle recovery and nervous-system calm.',
      pl: 'Trzy biodostępne formy magnezu — glicynian, jabłczan i cytrynian — dla snu, regeneracji mięśni i spokoju układu nerwowego.'
    },
    description: {
      en: 'A three-form magnesium complex combining glycinate (for sleep and calm), malate (for muscle recovery and energy) and citrate (for digestive comfort). 400 mg elemental magnesium per daily serving.',
      pl: 'Kompleks magnezu w trzech formach łączący glicynian (dla snu i spokoju), jabłczan (dla regeneracji mięśni i energii) i cytrynian (dla komfortu trawiennego). 400 mg magnezu elementarnego w dziennej porcji.'
    },
    ingredients: {
      en: ['Magnesium Glycinate', 'Magnesium Malate', 'Magnesium Citrate', 'Vitamin B6 (P-5-P)'],
      pl: ['Glicynian Magnezu', 'Jabłczan Magnezu', 'Cytrynian Magnezu', 'Witamina B6 (P-5-P)']
    },
    howTo: {
      en: 'Take 3 capsules in the evening, ideally one hour before bed.',
      pl: 'Stosuj 3 kapsułki wieczorem, najlepiej godzinę przed snem.'
    },
    reviews: [
      { name: 'Aleksandra W.', city: 'Kraków', rating: 5, date: '2026-05-02', text: { en: 'Sleep quality transformed within a week. No stomach upset like with cheaper brands.', pl: 'Jakość snu zmieniła się w ciągu tygodnia. Brak problemów żołądkowych jak przy tańszych markach.' } }
    ]
  },
  {
    id: 'vitamin-d3-k2',
    slug: 'soleil-vitamin-d3-k2',
    category: 'supplements',
    name: { en: 'Soleil Vitamin D3 + K2', pl: 'Soleil Witamina D3 + K2' },
    price: 119,
    volume: '60 kapsułek',
    rating: 4.9,
    reviewCount: 178,
    featured: false,
    bestseller: false,
    new: false,
    images: [
      'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=800&q=80',
      'https://images.unsplash.com/photo-1604077198223-c98e0e0c0b9f?w=800&q=80',
      'https://images.unsplash.com/photo-1550572017-edd951b55104?w=800&q=80',
      'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=800&q=80'
    ],
    shortDesc: {
      en: 'Vitamin D3 4000 IU paired with K2 MK-7 — for immune balance, bone integrity and calcium that lands where it should.',
      pl: 'Witamina D3 4000 IU w połączeniu z K2 MK-7 — dla równowagi odpornościowej, integralności kości i wapnia, który trafia tam gdzie powinien.'
    },
    description: {
      en: 'A vitamin D3 (cholecalciferol) 4000 IU softgel paired with vitamin K2 in the highly bioavailable MK-7 form. Suspended in extra-virgin olive oil for absorption. Essential for anyone living in northern latitudes.',
      pl: 'Witamina D3 (cholekalcyferol) 4000 IU w kapsułce w połączeniu z witaminą K2 w wysoko biodostępnej formie MK-7. Zawieszona w oliwie extra virgin dla lepszego wchłaniania. Niezbędna dla każdego mieszkającego w północnych szerokościach geograficznych.'
    },
    ingredients: {
      en: ['Vitamin D3 (Cholecalciferol) 4000 IU', 'Vitamin K2 (MK-7) 100 µg', 'Extra Virgin Olive Oil'],
      pl: ['Witamina D3 (Cholekalcyferol) 4000 IU', 'Witamina K2 (MK-7) 100 µg', 'Oliwa Extra Virgin']
    },
    howTo: {
      en: 'Take 1 softgel daily with a meal containing fat.',
      pl: 'Stosuj 1 kapsułkę dziennie z posiłkiem zawierającym tłuszcz.'
    },
    reviews: [
      { name: 'Marta L.', city: 'Gdańsk', rating: 5, date: '2026-04-22', text: { en: 'My winter levels went from deficient to optimal in 8 weeks. Easy small softgels.', pl: 'Mój zimowy poziom z deficytu do optymalnego w 8 tygodni. Łatwe, małe kapsułki.' } }
    ]
  },
  {
    id: 'nmn',
    slug: 'cellulaire-nmn-anti-aging',
    category: 'supplements',
    name: { en: 'Cellulaire NMN Cellular Renewal', pl: 'Cellulaire NMN Odnowa Komórkowa' },
    price: 449,
    volume: '60 kapsułek',
    rating: 4.6,
    reviewCount: 67,
    featured: true,
    bestseller: false,
    new: true,
    badge: { en: 'New', pl: 'Nowość' },
    badgeClass: 'sage',
    images: [
      'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=800&q=80',
      'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=800&q=80',
      'https://images.unsplash.com/photo-1550572017-edd951b55104?w=800&q=80',
      'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=800&q=80'
    ],
    shortDesc: {
      en: 'Pharmaceutical-grade NMN 500 mg — a direct NAD+ precursor for cellular energy, DNA repair and metabolic resilience.',
      pl: 'NMN w jakości farmaceutycznej 500 mg — bezpośredni prekursor NAD+ dla energii komórkowej, naprawy DNA i odporności metabolicznej.'
    },
    description: {
      en: 'A high-purity NMN (nicotinamide mononucleotide) supplement, 500 mg per daily dose, manufactured under EU pharmaceutical-grade standards. NMN is a direct precursor to NAD+, a coenzyme central to cellular energy, DNA repair and sirtuin activity — all of which decline with age.',
      pl: 'Wysoko oczyszczony suplement NMN (mononukleotyd nikotynamidowy), 500 mg w dziennej dawce, produkowany w standardach farmaceutycznych UE. NMN jest bezpośrednim prekursorem NAD+, koenzymu kluczowego dla energii komórkowej, naprawy DNA i aktywności sirtuin — wszystkich procesów, które słabną z wiekiem.'
    },
    ingredients: {
      en: ['Nicotinamide Mononucleotide (β-NMN) 500 mg', 'Trans-Resveratrol 100 mg', 'Vegetable Capsule (HPMC)'],
      pl: ['Mononukleotyd Nikotynamidowy (β-NMN) 500 mg', 'Trans-Resweratrol 100 mg', 'Roślinna Kapsułka (HPMC)']
    },
    howTo: {
      en: 'Take 1 capsule daily, preferably in the morning with food.',
      pl: 'Stosuj 1 kapsułkę dziennie, najlepiej rano z posiłkiem.'
    },
    reviews: [
      { name: 'Jakub T.', city: 'Warszawa', rating: 5, date: '2026-04-26', text: { en: 'Six weeks in and morning energy is noticeably more stable. Worth the investment.', pl: 'Sześć tygodni i poranna energia jest wyraźnie bardziej stabilna. Warta inwestycji.' } }
    ]
  }
];

// Make available globally
if (typeof window !== 'undefined') {
  window.NoviqueProducts = products;
}
