/* EduVerse — Cambridge International AS & A Level English Language 9093 detailed notes, part 7. Original EduVerse notes. */
(function () {
  var N = window.EVN, f = N.f, ex = N.ex, tip = N.tip, trap = N.trap, fig = N.fig, L = N.L, P = N.P, C = N.C, T = N.T, A = N.A, D = N.D, R = N.R, AX = N.AX, plot = N.plot;
  var ul = function (a) { return '<ul><li>' + a.join('</li><li>') + '</li></ul>'; };
  var tb = function (rows) { return '<table>' + rows.map(function (r, i) { return '<tr>' + r.map(function (c) { return (i ? '<td>' : '<th>') + c + (i ? '</td>' : '</th>'); }).join('') + '</tr>'; }).join('') + '</table>'; };
  var bx = function (x, y, w, h, s, c, s2) { return R(x, y, w, h, c || '') + T(x + w / 2, y + h / 2 + (s2 ? -2 : 4), s, 'middle') + (s2 ? T(x + w / 2, y + h / 2 + 12, s2, 'middle', 'sm') : ''); };
  var STIM = `"When my daughter started school in Nairobi, her teacher sent home a note: 'Please speak English at home to help her progress.' We are a Kikuyu-speaking family. I speak English all day at the bank; so does my husband. We did as we were told. Ten years later my daughter writes beautiful English essays and wants to study in Canada. She also cannot follow her grandmother's stories, and my mother has stopped telling them. Did we give our daughter the world, or take something from her? Her cousins in the village speak Kikuyu, Swahili and the English of the classroom, and they mix all three in one sentence without thinking. People call that 'broken' English. I am no longer sure whose English is broken. Perhaps the future does not belong to those who speak English best, but to those who can move between languages most easily."`;
  N.part('alevel/eng9093', 7, [
    { g: 'A2 · Paper 4', n: 'English in the world: spread, models and varieties', s: [
      { t: 'P4.1.1 Paper 4 and the English in the world question', b: ul([
        `<b>Paper 4 Language Topics</b>: 2 hours 15 minutes, 50 marks. <b>Section A English in the world</b> (25 marks); <b>Section B Language and the self</b> (25 marks). Answer both.`,
        `Each question gives a <b>short text</b> (about 400–500 words) on the topic: an article, blog, speech, interview or similar.`,
        `The task: discuss the <b>most important issues the text raises</b> about the topic, referring to <b>specific details from the text</b> and to <b>ideas and examples from your wider study</b>.`,
        `Marks for each question: <b>AO1</b> 10 (understanding of the text), <b>AO2</b> 5 (clear, well-organised writing), <b>AO4</b> 10 (linguistic issues, concepts, theories, examples).`,
        `It is a <b>discussion essay</b>, not a language analysis. Focus on the <b>ideas</b> in the text, not on its techniques.`,
        `About 65 minutes per question, including reading and planning.`]) +
        `<h4>What the question wants</h4>` +
        fig(410, 150, bx(8, 14, 180, 50, 'The text · AO1', 'g', 'its issues, views, examples') + bx(222, 14, 180, 50, 'Wider study · AO4', 'b', 'concepts, theorists, cases') + A(98, 64, 170, 96, 'd') + A(312, 64, 240, 96, 'd') + bx(125, 96, 160, 44, 'Your discussion · AO2', 'g', 'argued, organised'), 'A Paper 4 answer joins close reading of the stimulus text with knowledge from your course.') +
        `<p>The stimulus text is the starting point. It will contain several claims, examples or attitudes: perhaps that English is a "killer language", or that local varieties are "bad English", or that English brings opportunity. Your job is to pick out the three or four most important issues, explain what the text says about each, and then <b>develop, support or challenge</b> each one with what you have studied.</p>` +
        `<h4>The topic area in one table</h4>` +
        tb([['Area', 'Key content'],
          ['History', 'How and why English spread: colonisation, trade, migration, American power, technology'],
          ['Models', 'Kachru\'s Three Circles; McArthur; Schneider\'s Dynamic Model'],
          ['Varieties', 'British, American and other first-language varieties; new Englishes; pidgins and creoles'],
          ['Standards', 'Standard and non-standard English; whose norms? intelligibility; English as a lingua franca'],
          ['Consequences', 'Language shift and death; linguistic imperialism; identity; education policy'],
          ['Attitudes', 'Prestige, prejudice, ownership, the future of English']]) +
        `<h4>Balance of marks</h4><p>AO1 and AO4 carry 10 marks each. This means that an essay full of theory which ignores the text will lose up to 10 marks, and an essay which only paraphrases the text will lose up to 10 marks. Aim to mention the text and your wider knowledge in <b>every paragraph</b>.</p>` +
        ex(`<p>A text argues that "English belongs to everyone now". Suggest an issue, a detail to quote, and wider knowledge to bring.</p><p><b>Issue:</b> ownership of English. <b>Text detail:</b> the quoted claim itself, plus any example the writer gives. <b>Wider study:</b> Widdowson's argument that native speakers no longer own English; Kachru's outer circle as "norm-developing"; the number of second-language users now exceeding first-language users; a counter-point that publishing, examinations and teaching jobs still favour British and American norms. <b>Issue + text + concept + example + counter-view = one developed paragraph.</b></p>`) +
        tip(`<p>Underline three or four key sentences in the stimulus text as you read, and write one word beside each naming the issue (ownership, standards, identity, death). These become your paragraph topics.</p>`) +
        trap(`<p>Do not analyse the writer's metaphors, sentence types or tone as you would in Paper 1. Paper 4 rewards discussion of linguistic <b>issues</b>. Mention style only if it reveals an attitude you want to discuss.</p>`) },

      { t: 'P4.1.2 How English spread around the world', b: ul([
        `In 1600 English had perhaps 5–7 million speakers, nearly all in the British Isles. Today estimates of all users reach <b>1.5 to 2 billion</b>.`,
        `The <b>first diaspora</b>: large-scale <b>migration</b> of English speakers to North America, Australia, New Zealand and South Africa, creating new first-language (L1) varieties.`,
        `The <b>second diaspora</b>: <b>colonisation</b> of Asia and Africa, where English was imposed as a language of government and education and became a second language (L2).`,
        `In the 20th century the main driver changed from British empire to <b>American economic, political and cultural power</b>.`,
        `Since the 1990s the <b>internet</b> and <b>globalisation</b> have made English the main international language of business, science, aviation and entertainment.`,
        `English spread through <b>power</b>, not because it is easier or better than other languages.`]) +
        fig(420, 160, A(15, 80, 410, 80, 'd') + D(40, 80, 'g') + D(110, 80, 'g') + D(180, 80, 'g') + D(250, 80, 'b') + D(320, 80, 'b') + D(385, 80, 'b') + T(40, 100, '1607', 'middle', 'sm') + T(110, 100, '1788', 'middle', 'sm') + T(180, 100, '1835', 'middle', 'sm') + T(250, 100, '1945', 'middle', 'sm') + T(320, 100, '1960s', 'middle', 'sm') + T(385, 100, '1990s', 'middle', 'sm') + T(40, 62, 'Virginia', 'middle') + T(110, 62, 'Australia', 'middle') + T(180, 62, 'India', 'middle') + T(250, 62, 'UN, USA', 'middle') + T(320, 62, 'new states', 'middle') + T(385, 62, 'internet', 'middle') + T(110, 28, 'settlement and empire', 'middle', 'g') + L(30, 36, 200, 36, 'g') + T(320, 28, 'American and global era', 'middle', 'b') + L(240, 36, 400, 36, 'b') + T(210, 135, '1835: English made the language of higher education in British India', 'middle', 'sm'), 'Some landmarks in the global spread of English.') +
        `<h4>Timeline of the spread</h4>` +
        tb([['Date', 'Event', 'Linguistic result'],
          ['1607', 'First permanent English settlement in North America (Jamestown, Virginia)', 'Beginning of American English'],
          ['1600 onwards', 'East India Company trades in South Asia', 'English contact with Indian languages; later colonial rule'],
          ['17th–18th centuries', 'Atlantic slave trade; plantations in the Caribbean', 'English-based pidgins and creoles'],
          ['1788', 'British penal colony at Sydney', 'Australian English'],
          ['1835', 'Macaulay\'s Minute on Indian education', 'English-medium education for an Indian elite'],
          ['1840', 'Treaty of Waitangi', 'British rule and English in New Zealand'],
          ['Late 19th century', 'European powers divide Africa', 'English in West, East and Southern Africa'],
          ['1945 onwards', 'USA becomes a superpower; UN, World Bank and other bodies founded', 'English as a main language of diplomacy, finance, science'],
          ['1947–1960s', 'Independence of India, Pakistan, Ghana, Nigeria, Kenya and many others', 'Many new states keep English as an official or link language'],
          ['1990s onwards', 'World Wide Web; global media; outsourcing', 'English as the default language of international communication']]) +
        `<h4>Two kinds of colony, two kinds of English</h4>` +
        tb([['', 'Settlement colonies', 'Exploitation colonies'],
          ['Examples', 'USA, Canada, Australia, New Zealand', 'India, Nigeria, Kenya, Singapore, Malaysia'],
          ['Who spoke English?', 'Large numbers of settlers, who outnumbered or displaced local peoples', 'A small number of administrators; a local elite educated in English'],
          ['Result', 'English as mother tongue of the majority; indigenous languages severely reduced', 'English as a second language beside strong local languages'],
          ['Variety', 'New native varieties', 'New Englishes shaped by local languages']]) +
        `<h4>Why did countries keep English after independence?</h4><p>In states with many languages, English often seemed a <b>neutral</b> choice: choosing one local language might favour one ethnic group. Nigeria has several hundred languages; India has hundreds. English was also already the language of law, administration and universities, and it gave access to international trade and knowledge. Critics reply that this has kept power in the hands of an English-educated elite.</p>` +
        ex(`<p>A stimulus text states: "English conquered the world because it is a simple, flexible language with a huge vocabulary." Write a paragraph in response.</p><p><b>Model paragraph.</b> The writer attributes the global position of English to its internal qualities, a popular belief that linguists reject. As David Crystal argues, a language becomes international for one main reason: the power of the people who speak it. English was carried abroad first by British settlement and colonial rule and then, in the 20th century, by the economic, military and cultural dominance of the United States. Latin, Arabic and French have held similar positions at different times for the same kind of reason. The supposed simplicity of English is also doubtful: its spelling is irregular, its phrasal verbs are difficult for learners, and every language is equally learnable by children. The large vocabulary that the writer admires is better seen as a result of contact and expansion than as a cause. The claim therefore confuses effect with cause, though it usefully reveals the positive attitudes that help to sustain the demand for English today. <b>Technique: state the text's claim, challenge it with a named authority and evidence, concede what is useful.</b></p>`) +
        tip(`<p>Remember the causes with <b>four P-words: People (migration), Power (empire), Profit (trade and business), and Popular culture and technology</b>. Any essay on the spread of English can be organised around them.</p>`) +
        trap(`<p>Do not present the spread of English as a peaceful or purely positive story. It involved conquest, slavery and the suppression of other languages. A balanced essay recognises both opportunity and harm.</p>`) },

      { t: 'P4.1.3 Why English is a global language today', b: ul([
        `A <b>global language</b> has a recognised special role in most countries: as a mother tongue, an official second language, or the main foreign language taught (Crystal).`,
        `English has official or special status in <b>more than 70 countries</b> and is the most widely taught foreign language.`,
        `Rough figures: about <b>380–400 million</b> first-language speakers; several hundred million second-language speakers; perhaps a billion more who have learned it as a foreign language. <b>Non-native users far outnumber native speakers.</b>`,
        `<b>L1</b> = first language; <b>ESL</b> = English as a second language (used inside the country); <b>EFL</b> = English as a foreign language (used with outsiders); <b>ELF</b> = English as a lingua franca.`,
        `Domains where English dominates internationally: science, aviation and shipping, business, diplomacy, the internet, popular music, film, higher education, tourism.`,
        `A <b>lingua franca</b> is a common language used between people who do not share a mother tongue.`]) +
        `<h4>Crystal's explanation: the power behind English</h4>` +
        tb([['Kind of power', 'Period', 'How it spread English'],
          ['Political and military', '17th–19th centuries', 'The British Empire planted English on every continent'],
          ['Technological', '18th–19th centuries', 'The Industrial Revolution began in Britain; new knowledge was published in English'],
          ['Economic', '19th–20th centuries', 'British, then American, trade and finance; "money talks" in English'],
          ['Cultural', '20th–21st centuries', 'Film, popular music, broadcasting, advertising, the internet, largely from the USA']]) +
        `<p>Crystal sums this up by saying that English was "in the right place at the right time" again and again.</p>` +
        `<h4>English in international domains</h4>` +
        tb([['Domain', 'Role of English'],
          ['Aviation and shipping', 'Agreed international language of air traffic control ("Airspeak") and of maritime communication ("Seaspeak")'],
          ['Science and universities', 'Most internationally cited research is published in English; many universities in non-English-speaking countries teach courses in English'],
          ['Business', 'Common company language in many multinational firms; call centres and outsourcing'],
          ['Diplomacy', 'One of six official UN languages; working language of many regional bodies, including ASEAN'],
          ['Internet', 'The first language of the web; still the largest single language of web content, though its share is falling as other languages grow online'],
          ['Entertainment', 'Global reach of English-language film, television, gaming and music']]) +
        `<h4>Benefits and costs of a global language</h4>` +
        tb([['Possible benefits', 'Possible costs'],
          ['Mutual understanding across borders', 'Advantage for native speakers; disadvantage for others in jobs, publishing, negotiation'],
          ['Access to knowledge, education, employment', 'Inequality inside countries between those with and without English'],
          ['Economic growth through trade and tourism', 'Loss of prestige and domains for local languages'],
          ['A neutral link language in multilingual states', 'Risk to cultural identity; "linguistic complacency" among native speakers who learn no other language']]) +
        ex(`<p>A stimulus text describes a Korean engineer, a Brazilian buyer and a Turkish lawyer holding a meeting in English. What issue does this raise, and how would you discuss it?</p><p><b>Model paragraph.</b> The meeting illustrates English working as a lingua franca: none of the three participants is a native speaker, and no native speaker is present. This is now the most common kind of interaction in English worldwide, since non-native users greatly outnumber native ones. The situation raises the question of whose norms matter. If all three understand each other, it may be irrelevant whether their grammar matches British or American standards; research on English as a lingua franca, for example by Jennifer Jenkins and Barbara Seidlhofer, suggests that such speakers adapt to each other and that features like a dropped third-person <i>-s</i> rarely cause misunderstanding. In Kachru's model all three countries belong to the expanding circle, traditionally seen as dependent on native norms, yet here its members are setting their own. The example therefore supports the view that English is no longer the property of its original speakers, although the written contract that follows the meeting will probably still be expected to follow a standard variety. <b>Technique: name the concept, give evidence from research, apply a model, qualify.</b></p>`) +
        tip(`<p>Give speaker numbers as rounded estimates with a cautious verb ("is estimated at", "around"). Figures differ between sources, and examiners know this.</p>`) +
        trap(`<p>"Global" does not mean "universal". Most people in the world still do not speak English. Avoid sentences such as "everyone speaks English now".</p>`) },

      { t: 'P4.1.4 Kachru\'s Three Circles model', b: ul([
        `<b>Braj Kachru (1985)</b> pictured world English as <b>three concentric circles</b>.`,
        `<b>Inner Circle</b>: English is the first language of most people (UK, USA, Canada, Australia, New Zealand, Ireland). <b>Norm-providing</b>.`,
        `<b>Outer Circle</b>: former colonies where English is an institutional <b>second language</b> (India, Pakistan, Nigeria, Kenya, Singapore, the Philippines). <b>Norm-developing</b>.`,
        `<b>Expanding Circle</b>: English is a <b>foreign language</b> with no colonial history or official role (China, Japan, Brazil, Russia, much of Europe). <b>Norm-dependent</b>.`,
        `The model made the term <b>World Englishes</b> (plural) widely used and gave status to Outer Circle varieties.`,
        `Criticisms: based on <b>nations and history</b>, not on how individuals use English; boundaries are blurred; it still places native speakers at the <b>centre</b>.`]) +
        fig(400, 250, C(200, 130, 110, 'd') + C(200, 130, 74, 'b') + C(200, 130, 38, 'g fill') + T(200, 127, 'INNER', 'middle', 'g') + T(200, 142, 'UK, USA', 'middle', 'sm') + T(200, 79, 'OUTER', 'middle', 'b') + T(200, 191, 'India, Nigeria', 'middle', 'sm') + T(200, 43, 'EXPANDING', 'middle') + T(200, 227, 'China, Brazil', 'middle', 'sm') + T(8, 18, 'Inner = L1', 'start', 'sm') + T(8, 32, 'Outer = ESL', 'start', 'sm') + T(8, 46, 'Expanding = EFL', 'start', 'sm') + T(392, 18, 'provides norms', 'end', 'sm') + T(392, 32, 'develops norms', 'end', 'sm') + T(392, 46, 'depends on norms', 'end', 'sm'), 'Kachru\'s Three Circles of English (1985).') +
        `<h4>The three circles compared</h4>` +
        tb([['', 'Inner', 'Outer', 'Expanding'],
          ['Status of English', 'Native language (ENL)', 'Second language (ESL); often official', 'Foreign language (EFL)'],
          ['How it arrived', 'Settlement by English speakers', 'Colonial administration and education', 'Education, trade, media'],
          ['Used for', 'All purposes', 'Government, law, education, media, and between ethnic groups', 'Mainly international contact'],
          ['Relation to norms', 'Norm-providing', 'Norm-developing: local standards emerging', 'Norm-dependent: looks to Inner Circle models'],
          ['Examples', 'UK, USA, Australia', 'India, Ghana, Singapore, Malaysia', 'China, Japan, Egypt, Germany']]) +
        `<h4>Why the model matters</h4><p>Before Kachru, non-native varieties were usually described as imperfect copies of British or American English. Kachru argued that English in India or Nigeria has its own history, functions and creative literature, and should be described in its own terms. "Norm-developing" means that these communities are forming their own standards of what counts as good English.</p>` +
        `<h4>Evaluation</h4>` +
        tb([['Strength', 'Weakness'],
          ['Simple, memorable picture of the global spread', 'Classifies by country, yet countries contain many kinds of speaker; many people in the Inner Circle are not native speakers'],
          ['Recognises Outer Circle Englishes as legitimate varieties', 'Hard cases: South Africa, Jamaica; and countries such as the Netherlands or Denmark, where English is used so widely that EFL barely describes it'],
          ['Shows that most users are outside the Inner Circle', 'The word "inner" suggests that native speakers are the core and best; does not measure proficiency'],
          ['Links type of English to history', 'Does not capture English as a lingua franca, online English, or movement between circles']]) +
        ex(`<p>A stimulus text says: "In Singapore, many children now grow up speaking English at home." How does this challenge Kachru's model?</p><p><b>Model paragraph.</b> Kachru placed Singapore in the Outer Circle, where English is a second language learned after a mother tongue and used mainly in public institutions. The text describes something different: English as a home language acquired from birth. For such children English is a first language, which is the defining feature of the Inner Circle. This shows a weakness of the model, namely that it is historical and static; it classifies a country by how English arrived and cannot easily show change over generations. Schneider's Dynamic Model is more helpful here, since it predicts that a postcolonial variety will pass through nativisation towards a locally accepted standard as the community comes to see English as its own. The Singaporean case also shows the term "native speaker" becoming less useful, because these speakers are native users of a variety that the model treats as non-native. <b>Technique: recall the model's placement, show the mismatch, name the weakness, bring in an alternative model.</b></p>`) +
        tip(`<p>Learn two countries for each circle and the three "norm" labels. Then learn two criticisms. That is enough to use Kachru flexibly in almost any Section A essay.</p>`) +
        trap(`<p>Do not put a country in the Outer Circle just because many people there speak English well. The Outer Circle is defined by a <b>colonial history and an institutional role</b> for English. Sweden is in the Expanding Circle despite very high proficiency.</p>`) },

      { t: 'P4.1.5 Other models: McArthur and Schneider', b: ul([
        `<b>Tom McArthur's Circle of World English (1987)</b>: a wheel with <b>World Standard English</b> at the hub, regional standards around it (British, American, South Asian, African...), and many local varieties at the rim.`,
        `<b>Edgar Schneider's Dynamic Model (2007)</b>: postcolonial Englishes develop through <b>five phases</b>: foundation → exonormative stabilisation → nativisation → endonormative stabilisation → differentiation.`,
        `<b>Exonormative</b> = looking to outside norms (Britain). <b>Endonormative</b> = accepting local norms.`,
        `Schneider links language change to <b>identity</b>: settlers and local people gradually form a new shared identity, and a new variety with it.`,
        `Other models: <b>Strevens's</b> world map of English as a family tree with British and American branches (1980); <b>Modiano's</b> model centred on proficiency in international English.`,
        `Models are tools: use them to explain, and evaluate their limits.`]) +
        `<h4>Schneider's five phases</h4>` +
        fig(420, 110, bx(4, 26, 76, 46, '1', 'g', 'Foundation') + A(80, 49, 88, 49, 'd') + bx(88, 26, 76, 46, '2', '', 'Exonorm.') + A(164, 49, 172, 49, 'd') + bx(172, 26, 76, 46, '3', 'g', 'Nativisation') + A(248, 49, 256, 49, 'd') + bx(256, 26, 76, 46, '4', '', 'Endonorm.') + A(332, 49, 340, 49, 'd') + bx(340, 26, 76, 46, '5', 'b', 'Different.') + T(210, 96, 'outside norms  →  mixing  →  own norms  →  internal variety', 'middle', 'sm'), 'Schneider\'s Dynamic Model: the life cycle of a postcolonial English.') +
        tb([['Phase', 'What happens', 'Language', 'Example stage'],
          ['1 Foundation', 'English arrives with settlers or traders', 'Contact between dialects of English and local languages; place names borrowed', 'Early colony'],
          ['2 Exonormative stabilisation', 'Colony is stable under British rule', 'British English is the model; a bilingual local elite; borrowing of words for local plants, animals, customs', 'Colonial period'],
          ['3 Nativisation', 'Ties with Britain weaken; a new identity forms', 'Local features of accent, vocabulary and grammar spread; complaints about "falling standards"', 'Around independence'],
          ['4 Endonormative stabilisation', 'After independence; a sense of nationhood', 'Local variety accepted as the norm; dictionaries and literature in it', 'For example, Australia, New Zealand; arguably Singapore'],
          ['5 Differentiation', 'A mature, confident nation', 'Regional and social dialects develop inside the new variety', 'For example, American and Australian English']]) +
        `<h4>McArthur's wheel</h4><p>McArthur places an idealised "World Standard English" at the centre. Around it are eight regions, each with a standard or standardising variety, such as British and Irish, American, Canadian, Caribbean, African, South Asian, East Asian, and Australian/New Zealand/South Pacific. Beyond these lie many sub-varieties, such as Scots, Nigerian English, Singapore English and Jamaican Creole. The model treats all regions as equal segments, which avoids putting native speakers at the centre, but critics ask whether a single "World Standard English" really exists, and note that pidgins, creoles and learner varieties are mixed together on the rim.</p>` +
        `<h4>Comparing the models</h4>` +
        tb([['Model', 'Shape', 'Basis', 'Best used for', 'Limit'],
          ['Kachru (1985)', 'Three circles', 'History and function of English in each country', 'Status of varieties; who sets norms', 'Static; nation-based'],
          ['McArthur (1987)', 'Wheel', 'Geography; standard at the centre', 'Showing the range and equality of regional varieties', 'The central standard is hard to define'],
          ['Schneider (2007)', 'Timeline of phases', 'Identity and change over time', 'Explaining how a new English develops and gains acceptance', 'Fits postcolonial settings only; not the Expanding Circle']]) +
        ex(`<p>A stimulus text quotes a 1970s newspaper letter complaining that young people in a newly independent country "no longer speak proper English but a local mixture". Apply Schneider.</p><p><b>Model paragraph.</b> The complaint fits phase three of Schneider's Dynamic Model, nativisation. In this phase the political link with Britain has loosened and local features of pronunciation, lexis and grammar become widespread, especially among younger speakers. Schneider notes that the phase is typically accompanied by a "complaint tradition", in which conservative speakers measure local usage against the external, exonormative British standard and judge it to be decline; the phrase "proper English" in the letter assumes exactly such an outside norm. The model predicts that, as national identity strengthens, the "local mixture" will come to be accepted as the country's own standard in phase four. The letter can therefore be read not as evidence of falling standards but as a sign of a new variety being born. It is also an example of what Aitchison calls the crumbling castle view of language change. <b>Technique: place the evidence in a phase, explain the phase, predict the next, cross-reference another concept.</b></p>`) +
        tip(`<p>If you find the long names hard, remember the meaning: <b>exo-</b> = outside (as in "exit"), <b>endo-</b> = inside. Phase 2 looks outside for its rules; phase 4 looks inside.</p>`) +
        trap(`<p>Schneider's model is about <b>postcolonial</b> Englishes. Do not apply it to English in Japan or Brazil, where there was no colonial settlement.</p>`) },

      { t: 'P4.1.6 First-language varieties: British, American and others', b: ul([
        `A <b>variety</b> is any distinct form of a language. A <b>dialect</b> differs in lexis and grammar; an <b>accent</b> differs in pronunciation only.`,
        `<b>British</b> and <b>American</b> English are the two most influential standard varieties. They differ in <b>lexis</b>, <b>spelling</b>, some <b>grammar</b> and <b>pronunciation</b>.`,
        `American spelling was reformed by <b>Noah Webster</b> (dictionary of 1828): <i>color, center, traveling</i>.`,
        `Most American accents are <b>rhotic</b> (/r/ pronounced after vowels: <i>car</i>); standard southern British English is <b>non-rhotic</b>.`,
        `<b>Americanisation</b>: American words and usages spread through media and technology; this causes complaint in Britain and elsewhere.`,
        `Other L1 varieties (Australian, New Zealand, Canadian, South African, Irish, Scottish) have their own vocabulary, accents and identities.`]) +
        `<h4>British and American differences</h4>` +
        tb([['Level', 'British', 'American'],
          ['Lexis', 'lift, lorry, pavement, petrol, autumn, biscuit, flat, queue', 'elevator, truck, sidewalk, gas, fall, cookie, apartment, line'],
          ['Spelling', 'colour, centre, travelled, defence, realise/realize, programme', 'color, center, traveled, defense, realize, program'],
          ['Grammar', 'have got; "I\'ve just eaten"; "at the weekend"; "the team are"', 'gotten (past participle); "I just ate"; "on the weekend"; "the team is"'],
          ['Pronunciation', 'Non-rhotic (standard southern); /ɑː/ in "bath"; clear /t/ in "water"', 'Rhotic; /æ/ in "bath"; tapped /t/ in "water"'],
          ['Dates and usage', '1 December; full stop', 'December 1; period']]) +
        `<p>Some "Americanisms" are in fact older British forms that survived in America and changed in Britain: "fall" for autumn and "gotten" were both used in England in the 17th century. This is called <b>colonial lag</b>, and it is a useful corrective to the idea that American English is a corruption.</p>` +
        `<h4>Other first-language varieties</h4>` +
        tb([['Variety', 'Some features', 'Sources of vocabulary'],
          ['Australian', 'Clippings with -o and -ie (<i>arvo, barbie, servo</i>); rising intonation on statements; "mate"', 'Aboriginal languages: <i>kangaroo, boomerang, billabong</i>'],
          ['New Zealand', 'Distinct short vowels ("fish" sounds like "fush" to outsiders)', 'Māori: <i>kiwi, whānau</i> (family), <i>kia ora</i>'],
          ['Canadian', 'Mix of British spelling and American vocabulary; "eh" tag', 'French and First Nations languages: <i>toque, kayak</i>'],
          ['South African', 'English is L1 for a minority; widely used L2', 'Afrikaans and African languages: <i>braai, trek, ubuntu</i>'],
          ['Irish', '"I\'m after eating" (I have just eaten); "youse" plural', 'Irish: <i>craic, galore</i>'],
          ['Scottish', 'Rhotic; "wee", "aye", "outwith"', 'Scots and Gaelic: <i>loch, glen</i>']]) +
        `<h4>Attitudes to Americanisation</h4><p>American English has great reach because of film, music, software and the size of the American economy. Words such as "movie", "guys", "awesome" and "24/7" are now heard worldwide, and learners in many countries choose American models. In Britain, newspaper readers often complain about Americanisms, an example of the complaint tradition. Linguists point out that borrowing between the two varieties goes both ways, that most "invaders" simply add choice, and that British English shows no sign of disappearing.</p>` +
        ex(`<p>A stimulus text complains: "Our children say 'can I get a coffee' and 'I'm good'. American English is destroying the language of Shakespeare." Discuss.</p><p><b>Model paragraph.</b> The writer treats American usage as a threat, using the violent verb "destroying" and appealing to the cultural authority of Shakespeare. The attitude is prescriptive and nationalistic: it assumes that British English is the original, pure form and that influence from elsewhere is damage. Linguistic evidence does not support this. Varieties of a language in contact always exchange features, and the examples given are changes of fashion in pragmatics that leave grammar untouched. The appeal to Shakespeare is ironic, since Shakespeare's own English, with rhotic pronunciation and forms such as "gotten", was in some respects closer to modern American speech than to modern southern British. In Aitchison's terms the writer expresses the infectious disease assumption, that changes are "caught" from an undesirable source. The complaint is better explained by the global cultural power of the United States and by anxiety about national identity than by any real decline. <b>Technique: identify the attitude, test it against evidence, apply a concept, explain the social cause.</b></p>`) +
        tip(`<p>Keep four or five paired examples (lexis, spelling, grammar) ready for British and American English. Concrete examples lift a general point about "varieties" into AO4 knowledge.</p>`) +
        trap(`<p>Do not describe American English as "simplified" or "incorrect" British English. Both are standard varieties with their own rules. Describe differences neutrally.</p>`) },

      { t: 'P4.1.7 New Englishes: features and examples', b: ul([
        `<b>New Englishes</b> are varieties that have developed in Outer Circle countries, where English is used widely <b>within</b> the country.`,
        `They are shaped by the <b>local languages</b> (the substrate) and local culture, and many are becoming <b>codified</b> in dictionaries and used in literature.`,
        `<b>Lexis</b>: borrowings (<i>crore</i>, <i>kiasu</i>), new coinages (<i>prepone</i>), changed meanings (<i>hotel</i> = restaurant in parts of South Asia).`,
        `<b>Grammar</b>: invariant tags (<i>isn't it?</i>), progressive with stative verbs (<i>I am knowing</i>), different use of articles, particles (<i>lah</i>).`,
        `<b>Phonology</b>: sounds and rhythm influenced by first languages; many are <b>syllable-timed</b> where British English is stress-timed.`,
        `Speakers often command a <b>range</b>: a formal local standard and an informal, more local style.`]) +
        `<h4>Three examples</h4>` +
        tb([['', 'Indian English', 'Singapore English (and Singlish)', 'Nigerian English'],
          ['Status', 'Associate official language of India; language of higher education, courts, national media', 'One of four official languages; main language of education and government', 'Official language; link between speakers of hundreds of languages'],
          ['Lexis', '<i>lakh</i> (100,000), <i>crore</i> (10 million), <i>prepone</i>, <i>cousin-brother</i>, <i>do the needful</i>, <i>out of station</i>', '<i>kiasu</i> (afraid to lose out), <i>makan</i> (eat, food), <i>shiok</i> (great), <i>void deck</i>', '<i>go-slow</i> (traffic jam), <i>dash</i> (gift or tip), <i>to flash</i> (ring and hang up), <i>okada</i> (motorbike taxi)'],
          ['Grammar', 'Progressive statives ("I am having two brothers"); tag "isn\'t it?" or "no?"; "only" and "itself" for emphasis ("he is here only")', 'Particles <i>lah, leh, lor, meh</i>; "can" as a full reply; no copula ("she very nice"); "already" for completed action', '"I am coming" (I will be back soon); plural of uncountable nouns ("furnitures", "advices"); "sorry" to express sympathy'],
          ['Phonology', 'Retroflex /t/ and /d/; /w/ and /v/ may merge; syllable timing', 'Final consonant clusters reduced; syllable timing; few vowel-length contrasts', 'Influence of tone languages; syllable timing; /θ/ as /t/'],
          ['Informal contact variety', 'Hinglish (mixing with Hindi)', 'Singlish', 'Nigerian Pidgin']]) +
        `<h4>Are these "errors"?</h4><p>From a <b>deficit</b> view, any difference from British or American standard English is a mistake caused by the mother tongue. From a <b>difference</b> view, a feature that is used regularly by educated speakers across a community, and understood there, is part of that community's variety. "Prepone" is a logical formation (the opposite of "postpone") that fills a gap; it is now in major dictionaries. The key questions are: is the feature <b>systematic</b>, <b>widespread</b> and <b>accepted</b> locally?</p>` +
        `<h4>Singlish and the state</h4><p>Singlish is the informal contact variety of Singapore, drawing on Hokkien, Malay, Tamil and other languages. Many Singaporeans see it as a badge of identity and solidarity. The government, concerned about international intelligibility and business, launched the <b>Speak Good English Movement</b> in 2000 to promote standard English. The tension between a local variety that expresses identity and a standard variety that offers global communication is one of the central issues of this topic.</p>` +
        ex(`<p><b>Example data (written for these notes).</b> A message between colleagues in Singapore: "Meeting postpone to Friday lah. Boss say cannot make it tomorrow. You okay or not?" Discuss what this shows.</p><p><b>Model paragraph.</b> The message shows several regular features of colloquial Singapore English. The discourse particle "lah", from the substrate languages, softens the statement and signals friendliness. Past-time reference is not marked on "postpone" or "say"; time is carried by context and adverbials, as in Chinese and Malay. The subject is omitted before "cannot make it", and the question is formed with the tag "or not" in place of auxiliary inversion. None of these is random: each follows a pattern shared by the speech community, which is why linguists describe Singlish as a rule-governed variety and not as broken English. The writer would be likely to use standard Singapore English in a report to a client, so the choice here is a matter of register and solidarity, an instance of covert prestige. The message therefore supports Kachru's description of the Outer Circle as norm-developing, while the Singapore government's campaign for "good English" shows that official attitudes remain exonormative in part. <b>Technique: describe features with terms, show they are systematic, link to identity and to a model.</b></p>`) +
        tip(`<p>Learn one variety in depth (four or five features across lexis, grammar and phonology, plus one fact about its status). A detailed example of one new English is more persuasive than vague mentions of many.</p>`) +
        trap(`<p>Do not label new English features "mistakes" or "wrong grammar" in your own voice. Report that some people hold this view, and then discuss it.</p>`) },

      { t: 'P4.1.8 Pidgins and creoles', b: ul([
        `A <b>pidgin</b> is a simplified contact language that arises when groups with no common language need to communicate, typically for trade or labour. It has <b>no native speakers</b>.`,
        `Pidgins have a small vocabulary, simple grammar, few inflections and a limited range of uses.`,
        `A <b>creole</b> develops when a pidgin becomes the <b>mother tongue</b> of a community. It expands into a full language with complex grammar and a wide vocabulary.`,
        `The <b>lexifier</b> (or <b>superstrate</b>) supplies most of the vocabulary, usually the language of the powerful group (here, English). The <b>substrate</b> languages of the less powerful group influence sounds and grammar.`,
        `Examples: <b>Tok Pisin</b> (Papua New Guinea), <b>Jamaican Creole (Patois)</b>, <b>Nigerian Pidgin</b>, <b>Krio</b> (Sierra Leone), <b>Bislama</b> (Vanuatu).`,
        `The <b>creole continuum</b>: <b>basilect</b> (furthest from standard) – <b>mesolect</b> – <b>acrolect</b> (closest to standard). <b>Decreolisation</b>: a creole moves towards the standard language.`]) +
        fig(410, 110, bx(6, 26, 110, 46, 'Contact', '', 'no shared language') + A(116, 49, 148, 49, 'd') + bx(148, 26, 110, 46, 'Pidgin', 'g', 'no native speakers') + A(258, 49, 290, 49, 'd') + bx(290, 26, 114, 46, 'Creole', 'b', 'a mother tongue') + T(132, 92, 'simplify', 'middle', 'sm') + T(274, 92, 'children acquire; expand', 'middle', 'sm'), 'The life cycle from contact to pidgin to creole.') +
        `<h4>Pidgin and creole compared</h4>` +
        tb([['', 'Pidgin', 'Creole'],
          ['Speakers', 'Second language for everyone', 'First language of a community'],
          ['Vocabulary', 'Small; words have wide meanings', 'Large; grows by compounding and borrowing'],
          ['Grammar', 'Minimal; no inflections; fixed word order', 'Full system of tense, aspect, plurality, often marked by separate particles'],
          ['Functions', 'Limited: trade, work', 'All functions: home, story, song, sometimes writing and government'],
          ['Stability', 'May die when contact ends', 'Stable and passed to children']]) +
        `<h4>Examples of features</h4>` +
        tb([['Language', 'Example', 'Meaning', 'Feature'],
          ['Tok Pisin', '<i>mi</i> / <i>yumi</i> / <i>mipela</i>', 'I / we (including you) / we (not you)', 'A distinction English lacks'],
          ['Tok Pisin', '<i>haus sik</i>; <i>haus bilong mi</i>', 'hospital; my house', 'Compounding; <i>bilong</i> marks possession'],
          ['Tok Pisin', '<i>pikinini</i>', 'child', 'Word of Portuguese origin, common in Atlantic and Pacific pidgins'],
          ['Jamaican Creole', '<i>mi a go</i>', 'I am going', 'Aspect marked by particle <i>a</i>; one pronoun form'],
          ['Jamaican Creole', '<i>di pikni dem</i>', 'the children', 'Plural marked by <i>dem</i> after the noun'],
          ['Nigerian Pidgin', '<i>How far?</i> / <i>I dey</i>', 'How are you? / I am fine', '<i>dey</i> as verb "to be (somewhere)" and progressive marker'],
          ['Nigerian Pidgin', '<i>I no sabi</i>', 'I do not know', 'Negation with <i>no</i>; <i>sabi</i> from Portuguese']]) +
        `<h4>The creole continuum</h4><p>In places such as Jamaica, speakers do not use one fixed creole. They move along a scale according to situation and audience.</p>` +
        fig(410, 100, A(20, 50, 395, 50, 'd') + A(395, 50, 20, 50, 'd') + D(60, 50, 'g') + D(207, 50, 'g') + D(355, 50, 'b') + T(60, 32, 'Basilect', 'middle', 'g') + T(207, 32, 'Mesolect', 'middle') + T(355, 32, 'Acrolect', 'middle', 'b') + T(60, 72, 'mi a nyam', 'middle', 'sm') + T(207, 72, 'me eatin', 'middle', 'sm') + T(355, 72, 'I am eating', 'middle', 'sm') + T(207, 94, 'broad creole  ←  →  local standard English', 'middle', 'sm'), 'The creole continuum, with three ways of saying “I am eating” in Jamaica.') +
        `<h4>Attitudes and status</h4><p>Creoles have often been dismissed as "broken English", partly because of their origins in slavery and colonial labour. Linguists stress that creoles are complete, rule-governed languages. Status varies: Tok Pisin is an official language of Papua New Guinea and is used in parliament and newspapers; Jamaican Creole is the language of home, music and identity but has limited official use, although there are campaigns for its recognition and a creole Bible translation exists. Such attitudes are a strong topic for discussion in Paper 4.</p>` +
        ex(`<p>A stimulus text quotes a Jamaican teacher: "At school we were punished for speaking Patois. Now my students write poems in it." Discuss the issues.</p><p><b>Model paragraph.</b> The teacher's memory of punishment reflects the low overt prestige historically given to creoles, which were seen through a deficit view as corrupt forms of the lexifier language. Schools enforced the acrolect, standard Jamaican English, as the only legitimate variety, a policy inherited from colonial education. The change the teacher reports, with students writing poetry in Patois, indicates a shift in attitudes: the creole is being used for a high-status literary function, which suggests growing recognition of it as a language in its own right and as a carrier of national and cultural identity. Its covert prestige has long been evident in music and everyday solidarity. Linguistically the change is justified, since Jamaican Creole has a consistent grammar, for example marking progressive aspect with the particle "a" and plurals with "dem". However, standard English still controls examinations and many jobs, so most speakers need to move along the creole continuum, and debate continues about whether creole should be a medium of teaching. <b>Technique: explain the attitude and its history, give linguistic evidence against it, show change, keep the debate open.</b></p>`) +
        tip(`<p>Learn the definition pair exactly: a pidgin has <b>no native speakers</b>; a creole <b>has</b> native speakers. Many answers lose marks by blurring them.</p>`) +
        trap(`<p>Names can mislead. "Nigerian Pidgin" and "Tok Pisin" (from "talk pidgin") now have native speakers and so are, technically, creoles or expanded pidgins. Say so if you use them as examples.</p>`) },

      { t: 'P4.1.9 Standard and non-standard English', b: ul([
        `<b>Standard English</b> is the variety used in formal writing, education, government and the media. It is a <b>dialect</b> (grammar and vocabulary), not an accent, and it can be spoken in any accent (Peter Trudgill).`,
        `It has <b>overt prestige</b> because of its link with education and power, not because it is linguistically better.`,
        `<b>Non-standard</b> varieties (regional dialects, sociolects, creoles) are equally rule-governed. "Non-standard" is not "sub-standard".`,
        `<b>Received Pronunciation (RP)</b> is the prestige accent of England, spoken natively by a small minority.`,
        `There are now <b>several standard Englishes</b>: British, American, Australian, and emerging standards in India, Singapore, Nigeria and elsewhere.`,
        `Attitudes to accents and dialects are social judgements. <b>Howard Giles's matched-guise studies</b> found that listeners rate the same speaker differently in different accents.`]) +
        `<h4>Standard English: key facts</h4>` +
        tb([['Question', 'Answer'],
          ['Where did it come from?', 'The East Midland dialect of the London–Oxford–Cambridge area, spread by printing, government and education from the 15th century'],
          ['Why that dialect?', 'It was the dialect of the capital, the court, trade and the universities: a matter of power and geography'],
          ['Who uses it?', 'Most people in formal writing; a minority as their home dialect'],
          ['What are its functions?', 'Communication across regions and countries; a shared written code; a gatekeeper for education and employment'],
          ['Is it fixed?', 'No. It changes slowly, and differs a little between countries']]) +
        `<h4>Some non-standard grammatical features in dialects of English</h4>` +
        tb([['Feature', 'Example', 'Comment'],
          ['Multiple negation', '"I didn\'t see nobody"', 'Normal in earlier English and in most dialects worldwide'],
          ['Regularised past of "be"', '"we was", "you was"', 'One form for all persons: a more regular system'],
          ['Different past forms', '"I done it", "I seen him"', 'Past participle used as past tense'],
          ['"Them" as demonstrative', '"them books"', 'Widespread'],
          ['Plural "you"', '"youse", "y\'all", "you lot"', 'Fills a gap in the standard'],
          ['"Ain\'t"', '"it ain\'t fair"', 'Old contraction, now stigmatised']]) +
        `<p>These forms follow rules as strictly as standard forms do. They are judged negatively because of <b>who</b> uses them. This is the linguist's central point about standard and non-standard language.</p>` +
        `<h4>Study summary: Giles and accent attitudes</h4>` +
        tb([['', 'Howard Giles (1970s)'],
          ['Aim', 'To find out how accent affects listeners\' judgements of a speaker'],
          ['Method', 'Matched-guise technique: listeners heard recordings in different accents and rated the speakers; they did not know that the same person had made the recordings'],
          ['Findings', 'RP speakers were rated higher for intelligence, competence and status; speakers with regional accents were often rated higher for warmth, sincerity and friendliness; some urban accents, such as that of Birmingham, were rated low on most scales'],
          ['Conclusion', 'People judge social qualities from accent; the judgements reflect stereotypes about groups, not anything in the sounds'],
          ['Evaluation 1', 'Controlled method: only the accent changes, so differences in ratings are due to accent'],
          ['Evaluation 2', 'Artificial recordings and young participants; attitudes have shifted since, and later surveys show RP losing some of its advantage']]) +
        `<h4>Standards in a global setting</h4><p>The same arguments now take place on a world scale. Should an Indian or Nigerian student be marked against British norms, or against educated local usage? Is an international standard needed for science and business? Those who favour a single standard stress <b>intelligibility</b>; those who favour many standards stress <b>identity</b> and fairness. David Crystal has suggested that people will increasingly be <b>bidialectal</b>: using a local variety at home and a more widely understood standard for international purposes.</p>` +
        ex(`<p>A stimulus text argues: "There must be one correct English taught in every country, or we will soon need interpreters to understand each other." Respond.</p><p><b>Model paragraph.</b> The writer fears fragmentation and proposes a single prescribed standard. The concern for mutual intelligibility is reasonable, since a lingua franca is useful only if it is shared, and the history of Latin, which separated into French, Spanish, Italian and other languages, shows that fragmentation is possible. However, the argument has weaknesses. It assumes that one "correct" English exists, when there are already several standards, and it does not say whose would be chosen; in practice the answer would favour Inner Circle norms and disadvantage the majority of users. It also overlooks the forces that hold English together today, which did not exist for Latin: global media, the internet, international publishing and mass education. Crystal's prediction is that speakers will keep local varieties for identity and use a broadly shared standard for international contact, so that diversity and intelligibility can coexist. Written standard English already varies very little worldwide, which suggests that the danger is exaggerated. <b>Technique: grant the valid concern, question the assumptions, bring a historical parallel and a named prediction, reach a judgement.</b></p>`) +
        tip(`<p>Use the sentence "Standard English is a dialect with social prestige, not a linguistically superior form" somewhere in any essay on standards. It states the descriptive position in one line.</p>`) +
        trap(`<p>Do not confuse Standard English with RP. A newsreader with a Scottish, Nigerian or Indian accent is still speaking Standard English if the grammar and vocabulary are standard.</p>`) }
    ] },

    { g: 'A2 · Paper 4', n: 'English in the world: issues, debates and the essay', s: [
      { t: 'P4.2.1 English as a lingua franca and the ownership of English', b: ul([
        `<b>English as a lingua franca (ELF)</b>: English used as a contact language between speakers of different first languages.`,
        `ELF research (<b>Jennifer Jenkins</b>, <b>Barbara Seidlhofer</b>) studies what non-native speakers actually do and what causes misunderstanding.`,
        `<b>Jenkins's Lingua Franca Core</b> (2000): the pronunciation features that matter for international intelligibility: most <b>consonant sounds</b> (but not /θ/ and /ð/), <b>initial consonant clusters</b>, <b>vowel length</b> contrasts, and <b>nuclear (main) stress</b>.`,
        `Features that do not affect intelligibility (exact vowel quality, weak forms, native-like rhythm) need not be taught as essential.`,
        `<b>Henry Widdowson</b> (1994): native speakers no longer <b>own</b> English; it belongs to all who use it.`,
        `<b>Native-speakerism</b>: the belief that native speakers are the ideal models and teachers; increasingly questioned.`]) +
        `<h4>ELF and EFL compared</h4>` +
        tb([['', 'English as a foreign language (EFL)', 'English as a lingua franca (ELF)'],
          ['Target', 'To speak like a native speaker', 'To communicate successfully with anyone'],
          ['Model', 'British or American standard', 'Effective international users'],
          ['Differences from native norms', '"Errors"', 'Variants, if they do not block understanding'],
          ['Typical partner', 'A native speaker', 'Another non-native speaker'],
          ['Key skill', 'Accuracy', 'Accommodation: adjusting to the listener']]) +
        `<h4>Common ELF features (Seidlhofer)</h4>` +
        tb([['Feature', 'Example'],
          ['No third-person -s', '"she like"'],
          ['Invariant tag', '"you are coming, isn\'t it?" / "no?"'],
          ['Uncountable nouns made plural', '"informations", "advices"'],
          ['Different article use', '"I have headache"'],
          ['Extra prepositions', '"discuss about", "study about"'],
          ['Greater explicitness', '"black colour", "how long time"']]) +
        `<p>These forms are regular across speakers from many language backgrounds and seldom cause breakdown. What does cause breakdown is often the native speaker's use of fast, idiomatic, culturally specific language ("let's touch base", "it's not rocket science"). Some researchers therefore argue that native speakers need training in international communication as much as non-native speakers do.</p>` +
        `<h4>The ownership debate</h4>` +
        tb([['English belongs to its native speakers', 'English belongs to all its users'],
          ['It originated in England; native speakers have intuitions others lack', 'Non-native users are the large majority and use it for their own purposes'],
          ['A stable external standard keeps English intelligible', 'New Englishes have their own norms, literature and dictionaries (Kachru: norm-developing)'],
          ['Learners themselves often prefer native models', 'A language used worldwide cannot be controlled by one group (Widdowson)'],
          ['Publishers, examination boards and employers still reward Inner Circle norms', 'Authors such as Chinua Achebe have argued for an English altered to carry African experience']]) +
        ex(`<p>A stimulus text describes a language school that advertises "native-speaker teachers only". Discuss the issue.</p><p><b>Model paragraph.</b> The advertisement expresses native-speakerism, the assumption that a person who acquired English in infancy in an Inner Circle country is automatically the best model and teacher. The policy reflects market demand, since many learners and parents associate native speakers with authenticity and prestige. Yet it is open to challenge. Most learners will use English mainly with other non-native speakers, so the goal of sounding British or American may be unnecessary; Jenkins's Lingua Franca Core suggests that only certain features are needed for intelligibility. A well-trained bilingual teacher who shares the students' first language has learned English successfully as they must, can explain difficulties, and may be a more realistic model. The hiring rule also discriminates on the basis of birth instead of skill, and it treats highly proficient speakers from the Outer Circle, where English may be used daily, as inferior. If, as Widdowson argues, English is the property of all its users, the school's policy rests on an outdated idea of ownership. <b>Technique: name the attitude, explain why it exists, challenge it with research and argument.</b></p>`) +
        tip(`<p>"Intelligibility" and "identity" are the two key words of this debate. Try to use both in any essay about standards, varieties or ELF, and show how they pull in different directions.</p>`) +
        trap(`<p>ELF is not a simplified artificial language, and it is not a single variety with fixed rules. It is a way of <b>using</b> English flexibly between speakers of different backgrounds.</p>`) },

      { t: 'P4.2.2 Language shift, endangerment and death', b: ul([
        `There are about <b>7,000 languages</b> in the world. Many linguists estimate that <b>about half</b> could disappear by the end of this century.`,
        `<b>Language death</b>: a language dies when its last speaker dies, or earlier, when it is no longer used for communication.`,
        `<b>Language shift</b>: a community gradually stops using its own language in favour of another, usually over <b>three generations</b>.`,
        `Causes: economic pressure, urbanisation, education policy, low prestige, government suppression, natural disaster, genocide, and the attraction of dominant languages.`,
        `English is a major (not the only) "<b>killer language</b>": Australia and North America have lost hundreds of indigenous languages.`,
        `<b>Revitalisation</b> is possible: Welsh, Māori and Hebrew are well-known cases.`]) +
        `<h4>How shift happens</h4>` +
        fig(410, 100, bx(6, 24, 120, 50, 'Grandparents', 'g', 'heritage language') + A(126, 49, 146, 49, 'd') + bx(146, 24, 120, 50, 'Parents', '', 'bilingual') + A(266, 49, 286, 49, 'd') + bx(286, 24, 118, 50, 'Children', 'b', 'dominant language'), 'Language shift over three generations: the middle generation is bilingual and does not pass the heritage language on.') +
        `<p>Parents usually make the choice out of love: they want their children to succeed at school and at work, and the dominant language seems to be the key. The heritage language is kept for the home, then for talking to grandparents, and then not used at all. A language is considered <b>endangered</b> when children no longer learn it as a mother tongue.</p>` +
        `<h4>Why language death matters (Crystal, <i>Language Death</i>, 2000)</h4>` +
        tb([['Argument', 'Explanation'],
          ['Diversity', 'Linguistic diversity, like biological diversity, is valuable in itself and makes humanity more adaptable'],
          ['Identity', 'A language expresses the identity and history of a people; losing it can damage a community\'s sense of who it is'],
          ['Knowledge', 'Languages store knowledge about local plants, animals, medicine, land and seasons that may exist nowhere else'],
          ['History', 'Each language is a record of human history and migration'],
          ['Interest for science', 'Each language shows a different way the human mind can organise sounds, grammar and meaning']]) +
        `<p>Crystal reports the often-quoted estimate that, on average, a language dies about every two weeks.</p>` +
        `<h4>The other side</h4>` +
        tb([['View', 'Explanation'],
          ['Practical benefit', 'A shared language reduces barriers and costs; fewer languages might mean better understanding'],
          ['Speakers\' choice', 'People have the right to choose the language that gives their children the best life'],
          ['Natural process', 'Languages have always been born and died; Latin "died" and produced new languages'],
          ['Reply', 'Shift is rarely a free choice: it follows from inequality of power; and bilingualism lets people have both']]) +
        `<h4>Revitalisation</h4>` +
        tb([['Language', 'Situation', 'Measures', 'Result'],
          ['Welsh', 'Declined sharply under English-only schooling and industrial migration', 'Welsh-medium schools; a Welsh television channel (1982); legal status equal with English in public life (Welsh Language Act 1993 and later laws); bilingual signs', 'Decline halted; many young speakers'],
          ['Māori', 'By the 1970s few children spoke it', '"Language nests" (<i>kōhanga reo</i>, from 1982) where elders speak Māori to pre-school children; official language status (1987); broadcasting', 'Greater use and prestige, though still vulnerable'],
          ['Hebrew', 'Used for religion and writing but not as an everyday spoken language for many centuries', 'Deliberate revival from the late 19th century; made the language of schools and then of the state of Israel', 'Millions of native speakers: the outstanding success']]) +
        `<p>Crystal lists conditions that help a threatened language: more prestige, wealth and legal power for its speakers; a strong place in education; a written form; and use of electronic technology.</p>` +
        ex(`<p>A stimulus text says: "My grandmother's language has no word for 'internet' and no use in an office. Why should I mourn it?" Discuss.</p><p><b>Model paragraph.</b> The speaker takes an instrumental view of language, valuing it by its economic usefulness, and this attitude is one of the main engines of language shift: when a heritage language is excluded from work and technology it loses prestige, and younger speakers move to the dominant language. The practical point is fair, and nobody can be blamed for seeking opportunity. However, the claim that the language "has no word" for modern things misunderstands how languages work. Any language can add vocabulary by borrowing or coining when its speakers need it, as Welsh and Māori have done for computing terms; English itself borrowed or built almost all of its technical lexis. Crystal would add that the grandmother's language carries things that English cannot replace: a community's history, oral literature and identity, and perhaps knowledge of the local environment. The real choice is not between the two languages but for bilingualism, which would allow the speaker both the office and the grandmother. Whether that is achievable depends on support from schools and the state. <b>Technique: identify the attitude, grant its force, correct the misconception, apply Crystal, propose the alternative.</b></p>`) +
        tip(`<p>Use precise terms: <b>shift</b> (the process in a community), <b>endangered</b> (children not learning it), <b>death</b> (no speakers), <b>revitalisation</b> (planned recovery). Examiners reward the distinctions.</p>`) +
        trap(`<p>Do not blame English alone. Spanish, Portuguese, Mandarin, Russian, Swahili, Indonesian and other regional languages have also displaced smaller languages. English is the most global example, not the only one.</p>`) },

      { t: 'P4.2.3 Linguistic imperialism and language policy', b: ul([
        `<b>Linguistic imperialism</b> (<b>Robert Phillipson</b>, 1992): the dominance of English is maintained by structural and cultural <b>inequalities</b> between English and other languages, and it serves the interests of powerful English-speaking countries.`,
        `Phillipson argues that the global English-teaching industry promotes mistaken beliefs, such as "English is best taught monolingually" and "the ideal teacher is a native speaker".`,
        `<b>Tove Skutnabb-Kangas</b> uses the term <b>linguicide</b> for the killing of languages, and argues for <b>linguistic human rights</b>, including education in the mother tongue.`,
        `Counter-view: people <b>choose</b> English for their own purposes and <b>appropriate</b> it; they are not passive victims.`,
        `<b>Language planning</b>: deliberate decisions by governments about which languages are used. <b>Status planning</b> (official roles) and <b>corpus planning</b> (vocabulary, spelling, grammar).`,
        `Policies range from promoting English to protecting national or minority languages against it.`]) +
        `<h4>The debate</h4>` +
        tb([['Linguistic imperialism view', 'Critical responses'],
          ['English was imposed by empire and is still promoted by governments and businesses that benefit', 'Today most demand comes from learners, parents and states outside the Inner Circle'],
          ['It carries Anglo-American culture and values with it', 'Users adapt English to express their own cultures (new Englishes, literature, hip-hop in local styles)'],
          ['English-medium education disadvantages the poor and pushes out local languages', 'English can be a tool of resistance and unity; it was a language of independence movements'],
          ['It creates a global elite and an industry that profits native-speaker countries', 'English is increasingly detached from any one nation (ELF)']]) +
        `<p>A balanced position accepts that the spread of English reflects unequal power <b>and</b> that speakers are active agents who reshape the language. Both statements can be true together.</p>` +
        `<h4>Language policies involving English</h4>` +
        tb([['Country', 'Policy', 'Aim / issue'],
          ['Singapore', 'English as the main medium of education, with a "mother tongue" subject (Mandarin, Malay or Tamil); Speak Good English Movement (2000)', 'Economic competitiveness and inter-ethnic neutrality, with heritage languages for identity; discourages Singlish'],
          ['India', 'Hindi and English used by the central government; states have their own official languages; a "three-language formula" in schools', 'Balance national unity, regional identity and international access; English as a link language between north and south'],
          ['Rwanda', 'Switched the medium of education from French to English in 2008', 'Regional trade and political realignment; strain on teachers trained in French'],
          ['Malaysia', 'Malay promoted as the national language after independence; later debates about teaching science and mathematics in English', 'Nation-building versus global competitiveness'],
          ['France', 'The Académie française recommends French replacements for English words; a 1994 law (the Toubon law) requires French in advertising, workplaces and public notices', 'Protecting the national language from Anglicisms'],
          ['Wales, New Zealand', 'Official status and schooling for Welsh and Māori beside English', 'Reversing language shift']]) +
        `<h4>English-medium education</h4><p>Many parents in Africa and Asia want schooling in English from the first year, believing it gives the best chance in life. Research by UNESCO and others generally finds that children learn best, including learning a second language, when their early education is in a language they already speak. Teaching young children through a language neither they nor sometimes their teachers know well can lead to rote learning and early drop-out. The policy question is therefore not "English or not?" but "when and how?".</p>` +
        ex(`<p>A stimulus text reports that a private school in an African city fines pupils who speak their home language in the playground. Discuss.</p><p><b>Model paragraph.</b> The fine is a small-scale example of what Phillipson calls linguistic imperialism: the prestige of English is maintained by an institution that actively devalues other languages, and here the pressure is applied by local people, not by a colonial power, which shows how deeply the hierarchy has been internalised. The school is responding to parents who see English as the route to university and employment, so the policy is rational in economic terms. Its costs are nonetheless serious. Punishing a child's mother tongue teaches that the language of home is shameful, which accelerates language shift and can damage identity; Skutnabb-Kangas would describe it as a violation of linguistic human rights. It is also educationally doubtful, since research indicates that strong first-language skills support the learning of a second language. The practice recalls the punishment of Welsh, Māori and Native American children for using their languages, episodes now widely regretted. A bilingual policy would be more defensible than an English-only one. <b>Technique: classify with a theory, explain motives fairly, set out consequences, give a historical parallel, judge.</b></p>`) +
        tip(`<p>When a text describes a government or school decision about language, use the terms <b>language planning</b> or <b>language policy</b> and say whether its aim is economic, political or cultural.</p>`) +
        trap(`<p>Do not present Phillipson's view as established fact or as the only view. Write "Phillipson argues..." and include at least one response to him.</p>`) },

      { t: 'P4.2.4 Multilingualism, code-switching and hybrid varieties', b: ul([
        `Most of the world's people are <b>bilingual or multilingual</b>. Monolingualism is the exception.`,
        `<b>Code-switching</b>: moving between two languages or varieties within a conversation or sentence. It is a <b>skill</b>, governed by grammatical and social rules, not a sign of weakness in either language.`,
        `Reasons: to fill a lexical gap, to show <b>identity</b> and solidarity, to include or exclude listeners, to change topic or tone, to quote, for emphasis or humour.`,
        `<b>Hybrid varieties</b> mix English with local languages: <b>Hinglish</b> (Hindi), <b>Spanglish</b> (Spanish), <b>Taglish</b> (Tagalog), <b>Sheng</b> (Swahili and English, Nairobi), <b>Singlish</b>.`,
        `<b>Diglossia</b>: two varieties with separate roles: a "high" one for formal purposes and a "low" one for everyday talk.`,
        `<b>Borrowing</b> also flows outwards: English loanwords are found in most languages.`]) +
        `<h4>Why people code-switch</h4>` +
        tb([['Reason', 'Example (written for these notes)'],
          ['Lexical need', 'An engineer speaking Urdu uses the English terms "software update" and "password"'],
          ['Identity and solidarity', 'Friends in Manila move into Taglish to show closeness'],
          ['Audience', 'A shopkeeper switches to English when a tourist enters'],
          ['Topic', 'A family discusses food in Punjabi and school results in English'],
          ['Emphasis or emotion', 'A parent repeats an instruction in the home language to show seriousness'],
          ['Humour and style', 'Advertising slogans mix languages to sound modern and local at once']]) +
        `<p>Research on code-switching shows that switches happen at points where the grammars of the two languages fit together, which requires good knowledge of both. Earlier, deficit views saw it as laziness or confusion; current views treat it as evidence of competence. Some linguists now use the term <b>translanguaging</b> for the way multilingual people draw on all their language resources as one system.</p>` +
        `<h4>Hybrid varieties and identity</h4><p>Hinglish is widely used in Indian films, advertising and social media: "Time kya hua hai?" (What time is it?). It signals a modern, urban, Indian identity that is neither purely traditional nor Western. Spanglish plays a similar role for many Hispanic Americans. Such varieties are often criticised from both sides: purists of each language see them as contamination. For their users they are a natural expression of a mixed identity.</p>` +
        `<h4>English loanwords in other languages</h4>` +
        tb([['Language', 'Borrowed forms', 'Comment'],
          ['Japanese', '<i>terebi</i> (television), <i>sarariiman</i> (office worker, from "salary man")', 'Adapted to Japanese sounds; some coinages are not used in English at all'],
          ['German', '<i>Handy</i> (mobile phone), <i>downloaden</i>', '"Denglisch"; new meanings given to English forms'],
          ['French', '<i>le week-end</i>, <i>le parking</i>', 'Official bodies propose French alternatives'],
          ['Hindi / Urdu', '<i>tension</i>, <i>time</i>, <i>station</i>', 'Fully part of everyday speech']]) +
        ex(`<p><b>Example data (written for these notes).</b> A message from a student in Nairobi to a friend: "Niko library, exam ni kesho. Tutaonana later, sawa?" (I am at the library, the exam is tomorrow. We will see each other later, okay?) Discuss what it shows.</p><p><b>Model paragraph.</b> The message is code-switched between Swahili and English within single sentences. The English items "library", "exam" and "later" are inserted into Swahili grammatical frames ("Niko...", "...ni kesho"), so the writer is following the structure of one language while drawing vocabulary from another, which requires competence in both. The English words belong to the domain of education, the area of Kenyan life most closely tied to English, a pattern typical of an Outer Circle country in Kachru's terms. The mixing is not caused by a lack of Swahili words; it is a style that marks the writer as young, urban and educated, and shows solidarity with a friend who shares the same repertoire. Such usage challenges the idea that languages are separate boxes and supports the view that multilingual speakers use English as one resource among several, appropriating it for local purposes in a way that Phillipson's model of imposed dominance does not fully capture. <b>Technique: describe the switching pattern, explain domain and identity, link to models and debates.</b></p>`) +
        tip(`<p>If you speak more than one language, you may use a short, real example of your own code-switching. A well-explained personal example counts as "wider study" and is often more convincing than a memorised one.</p>`) +
        trap(`<p>Code-switching (alternating languages) is not the same as borrowing (a word adopted into a language and used even by monolinguals). "Bungalow" in English is a borrowing, not a switch into Hindi.</p>`) },

      { t: 'P4.2.5 Technology, education and the future of English', b: ul([
        `The <b>internet</b> began as an overwhelmingly English-language medium; English remains its largest single language, but its <b>share is falling</b> as other languages grow online.`,
        `<b>David Graddol</b> (<i>The Future of English?</i>, 1997; <i>English Next</i>, 2006): English will become a <b>basic skill</b> like literacy; the advantage of <b>monolingual native speakers will decline</b>; the future is <b>multilingual</b>.`,
        `Possible futures: <b>continued dominance</b>; <b>fragmentation</b> into mutually unintelligible Englishes (like Latin); a <b>shared international standard</b> beside local varieties (Crystal); <b>decline</b> as other languages or technology rise.`,
        `Challengers: <b>Mandarin Chinese</b>, <b>Spanish</b>, <b>Arabic</b>, <b>Hindi-Urdu</b>; regional lingua francas.`,
        `<b>Machine translation</b> and AI may reduce the need for a human lingua franca, or may increase the reach of English further.`,
        `No one can know the future; examiners reward <b>reasoned, balanced prediction</b>.`]) +
        `<h4>Four scenarios</h4>` +
        tb([['Scenario', 'Argument for', 'Argument against'],
          ['English stays dominant', 'Huge existing investment in English teaching; it is embedded in science, aviation, the internet and business; success breeds success', 'Its position depends on the power of the USA and other English-speaking countries, which may weaken'],
          ['English fragments', 'New Englishes are diverging; Latin broke up into separate languages', 'Global media, travel and writing keep varieties in contact; standard written English is very uniform'],
          ['World Standard English + local varieties', 'Speakers already switch between a local variety and a more neutral international style (Crystal)', 'Whose standard? Tension between Inner Circle norms and ELF norms'],
          ['English declines', 'Growth of other economies and languages; translation technology; resentment of English', 'No other language yet has the same geographical spread or number of second-language users']]) +
        `<h4>Graddol's main points</h4>` +
        tb([['Claim', 'Explanation'],
          ['English is becoming a basic skill', 'When nearly every educated person has English, it no longer gives a special advantage; lacking it becomes a handicap'],
          ['Native speakers lose their advantage', 'Monolingual English speakers will compete with multilingual people who have English <b>and</b> other languages'],
          ['The number of learners will peak and then fall', 'As English is taught earlier in primary schools, fewer adults will need to learn it'],
          ['Asia will shape the future of English', 'India and China have the largest numbers of learners and users'],
          ['The "native speaker" model becomes less relevant', 'Most communication is between non-native speakers']]) +
        `<h4>Technology and English</h4><p>Digital communication has had three contrasting effects. It has <b>spread English</b>, since software, programming languages and early web content were in English. It has <b>changed English</b>, adding vocabulary and informal written styles. And it has <b>empowered other languages</b>: once systems could handle all scripts, people could write, publish and broadcast in any language at almost no cost, so that small languages can now have websites, apps and online communities. Technology is therefore both a threat to and a tool for linguistic diversity.</p>` +
        ex(`<p>A stimulus text ends: "In fifty years English will be the only language anyone needs." Write a concluding evaluative paragraph.</p><p><b>Model paragraph.</b> The prediction is confident, but the evidence points to a more complicated future. English is unusually secure for the present, because it is built into international institutions and because very large numbers of people have invested in learning it. Yet its position rests on economic and political power, which moves: French and Latin once seemed permanent. Graddol argues that as English becomes a near-universal basic skill it will stop conferring advantage, and that those who succeed will be multilingual, not monolingual. Other languages are growing in regional importance, and machine translation may reduce the need for any single lingua franca. At the same time, people do not give up their mother tongues simply because another language is useful, since languages carry identity as well as information. The most probable future is therefore not a world with only English, but one in which English, in many varieties, is one essential language in most people's repertoire. The writer's phrase "the only language anyone needs" describes the hope of the monolingual native speaker more than the likely experience of the world. <b>Technique: weigh evidence on both sides, use a named authority and a historical parallel, end with a clear, qualified judgement.</b></p>`) +
        tip(`<p>For any "future of English" point, use the Latin comparison carefully: give one way the situation is similar (a lingua franca tied to power) and one way it is different (modern communication holds varieties together).</p>`) +
        trap(`<p>Avoid absolute predictions ("English will definitely die", "English will last for ever"). Use modal verbs: may, might, is likely to, could.</p>`) },

      { t: 'P4.2.6 Planning and writing the English in the world essay', b: ul([
        `<b>Read</b> the text twice (8–10 minutes). Identify <b>three or four issues</b> it raises.`,
        `For each issue note: <b>what the text says</b> (a short quotation or reference) and <b>what you know</b> (concept, theorist, example, counter-view).`,
        `<b>Introduce</b> briefly: what the text is about and the main issues you will discuss.`,
        `Each body paragraph: <b>issue → text detail → wider knowledge → evaluation</b>.`,
        `<b>Conclude</b> with a judgement about the issues, not a summary of the text.`,
        `Write in a formal, clear essay style. AO2 rewards <b>organisation and accurate expression</b>.`]) +
        fig(410, 80, bx(4, 20, 70, 40, 'Issue', 'g') + A(74, 40, 86, 40, 'd') + bx(86, 20, 80, 40, 'Text', '', 'quote, refer') + A(166, 40, 178, 40, 'd') + bx(178, 20, 80, 40, 'Concept', 'b', 'theory, term') + A(258, 40, 270, 40, 'd') + bx(270, 20, 70, 40, 'Example', '', 'real case') + A(340, 40, 352, 40, 'd') + bx(352, 20, 54, 40, 'Judge', 'g'), 'The paragraph chain for Paper 4.') +
        `<h4>Stimulus text (written for these notes)</h4><p>From a newspaper column by a Kenyan writer.</p><p>${STIM}</p>` +
        `<h4>Planning grid</h4>` +
        tb([['Issue', 'Text detail', 'Wider study'],
          ['English in education and its prestige', 'The teacher\'s note; "beautiful English essays"; study in Canada', 'Outer Circle (Kachru); colonial history; English as gatekeeper; research on mother-tongue education'],
          ['Language shift and loss', 'Daughter cannot follow grandmother\'s stories', 'Three-generation shift; Crystal on what is lost; revitalisation cases'],
          ['Attitudes to mixed and "broken" English', 'Cousins mix three languages; "whose English is broken"', 'Code-switching as skill; Sheng; deficit versus difference; standard as social judgement'],
          ['The future: multilingualism as advantage', 'Final sentence', 'Graddol; ELF; ownership (Widdowson)']]) +
        ex(`<p><b>Model essay (shortened).</b></p><p>The writer uses her family's experience to raise questions that reach far beyond one household in Nairobi: why English holds such prestige in education, what is lost when a family shifts to it, how mixed language is judged, and who is best prepared for the future.</p>` +
        `<p>The first issue is the status of English in schooling. The teacher's note, "Please speak English at home", treats English as the key to "progress" and, by implication, treats Kikuyu as an obstacle. Kenya belongs to Kachru's Outer Circle, where English arrived through colonial rule and remains the language of secondary education, banking and government, as the writer's own job shows. The parents' compliance is understandable, because English acts as a gatekeeper to university and employment, and the daughter's hope of studying in Canada shows the international mobility it offers. Phillipson would see the note as linguistic imperialism in action, with a local institution reproducing the hierarchy of languages established by empire. Educational research, however, suggests that the advice was unnecessary: children who keep a strong first language generally learn a second language well.</p>` +
        `<p>The cost of the decision is language shift. The daughter "cannot follow her grandmother's stories", and the detail that the grandmother "has stopped telling them" shows the chain of transmission breaking within three generations, the classic pattern. Crystal argues that what disappears in such cases is not only a set of words but oral literature, history and a sense of identity. Kikuyu, with millions of speakers, is not endangered, but the same process, repeated in families with smaller languages, is how languages die. The writer's question, "Did we give our daughter the world, or take something from her?", presents the choice as either/or. Cases such as Welsh-medium schooling suggest it need not be: additive bilingualism can provide both.</p>` +
        `<p>The third issue is the judgement of mixed language. The village cousins "mix all three in one sentence", which "people call... 'broken' English". This is a deficit view. Linguists describe such mixing as code-switching, a rule-governed skill that depends on competence in each language, and in Nairobi the mixture of Swahili and English has even produced a recognised urban variety, Sheng, which marks a young Kenyan identity. The label "broken" measures speech against an external, exonormative standard; in Schneider's model the complaint is typical of the nativisation phase, when local usage is spreading but not yet accepted. The writer's reversal, "I am no longer sure whose English is broken", implies that her daughter's polished but monolingual English is the more limited resource.</p>` +
        `<p>That leads to the final claim, that the future belongs "to those who can move between languages most easily". Graddol makes the same prediction: as English becomes a basic skill held by hundreds of millions, it stops conferring advantage, and multilingual speakers overtake monolingual ones. Research on English as a lingua franca likewise stresses accommodation and flexibility above native-like accuracy. Yet the writer may be too optimistic. The daughter's essays will be marked, and her Canadian application judged, against standard written English; the cousins' repertoire, however rich, has less overt prestige in exactly the institutions that distribute opportunity.</p>` +
        `<p>In conclusion, the text shows that the global spread of English is experienced as a series of family decisions in which opportunity and loss are hard to separate. The most persuasive response is not to reject English but to question the belief, expressed in the teacher's note, that it must replace other languages instead of joining them.</p>`) +
        `<h4>What the model does</h4>` +
        tb([['Objective', 'How it is met'],
          ['AO1 (10)', 'Four issues drawn from the text; frequent short quotations; reads implications ("has stopped telling them"); challenges the writer\'s either/or framing'],
          ['AO4 (10)', 'Kachru, Phillipson, Crystal, Schneider, Graddol, ELF, code-switching, Sheng, Welsh: each applied to a detail'],
          ['AO2 (5)', 'Clear introduction, one issue per paragraph, linking phrases, judged conclusion']]) +
        tip(`<p>Evaluate the text as well as explaining it. Phrases such as "the writer assumes...", "this overlooks...", "the claim may be too optimistic because..." show the critical understanding that the top level asks for.</p>`) +
        trap(`<p>Do not write everything you know about the topic. Select the knowledge that speaks to <b>this</b> text. An essay on Kachru's circles that never mentions the daughter, the grandmother or the cousins would score poorly for AO1.</p>`) }
    ] }
  ]);
})();
