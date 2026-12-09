/* EduVerse — Cambridge International AS & A Level English Language 9093 detailed notes, part 1. Original EduVerse notes. */
(function () {
  var N = window.EVN, f = N.f, ex = N.ex, tip = N.tip, trap = N.trap, fig = N.fig, L = N.L, P = N.P, C = N.C, T = N.T, A = N.A, D = N.D, R = N.R, AX = N.AX, plot = N.plot;
  var ul = function (a) { return '<ul><li>' + a.join('</li><li>') + '</li></ul>'; };
  var tb = function (rows) { return '<table>' + rows.map(function (r, i) { return '<tr>' + r.map(function (c) { return (i ? '<td>' : '<th>') + c + (i ? '</td>' : '</th>'); }).join('') + '</tr>'; }).join('') + '</table>'; };
  var bx = function (x, y, w, h, s, c, s2) { return R(x, y, w, h, c || '') + T(x + w / 2, y + h / 2 + (s2 ? -2 : 4), s, 'middle') + (s2 ? T(x + w / 2, y + h / 2 + 12, s2, 'middle', 'sm') : ''); };
  N.part('alevel/eng9093', 1, [
    { g: 'AS · Paper 1', n: 'The course, context and the linguistic frameworks', s: [
      { t: 'P1.1.1 How the course and Paper 1 are assessed', b: ul([
        `The A Level has <b>four papers</b>, each worth 50 marks and 25% of the A Level. Papers 1 and 2 are the AS Level; Papers 3 and 4 are the A2 part.`,
        `<b>Paper 1 Reading</b> (2 hours 15 minutes): Section A <b>Directed response</b> (25 marks) and Section B <b>Text analysis</b> (25 marks).`,
        `Section A has two parts: <b>1(a)</b> write 150–200 words in a named form using the ideas in the text (10 marks); <b>1(b)</b> compare your writing with the original text (15 marks).`,
        `Section B: one question, an analysis of the <b>form, structure and language</b> of a second unseen text (25 marks).`,
        `Five assessment objectives: <b>AO1</b> reading and understanding, <b>AO2</b> writing, <b>AO3</b> analysis of how meaning is made, <b>AO4</b> knowledge of linguistic concepts, <b>AO5</b> analysing and synthesising language data.`,
        `All texts are <b>unseen</b>. You cannot learn content; you learn a method and a set of terms.`]) +
        `<h4>The four papers at a glance</h4>` +
        tb([['Paper', 'Sections', 'Time', 'What is rewarded most'],
          ['1 Reading', 'A Directed response; B Text analysis', '2 h 15 min', 'Understanding of texts (AO1), controlled writing (AO2), analysis (AO3)'],
          ['2 Writing', 'A Shorter writing and reflective commentary; B Extended writing', '2 h', 'Writing for audience and purpose (AO2); analysing your own choices (AO3)'],
          ['3 Language Analysis', 'A Language change; B Child language acquisition', '2 h 15 min', 'Concepts and theories (AO4), handling data (AO5)'],
          ['4 Language Topics', 'A English in the world; B Language and the self', '2 h 15 min', 'Understanding a text on a topic (AO1), essay writing (AO2), wider knowledge (AO4)']]) +
        `<p>Check the exact timings and mark splits for your own exam series with your teacher, because small details can be revised between syllabus versions. The structure above has been stable since the syllabus was redesigned for first examination in 2021.</p>` +
        `<h4>How the Paper 1 marks are split</h4>` +
        tb([['Question', 'Marks', 'Split', 'What this means'],
          ['1(a)', '10', 'AO1 5 + AO2 5', 'Half for showing you understood the text; half for the quality and fitness of your writing'],
          ['1(b)', '15', 'AO1 5 + AO3 10', 'Mostly analysis: how form, structure and language differ between the text and your writing'],
          ['2', '25', 'AO1 5 + AO3 20', 'Almost all analysis: how the writer creates meaning and effect']]) +
        fig(400, 150, bx(10, 20, 180, 50, 'Section A · 25 marks', 'g', 'Directed response') + bx(210, 20, 180, 50, 'Section B · 25 marks', 'b', 'Text analysis') + A(50, 70, 50, 100, 'd') + A(150, 70, 150, 100, 'd') + A(300, 70, 300, 100, 'd') + T(50, 116, '1(a) write', 'middle') + T(50, 132, '10 marks', 'middle', 'sm') + T(150, 116, '1(b) compare', 'middle') + T(150, 132, '15 marks', 'middle', 'sm') + T(300, 116, '2 analyse', 'middle') + T(300, 132, '25 marks', 'middle', 'sm'), 'The shape of Paper 1: two texts, three tasks.') +
        `<h4>A sensible use of 135 minutes</h4>` +
        tb([['Task', 'Minutes'], ['Read and annotate Text A; plan 1(a)', '10'], ['Write 1(a)', '20'], ['Plan and write 1(b)', '35'], ['Read and annotate Text B; plan', '15'], ['Write question 2', '50'], ['Check both sections', '5']]) +
        ex(`<p>A student spends 50 minutes on 1(a) because they enjoy the writing. Why is this a poor choice?</p><p>1(a) is worth 10 marks out of 50, which is one fifth of the paper. One fifth of 135 minutes is 27 minutes. Spending 50 minutes leaves too little time for question 2, which carries 25 marks. <b>Time should follow marks: roughly 2.7 minutes per mark.</b></p>`) +
        tip(`<p>Write the finishing time of each task on the question paper before you begin. Move on when the time is reached, even in the middle of a paragraph. An unfinished answer to question 2 loses far more marks than an unpolished 1(a).</p>`) +
        trap(`<p>Do not treat 1(b) as a place to praise your own writing. It is a <b>comparison</b>. Every paragraph must refer to both the original text and your response.</p>`) },

      { t: 'P1.1.2 Form, audience, purpose and context', b: ul([
        `<b>Form</b> (or text type or genre): the kind of text, such as a speech, blog, review or leaflet. Each form has <b>conventions</b> that readers expect.`,
        `<b>Audience</b>: who the text is for. Describe it by age, knowledge (expert or lay), relationship to the writer, and attitude (friendly, doubtful, hostile).`,
        `<b>Purpose</b>: what the text is meant to do: inform, persuade, advise, instruct, entertain, describe, argue, reflect. Most texts have a <b>primary</b> and a <b>secondary</b> purpose.`,
        `<b>Context</b>: the situation of <b>production</b> (who wrote it, when, where, why) and of <b>reception</b> (who reads or hears it, when, where, how).`,
        `<b>Mode</b>: written, spoken, or mixed (multimodal). A scripted speech is written to be spoken; a text message is written but speech-like.`,
        `Every comment on language should link back to at least one of these.`]) +
        `<h4>Why these four ideas come first</h4><p>Language choices are never random. A writer chooses a word, a sentence shape or a layout because of who will read the text and what the text must do. In the exam, a feature is only worth marks when you explain <b>why it suits this audience, this purpose and this context</b>. A list of features with no link to context is called <b>feature spotting</b> and stays in the lower levels of the mark scheme.</p>` +
        fig(400, 220, C(200, 110, 46, 'g fill') + T(200, 106, 'TEXT', 'middle', 'g') + T(200, 122, 'choices', 'middle', 'sm') + bx(140, 8, 120, 34, 'Form', '', 'what kind of text?') + bx(8, 93, 120, 34, 'Audience', '', 'who is it for?') + bx(272, 93, 120, 34, 'Purpose', '', 'what must it do?') + bx(140, 178, 120, 34, 'Context', '', 'when, where, how?') + A(200, 42, 200, 62, 'd') + A(128, 110, 152, 110, 'd') + A(272, 110, 248, 110, 'd') + A(200, 178, 200, 158, 'd'), 'Four forces shape every language choice in a text.') +
        `<h4>Describing an audience precisely</h4><p>Weak: "The audience is the general public." Stronger: "The audience is adult readers of a national newspaper who have no special knowledge of medicine but who are likely to be worried about the story." The second version lets you explain why the writer defines technical terms and uses reassuring modal verbs.</p><p>Also separate the <b>primary audience</b> (the people the text is aimed at) from a <b>secondary audience</b> (others who may read it). A school newsletter is written for parents, but teachers and pupils read it too.</p>` +
        `<h4>Purposes and the features that usually serve them</h4>` +
        tb([['Purpose', 'Typical features'],
          ['Inform', 'Declarative sentences, facts and figures, third person, present tense, technical lexis explained'],
          ['Persuade', 'Direct address, emotive lexis, rhetorical questions, lists of three, imperatives, inclusive "we"'],
          ['Advise', 'Second person, modal verbs ("you could", "you should"), conditional clauses, friendly tone'],
          ['Instruct', 'Imperatives, numbered steps, sequence adverbs ("first", "then"), short sentences'],
          ['Entertain', 'Humour, word play, vivid description, narrative, exaggeration'],
          ['Describe', 'Adjectives and adverbs, sensory detail, figurative language, noun phrases with much modification'],
          ['Reflect', 'First person, past tense moving to present, mental verbs ("I realised"), tentative tone']]) +
        ex(`<p><b>Example text (written for these notes):</b> "Left your revision too late? Don't panic. Our free 20-minute plans turn a mountain into a set of small steps. Pick a subject, set a timer, and begin."</p><p><b>Analysis.</b> Form: an advertisement or web banner for a study service. Audience: students close to exams; the interrogative "Left your revision too late?" assumes a shared problem. Purpose: mainly to persuade, with a secondary purpose to reassure. The imperative "Don't panic" has a calming function, and the metaphor "a mountain into a set of small steps" presents the product as a solution. The final tricolon of imperatives ("Pick... set... begin") makes action seem quick and simple. <b>Each feature is tied to audience and purpose.</b></p>`) +
        tip(`<p>Begin every analysis with one or two sentences that state form, audience, purpose and context. Examiners call this an overview. Keep it short, then prove it with close detail.</p>`) +
        trap(`<p>Do not write that a text is "to inform, persuade and entertain" without deciding which matters most. Choose the main purpose and justify it from the text.</p>`) },

      { t: 'P1.1.3 Tone, register and formality', b: ul([
        `<b>Tone</b>: the attitude of the writer or speaker that the language carries, such as warm, ironic, urgent, critical, playful or respectful.`,
        `<b>Register</b>: the variety of language that fits a situation. It depends on <b>field</b> (topic), <b>tenor</b> (relationship between the people) and <b>mode</b> (speech or writing).`,
        `<b>Formality</b> is a scale, not two boxes. Texts can be frozen, formal, consultative, casual or intimate.`,
        `<b>Formal</b> signs: Latinate lexis, complex sentences, passive voice, no contractions, third person.`,
        `<b>Informal</b> signs: contractions, colloquial lexis, phrasal verbs, direct address, minor sentences, ellipsis.`,
        `Tone can <b>shift</b> inside a text. Finding the point of the shift and explaining it is high-level analysis.`]) +
        `<h4>Field, tenor and mode</h4><p>These three terms come from the linguist Michael Halliday. They give you a quick way to describe register.</p>` +
        tb([['Term', 'Question to ask', 'Example: a doctor\'s letter to a patient'],
          ['Field', 'What is the topic and activity?', 'Medicine; reporting test results'],
          ['Tenor', 'What is the relationship? Who has power? How close are they?', 'Expert to non-expert; polite and distant'],
          ['Mode', 'What is the channel? Written or spoken? Planned or spontaneous?', 'Written, planned, one-way']]) +
        fig(420, 120, A(15, 60, 408, 60, 'd') + A(408, 60, 15, 60, 'd') + D(42, 60, 'g') + D(120, 60, 'g') + D(210, 60, 'g') + D(300, 60, 'g') + D(378, 60, 'g') + T(42, 42, 'Intimate', 'middle') + T(120, 42, 'Casual', 'middle') + T(210, 42, 'Consultative', 'middle') + T(300, 42, 'Formal', 'middle') + T(378, 42, 'Frozen', 'middle') + T(42, 82, 'family', 'middle', 'sm') + T(120, 82, 'friends', 'middle', 'sm') + T(210, 82, 'doctor, shop', 'middle', 'sm') + T(300, 82, 'report', 'middle', 'sm') + T(378, 82, 'law, oath', 'middle', 'sm') + T(210, 108, 'less formal  ←  →  more formal', 'middle', 'sm'), 'Formality is a scale. The five labels were proposed by Martin Joos.') +
        `<h4>Words for tone</h4><p>Build a vocabulary of precise tone words. "Positive" and "negative" are too vague.</p>` +
        tb([['Broad feeling', 'More exact tone words'],
          ['Positive', 'enthusiastic, celebratory, affectionate, reassuring, admiring, hopeful, nostalgic'],
          ['Negative', 'critical, scornful, bitter, anxious, mournful, indignant, dismissive'],
          ['Humorous', 'playful, wry, ironic, mocking, self-mocking, light-hearted'],
          ['Serious', 'earnest, solemn, urgent, authoritative, measured, objective'],
          ['Uncertain', 'tentative, questioning, doubtful, reflective']]) +
        ex(`<p><b>Three versions of one message (written for these notes).</b></p><p>(1) "Passengers are requested to refrain from placing luggage on seats." (2) "Please keep your bags off the seats." (3) "Shift your bag, mate."</p><p><b>Analysis.</b> Version 1 is formal: a passive construction hides who is asking, and Latinate lexis ("requested", "refrain") creates distance and authority. Version 2 is consultative: the politeness marker "please" and the second-person possessive "your" speak directly but politely. Version 3 is casual: a bare imperative, the colloquial verb "shift" and the address term "mate" assume equal status and closeness. <b>The message is the same; the tenor changes.</b></p>`) +
        tip(`<p>When you describe tone, always use the pattern <b>tone word + evidence + reason</b>: "The tone is wry, shown in the understatement 'a slight problem' for a flooded kitchen, which invites the reader to share the joke."</p>`) +
        trap(`<p>"Formal" does not mean "good" and "informal" does not mean "careless". A skilled writer chooses an informal register on purpose, for example to build closeness with young readers.</p>`) },

      { t: 'P1.1.4 Lexis: word classes', b: ul([
        `<b>Lexis</b> means vocabulary. Words are grouped into <b>word classes</b> by the job they do.`,
        `<b>Open classes</b> take new members: nouns, verbs, adjectives, adverbs. They carry most of the content.`,
        `<b>Closed classes</b> rarely change: pronouns, determiners, prepositions, conjunctions, auxiliary verbs. They build the grammar.`,
        `Nouns: <b>proper</b>, <b>common</b>, <b>concrete</b>, <b>abstract</b>, <b>collective</b>. Verbs: <b>dynamic</b> (actions) or <b>stative</b> (states); <b>main</b> or <b>auxiliary</b>.`,
        `Adjectives and adverbs have three degrees: <b>base</b> (fast), <b>comparative</b> (faster), <b>superlative</b> (fastest).`,
        `Name the exact sub-class in analysis: "the abstract noun 'freedom'" earns more than "the word 'freedom'".`]) +
        `<h4>The table to learn</h4>` +
        tb([['Class', 'Job', 'Sub-types and examples'],
          ['Noun', 'Names a thing, person, place or idea', 'Proper: Karachi. Concrete: bridge. Abstract: justice. Collective: team.'],
          ['Verb', 'Shows an action, event or state', 'Dynamic: run, build. Stative: know, seem. Auxiliary: be, have, do. Modal: can, must.'],
          ['Adjective', 'Describes a noun', 'Attributive (before noun): a cold day. Predicative (after verb): the day was cold. Evaluative: wonderful.'],
          ['Adverb', 'Adds to a verb, adjective or sentence', 'Manner: slowly. Time: soon. Place: here. Degree: very. Sentence: frankly.'],
          ['Pronoun', 'Stands for a noun', 'Personal: I, you, they. Possessive: mine. Reflexive: myself. Relative: who, which. Demonstrative: this, those.'],
          ['Determiner', 'Comes before a noun to fix its reference', 'Articles: a, the. Possessive: my, their. Demonstrative: this. Quantifier: some, every.'],
          ['Preposition', 'Shows relation in space, time or logic', 'in, under, after, despite'],
          ['Conjunction', 'Joins words and clauses', 'Coordinating: and, but, or. Subordinating: because, although, if, when.']]) +
        `<h4>Why word class matters for effect</h4><p>Different classes do different work on a reader. A text full of <b>dynamic verbs</b> feels active and fast. A text full of <b>abstract nouns</b> feels thoughtful, official or distant. A text heavy with <b>evaluative adjectives</b> shows opinion. A text with many <b>adverbs of degree</b> ("utterly", "totally") sounds emphatic or even exaggerated.</p><p>Writers also change a word from one class to another. Turning a verb into a noun is called <b>nominalisation</b>: "we decided" becomes "the decision". Nominalisation removes the person who acted, so it is common in formal, scientific and bureaucratic writing.</p>` +
        ex(`<p><b>Example text (written for these notes):</b> "The engine coughed, shuddered and died. Silence. Somewhere below us the grey river waited."</p><p><b>Analysis.</b> Three dynamic verbs in a list ("coughed, shuddered and died") give the engine human actions, which is personification, and the final verb "died" makes the failure sound final. The one-word minor sentence "Silence." is an abstract noun standing alone, so the reader pauses as the characters do. In the last sentence the attributive adjective "grey" and the stative-sounding verb "waited" turn the river into a patient threat. <b>Naming the word class makes the comment precise.</b></p>`) +
        tip(`<p>If you are unsure of a sub-class, use the main class. "The verb 'waited'" is safe and correct. A wrong label ("the adjective 'waited'") damages the impression of control.</p>`) +
        trap(`<p>A word does not belong to one class for ever. "Light" is a noun in "turn on the light", a verb in "light the fire" and an adjective in "a light bag". Decide the class from the job in <b>this</b> sentence.</p>`) },

      { t: 'P1.1.5 Lexis: levels of formality, origin and specialism', b: ul([
        `English has two main layers of vocabulary: short, everyday <b>Germanic</b> words (ask, help, buy) and longer, formal <b>Latinate</b> words (enquire, assist, purchase).`,
        `<b>Colloquial</b> lexis is everyday and relaxed; <b>slang</b> is very informal and belongs to a group; <b>taboo</b> lexis breaks social rules.`,
        `<b>Jargon</b> or <b>field-specific lexis</b> belongs to a job or subject. It can show expertise or shut outsiders out.`,
        `<b>Monosyllabic</b> words have one syllable; <b>polysyllabic</b> words have several. Syllable count affects pace and tone.`,
        `<b>Neologism</b>: a new word. <b>Archaism</b>: an old word no longer in general use. <b>Dialect word</b>: a word used in one region.`,
        `<b>Collocation</b>: words that usually go together ("heavy rain", "make a decision"). Breaking a collocation draws attention.`]) +
        `<h4>The two layers</h4><p>After 1066, French and Latin words entered English beside the older Germanic ones. The older words stayed in daily life; the newer ones were used in law, religion, learning and government. This history explains a pattern that still works today.</p>` +
        tb([['Germanic (plain)', 'Latinate (formal)', 'Effect of choosing the Latinate word'],
          ['begin', 'commence', 'Official, ceremonial'],
          ['end', 'terminate', 'Cold, technical'],
          ['buy', 'purchase', 'Commercial, legal'],
          ['help', 'assistance', 'Institutional'],
          ['build', 'construct', 'Technical'],
          ['think', 'consider', 'Careful, polite']]) +
        `<p>Plain words feel direct, honest and warm. Formal words feel educated, distant and exact. Skilled speakers move between the layers. A political speaker may explain policy in Latinate terms and then finish with plain monosyllables for force: "We will not stop. We will not turn back."</p>` +
        `<h4>Other useful lexical terms</h4>` +
        tb([['Term', 'Meaning', 'Example'],
          ['Hypernym', 'A general word', 'vehicle'],
          ['Hyponym', 'A specific word under it', 'lorry, scooter'],
          ['Synonym', 'A word with nearly the same meaning', 'thin, slim, skinny'],
          ['Antonym', 'A word with the opposite meaning', 'generous / mean'],
          ['Euphemism', 'A mild word for something unpleasant', '"passed away" for died'],
          ['Dysphemism', 'A harsh word chosen to shock', '"croaked" for died'],
          ['Idiom', 'A fixed phrase with a non-literal meaning', '"under the weather"'],
          ['Compound', 'Two words joined', 'heartbroken, timetable'],
          ['Initialism / acronym', 'Letters said singly / as a word', 'BBC / NASA']]) +
        ex(`<p><b>Example text (written for these notes), from a bank letter:</b> "We regret to inform you that your application has been declined following a review of your financial circumstances."</p><p><b>Analysis.</b> The lexis is formal and largely Latinate ("regret", "inform", "application", "declined", "circumstances"). The verb "declined" is a euphemism: it is softer than "refused" or "rejected". The polysyllabic noun phrase "financial circumstances" avoids naming debt or low income directly. Together these choices protect the bank from seeming unkind and keep the relationship distant and professional. <b>Formal lexis here works as politeness and as self-protection.</b></p>`) +
        tip(`<p>Three synonyms are a ready-made analysis tool. Ask: why "slim" and not "thin" or "skinny"? The answer is usually about connotation and attitude, which leads you into semantics.</p>`) +
        trap(`<p>Do not call every unusual word "jargon". Jargon is specialist language of a profession or activity. A long but general word such as "magnificent" is simply polysyllabic or elevated lexis.</p>`) },

      { t: 'P1.1.6 Semantics: meaning, connotation and figurative language', b: ul([
        `<b>Semantics</b> is the study of meaning. <b>Denotation</b> is the dictionary meaning; <b>connotation</b> is the feeling or association a word carries.`,
        `A <b>semantic field</b> (or lexical field) is a group of words from the same area of meaning, such as war: battle, enemy, defeat, strategy.`,
        `<b>Figurative language</b> says one thing in terms of another: <b>metaphor</b>, <b>simile</b>, <b>personification</b>, <b>metonymy</b>, <b>hyperbole</b>, <b>litotes</b>.`,
        `In a metaphor, the <b>tenor</b> is the real subject and the <b>vehicle</b> is the image used for it.`,
        `An <b>extended metaphor</b> runs through several sentences; a <b>dead metaphor</b> is so common that it is no longer noticed ("the foot of the hill").`,
        `<b>Irony</b>: the intended meaning is different from, often opposite to, the stated meaning. <b>Oxymoron</b>: two opposite words together ("bitter sweet").`]) +
        `<h4>Connotation in practice</h4><p>The words "house" and "home" can denote the same building, but "home" connotes warmth, family and safety. Advertisers sell "homes", not "houses". When you comment on a word, state the connotations and then say what they do to the reader's view of the topic.</p>` +
        tb([['Neutral', 'Positive connotation', 'Negative connotation'],
          ['young', 'youthful', 'childish'],
          ['careful with money', 'thrifty', 'mean'],
          ['crowd', 'gathering', 'mob'],
          ['determined', 'resolute', 'stubborn'],
          ['smell', 'fragrance', 'stench']]) +
        `<h4>Semantic fields</h4><p>A writer can describe one topic with the vocabulary of another. A sports report that uses the field of war ("battle", "attack", "captured", "surrendered") makes a match sound heroic and serious. An article about illness that uses the field of journeys ("a long road", "a step forward") makes recovery sound gradual and hopeful. Finding the field and explaining the view it creates is a strong move in any analysis.</p>` +
        `<h4>Figures of speech</h4>` +
        tb([['Figure', 'Definition', 'Example'],
          ['Simile', 'Comparison using "like" or "as"', 'The news spread like fire through dry grass.'],
          ['Metaphor', 'One thing is said to be another', 'The city is a furnace in June.'],
          ['Personification', 'Human qualities given to a thing', 'The wind argued with the shutters.'],
          ['Metonymy', 'A linked thing stands for the whole', '"The palace announced..." (the royal officials)'],
          ['Synecdoche', 'A part stands for the whole', '"All hands on deck" (sailors)'],
          ['Hyperbole', 'Deliberate exaggeration', 'I have told you a million times.'],
          ['Litotes', 'Understatement by denying the opposite', 'The exam was not exactly easy.'],
          ['Pathetic fallacy', 'Weather or nature mirrors human feeling', 'Rain wept on the empty platform.'],
          ['Symbol', 'An object that stands for an idea', 'A locked gate for lost opportunity']]) +
        ex(`<p><b>Example text (written for these notes):</b> "Debt is a quiet tenant. It moves in without luggage, takes the smallest room, and within a year it is eating at your table."</p><p><b>Model paragraph.</b> The writer uses an extended metaphor in which debt (the tenor) is a "tenant" (the vehicle). The adjective "quiet" and the detail "without luggage" suggest that debt arrives unnoticed and seems harmless. The verbs then grow in threat, from "moves in" to "takes" to "is eating at your table", a domestic image that shows debt consuming what belongs to the family. Because the image comes from ordinary home life, a general reader can understand a financial danger without any technical lexis, which suits the article's purpose of warning. <b>Label, quote, explain the meaning, link to purpose.</b></p>`) +
        tip(`<p>For any metaphor ask three questions: What is being described? What is it compared with? Which qualities are carried across? Write one sentence for each and you have a complete analysis.</p>`) +
        trap(`<p>Do not write "this creates imagery in the reader's mind". Say <b>which</b> image and <b>what</b> it makes the reader think or feel about the subject.</p>`) },

      { t: 'P1.1.7 Grammar: phrases and clauses', b: ul([
        `<b>Grammar</b> covers <b>morphology</b> (how words are built) and <b>syntax</b> (how words are ordered into phrases, clauses and sentences).`,
        `A <b>phrase</b> is a group of words built round a <b>head word</b>: noun phrase, verb phrase, adjective phrase, adverb phrase, prepositional phrase.`,
        `Noun phrases can have <b>pre-modification</b> (before the head) and <b>post-modification</b> (after it): "the <i>old stone</i> bridge <i>over the river</i>".`,
        `A <b>clause</b> has a verb and usually a subject. Clause elements: <b>S</b>ubject, <b>V</b>erb, <b>O</b>bject, <b>C</b>omplement, <b>A</b>dverbial.`,
        `A <b>main clause</b> can stand alone. A <b>subordinate clause</b> cannot; it depends on a main clause.`,
        `A <b>morpheme</b> is the smallest unit of meaning: "un-kind-ness" has three (prefix, root, suffix).`]) +
        `<h4>The rank scale</h4>` +
        fig(410, 70, bx(5, 20, 84, 30, 'morpheme') + A(89, 35, 101, 35, 'd') + bx(101, 20, 52, 30, 'word') + A(153, 35, 165, 35, 'd') + bx(165, 20, 62, 30, 'phrase') + A(227, 35, 239, 35, 'd') + bx(239, 20, 62, 30, 'clause') + A(301, 35, 313, 35, 'd') + bx(313, 20, 90, 30, 'sentence', 'g'), 'Units of grammar from smallest to largest. Each unit is built from the one before.') +
        `<h4>Noun phrases</h4><p>Noun phrases matter because description lives in them. Compare "a house" with "a tall, narrow house with green shutters that nobody had opened for years". The head is still "house". The pre-modifiers are the adjectives "tall, narrow"; the post-modifiers are a prepositional phrase ("with green shutters") and a relative clause ("that nobody had opened for years"). Heavy modification slows the reader and builds detail. It is common in descriptive writing, travel writing, property advertisements and menus.</p>` +
        `<h4>Clause elements</h4>` +
        tb([['Element', 'Job', 'In "Yesterday the committee elected Sara chair"'],
          ['Subject (S)', 'Who or what the clause is about', 'the committee'],
          ['Verb (V)', 'The action or state', 'elected'],
          ['Object (O)', 'Who or what is affected', 'Sara'],
          ['Complement (C)', 'Gives more information about S or O', 'chair'],
          ['Adverbial (A)', 'When, where, how, why', 'Yesterday']]) +
        `<p>Normal English order is S V O. When a writer moves an element to the front, the change is called <b>fronting</b> or <b>foregrounding</b>. "Yesterday" at the front is a <b>fronted adverbial</b>; it sets the time before the action. "Never had I seen such a crowd" puts a negative adverb first and inverts the subject and verb for emphasis.</p>` +
        `<h4>Kinds of subordinate clause</h4>` +
        tb([['Type', 'Signal words', 'Example'],
          ['Adverbial clause', 'because, although, when, if, until', '<i>Although the road was closed</i>, we went on.'],
          ['Relative clause', 'who, which, that, whose', 'The guide, <i>who had grown up there</i>, smiled.'],
          ['Noun clause', 'that, what, whether', 'I knew <i>that the plan would fail</i>.'],
          ['Non-finite clause', '-ing, -ed or to + verb', '<i>Clutching the ticket</i>, she ran.']]) +
        ex(`<p><b>Example sentence (written for these notes):</b> "Behind the locked door of the smallest office on the third floor, a decision was being made."</p><p><b>Analysis.</b> The sentence opens with a long fronted adverbial of place made of stacked prepositional phrases ("Behind... of... on..."). This delays the main clause, so the reader moves through the building before learning what happens there. The delay creates suspense. The main clause is passive ("was being made") with no agent, which hides who is deciding and adds to the sense of secrecy. <b>Syntax, not only lexis, produces the mysterious tone.</b></p>`) +
        tip(`<p>You do not need to label every clause. Choose two or three sentences where the structure clearly does something, and analyse those well.</p>`) +
        trap(`<p>A phrase has no subject-plus-finite-verb structure of its own. "After the long meeting" is a prepositional phrase. "After the meeting ended" is a clause, because "ended" is a finite verb with a subject.</p>`) },

      { t: 'P1.1.8 Sentence types, sentence functions and syntactic patterns', b: ul([
        `By structure: <b>minor</b> (no full clause), <b>simple</b> (one clause), <b>compound</b> (main clauses joined by and/but/or), <b>complex</b> (main + subordinate), <b>compound-complex</b>.`,
        `By function (mood): <b>declarative</b> (statement), <b>interrogative</b> (question), <b>imperative</b> (command), <b>exclamative</b> (exclamation).`,
        `<b>Parallelism</b>: repeated grammatical pattern. <b>Tricolon</b> (triadic structure): a pattern of three. <b>Antithesis</b>: opposites set in balance.`,
        `<b>Syndetic</b> list: uses conjunctions. <b>Asyndetic</b>: no conjunctions (fast, piled up). <b>Polysyndetic</b>: many conjunctions (heavy, endless).`,
        `<b>Periodic sentence</b>: main point held to the end. <b>Loose sentence</b>: main point first, details after.`,
        `<b>Ellipsis</b>: words left out because they are understood ("Coming?" for "Are you coming?").`]) +
        `<h4>Structure types with effects</h4>` +
        tb([['Type', 'Example', 'Common effects'],
          ['Minor', 'Not a sound.', 'Shock, emphasis, speech-like voice, headline style'],
          ['Simple', 'The lights went out.', 'Clarity, tension, a plain fact, a child-like voice'],
          ['Compound', 'The lights went out and the music stopped.', 'Events of equal weight; a flowing, story-telling rhythm'],
          ['Complex', 'When the lights went out, the music stopped.', 'Shows cause, time or condition; reasoning; formal tone'],
          ['Compound-complex', 'When the lights went out, the music stopped and nobody moved.', 'Dense detail; mature, reflective voice']]) +
        `<h4>Functions</h4><p>Function and form do not always match. "Could you open the window?" is interrogative in form but works as a polite command. "You will sit down" is declarative in form but works as an order. Noticing this gap leads to good points about power and politeness.</p>` +
        tb([['Function', 'Typical use in texts'],
          ['Declarative', 'Informing; sounding certain and authoritative'],
          ['Interrogative', 'Involving the reader; raising a problem the text will answer; rhetorical questions'],
          ['Imperative', 'Instructing, advising, urging; common in adverts and leaflets'],
          ['Exclamative', 'Showing strong feeling; informal enthusiasm']]) +
        `<h4>Patterns across sentences</h4><p>Look at how sentence length changes. A run of long sentences followed by one short sentence throws weight onto the short one. A run of short sentences speeds the pace and suits panic, action or firm instructions. Repeated openings of sentences or clauses are called <b>anaphora</b> ("We need time. We need money. We need courage."). Repeated endings are called <b>epistrophe</b>.</p>` +
        ex(`<p><b>Example text (written for these notes):</b> "They promised jobs, and there were none. They promised roads, and there were none. They promised they would listen. Did they?"</p><p><b>Model paragraph.</b> The speaker builds three sentences on a parallel frame beginning with the anaphoric clause "They promised". In the first two, a compound structure sets promise against result, an antithesis that is made exact by the repeated clause "and there were none". The third sentence breaks the pattern: it stops after the promise, so the listener expects the same ending. Instead the speaker asks a two-word rhetorical question, "Did they?", which hands the judgement to the audience. The effect is to make the listeners feel that they, not the speaker, have reached the conclusion that the leaders failed. <b>Techniques labelled: anaphora, parallelism, antithesis, rhetorical question.</b></p>`) +
        tip(`<p>Never write "short sentences create tension" as a general rule. Say what this short sentence, in this place, makes the reader notice.</p>`) +
        trap(`<p>A long sentence is not automatically complex. "I went to the market and I bought rice and I met my aunt and we talked" is long but only compound. Look for a subordinating conjunction or relative pronoun before you write "complex".</p>`) },

      { t: 'P1.1.9 Verbs: tense, aspect, voice and modality', b: ul([
        `<b>Tense</b> places an event in time: present ("walks") or past ("walked"). English shows future time with "will", "going to" or the present tense.`,
        `<b>Aspect</b> shows how the event is viewed: <b>progressive</b> (be + -ing: ongoing) or <b>perfect</b> (have + -ed: completed but relevant).`,
        `<b>Voice</b>: <b>active</b> (the subject does the action) or <b>passive</b> (the subject receives it; be + past participle).`,
        `<b>Modality</b> shows attitude to truth or duty. <b>Epistemic</b> modality = how likely ("might", "must be"). <b>Deontic</b> modality = obligation or permission ("must", "should", "may").`,
        `Modal verbs: can, could, may, might, shall, should, will, would, must. Modal adverbs: perhaps, certainly, possibly.`,
        `<b>Hedges</b> soften a claim ("sort of", "it seems"); <b>boosters</b> strengthen it ("clearly", "without doubt").`]) +
        `<h4>Tense choices and their effects</h4>` +
        tb([['Choice', 'Example', 'Effect'],
          ['Simple past', 'She opened the letter.', 'The normal tense of narrative; events are complete'],
          ['Simple present for facts', 'Water boils at 100 °C.', 'Timeless truth; authority'],
          ['Historic present', 'So I walk in and he looks at me...', 'Makes a past event vivid and immediate; common in spoken stories and sports commentary'],
          ['Present progressive', 'The ice is melting.', 'Happening now; urgency'],
          ['Present perfect', 'We have failed our children.', 'Past action with a result that still matters'],
          ['Future with "will"', 'We will rebuild.', 'Promise, certainty, determination']]) +
        `<h4>Active and passive</h4><p>Active: "The council closed the library." Passive: "The library was closed (by the council)." The passive moves the thing affected to the front and lets the writer leave out the <b>agent</b>. Writers use an agentless passive to hide responsibility ("Mistakes were made"), to sound objective (science reports), or because the agent is unknown or unimportant ("The bridge was built in 1890").</p>` +
        `<h4>The scale of modality</h4>` +
        fig(400, 110, A(30, 55, 385, 55, 'd') + D(60, 55, 'b') + D(140, 55, 'b') + D(215, 55, 'g') + D(295, 55, 'g') + D(365, 55, 'g') + T(60, 38, 'might', 'middle') + T(140, 38, 'could', 'middle') + T(215, 38, 'should', 'middle') + T(295, 38, 'will', 'middle') + T(365, 38, 'must', 'middle') + T(60, 76, 'weak', 'middle', 'sm') + T(365, 76, 'strong', 'middle', 'sm') + T(207, 98, 'low certainty or duty  →  high certainty or duty', 'middle', 'sm'), 'Modal verbs set how strongly a writer commits to a claim or an instruction.') +
        `<p>A text that says "this may help some people" sounds careful and honest. A text that says "this will change your life" sounds confident and persuasive. Advice leaflets often prefer mid-strength modals ("you should", "you could") because they guide without ordering. Legal texts prefer "shall" and "must".</p>` +
        ex(`<p><b>Example text (written for these notes), from a company statement:</b> "It is understood that some customers may have been affected. Steps are being taken to ensure this cannot happen again."</p><p><b>Analysis.</b> Both sentences use the passive voice without an agent ("It is understood", "Steps are being taken"), so no person or department is named as responsible. The epistemic modal "may" and the vague determiner "some" reduce the size of the problem. In contrast, the strong modal "cannot" in the final clause expresses certainty about the future. The pattern is weak modality for the fault and strong modality for the solution, which protects the company's image. <b>Techniques: agentless passive, hedging, modal contrast.</b></p>`) +
        tip(`<p>When you see a passive, ask "by whom?" If the text does not say, you have a point about what is being hidden or treated as unimportant.</p>`) +
        trap(`<p>"Was walking" is not passive. It is past progressive and active. The passive needs a form of "be" plus a <b>past participle</b>: "was walked", "is written", "has been sold".</p>`) },

      { t: 'P1.1.10 Pronouns, address and point of view', b: ul([
        `<b>First person</b> (I, we): personal, subjective, close. <b>Second person</b> (you): direct address, involves the reader. <b>Third person</b> (he, she, they, it): distant, objective.`,
        `<b>Inclusive "we"</b> includes the audience ("we all know"). <b>Exclusive "we"</b> means the writer's group only ("we at the company").`,
        `<b>Synthetic personalisation</b> (Norman Fairclough): addressing a mass audience as if each person were an individual "you".`,
        `<b>Terms of address</b> (sir, mate, darling, Dr Khan, first name) show power and closeness.`,
        `<b>Deixis</b>: words whose meaning depends on the situation: person (I, you), place (here, there), time (now, then, tomorrow).`,
        `"Us and them" pronoun patterns divide people into an in-group and an out-group.`]) +
        `<h4>What each person does</h4>` +
        tb([['Choice', 'Effect', 'Typical forms'],
          ['I', 'Honesty, experience, opinion; the reader meets a personality', 'Diary, blog, memoir, review, personal speech'],
          ['Inclusive we', 'Shared identity and shared duty; hard to disagree without leaving the group', 'Political speech, charity appeal, editorial'],
          ['You', 'The reader feels spoken to; advice and adverts feel personal', 'Advert, leaflet, advice column, travel guide'],
          ['Generic you', 'Means "anyone"; friendlier than "one"', 'Informal explanation: "You never forget your first job."'],
          ['They', 'Distance; may create an opponent', 'Argument, complaint, campaign'],
          ['One', 'Very formal and impersonal; can sound old-fashioned', 'Older texts, formal essays']]) +
        `<h4>Pronoun shifts</h4><p>Watch for the moment a writer changes pronoun. A charity letter may begin with "they" (people in need), move to "we" (the charity), and end with "you" (the reader who can give). The shift follows the purpose: describe the problem, show the solution, ask for action. A speech may move from "I" to "we" to turn a personal story into a shared cause.</p>` +
        `<h4>Deixis</h4><p>Deictic words point. "Put it over there now" cannot be understood without knowing who speaks, where and when. Spoken language is full of deixis because the speakers share a place and time. Written texts that use deixis ("Here at the centre...", "this week only") create a feeling of presence, as if the reader were standing beside the writer.</p>` +
        ex(`<p><b>Example text (written for these notes), from a campaign speech:</b> "They tell you the river cannot be cleaned. I grew up beside that river. We can clean it, and we will."</p><p><b>Model paragraph.</b> The speaker moves through three pronouns in three sentences. The third-person "They" is not identified, which creates a vague group of doubters set against the audience, addressed directly as "you". The shift to first-person singular in "I grew up beside that river" gives the speaker personal authority, and the demonstrative "that" is deictic, pointing to a place the local audience knows. Finally the inclusive "we" joins speaker and listeners, and the modal verbs move from ability ("can") to firm intention ("will"). The pronoun sequence therefore turns an opponent's claim into a shared promise. <b>Techniques: us-and-them structure, direct address, deixis, inclusive pronoun, modality.</b></p>`) +
        tip(`<p>Count the pronouns quickly while you annotate. If "you" appears twelve times and "I" once, the text is reader-centred. If "I" dominates, the text is about the writer's experience. This gives an instant point about tenor.</p>`) +
        trap(`<p>Do not say "the writer uses 'we' to include the reader" without checking. "We have decided to raise prices" is exclusive: the reader is not part of the decision.</p>`) },

      { t: 'P1.1.11 Phonology: sound patterns in written and spoken texts', b: ul([
        `<b>Phonology</b> is the study of the sound system. In written texts you comment on <b>sound patterning</b>; in spoken texts also on <b>prosody</b>.`,
        `<b>Alliteration</b>: repeated first consonant sounds. <b>Assonance</b>: repeated vowel sounds. <b>Consonance</b>: repeated consonant sounds inside or at the end of words.`,
        `<b>Sibilance</b>: repeated s, sh, z sounds. <b>Plosives</b>: p, b, t, d, k, g (sudden, hard). <b>Fricatives</b>: f, v, s, z, sh, th (continuous, hissing or soft).`,
        `<b>Onomatopoeia</b>: a word that sounds like its meaning (crash, murmur).`,
        `<b>Prosodic features</b>: stress, pitch, intonation, pace, volume, pause. They carry attitude in speech.`,
        `<b>Rhythm</b> and <b>rhyme</b> make slogans and speeches memorable.`]) +
        `<h4>Groups of consonant sounds</h4>` +
        tb([['Group', 'Sounds', 'Usual effect when repeated'],
          ['Plosive', '/p/ /b/ /t/ /d/ /k/ /g/', 'Hard, abrupt, energetic, sometimes aggressive'],
          ['Fricative', '/f/ /v/ /s/ /z/ /ʃ/ /θ/ /h/', 'Soft, hushed, or hissing and sinister'],
          ['Nasal', '/m/ /n/ /ŋ/', 'Humming, calm, sometimes mournful'],
          ['Liquid', '/l/ /r/', 'Flowing, smooth, gentle']]) +
        `<p>Sound effects support meaning; they do not create it alone. The /s/ sounds in "the sea slid softly up the sand" suggest the sound of water because the words are about water. The same sounds in "the snake slipped silently" suggest hissing. Always tie the sound to the sense.</p>` +
        `<h4>Sound in persuasive and media texts</h4><p>Headlines, slogans and brand names use alliteration, rhyme and rhythm because sound patterns are easy to remember. A slogan such as "Fresh, fast and fair" has alliteration and a three-beat rhythm. Speeches are written for the ear, so repeated sounds and balanced rhythms help listeners follow and remember.</p>` +
        `<h4>Prosody in speech</h4>` +
        tb([['Feature', 'What it is', 'What it can signal'],
          ['Stress', 'Extra force on a syllable or word', 'Contrast or importance: "I said <b>blue</b> paint"'],
          ['Intonation', 'The rise and fall of pitch', 'Rising: question or uncertainty. Falling: completion or certainty'],
          ['Pace', 'Speed of speech', 'Fast: excitement or nerves. Slow: seriousness or emphasis'],
          ['Volume', 'Loudness', 'Loud: anger, excitement. Quiet: secrecy, intimacy'],
          ['Pause', 'Silence', 'Thinking time, drama, a chance for another speaker']]) +
        ex(`<p><b>Example text (written for these notes), a headline:</b> "Bins, bags and broken promises: council cuts collections".</p><p><b>Analysis.</b> The headline uses plosive alliteration on /b/ in "Bins, bags and broken" and on /k/ in "council cuts collections". The hard, repeated sounds give the line a punchy, angry rhythm that matches its critical attitude. The tricolon begins with two concrete nouns and ends with an abstract noun phrase, "broken promises", so the sound pattern carries the reader from rubbish to blame. <b>Techniques: plosive alliteration, tricolon, shift from concrete to abstract.</b></p>`) +
        tip(`<p>Phonology usually deserves one short point in a written-text analysis, not a whole page. Use it where it is obvious: headlines, slogans, speeches, poetic description.</p>`) +
        trap(`<p>Alliteration is about <b>sounds</b>, not letters. "City cats" is not alliteration (/s/ and /k/). "Phone" and "fish" do alliterate (/f/).</p>`) },

      { t: 'P1.1.12 Pragmatics: implied meaning, politeness and power', b: ul([
        `<b>Pragmatics</b> is the study of meaning in context: what is <b>meant</b>, not only what is <b>said</b>.`,
        `<b>Implicature</b>: meaning the speaker implies. <b>Inference</b>: meaning the listener works out. <b>Presupposition</b>: something taken for granted.`,
        `<b>Grice's cooperative principle</b> has four maxims: <b>quantity</b> (say enough, not too much), <b>quality</b> (be truthful), <b>relation</b> (be relevant), <b>manner</b> (be clear).`,
        `Deliberately breaking a maxim is called <b>flouting</b>; it creates implicature, such as irony or humour.`,
        `<b>Politeness</b> (Brown and Levinson): <b>positive face</b> = the wish to be liked; <b>negative face</b> = the wish not to be imposed on. A <b>face-threatening act</b> (FTA) risks either.`,
        `<b>Speech acts</b> (Austin, Searle): utterances do things: promise, warn, request, apologise.`]) +
        `<h4>Grice's maxims with examples</h4>` +
        tb([['Maxim', 'Rule', 'Flouting example and what it implies'],
          ['Quantity', 'Give the right amount of information', '"How was the film?" "The seats were comfortable." → the film was poor'],
          ['Quality', 'Say what you believe is true', '"Lovely weather" in a storm → irony'],
          ['Relation', 'Be relevant', '"Is Amir a good cook?" "He is very kind." → no, he is not'],
          ['Manner', 'Be clear and orderly', 'A long, vague answer from an official → something is being avoided']]) +
        `<h4>Politeness strategies</h4>` +
        tb([['Strategy', 'How it works', 'Example (asking to borrow a pen)'],
          ['Bald on record', 'Direct, no softening', '"Give me a pen."'],
          ['Positive politeness', 'Shows liking and closeness', '"You are a star, lend me a pen?"'],
          ['Negative politeness', 'Shows respect; reduces the imposition', '"Sorry to bother you, could I possibly borrow a pen?"'],
          ['Off record', 'Only hints', '"Oh no, I have nothing to write with."']]) +
        `<p>The more power the hearer has, the greater the social distance and the bigger the request, the more politeness is used. Texts work in the same way. A fund-raising letter is making a large request of a stranger, so it uses both positive politeness (praise for the reader's kindness) and negative politeness ("if you are able").</p>` +
        `<h4>Presupposition</h4><p>"When did you stop wasting energy?" presupposes that you wasted energy. Adverts and political texts use presupposition to slip in claims without arguing for them: "Why do our customers keep coming back?" presupposes that they do.</p>` +
        ex(`<p><b>Example text (written for these notes), a note left in a shared kitchen:</b> "To whoever keeps 'forgetting' to wash their mugs: the sink is not a storage unit. Thanks so much for your cooperation!"</p><p><b>Model paragraph.</b> On the surface the note thanks its reader, but the pragmatic meaning is criticism. The inverted commas around "forgetting" flout the maxim of quality: the writer signals that they do not believe the forgetting is real, which implies laziness. The declarative "the sink is not a storage unit" states something obvious, flouting the maxim of quantity, and the implicature is a sarcastic rebuke. The closing formula of positive politeness, "Thanks so much", strengthened by an exclamation mark, is so warm that it reads as ironic. The writer performs politeness while committing a face-threatening act, which is typical of passive-aggressive notes between people of equal status who must go on sharing a space. <b>Techniques: implicature, flouting of maxims, ironic politeness, face-threatening act.</b></p>`) +
        tip(`<p>Use the phrase "the pragmatic meaning is..." or "the writer implies...". It shows the examiner that you are reading beneath the surface, which is what the higher levels describe.</p>`) +
        trap(`<p>Violating a maxim secretly (for example, lying) is different from flouting it openly. Flouting is meant to be noticed; that is how it creates a second meaning.</p>`) },

      { t: 'P1.1.13 Discourse: structure, cohesion and coherence', b: ul([
        `<b>Discourse</b> means a whole stretch of language, longer than a sentence, and how it is organised.`,
        `<b>Structure</b>: the order of parts, such as problem → solution, chronological, question → answer, general → particular, list, circular.`,
        `<b>Cohesion</b>: the visible links between sentences. <b>Coherence</b>: the text makes sense as a whole.`,
        `Cohesive devices: <b>reference</b> (anaphoric = back, cataphoric = forward), <b>substitution</b>, <b>ellipsis</b>, <b>conjunction</b> (discourse markers), <b>lexical cohesion</b> (repetition, synonyms, semantic fields).`,
        `<b>Discourse markers</b> signal direction: however, firstly, in addition, as a result, anyway, so.`,
        `Openings and endings matter: a <b>hook</b> starts; a <b>call to action</b>, a return to the opening, or a final image ends.`]) +
        `<h4>Common structures</h4>` +
        tb([['Structure', 'Where it is found', 'Effect'],
          ['Chronological', 'Narrative, diary, biography, news of events', 'Easy to follow; builds towards an outcome'],
          ['Problem → solution', 'Adverts, leaflets, charity appeals', 'Creates a need, then satisfies it'],
          ['Inverted pyramid', 'News reports', 'Most important facts first; detail later'],
          ['Thesis → points → counter-argument → conclusion', 'Argument, editorial', 'Reasoned and balanced, then decisive'],
          ['Question and answer', 'FAQ pages, leaflets, interviews', 'Predicts the reader\'s worries'],
          ['Circular', 'Feature articles, speeches, memoir', 'Ends where it began, with new meaning; feels complete'],
          ['Anecdote → general point', 'Blogs, columns, speeches', 'Personal story makes an abstract issue real']]) +
        fig(380, 150, P('M40 20 L340 20 L190 135 Z', 'g fill') + L(78, 50, 302, 50, 'd') + L(124, 85, 256, 85, 'd') + T(190, 40, 'Who? What? When? Where?', 'middle') + T(190, 72, 'Key details, quotes', 'middle') + T(190, 104, 'Background', 'middle', 'sm'), 'The inverted pyramid of a news report: the most important information comes first.') +
        `<h4>Cohesion in action</h4>` +
        tb([['Device', 'Example'],
          ['Anaphoric reference', '"<b>The mayor</b> arrived late. <b>She</b> apologised." (she → the mayor)'],
          ['Cataphoric reference', '"<b>It</b> was the worst decision of my life: <b>buying that car</b>."'],
          ['Substitution', '"I wanted a blue shirt but they only had red <b>ones</b>."'],
          ['Ellipsis', '"Some stayed; others did not [stay]."'],
          ['Conjunction', '"<b>However</b>, the results were poor."'],
          ['Lexical cohesion', '"The <b>storm</b>... the <b>gale</b>... the <b>wind</b>..."']]) +
        `<p>Cataphoric reference holds information back, so it creates curiosity. Lexical chains keep a topic in the reader's mind and can show a change of attitude: a text that first calls a building "the tower", then "the monster", then "our landmark" has moved from neutral to hostile to proud.</p>` +
        ex(`<p><b>Example outline (written for these notes).</b> An article opens: "At 5 a.m. Rukhsana is already kneading dough." The middle gives figures on small bakeries closing. The last line is: "Tomorrow at five the oven will be lit again, for now."</p><p><b>Analysis.</b> The structure moves from anecdote to general issue and back, a circular pattern. The opening in the present tense places the reader inside one person's routine before any statistics appear, so the figures that follow feel human. The ending returns to the same time of day, which gives a sense of completeness, but the final adverbial "for now" adds doubt and leaves the reader with the article's warning. <b>Techniques: anecdotal opening, circular structure, final qualifying phrase.</b></p>`) +
        tip(`<p>Write at least one paragraph on structure in every analysis. Many candidates write only about words, so structure is an easy way to stand out. Useful verbs: opens, shifts, builds, returns, withholds, concludes.</p>`) +
        trap(`<p>Do not retell the content in order and call it structure. Say <b>why</b> the parts are in that order and what the order does to the reader.</p>`) },

      { t: 'P1.1.14 Graphology and multimodal features', b: ul([
        `<b>Graphology</b> is the visual side of a text: layout, typeface, size, colour, images, headings, bullet points, white space, logos.`,
        `<b>Typography</b>: font choices. <b>Serif</b> fonts look traditional; <b>sans-serif</b> fonts look modern and clean. Bold, italics and capitals give emphasis.`,
        `<b>Multimodal</b> texts combine words with images, sound or layout to make meaning.`,
        `Headings, subheadings and bullet points help readers <b>scan</b> and find information.`,
        `<b>Orthography</b> (spelling and punctuation choices) can also carry meaning: "sooooo", "U OK?", "!!!".`,
        `In the exam, comment on graphology only where it is clearly visible in the printed text, and always link it to audience and purpose.`]) +
        `<h4>What to look for</h4>` +
        tb([['Feature', 'Possible effect'],
          ['Headline in large bold type', 'Catches attention; sums up the topic'],
          ['Subheadings', 'Break up content; let readers choose what to read'],
          ['Bullet points or numbered lists', 'Make steps or facts quick to take in; suit readers in a hurry'],
          ['Pull quote (a quotation set large)', 'Advertises the most striking idea'],
          ['Short paragraphs', 'Look easy to read; common online and in popular newspapers'],
          ['Capital letters for a word', 'Imitate a raised voice or strong stress'],
          ['Italics', 'Stress, titles, a thought or a foreign word'],
          ['Brackets and dashes', 'An aside; a chatty, speech-like voice'],
          ['Ellipsis (...)', 'A pause, hesitation or something left unsaid'],
          ['Logo, contact details, web address', 'Identify the organisation; invite action']]) +
        fig(380, 200, R(60, 10, 260, 180, 'd') + R(72, 20, 236, 26, 'g fill') + T(190, 38, 'HEADLINE', 'middle', 'g') + T(326, 38, '①', 'start', 'sm') + L(72, 58, 220, 58, '') + T(326, 62, '②', 'start', 'sm') + R(72, 70, 90, 60, 'b fillb') + T(117, 104, 'image', 'middle', 'b') + T(54, 104, '③', 'end', 'sm') + L(172, 76, 308, 76, 'd') + L(172, 88, 308, 88, 'd') + L(172, 100, 308, 100, 'd') + L(172, 112, 290, 112, 'd') + L(172, 124, 308, 124, 'd') + T(326, 104, '④', 'start', 'sm') + R(72, 140, 236, 22, '') + T(190, 155, '“pull quote”', 'middle') + T(326, 155, '⑤', 'start', 'sm') + L(72, 174, 180, 174, 'd') + T(54, 178, '⑥', 'end', 'sm'), 'A typical article layout: ① headline ② strapline ③ image ④ body text in columns ⑤ pull quote ⑥ byline or contact line.') +
        `<h4>Punctuation as a clue to voice</h4><p>Punctuation shows how a writer wants a text to sound. Frequent dashes and brackets suggest a conversational voice with asides. Semi-colons and colons suggest planned, balanced thought. Exclamation marks suggest enthusiasm or informality, and several together suggest a young or very informal writer. A single-sentence paragraph gives weight to one idea.</p>` +
        ex(`<p><b>Example text (written for these notes), a leaflet panel:</b> a bold heading "Three steps to a safer home", then a numbered list: "1 Test your smoke alarm weekly. 2 Plan your way out. 3 Close doors at night."</p><p><b>Analysis.</b> The numeral "Three" in the heading promises a short task, which reassures a busy householder. The numbered list separates each instruction visually, so each can be read and remembered alone. Each item begins with an imperative verb ("Test", "Plan", "Close"), and the parallel grammar matches the parallel layout. The graphology and the grammar work together to serve the purpose of instructing quickly. <b>Techniques: numbered list, heading, parallel imperatives.</b></p>`) +
        tip(`<p>Link graphology to language whenever you can. "The bullet points each start with an imperative" is better than "there are bullet points".</p>`) +
        trap(`<p>Do not guess at colours, pictures or fonts that the exam paper does not show. Exam texts are usually reprinted plainly. Comment on what you can see: headings, paragraphing, lists, punctuation and capitals.</p>`) },

      { t: 'P1.1.15 Rhetorical devices and persuasion', b: ul([
        `<b>Rhetoric</b> is the art of persuasion. Aristotle named three appeals: <b>ethos</b> (trust in the speaker), <b>pathos</b> (emotion), <b>logos</b> (reason and evidence).`,
        `Key devices: <b>rhetorical question</b>, <b>tricolon</b>, <b>anaphora</b>, <b>antithesis</b>, <b>direct address</b>, <b>hyperbole</b>, <b>emotive language</b>, <b>anecdote</b>, <b>statistics</b>, <b>expert opinion</b>.`,
        `A <b>counter-argument</b> stated and then answered makes the writer seem fair and strengthens the case.`,
        `<b>Imperatives</b> and a final <b>call to action</b> tell the audience what to do next.`,
        `<b>Repetition</b> of key words makes a message stick, especially in speech.`,
        `Good analysis names the device, the appeal it serves, and the effect on this audience.`]) +
        fig(380, 200, P('M190 20 L340 170 L40 170 Z', 'g') + T(190, 14, 'ETHOS', 'middle', 'g') + T(190, 80, 'trust', 'middle', 'sm') + T(40, 188, 'PATHOS', 'middle', 'g') + T(340, 188, 'LOGOS', 'middle', 'g') + T(100, 160, 'feel', 'middle', 'sm') + T(280, 160, 'reason', 'middle', 'sm') + T(190, 130, 'persuasion', 'middle'), 'The rhetorical triangle. Strong persuasive texts use all three appeals.') +
        `<h4>The three appeals</h4>` +
        tb([['Appeal', 'How it is created', 'Example'],
          ['Ethos', 'Experience, qualifications, fairness, shared values, modesty', '"In twenty years as a nurse, I have seen..."'],
          ['Pathos', 'Emotive lexis, anecdote, vivid imagery, children and family, fear and hope', '"A child should not go to school hungry."'],
          ['Logos', 'Facts, figures, examples, cause-and-effect reasoning, comparisons', '"Three in ten households have no savings."']]) +
        `<h4>Device list</h4>` +
        tb([['Device', 'Example', 'Effect'],
          ['Rhetorical question', 'Who would choose this for their own family?', 'Forces the audience to supply the answer the speaker wants'],
          ['Tricolon', 'Cleaner, safer, fairer', 'Feels complete and rhythmic; easy to remember'],
          ['Anaphora', 'We can... We can... We can...', 'Builds force; unites the audience'],
          ['Antithesis', 'Not charity but justice', 'Sharpens a choice; makes one side look clearly better'],
          ['Hypophora', 'What will this cost? Less than a cup of tea.', 'Raises the reader\'s doubt and removes it'],
          ['Anecdote', 'Last week I met a farmer who...', 'Makes the issue human and believable'],
          ['Concession', 'It is true that... but...', 'Shows fairness; weakens the opposing view'],
          ['Climax', 'It costs time, it costs money, it costs lives.', 'Ideas rise in importance; ends on the strongest']]) +
        ex(`<p><b>Example text (written for these notes), from a school assembly speech:</b> "I am not here as a head teacher today. I am here as someone who failed three exams at sixteen. Did that end my story? It did not. It began it."</p><p><b>Model paragraph.</b> The speaker creates ethos in an unusual way, by setting aside her title ("not here as a head teacher") and admitting failure. The antithesis between the two parallel declaratives replaces authority with shared experience, which lowers the distance between speaker and pupils. The rhetorical question "Did that end my story?" is answered at once, a use of hypophora, and the two short declaratives that follow turn on the antonyms "end" and "began". The metaphor of life as a "story" suggests that the pupils are still writing theirs. The effect on a teenage audience is likely to be reassurance and attention, because a person in power has spoken to them as an equal. <b>Techniques: antithesis, parallelism, hypophora, antonyms, metaphor, ethos through personal anecdote.</b></p>`) +
        tip(`<p>Remember the appeals with <b>E-P-L: Expert, Passion, Logic</b>. When you plan your own persuasive writing in Paper 2, check that all three are present.</p>`) +
        trap(`<p>"The rhetorical question makes the reader think" is too general to earn credit. Say what the reader is led to think, and why that helps the writer's purpose.</p>`) }
    ] }
  ]);
})();
