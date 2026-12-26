/* De Macht van Misleiding · de Engelse versie (26 dec 2026, Victors vraag)
   Links de Nederlandse inhoud van een element zoals ze in index.html staat (de innerHTML), rechts
   de Engelse. Dit script zet bij elk element dat het herkent data-en (of data-en-aria), en
   ../main.js wisselt daarna, zoals op de hub. De grafieken en hun tooltips vragen hun tekst
   aan window.thesisEn. Wijzigt een Nederlandse zin, pas dan ook de sleutel hier aan: een sleutel
   die niet meer klopt, laat het Nederlands staan.
   Termen volgens het abstract van de thesis: trust, mistrust, credulity, conspiracy thinking. */
(function () {
  "use strict";
  var EN = {
    // kop, menubalk en voettekst
    "De Macht van Misleiding": "The Power of Deception",
    "Naar het onderzoek": "Skip to the research",
    ", naar het cv": ", to the CV",
    "Download de masterproef": "Download the thesis",
    "Cv": "CV",
    "Sites en apps": "Sites and apps",
    "Naar boven": "Back to top",
    "Laatst bijgewerkt dec 2026.": "Last updated Dec 2026.",
    "Masterproef · UAntwerpen, 2024–2025": "Master’s thesis · University of Antwerp, 2024–2025",
    "De macht van <span class=\"rd\" id=\"hero-rd\">misleiding</span>": "The power of <span class=\"rd\" id=\"hero-rd\">deception</span>",
    "Een kwantitatieve analyse van epistemisch vertrouwen, mediavertrouwen en complotdenken bij Vlamingen": "A quantitative analysis of epistemic trust, media trust and conspiracy thinking among Flemish people",
    "Auteur": "Author", "Promotor": "Supervisor", "Medebeoordelaar": "Second reader", "Dataverzameling": "Data collection", "Steekproef": "Sample", "Analyse": "Analysis",
    "Prof. dr. Philippe De Vries": "Prof. Philippe De Vries", "Prof. dr. Karolien Poels": "Prof. Karolien Poels",
    "Online survey, 5–22 mei 2025": "Online survey, 5–22 May 2025",
    "241 Vlamingen, 18–64 jaar": "241 Flemish people, aged 18–64",
    "Correlatie en meervoudige regressie": "Correlation and multiple regression",
    "Kernbevindingen": "Key findings", "Bron: thesis, p. 26–38": "Source: thesis, pp. 26–38",
    "Vlaamse respondenten van 18 tot 64 jaar, na uitsluiting van 73 onvolledige of niet-geldige antwoorden.": "Flemish respondents aged 18 to 64, after excluding 73 incomplete or invalid responses.",
    "Mediavertrouwen en complotdenken: het sterkste verband in de studie.": "Media trust and conspiracy thinking: the strongest relation in the study.",
    "33 %": "33%",
    "van de variantie in complotdenken verklaard door vier vertrouwensmaten (adj. R² = .327).": "of the variance in conspiracy thinking explained by four trust measures (adj. R² = .327).",
    "Trust en mistrust hangen niet significant samen (p = .230).": "Trust and mistrust are not significantly related (p = .230).",

    // § 1
    "Thesis p. 6–10, 39 · Tabel 11": "Thesis pp. 6–10, 39 · Table 11",
    "Respondenten ervaren <span class=\"rd\">meer misinformatie dan vroeger</span>": "Respondents experience <span class=\"rd\">more misinformation than before</span>",
    "Misleidende informatie bestaat al eeuwen. Sinds Web 2.0 kan iedereen als <i>prosumer</i> zelf publiceren, waardoor ze zich op veel grotere schaal verspreidt. Zo ontstaat een <i>information overload</i> waarin misinformatie (onbedoeld fout) en desinformatie (bewust misleidend) moeilijk van betrouwbare informatie te scheiden zijn. Het World Economic Forum rangschikte mis- en desinformatie in 2024 als grootste mondiale risico op korte termijn.": "Misleading information has existed for centuries. Since Web 2.0, anyone can publish as a <i>prosumer</i>, which means it now spreads on a much larger scale. This creates an <i>information overload</i> in which misinformation (unintentionally wrong) and disinformation (deliberately misleading) are hard to separate from reliable information. In 2024, the World Economic Forum ranked misinformation and disinformation as the greatest global risk in the short term.",
    "Internationaal is de link tussen wantrouwen en complotdenken goed gedocumenteerd. Voor Vlaanderen ontbrak empirisch onderzoek. De respondenten zelf ervaren het probleem duidelijk: <span class=\"mk\">alle vijf de stellingen scoren boven het neutrale midden</span>.": "The link between mistrust and conspiracy thinking is well documented internationally. For Flanders, empirical research was missing. The respondents themselves clearly experience the problem: <span class=\"mk\">all five statements score above the neutral midpoint</span>.",
    "Hoe respondenten het informatielandschap ervaren": "How respondents experience the information landscape",
    "gemiddelde": "mean", "± 1 standaardafwijking": "± 1 standard deviation", "neutraal midden (3)": "neutral midpoint (3)",
    "Vijfpunts-Likertschaal, 1 = volledig oneens, 5 = volledig eens. N = 241.": "Five-point Likert scale, 1 = strongly disagree, 5 = strongly agree. N = 241. The survey was in Dutch; the statements are translated here.",
    "Tabel bij Fig. 1": "Table for Fig. 1", "Stelling": "Statement",
    "Sociale media spelen een belangrijke rol in de verspreiding van misinformatie": "Social media play an important role in the spread of misinformation",
    "Ik kom tegenwoordig vaker misinformatie tegen dan vroeger": "I come across misinformation more often now than I used to",
    "Meer tools of tips om misinformatie te herkennen zou ik nuttig vinden": "I would find more tools or tips for recognising misinformation useful",
    "Het is steeds moeilijker om te bepalen wat waar is in de media": "It is increasingly difficult to determine what is true in the media",
    "Ik vertrouw op factchecks die context toevoegen op sociale media": "I trust fact-checks that add context on social media",
    "Ik geloof dat sociale media een belangrijke rol spelen in de verspreiding van foutieve of misleidende informatie.": "I believe that social media play an important role in the spread of incorrect or misleading information.",
    "Ik heb het gevoel dat ik tegenwoordig vaker misinformatie tegenkom dan vroeger.": "I feel that I come across misinformation more often now than I used to.",
    "Ik zou het nuttig vinden om over meer tools of tips te beschikken om misinformatie sneller te herkennen.": "I would find it useful to have more tools or tips for recognising misinformation faster.",
    "Ik vind het steeds moeilijker om te bepalen wat waar is in de media.": "I find it increasingly difficult to determine what is true in the media.",
    "Ik vertrouw op factchecks wanneer ze extra context toevoegen aan berichten op sociale media.": "I trust fact-checks when they add extra context to posts on social media.",
    "volledig oneens": "strongly disagree", "volledig eens": "strongly agree",

    // § 2
    "Theoretisch kader": "Theoretical framework", "Thesis p. 22–24 · Figuur 12": "Thesis pp. 22–24 · Figure 12",
    "Epistemisch wantrouwen <span class=\"rd\">staat centraal</span> in het model van Pierre": "Epistemic mistrust <span class=\"rd\">is central</span> to Pierre’s model",
    "De studie steunt op het socio-epistemisch tweecomponentenmodel van Pierre (2020). <b>Epistemisch wantrouwen</b> is daarin “een fundamenteel gebrek aan vertrouwen in de geloofwaardigheid, betrouwbaarheid en intenties van informatiebronnen”. Wie autoriteiten zoals media en overheid afwijst, belandt in een epistemisch vacuüm en zoekt elders naar antwoorden, waar <b>misinformatieverwerking</b> het overneemt.": "The study builds on Pierre’s (2020) two-component, socio-epistemic model. In this model, <b>epistemic mistrust</b> is a fundamental lack of trust in the credibility, reliability and intentions of information sources. Those who reject authorities such as the media and the government end up in an epistemic vacuum and look for answers elsewhere, where <b>misinformation processing</b> takes over.",
    "Socio-epistemisch model": "Socio-epistemic model",
    "Herwerkt naar Pierre (2020). De omkaderde componenten zijn in deze studie gemeten; antecedenten en predisposities vallen buiten de reikwijdte.": "Adapted from Pierre (2020). The framed components were measured in this study; antecedents and predispositions fall outside its scope.",
    "<b>Onderzoeksvraag.</b> <i>In welke mate hangt een gebrek aan vertrouwen in instellingen samen met de neiging tot complotdenken bij Vlamingen tussen 18 en 65 jaar?</i>": "<b>Research question.</b> <i>To what extent is a lack of trust in institutions related to the tendency towards conspiracy thinking among Flemish people between 18 and 65?</i>",
    "Afhankelijke variabele is complotdenken. Als predictoren dienen de drie subschalen van epistemisch vertrouwen (<i>trust</i>, <i>mistrust</i>, <i>credulity</i>) en mediavertrouwen. Sociaal mediagebruik, geslacht en leeftijd komen aan bod in verkennende analyses.": "The dependent variable is conspiracy thinking. The predictors are the three subscales of epistemic trust (<i>trust</i>, <i>mistrust</i>, <i>credulity</i>) and media trust. Social media use, gender and age are covered in exploratory analyses.",
    "ANTECEDENTEN": "ANTECEDENTS", "PREDISPOSITIES": "PREDISPOSITIONS", "GEMETEN": "MEASURED",
    "Schending van vertrouwen": "Breach of trust", "Dreiging, trauma, onzekerheid": "Threat, trauma, uncertainty", "Racisme, xenofobie": "Racism, xenophobia", "Achterdocht, paranoia": "Suspicion, paranoia",
    "Need for closure, controle": "Need for closure, control", "Confirmation & attributiebias": "Confirmation & attribution bias", "Weinig analytisch denken": "Little analytical thinking",
    "Epistemisch wantrouwen": "Epistemic mistrust", "mistrust · trust · mediavertrouwen": "mistrust · trust · media trust",
    "Misinformatieverwerking": "Misinformation processing", "credulity · complotdenken (GCB-5)": "credulity · conspiracy thinking (GCB-5)", "wederzijdse versterking": "mutual reinforcement",

    // § 3
    "Thesis p. 26–27, 32, 37 · Tabel 2, Fig. 13–15, 18": "Thesis pp. 26–27, 32, 37 · Table 2, Figs. 13–15, 18",
    "Wie vulde <span class=\"rd\">de vragenlijst</span> in?": "Who completed <span class=\"rd\">the questionnaire</span>?",
    "Een online survey (Qualtrics), verspreid via sociale media, het netwerk van de Universiteit Antwerpen, scholen en Facebookgroepen. Scroll verder: elk vakje is één respondent.": "An online survey (Qualtrics), distributed through social media, the University of Antwerp network, schools and Facebook groups. Keep scrolling: each square is one respondent.",
    "Vakjes tonen aantallen. Tussen de stappen is een vakje niet telkens dezelfde persoon: de studie rapporteert geen kruistabellen.": "Squares show counts. A square is not the same person in every step: the study reports no cross-tabulations.",
    "Stap 1 · Bruto respons": "Step 1 · Gross response", "314 ingevulde vragenlijsten": "314 questionnaires received", "De volledige respons, voor enige selectie.": "The full response, before any selection.",
    "Stap 2 · Uitsluiting": "Step 2 · Exclusion", "73 respondenten vallen af": "73 respondents drop out",
    "26 woonden niet in Vlaanderen, 12 vielen buiten de leeftijdsgrens 18–65, 8 gingen niet akkoord met de voorwaarden en 27 maakten de vragenlijst niet af. Er blijven <b>241</b> respondenten over (foutenmarge ≈ 6,3 % bij 95 % betrouwbaarheid).": "26 did not live in Flanders, 12 fell outside the 18–65 age limit, 8 did not agree to the terms and 27 did not finish the questionnaire. This leaves <b>241</b> respondents (margin of error ≈ 6.3% at 95% confidence).",
    "Stap 3 · Geslacht": "Step 3 · Gender", "Overwegend vrouwen": "Predominantly women",
    "<b>178</b> respondenten (73,9 %) identificeerden zich als vrouw, 60 (24,9 %) als man, 2 als ‘anders’ en 1 zei het liever niet.": "<b>178</b> respondents (73.9%) identified as women, 60 (24.9%) as men, 2 as ‘other’ and 1 preferred not to say.",
    "Stap 4 · Opleiding": "Step 4 · Education", "Sterk hoogopgeleid": "Highly educated",
    "Bachelor (<b>111</b>, 46,1 %) en master (<b>103</b>, 42,7 %) domineren. Slechts 24 respondenten hebben een secundair diploma als hoogste diploma; 3 een doctoraat. Daarom werd opleidingsniveau niet verder geanalyseerd.": "Bachelor’s (<b>111</b>, 46.1%) and master’s degrees (<b>103</b>, 42.7%) dominate. For only 24 respondents, secondary school is the highest level completed; 3 hold a doctorate. This is why level of education was not analysed further.",
    "Stap 5 · Sociale media": "Step 5 · Social media", "Jong, en dagelijks online": "Young, and online every day",
    "Leeftijd 18–64 (<span class=\"stat\">M = 34.4</span>, <span class=\"stat\">Mdn = 30</span>, <span class=\"stat\">SD = 14.0</span>); de helft is 30 jaar of jonger. De meest gekozen categorie voor dagelijks sociaal mediagebruik is <b>1 tot 2 uur</b> (66 respondenten); 13 gebruiken geen sociale media.": "Aged 18–64 (<span class=\"stat\">M = 34.4</span>, <span class=\"stat\">Mdn = 30</span>, <span class=\"stat\">SD = 14.0</span>); half are 30 or younger. The most chosen category for daily social media use is <b>1 to 2 hours</b> (66 respondents); 13 do not use social media.",
    "Eenheidsgrafiek, elk vakje is één respondent: ": "Unit chart, each square is one respondent: ",
    "Bruto respons": "Gross response", "Behouden": "Retained", "Niet in Vlaanderen": "Not in Flanders", "Buiten VL": "Not in FL", "Buiten 18–65": "Outside 18–65", "Leeftijd": "Age", "Geen akkoord": "No consent", "Akkoord": "Consent", "Onvolledig": "Incomplete",
    "Vrouw": "Woman", "Man": "Man", "Anders": "Other", "Liever niet": "Not disclosed", "n.v.t.": "N/A",
    "Secundair": "Secondary", "Doctoraat": "Doctorate", "Geen": "None", "1–2 u": "1–2 h", "2–3 u": "2–3 h", "3–4 u": "3–4 h", ">4 u": ">4 h", "&gt;4 u": "&gt;4 h",

    // § 4
    "Meting": "Measurement", "Thesis p. 28–30, 34 · Tabel 3–6": "Thesis pp. 28–30, 34 · Tables 3–6",
    "Drie schalen meten <span class=\"rd\">vertrouwen en complotdenken</span>": "Three scales measure <span class=\"rd\">trust and conspiracy thinking</span>",
    "<b>Mediavertrouwen</b>: vijf items uit de SV-bevraging van Statistiek Vlaanderen (tv, radio, kranten, nieuwssites, sociale media), aangevuld met een item over de overheid. <b>Epistemisch vertrouwen</b>: de <i>Epistemic Trust, Mistrust and Credulity Questionnaire</i> (ETMCQ; Campbell et al., 2021), terugvertaald naar het Nederlands, met 12 van de 15 items. <b>Complotdenken</b>: de <i>Generic Conspiracist Beliefs Scale-5</i> (GCB-5; Kay &amp; Slovic, 2023). Alle items op een vijfpuntsschaal.": "<b>Media trust</b>: five items from the SV survey by Statistics Flanders (TV, radio, newspapers, news sites, social media), plus one item on the government. <b>Epistemic trust</b>: the <i>Epistemic Trust, Mistrust and Credulity Questionnaire</i> (ETMCQ; Campbell et al., 2021), translated into Dutch with back-translation, with 12 of the 15 items. <b>Conspiracy thinking</b>: the <i>Generic Conspiracist Beliefs Scale-5</i> (GCB-5; Kay &amp; Slovic, 2023). All items on a five-point scale.",
    "Betrouwbaarheid (Cronbachs α)": "Reliability (Cronbach’s α)", "α &lt; .70, voorzichtig interpreteren": "α &lt; .70, interpret with caution",
    "De verticale lijn markeert de gangbare ondergrens van .70. Twee ETMCQ-subschalen scoren laag; vertaling, beperkte itemvariantie en slechts vier items per subschaal zijn mogelijke verklaringen.": "The vertical line marks the usual lower limit of .70. Two ETMCQ subscales score low; translation, limited item variance and only four items per subscale are possible explanations.",
    "Gemiddelde scores op de schalen": "Mean scores on the scales",
    "1 = laagste, 5 = hoogste aanwezigheid van het kenmerk. Complotdenken ligt gemiddeld laag (M = 2.26), maar met de grootste spreiding (SD = 0.91).": "1 = lowest, 5 = highest presence of the trait. Conspiracy thinking is low on average (M = 2.26), but with the widest spread (SD = 0.91).",
    "Technische details: items en verdelingen": "Technical details: items and distributions",
    "<b>GCB-5</b> (α = .87): (1) de overheid staat terreurdaden toe of pleegt ze zelf; (2) bewijs van contact met buitenaardse wezens wordt verborgen; (3) nieuwe technologieën worden onderdrukt; (4) een kleine geheime groep manipuleert wereldgebeurtenissen; (5) experimenten met drugs of technologie worden zonder medeweten uitgevoerd op het publiek.": "<b>GCB-5</b> (α = .87), paraphrased: (1) the government permits acts of terrorism or commits them itself; (2) evidence of contact with extraterrestrials is being concealed; (3) new technologies are being suppressed; (4) a small, secret group manipulates world events; (5) experiments with drugs or technology are carried out on the public without its knowledge.",
    "Schaal": "Scale", "α steekproef": "α sample", "α origineel": "α original",
    "Mediavertrouwen": "Media trust", "Complotdenken": "Conspiracy thinking", "Complotdenken (GCB-5)": "Conspiracy thinking (GCB-5)", "Sociaal mediagebruik": "Social media use",
    "Mediavertr.": "Media trust", "Complotd.": "Conspiracy", "Sociaal": "Social", "mediagebruik": "media use",
    "<b>ETMCQ</b>: originele items 1, 3 en 6 werden verwijderd omdat ze zwak met hun subschaal correleerden (LIRA Lab, 2024). Origineel α = .70. Mediavertrouwen (6 items) haalt α = .88; het overheidsitem verhoogde de interne consistentie.": "<b>ETMCQ</b>: original items 1, 3 and 6 were removed because they correlated weakly with their subscale (LIRA Lab, 2024). Original α = .70. Media trust (6 items) reaches α = .88; the government item increased the internal consistency.",
    "Variabele": "Variable", "Scheefheid": "Skewness",
    "Normaliteitstesten (Kolmogorov-Smirnov, Shapiro-Wilk) waren significant, maar scheefheid en kurtosis liggen binnen ±1 (behalve kurtosis van trust en leeftijd, net erbuiten) en de regressieresiduen benaderen de normaalverdeling.": "Normality tests (Kolmogorov-Smirnov, Shapiro-Wilk) were significant, but skewness and kurtosis lie within ±1 (except for the kurtosis of trust and age, just outside it) and the regression residuals approximate the normal distribution.",
    "6 items · eigen samenstelling": "6 items · own compilation", "GCB-5 · 5 items · origineel .71–.80": "GCB-5 · 5 items · original .71–.80",
    "vertrouwen in anderen": "trust in others", "media en overheid": "media and government", "wantrouwen": "distrust", "goedgelovigheid": "gullibility", "laag": "low", "hoog": "high",
    "Onder de grens van .70": "Below the limit of .70",

    // § 5
    "Samenhang": "Correlations", "Thesis p. 35 · Tabel 7": "Thesis p. 35 · Table 7",
    "Laag mediavertrouwen hangt <span class=\"rd\">het sterkst</span> samen met complotdenken": "Low media trust has <span class=\"rd\">the strongest link</span> with conspiracy thinking",
    "Van alle verbanden is dat tussen mediavertrouwen en complotdenken veruit het sterkst: <span class=\"mk stat\">r(239) = −.54, p &lt; .001</span>. Samen delen ze ongeveer 29 % van hun variantie. Ook <i>mistrust</i> (<span class=\"stat\">r = .29</span>) en <i>credulity</i> (<span class=\"stat\">r = .25</span>) hangen positief samen met complotdenken. Algemeen vertrouwen in anderen (<i>trust</i>) hangt er niet mee samen.": "Of all the relations, the one between media trust and conspiracy thinking is by far the strongest: <span class=\"mk stat\">r(239) = −.54, p &lt; .001</span>. Together they share about 29% of their variance. <i>Mistrust</i> (<span class=\"stat\">r = .29</span>) and <i>credulity</i> (<span class=\"stat\">r = .25</span>) are also positively related to conspiracy thinking. General trust in others (<i>trust</i>) is not related to it.",
    "Correlatie met complotdenken, met 95 %-betrouwbaarheidsinterval": "Correlation with conspiracy thinking, with 95% confidence interval",
    "negatief verband": "negative relation", "positief verband": "positive relation", "niet significant": "not significant",
    "Pearson r, N = 241. De grijze zones volgen Cohens vuistregels voor de sterkte van r (.10 zwak, .30 matig, .50 sterk; op smalle schermen afgekort tot Z, M en S). Een interval dat de nullijn kruist, betekent dat het verband niet van nul te onderscheiden is.": "Pearson r, N = 241. The grey zones follow Cohen’s rules of thumb for the strength of r (.10 weak, .30 moderate, .50 strong; shortened to W, M and S where space is tight). An interval that crosses the zero line means that the relation cannot be distinguished from zero.",
    "STERK": "STRONG", "MATIG": "MODERATE", "ZWAK": "WEAK", "Z": "W",
    "Correlatiematrix": "Correlation matrix",
    "Kleurintensiteit = sterkte van r; grijze tekst = niet significant. Beweeg over een cel voor de details. ‘n.g.’ = niet gerapporteerd in de thesis (wel niet significant).": "Colour intensity = strength of r; grey text = not significant. Hover over a cell for the details. ‘n.r.’ = not reported in the thesis (but not significant).",
    "n.g.": "n.r.",
    "Technische details: correlatietabel": "Technical details: correlation table",
    "Pearson-correlaties, tweezijdig getoetst. Omdat de normaliteitsassumptie geschonden was, werd ook Spearmans ρ berekend; elk verband behield dezelfde significantie. De 95 %-intervallen zijn berekend via de Fisher z-transformatie op basis van de gerapporteerde r en N = 241.": "Pearson correlations, two-tailed. Because the assumption of normality was violated, Spearman’s ρ was calculated as well; every relation kept the same significance. The 95% intervals were calculated with the Fisher z-transformation, based on the reported r and N = 241.",
    "Verband": "Relation", "95 %-BI": "95% CI",
    "Niet significant; waarde niet gerapporteerd.": "Not significant; value not reported.",
    "verwaarloosbaar": "negligible", "zwak": "weak", "matig": "moderate", "sterk": "strong", "negatief": "negative", "positief": "positive",

    // § 6
    "Regressieanalyse": "Regression analysis", "Thesis p. 35–36 · Tabel 8": "Thesis pp. 35–36 · Table 8",
    "Mediavertrouwen en mistrust blijven <span class=\"rd\">als enige significant</span>": "Only media trust and mistrust <span class=\"rd\">remain significant</span>",
    "Een meervoudige regressie met de vier vertrouwensmaten verklaart een derde van de variantie in complotdenken (<span class=\"stat\">F(4, 236) = 30.18, p &lt; .001</span>; <span class=\"mk stat\">adj. R² = .327</span>). Wanneer de predictoren elkaar controleren, blijven er twee over: <b>mediavertrouwen</b> (<span class=\"stat\">β = −.50</span>) en <b>mistrust</b> (<span class=\"stat\">β = .18</span>). <i>Credulity</i> en <i>trust</i> dragen niet significant bij zodra de andere predictoren in het model zitten. Credulity hangt zelf samen met mistrust (<span class=\"stat\">r = .35</span>).": "A multiple regression with the four trust measures explains a third of the variance in conspiracy thinking (<span class=\"stat\">F(4, 236) = 30.18, p &lt; .001</span>; <span class=\"mk stat\">adj. R² = .327</span>). When the predictors control for each other, two remain: <b>media trust</b> (<span class=\"stat\">β = −.50</span>) and <b>mistrust</b> (<span class=\"stat\">β = .18</span>). <i>Credulity</i> and <i>trust</i> do not contribute significantly once the other predictors are in the model. Credulity itself is related to mistrust (<span class=\"stat\">r = .35</span>).",
    "Gestandaardiseerde coëfficiënten (β), 95 %-BI": "Standardised coefficients (β), 95% CI",
    "Afhankelijke variabele: complotdenken. Alle VIF-waarden ≤ 1.25: geen multicollineariteit.": "Dependent variable: conspiracy thinking. All VIF values ≤ 1.25: no multicollinearity.",
    "Verklaarde variantie": "Explained variance",
    "Elk vakje = 1 % van de variantie in complotdenken. Twee derde blijft onverklaard en ligt bij factoren buiten dit model.": "Each square = 1% of the variance in conspiracy thinking. Two thirds remain unexplained and lie with factors outside this model.",
    "Verklaard door het model (32,7 %)": "Explained by the model (32.7%)", "Onverklaard (67,3 %)": "Unexplained (67.3%)", "32,7 %": "32.7%",
    "Rekenblad · regressiemodel": "Calculator · regression model",
    "Voorspelde score complotdenken (1–5)": "Predicted conspiracy thinking score (1–5)",
    "Bijdrage per predictor t.o.v. steekproefgemiddelde": "Contribution per predictor, relative to the sample mean",
    "Terug naar gemiddelden": "Back to the means",
    "Het rekenblad toont welke gemiddelde score het model voorspelt bij de ingestelde waarden. Het beschrijft samenhang in deze steekproef; het is geen causaal mechanisme en geen voorspelling voor één individu.": "The calculator shows which mean score the model predicts for the chosen values. It describes relations in this sample; it is not a causal mechanism and not a prediction for one individual.",
    "Startwaarden = steekproefgemiddelden. Waarden verder dan 2 SD van het gemiddelde vallen buiten het gros van de data.": "Starting values = sample means. Values more than 2 SD from the mean fall outside the bulk of the data.",
    "Buiten ±2 SD: extrapolatie": "Outside ±2 SD: extrapolation", " (afgekapt)": " (capped)", "steekproef M = 2.26": "sample M = 2.26",
    "Technische details: regressietabel en assumpties": "Technical details: regression table and assumptions", "(constante)": "(constant)",
    "Tolerantie &gt; .80; collineaire eigenwaarden en variantieproporties zonder problemen. Cook’s distance overal &lt; 1. Residuen benaderen de normaalverdeling; de spreidingsplot van gestandaardiseerde residuen toont geen trechterpatroon (homoscedasticiteit). De 95 %-intervallen voor β zijn afgeleid als β ± t<sub>.975; 236</sub> · SE<sub>B</sub> · (β / B). Bij de (afgeronde) steekproefgemiddelden geeft het model 2.25, nagenoeg gelijk aan het geobserveerde gemiddelde van 2.26.": "Tolerance &gt; .80; collinearity eigenvalues and variance proportions without problems. Cook’s distance &lt; 1 throughout. Residuals approximate the normal distribution; the scatter plot of standardised residuals shows no funnel pattern (homoscedasticity). The 95% intervals for β are derived as β ± t<sub>.975; 236</sub> · SE<sub>B</sub> · (β / B). At the (rounded) sample means, the model gives 2.25, almost equal to the observed mean of 2.26.",

    // § 7
    "Sociale media": "Social media", "Thesis p. 37–38 · Fig. 18, Tabel 10": "Thesis pp. 37–38 · Fig. 18, Table 10",
    "Trust en mistrust hangen <span class=\"rd\">niet met elkaar samen</span>": "Trust and mistrust <span class=\"rd\">are not related</span>",
    "De opvallendste bevinding: <i>trust</i> en <i>mistrust</i> correleren niet (<span class=\"mk stat\">r = −.08, p = .230</span>). In deze steekproef gedragen ze zich als twee afzonderlijke dimensies, wat kan verklaren waarom ze allebei positief samenhangen met sociaal mediagebruik. Meer tijd op sociale media gaat samen met iets hogere scores op trust, mistrust en credulity.": "The most striking finding: <i>trust</i> and <i>mistrust</i> do not correlate (<span class=\"mk stat\">r = −.08, p = .230</span>). In this sample they behave as two separate dimensions, which may explain why both are positively related to social media use. More time on social media goes together with slightly higher scores on trust, mistrust and credulity.",
    "Verbanden rond sociaal mediagebruik": "Relations around social media use",
    "Lijndikte volgt de sterkte van r. ** p &lt; .01, * p &lt; .05. De dunne grijze lijn tussen trust en mistrust is het verband dat er níet is.": "Line thickness follows the strength of r. ** p &lt; .01, * p &lt; .05. The thin grey line between trust and mistrust is the relation that is <i>not</i> there.",
    "Dagelijks sociaal mediagebruik": "Daily social media use",
    "Aantal respondenten per antwoordcategorie (N = 241). Voor de analyses werd elke categorie omgezet naar haar middelpunt in minuten.": "Number of respondents per answer category (N = 241). For the analyses, each category was converted to its midpoint in minutes.",
    "Perceptie versus data": "Perception versus data",
    "Respondenten zijn er bijna unaniem van overtuigd dat sociale media een belangrijke rol spelen in de verspreiding van misinformatie (<span class=\"stat\">M = 4.54</span> op 5). Toch hangt hun eigen gebruiksduur <span class=\"mk\">niet samen met complotdenken</span> (<span class=\"stat\">r = .07</span>, n.s.) of met mediavertrouwen. De studie mat enkel de tijd op sociale media, niet welke platformen of inhoud men gebruikt.": "Respondents are almost unanimously convinced that social media play an important role in the spread of misinformation (<span class=\"stat\">M = 4.54</span> out of 5). Yet the time they spend on social media themselves is <span class=\"mk\">not related to conspiracy thinking</span> (<span class=\"stat\">r = .07</span>, n.s.) or to media trust. The study only measured the time spent on social media, and did not look at which platforms or content people use.",
    "Sociaal mediagebruik daalt wel met de leeftijd (<span class=\"stat\">r = −.48, p &lt; .001</span>) en ligt iets hoger bij vrouwen (<span class=\"stat\">r = .15, p = .026</span>).": "Social media use does decrease with age (<span class=\"stat\">r = −.48, p &lt; .001</span>) and is slightly higher among women (<span class=\"stat\">r = .15, p = .026</span>).",
    "Technische details: hercodering en tabel bij Fig. 10": "Technical details: recoding and table for Fig. 10",
    "Dagelijks gebruik": "Daily use", "Hercodering (min)": "Recoding (min)", "Geen sociale media": "No social media", "Minder dan 30 minuten": "Less than 30 minutes", "30 tot 60 minuten": "30 to 60 minutes", "1 tot 2 uur": "1 to 2 hours", "2 tot 3 uur": "2 to 3 hours", "3 tot 4 uur": "3 to 4 hours", "Meer dan 4 uur": "More than 4 hours",
    "5,4": "5.4", "10,0": "10.0", "22,8": "22.8", "27,4": "27.4", "20,7": "20.7", "3,7": "3.7",
    "Zeven categorieën met ongelijke intervallen werden herschaald naar een quasi-continue variabele: geen = 0, minder dan 30 minuten en 30–60 minuten samengevoegd tot 30, 1–2 uur = 90, 2–3 uur = 150, 3–4 uur = 210 en meer dan 4 uur = 300 minuten. Correlaties met sociaal mediagebruik: trust <span class=\"stat\">r = .128, p = .047</span>; mistrust <span class=\"stat\">r = .137, p = .033</span>; credulity <span class=\"stat\">r = .194, p = .003</span>. Geslacht is gecodeerd als 1 = man, 2 = vrouw; de drie respondenten in de categorieën ‘anders’ en ‘zeg ik liever niet’ werden voor deze analyse uitgesloten.": "Seven categories with unequal intervals were rescaled to a quasi-continuous variable: none = 0, less than 30 minutes and 30–60 minutes merged into 30, 1–2 hours = 90, 2–3 hours = 150, 3–4 hours = 210 and more than 4 hours = 300 minutes. Correlations with social media use: trust <span class=\"stat\">r = .128, p = .047</span>; mistrust <span class=\"stat\">r = .137, p = .033</span>; credulity <span class=\"stat\">r = .194, p = .003</span>. Gender is coded as 1 = man, 2 = woman; the three respondents in the categories ‘other’ and ‘prefer not to say’ were excluded from this analysis.",

    // § 8
    "Geslacht": "Gender", "Thesis p. 36–37 · Tabel 9": "Thesis pp. 36–37 · Table 9",
    "Vrouwen scoren hoger op trust <span class=\"rd\">en op complotdenken</span>": "Women score higher on trust <span class=\"rd\">and on conspiracy thinking</span>",
    "Onafhankelijke t-toetsen tonen drie significante verschillen. Vrouwen scoren hoger op <i>trust</i> en lager op <i>mistrust</i>, maar hoger op complotdenken. De effecten zijn klein tot matig (Cohens d tussen 0.30 en 0.39). Voor mediavertrouwen en credulity was er geen verschil.": "Independent t-tests show three significant differences. Women score higher on <i>trust</i> and lower on <i>mistrust</i>, but higher on conspiracy thinking. The effects are small to moderate (Cohen’s d between 0.30 and 0.39). There was no difference for media trust and credulity.",
    "Gemiddelde score per geslacht": "Mean score by gender", "man (n = 60)": "men (n = 60)", "vrouw (n = 178)": "women (n = 178)",
    "As ingekort tot het bereik 1.75–4.1 om de verschillen leesbaar te maken. Levene’s test: gelijke varianties aangenomen voor alle variabelen.": "Axis shortened to the range 1.75–4.1 to make the differences readable. Levene’s test: equal variances assumed for all variables.",
    "Tabel bij Fig. 11": "Table for Fig. 11", "M man": "M men", "M vrouw": "M women", "Cohens d": "Cohen’s d",
    "Alle drie significant bij p &lt; .05 (onafhankelijke t-toets). Geen verschil voor mediavertrouwen en credulity.": "All three significant at p &lt; .05 (independent t-test). No difference for media trust and credulity.",

    // § 9
    "Voorbehouden": "Caveats", "Thesis p. 44–45": "Thesis pp. 44–45",
    "<span class=\"rd\">Zes beperkingen</span> van deze studie": "<span class=\"rd\">Six limitations</span> of this study",
    "Geen causaliteit": "No causality", "Cross-sectionele surveydata tonen samenhang. Of wantrouwen tot complotdenken leidt, of omgekeerd, vereist longitudinaal of experimenteel onderzoek.": "Cross-sectional survey data show relations. Whether mistrust leads to conspiracy thinking, or the other way round, requires longitudinal or experimental research.",
    "Gemakssteekproef": "Convenience sample", "74 % vrouw, 90 % hoger opgeleid, de helft 30 jaar of jonger. De resultaten zijn niet representatief voor de Vlaamse bevolking.": "74% women, 90% with a higher education degree, half aged 30 or younger. The results are not representative of the Flemish population.",
    "Lage betrouwbaarheid van twee subschalen": "Low reliability of two subscales", "Trust (α = .45) en mistrust (α = .53) zijn onbetrouwbaar gemeten na vertaling. Dat verzwakt hun correlaties en vraagt voorzichtigheid.": "Trust (α = .45) and mistrust (α = .53) were measured unreliably after translation. This weakens their correlations and calls for caution.",
    "Grove antwoordcategorieën": "Broad answer categories", "Eén mediakanaal ‘kranten’ maakt geen onderscheid tussen titels. GCB-item 5 kan ook gelezen worden als terechte bezorgdheid over surveillance.": "A single media channel ‘newspapers’ does not distinguish between titles. GCB item 5 can also be read as a justified concern about surveillance.",
    "Datakwaliteit": "Data quality", "Controlevraag misbegrepen": "Control question misunderstood", "33 respondenten faalden op de aandachtscontrole, mogelijk omdat ze die als misleidend zagen. Ze bleven in de data; correlaties met en zonder hen verschilden niet in significantie of richting.": "33 respondents failed the attention check, possibly because they saw it as misleading. They stayed in the data; correlations with and without them did not differ in significance or direction.",
    "Zelfrapportage": "Self-report", "Sociale wenselijkheid": "Social desirability", "Vrijwillige deelname en een gevoelig onderwerp kunnen meer betrokken en kritische respondenten aantrekken en antwoorden kleuren.": "Voluntary participation and a sensitive topic may attract more engaged and critical respondents, and may colour the answers.",

    // § 10 en bronnen
    "Conclusie": "Conclusion", "Thesis p. 40–47": "Thesis pp. 40–47",
    "Vertrouwen in media en overheid <span class=\"rd\">verdient beleidsaandacht</span>": "Trust in the media and government <span class=\"rd\">deserves policy attention</span>",
    "Bij deze Vlaamse respondenten is <span class=\"mk\">laag vertrouwen in media en overheid de sterkste correlaat van complotdenken</span>, en epistemisch wantrouwen hangt er onafhankelijk mee samen. Trust en mistrust correleren niet en gedragen zich in deze steekproef als aparte dimensies.": "Among these Flemish respondents, <span class=\"mk\">low trust in the media and government is the strongest correlate of conspiracy thinking</span>, and epistemic mistrust is independently related to it. Trust and mistrust do not correlate and behave as separate dimensions in this sample.",
    "Dat sluit aan bij Pierre (2020): wanneer gezaghebbende stemmen wegvallen, ontstaat een epistemisch vacuüm. Implicaties: investeren in mediawijsheid vanaf jonge leeftijd, transparante en inclusieve communicatie door media en overheid, en platformverantwoordelijkheid. De thesis benadrukt dat de verantwoordelijkheid voor dat wantrouwen ook bij media, overheid en platformen ligt. Replicatie met een representatieve, grotere steekproef, bijvoorbeeld via de SV-bevraging van Statistiek Vlaanderen (± 6 000 Vlamingen), is een mogelijke volgende stap.": "This is in line with Pierre (2020): when authoritative voices fall away, an epistemic vacuum arises. Implications: investing in media literacy from a young age, transparent and inclusive communication by the media and government, and platform responsibility. The thesis stresses that the responsibility for this mistrust also lies with the media, the government and the platforms. Replication with a larger, representative sample, for example through the SV survey by Statistics Flanders (± 6,000 Flemish people), is a possible next step.",
    "Referenties (selectie, APA 7)": "References (selection, APA 7)",
    "Alle cijfers komen uit de masterproef. Betrouwbaarheidsintervallen voor r en β zijn hier bijkomend berekend uit de gerapporteerde waarden.": "All figures come from the master’s thesis. Confidence intervals for r and β were additionally calculated here from the reported values."
  };

  // labels voor schermlezers, per id of selector
  var ARIA = {
    ".onderbalk": "Pages", ".modus": "Switch between light and dark", ".taal": "Language",
    "#perc": "Mean agreement with five statements on misinformation on a scale of 1 to 5: role of social media 4.54, more misinformation than before 4.21, need for tools 4.02, harder to determine what is true 3.69, trust in fact-checks 3.43. All five lie above the neutral midpoint of 3.",
    ".diagram": "Socio-epistemic model by Pierre (2020), scrolls horizontally on narrow screens",
    "#pierre": "Model by Pierre (2020). Four antecedents (breach of trust; threat, trauma and uncertainty; racism and xenophobia; suspicion and paranoia) feed epistemic mistrust. Epistemic mistrust and misinformation processing reinforce each other. Four predispositions (need for closure; need for uniqueness; confirmation and attribution bias; little analytical thinking) influence misinformation processing. Measured in this study: mistrust, trust and media trust, and credulity and conspiracy thinking.",
    "#alpha": "Cronbach’s alpha per scale: media trust .88, conspiracy thinking .87, credulity .72, mistrust .53, trust .45. Mistrust and trust lie below the limit of .70.",
    "#means": "Means on a scale of 1 to 5: trust 3.89, media trust 3.25, mistrust 2.71, conspiracy thinking 2.26, credulity 2.22.",
    "#forest": "Correlations with conspiracy thinking: media trust −.54, mistrust .29 and credulity .25 are significant; social media use .07 and trust .01 are not.",
    "#matrix": "Correlation matrix of six variables. All values are in the correlation table under Technical details.",
    "#beta": "Standardised regression coefficients: media trust −.50 and mistrust .18 are significant; trust .07 and credulity .06 are not.",
    "#waffle": "32.7% of the variance in conspiracy thinking is explained by the model.",
    "#tri": "Relations around social media use: with trust .13, with mistrust .14 and with credulity .19. Credulity is related to mistrust .35 and to trust .17. Trust and mistrust are not related, −.08.",
    "#smbars": "Daily social media use: none 13, less than 30 minutes 24, 30 to 60 minutes 55, 1 to 2 hours 66, 2 to 3 hours 50, 3 to 4 hours 24, more than 4 hours 9 respondents.",
    "#gender": "Means of men compared to women: trust 3.76 against 3.93, mistrust 2.86 against 2.65, conspiracy thinking 2.06 against 2.33."
  };

  // een korte tekst in een grafiek of tooltip
  function tekst(s) {
    if (EN.hasOwnProperty(s)) return EN[s];
    if (s.indexOf(" ↔ ") > 0) return s.split(" ↔ ").map(tekst).join(" ↔ ");
    if (/^[a-z]+, [a-z]+$/.test(s)) return s.split(", ").map(tekst).join(", ");
    return s.replace("95 %-BI", "95% CI").replace("gedeelde variantie", "shared variance")
      .replace(/^man M/, "men M").replace("· vrouw M", "· women M").replace("Cohens d", "Cohen’s d")
      .replace(/(\d) %/g, "$1%");
  }
  // html van een tooltip: enkel wat tussen de tags staat
  tekst.html = function (h) { return h.split(/(<[^>]+>)/).map(function (d) { return d.charAt(0) === "<" ? d : tekst(d); }).join(""); };
  window.thesisEn = tekst;

  function schoon(s) { return s.replace(/\s+/g, " ").trim(); }
  function merk(el) {
    if (el.matches("svg, script, style, blockquote, .refs, .taal, [translate=no]")) return;
    var k = schoon(el.innerHTML), e = EN.hasOwnProperty(k) ? EN[k] : k.indexOf(" ↔ ") > 0 && !el.children.length ? tekst(k) : null;
    if (e !== null) { if (e !== k) el.setAttribute("data-en", e); return; }
    [].slice.call(el.childNodes).forEach(function (n) {
      if (n.nodeType === 1) merk(n);
      else if (n.nodeType === 3 && n.nodeValue.trim()) {
        // losse tekst naast een icoon of een nummer: in een element zonder eigen opmaak
        var t = document.createElement("bdi");
        t.textContent = n.nodeValue.trim();
        var v = schoon(t.innerHTML);
        if (EN.hasOwnProperty(v) && EN[v] !== v) { t.setAttribute("data-en", EN[v]); n.replaceWith(t); }
      }
    });
  }
  merk(document.querySelector("title"));
  merk(document.body);
  Object.keys(ARIA).forEach(function (q) { var e = document.querySelector(q); if (e) e.setAttribute("data-en-aria", ARIA[q]); });
})();
