/* EduVerse — Cambridge International AS & A Level English Language 9093 detailed notes, part 6. Original EduVerse notes. */
(function () {
  var N = window.EVN, f = N.f, ex = N.ex, tip = N.tip, trap = N.trap, fig = N.fig, L = N.L, P = N.P, C = N.C, T = N.T, A = N.A, D = N.D, R = N.R, AX = N.AX, plot = N.plot;
  var ul = function (a) { return '<ul><li>' + a.join('</li><li>') + '</li></ul>'; };
  var tb = function (rows) { return '<table>' + rows.map(function (r, i) { return '<tr>' + r.map(function (c) { return (i ? '<td>' : '<th>') + c + (i ? '</td>' : '</th>'); }).join('') + '</tr>'; }).join('') + '</table>'; };
  var bx = function (x, y, w, h, s, c, s2) { return R(x, y, w, h, c || '') + T(x + w / 2, y + h / 2 + (s2 ? -2 : 4), s, 'middle') + (s2 ? T(x + w / 2, y + h / 2 + 12, s2, 'middle', 'sm') : ''); };
  N.part('alevel/eng9093', 6, [
    { g: 'A2 · Paper 3', n: 'Child language acquisition: stages and features', s: [
      { t: 'P3.5.1 The child language acquisition question', b: ul([
        `Paper 3 Section B gives a <b>transcript</b> of speech involving one or more <b>children aged 0–8</b>, often with a parent, carer, teacher or other children.`,
        `The task: analyse how the child and the other speakers <b>use language</b>, with reference to <b>specific details</b> from the transcript and to <b>ideas and examples from your wider study</b>.`,
        `Marks (25): <b>AO1</b> 5 (understanding of the text), <b>AO4</b> 15 (concepts, theories, research), <b>AO5</b> 5 (analysis of the data).`,
        `AO4 is the largest part, so <b>theory must be applied</b> throughout, not added in a final paragraph.`,
        `A short introduction above the transcript gives the <b>context</b>: ages, relationship, setting, activity. Use it.`,
        `A <b>key</b> explains the transcription symbols. Phonemic symbols may be used for a child's pronunciation.`]) +
        `<h4>What a strong answer contains</h4>` +
        fig(410, 150, bx(8, 15, 120, 46, 'Transcript detail', 'g', 'quote + label') + bx(145, 15, 120, 46, 'Stage / feature', '', 'what it shows') + bx(282, 15, 120, 46, 'Theory', 'b', 'who explains it') + A(128, 38, 145, 38, 'd') + A(265, 38, 282, 38, 'd') + A(342, 61, 342, 90, 'd') + bx(282, 90, 120, 46, 'Evaluate', 'g', 'does it fit?') + T(140, 108, 'Repeat for child and for adult,', 'middle', 'sm') + T(140, 124, 'across several frameworks.', 'middle', 'sm'), 'The chain for every paragraph of a child language answer.') +
        `<p>The examiner wants to see that you can look at real child speech and say: what the child can do, what stage this suggests, how the adult is helping (or not), and which theories best explain what is happening. The best answers also notice what does <b>not</b> fit a theory or a textbook stage.</p>` +
        `<h4>A framework for analysis</h4>` +
        tb([['Area', 'Questions about the child', 'Questions about the adult or other speaker'],
          ['Phonology', 'Which sounds are simplified? Which processes?', 'Any exaggerated intonation, repetition, slower pace?'],
          ['Lexis and semantics', 'Size and kind of vocabulary? Over- or underextension?', 'Simple, concrete lexis? Naming? Expansion of vocabulary?'],
          ['Grammar', 'Utterance length? Morphemes present or missing? Virtuous errors? Questions and negatives?', 'Short sentences? Questions? Recasts and expansions?'],
          ['Pragmatics and discourse', 'Turn-taking? Functions of speech? Politeness? Topic control?', 'Who leads? Scaffolding? Praise? Correction?'],
          ['Context', 'Age, activity, setting, relationship', 'Role: parent, teacher, sibling']]) +
        ex(`<p>The introduction reads: "Leila is 2 years 3 months old. She is at home looking at a picture book with her grandfather." What can you predict before reading?</p><p>At 2;3 a child is likely to be in the <b>two-word or early telegraphic stage</b>: content words present, function words and inflections often missing; some consonant simplification; possible overextension. Book reading is a classic <b>format</b> (Bruner) with a routine of pointing, asking "what's that?", labelling and feedback. The adult is likely to use child-directed speech. <b>Prediction gives you a checklist; then test it against the transcript and note any surprises.</b></p>`) +
        tip(`<p>Write ages in the conventional form <b>years;months</b>, for example 2;3. It is quick and shows familiarity with the subject.</p>`) +
        trap(`<p>Do not write only about the child. The adult's language is half the data, and it is where interactionist theory (Bruner, Vygotsky, child-directed speech) is applied.</p>`) },

      { t: 'P3.5.2 Transcription conventions and describing sounds', b: ul([
        `Transcripts show speech as it was said: <b>no capital letters or full stops</b>; the unit is the <b>utterance</b>.`,
        `Common symbols: <b>(.)</b> micropause; <b>(2)</b> pause of 2 seconds; <b>//</b> or <b>[ ]</b> overlap; <b>underlining</b> stress; <b>UPPER CASE</b> loudness; <b>↗ ↘</b> rising / falling intonation; <b>[italics]</b> non-verbal actions; <b>/ /</b> phonemic transcription.`,
        `<b>Phoneme</b>: the smallest unit of sound that changes meaning. English has about 44 (24 consonants, 20 vowels in standard southern British English).`,
        `Consonants are described by <b>voice</b> (voiced or voiceless), <b>place</b> (where in the mouth) and <b>manner</b> (how the air is released).`,
        `You need to <b>recognise</b> phonemic symbols and describe what a child has done; you do not need to transcribe.`,
        `Always check the key printed with the transcript.`]) +
        `<h4>Consonant sounds by manner</h4>` +
        tb([['Manner', 'How it is made', 'Sounds (voiceless / voiced)', 'Acquired'],
          ['Plosive (stop)', 'Air blocked then released', '/p/ /b/, /t/ /d/, /k/ /g/', 'Early'],
          ['Nasal', 'Air through the nose', '/m/ /n/ /ŋ/ (as in "sing")', 'Early'],
          ['Fricative', 'Air forced through a narrow gap', '/f/ /v/, /s/ /z/, /ʃ/ ("ship") /ʒ/ ("measure"), /θ/ ("thin") /ð/ ("this"), /h/', 'Later'],
          ['Affricate', 'Stop followed by fricative', '/tʃ/ ("chip") /dʒ/ ("jam")', 'Later'],
          ['Approximant', 'Articulators approach without friction', '/w/ /j/ ("yes") early; /l/ /r/ later', 'Mixed']]) +
        `<h4>Consonants by place</h4>` +
        tb([['Place', 'Where', 'Sounds'],
          ['Bilabial', 'Both lips', '/p/ /b/ /m/ /w/'],
          ['Labiodental', 'Lip and teeth', '/f/ /v/'],
          ['Dental', 'Tongue and teeth', '/θ/ /ð/'],
          ['Alveolar', 'Tongue on ridge behind teeth', '/t/ /d/ /n/ /s/ /z/ /l/'],
          ['Post-alveolar / palatal', 'Further back on the roof', '/ʃ/ /ʒ/ /tʃ/ /dʒ/ /r/ /j/'],
          ['Velar', 'Back of tongue on soft palate', '/k/ /g/ /ŋ/'],
          ['Glottal', 'In the throat', '/h/']]) +
        `<p>Children tend to master sounds made at the <b>front</b> of the mouth, and <b>plosives and nasals</b>, before fricatives, affricates and sounds made further back. This is why first words in many languages are like "mama", "baba", "dada".</p>` +
        `<h4>Reading a transcribed line</h4>` +
        tb([['Line in transcript', 'How to read it'],
          ['Child: wan (.) wan dat ↗', '"Want (short pause) want that", with rising intonation: a request. Final /t/ deleted from "want"; /ð/ replaced by /d/ in "that".'],
          ['Mother: you want THAT one (1) the red one ↗', 'Louder stress on "that"; a one-second pause leaving space for the child; rising intonation checks meaning.'],
          ['Child: /wɛd/ [nods]', 'Child says "red" with /w/ for /r/ (gliding) and nods.']]) +
        ex(`<p>A transcript shows a child (2;0) saying /gɒgi/ for "doggy" and /tæt/ for "cat". Describe what has happened.</p><p>In /gɒgi/ the first consonant /d/ has become /g/ to match the later /g/: this is <b>assimilation</b> (consonant harmony). In /tæt/ the velar /k/ has been replaced by the alveolar /t/, a sound made further forward: this is <b>substitution</b>, specifically <b>fronting</b>. In both cases the child keeps the syllable structure but simplifies the articulation. <b>Name the process, give the sounds, say what was simplified.</b></p>`) +
        tip(`<p>Learn about eight phonemic symbols that often appear in child data: /θ/, /ð/, /ʃ/, /tʃ/, /dʒ/, /ŋ/, /j/ and the vowel /ə/ (schwa, as in the first sound of "about").</p>`) +
        trap(`<p>Do not treat pauses in a child's speech as "hesitation" in the adult sense without thought. A long pause may be processing time, a word search, attention to a toy, or the end of the child's interest.</p>`) },

      { t: 'P3.5.3 The stages of acquisition', b: ul([
        `<b>Pre-verbal</b> (0–12 months): crying → <b>cooing</b> (about 6–8 weeks) → <b>babbling</b> (about 6 months) → <b>proto-words</b> (about 9–12 months).`,
        `<b>Holophrastic</b> or one-word stage (about 12–18 months): single words stand for whole messages.`,
        `<b>Two-word</b> stage (about 18–24 months): simple combinations with consistent word order.`,
        `<b>Telegraphic</b> stage (about 24–36 months): three or more words; content words kept, function words and inflections often missing.`,
        `<b>Post-telegraphic</b> stage (about 36 months onwards): function words, inflections, complex sentences, questions and negatives in adult form.`,
        `Ages are <b>averages</b>. Children vary widely in speed, but the <b>order</b> of stages is very consistent.`]) +
        fig(420, 150, A(15, 75, 410, 75, 'd') + L(30, 67, 30, 83, '') + L(150, 67, 150, 83, '') + L(210, 67, 210, 83, '') + L(270, 67, 270, 83, '') + L(390, 67, 390, 83, '') + T(30, 100, '0', 'middle', 'sm') + T(150, 100, '12', 'middle', 'sm') + T(210, 100, '18', 'middle', 'sm') + T(270, 100, '24', 'middle', 'sm') + T(390, 100, '36 months', 'end', 'sm') + T(90, 56, 'Pre-verbal', 'middle') + T(90, 38, 'cry, coo, babble', 'middle', 'sm') + T(180, 56, '1 word', 'middle', 'g') + T(240, 56, '2 words', 'middle', 'g') + T(330, 56, 'Telegraphic', 'middle', 'g') + T(330, 38, '3+ words', 'middle', 'sm') + T(210, 128, 'After 36 months: post-telegraphic stage', 'middle', 'sm'), 'Approximate ages for the stages of early language development.') +
        `<h4>The pre-verbal period in detail</h4>` +
        tb([['Stage', 'Age (approx.)', 'Features'],
          ['Vegetative sounds / crying', '0–2 months', 'Reflexive noises; different cries for hunger, pain, discomfort'],
          ['Cooing', '2–5 months', 'Vowel-like sounds; some velar sounds ("goo", "coo"); vocal play'],
          ['Babbling', '6–12 months', '<b>Reduplicated</b> babbling repeats a syllable ("bababa"); <b>variegated</b> babbling varies it ("badaga")'],
          ['Phonemic expansion then contraction', 'around 9–10 months', 'The range of sounds first widens, then narrows to the sounds of the home language'],
          ['Proto-words', '9–12 months', 'Consistent sound for a meaning, not an adult word ("mmm" for "more")']]) +
        `<p>Even before words, babies are learning conversation. Carers treat smiles, burps and coos as "turns" and reply to them. Games such as peekaboo teach the pattern of turn and response. Babies also understand far more than they can say: <b>comprehension comes before production</b>.</p>` +
        `<h4>From one word to many</h4>` +
        tb([['Stage', 'Example', 'What it shows'],
          ['Holophrastic', '"juice" (meaning "I want juice" or "I spilled my juice")', 'One word plus intonation and gesture carries a whole message; adults interpret from context'],
          ['Two-word', '"daddy gone", "more milk", "my teddy"', 'Meaning relations (agent + action, action + object, possessor + possession); correct word order'],
          ['Telegraphic', '"me want that one", "daddy go work now"', 'Subject–verb–object order; determiners, auxiliaries, prepositions and inflections often absent'],
          ['Post-telegraphic', '"I didn\'t want it because it was too hot"', 'Auxiliaries, tense, conjunctions and subordinate clauses in place']]) +
        `<p>Around 18 months many children show a <b>vocabulary spurt</b>: after a slow start of perhaps 50 words, new words are added very quickly, sometimes several a day. Common estimates are about 200–300 words by age 2 and about 2,000 or more by age 5, with comprehension always ahead.</p>` +
        ex(`<p>A child aged 1;8 says, in one recording: "bye-bye car", "mummy shoe", "more", "no bed". Identify the stage and comment.</p><p>Three of the four utterances are two-word combinations, so the child is in the <b>two-word stage</b>, which is typical for 20 months. "Bye-bye car" combines a social word with a noun; "mummy shoe" is ambiguous (possession: "mummy's shoe", or agent + object: "mummy is putting on my shoe"), which shows how adults rely on context; "no bed" is an early negative with "no" placed at the start (Bellugi's first stage). The single word "more" shows that holophrases continue alongside combinations. <b>Stages overlap: a child does not leave one on a fixed day.</b></p>`) +
        tip(`<p>Compare the age given in the introduction with the stage the data suggests. If the child is ahead of or behind the average, say so, and add that individual variation is normal.</p>`) +
        trap(`<p>Do not say a 3-year-old "should" be doing something. Stage ages are rough guides. Use "typically", "often" and "around".</p>`) },

      { t: 'P3.5.4 Phonological development', b: ul([
        `Children simplify adult words in <b>regular, rule-governed</b> ways.`,
        `<b>Deletion</b>: a sound is left out, often the final consonant ("ca" for cat) or an unstressed syllable ("nana" for banana).`,
        `<b>Substitution</b>: a harder sound is replaced by an easier one ("wabbit", "tat" for cat, "dat" for that).`,
        `<b>Consonant cluster reduction</b>: "poon" for spoon, "tee" for tree.`,
        `<b>Assimilation</b>: one sound becomes like another in the word ("gog" for dog). <b>Reduplication</b>: a syllable is repeated ("wawa" for water). <b>Addition</b>: an extra vowel ("doggy", "horsey").`,
        `Perception is ahead of production: the <b>"fis" phenomenon</b> (Berko and Brown, 1960).`]) +
        `<h4>Simplification processes</h4>` +
        tb([['Process', 'Sub-type', 'Example', 'Explanation'],
          ['Deletion', 'Final consonant', '"do" for dog', 'Open syllables (consonant + vowel) are easiest'],
          ['Deletion', 'Unstressed syllable', '"tato" for potato', 'Weak syllables are hard to hear and produce'],
          ['Substitution', 'Stopping', '"tee" for see; "dat" for that', 'A fricative becomes a plosive'],
          ['Substitution', 'Fronting', '"tar" for car; "dough" for go', 'A velar becomes an alveolar'],
          ['Substitution', 'Gliding', '"wed" for red; "yeg" for leg', '/r/ or /l/ becomes /w/ or /j/'],
          ['Cluster reduction', '', '"nake" for snake; "bue" for blue', 'One consonant of a group is dropped'],
          ['Assimilation', 'Consonant harmony', '"lellow" for yellow', 'Consonants in a word are made alike'],
          ['Reduplication', '', '"baba" for bottle', 'Repeating a syllable is easier than making two different ones'],
          ['Addition', '', '"dolly", "birdie"', 'Adding a vowel creates the favoured consonant–vowel pattern'],
          ['Voicing change', '', '"big" for pig', 'Voiceless sounds become voiced before vowels']]) +
        `<h4>Order of acquisition</h4><p>Vowels are generally mastered before consonants. Among consonants, plosives and nasals (/p b m t d n/) come first, usually by about 2;6. Fricatives such as /f s/ follow. The latest sounds, often not secure until age 6 or later, include /θ/, /ð/, /r/ and clusters such as /str/. Sounds are usually correct at the beginning of words before they are correct at the end. Researchers such as Pamela Grunwell have published approximate sequences; you need the general pattern, not exact months.</p>` +
        `<h4>The "fis" phenomenon</h4><p>Jean Berko and Roger Brown (1960) described a child who called his toy fish a "fis". When an adult copied him and asked "Is this your fis?", the child rejected the adult's version; he accepted only "fish". The child could <b>hear</b> the difference between /s/ and /ʃ/ although he could not yet <b>produce</b> it. Two conclusions follow. First, comprehension is ahead of production. Second, children's simplified forms are caused by limits of articulation, not by a faulty idea of the word. This is also a reason why using "baby talk" pronunciation back to a child is not necessary.</p>` +
        ex(`<p>A child aged 2;6 is recorded saying: "I dot a boo tar" (I've got a blue car), "nana all don" (banana all gone), "wook" (look). Analyse.</p><p><b>Model paragraph.</b> The child's pronunciation shows several systematic simplifications that are typical for 2;6. In "dot" for "got" and "tar" for "car", the velar plosives /g/ and /k/ are replaced by the alveolar plosives /d/ and /t/, a process of fronting. "Boo" for "blue" reduces the consonant cluster /bl/ to its first member. "Nana" deletes the unstressed first syllable of "banana", leaving a reduplicated form, and "don" for "gone" again shows fronting. Finally, "wook" replaces the liquid /l/ with the glide /w/. All the substituted sounds are earlier-acquired consonants made at the front of the mouth, which supports the view that phonological development follows a predictable order shaped by ease of articulation. The errors are consistent, which suggests the child is applying rules and not mispronouncing at random. <b>Techniques: phonemic notation, process named, pattern identified, link to order of acquisition.</b></p>`) +
        tip(`<p>Use the phrase "systematic simplification" for child pronunciations. It is accurate and avoids words such as "wrong" or "mistake", which suggest a deficit.</p>`) +
        trap(`<p>Check the spelling in the transcript carefully before claiming a phonological feature. If the child's word is spelled in the normal way, assume it was pronounced in the adult way unless the key says otherwise.</p>`) },

      { t: 'P3.5.5 Lexical and semantic development', b: ul([
        `First words appear at about 12 months. <b>Katherine Nelson (1973)</b> studied the first 50 words of 18 children: about <b>60% were nouns</b> (naming things), then action words, modifiers, and personal/social words.`,
        `<b>Overextension</b>: a word is used too widely ("dog" for all four-legged animals). <b>Underextension</b>: too narrowly ("shoe" only for the child's own shoes).`,
        `<b>Leslie Rescorla (1980)</b>: overextensions are <b>categorical</b> (same category: "apple" for all fruit), <b>analogical</b> (similar look or function: "ball" for the moon), or <b>predicate/relational</b> ("doll" for the empty cot where the doll usually is).`,
        `<b>Jean Aitchison</b>: three stages of learning word meaning: <b>labelling</b> → <b>packaging</b> → <b>network-building</b>.`,
        `Children learn <b>hypernyms and hyponyms</b> gradually: first a basic-level word (dog), later the wider (animal) and narrower (spaniel).`,
        `<b>Comprehension</b> vocabulary is always larger than <b>production</b> vocabulary.`]) +
        `<h4>Nelson's categories of first words</h4>` +
        tb([['Category', 'Share (approx.)', 'Examples'],
          ['Naming (nouns)', 'about 60%', 'mummy, ball, juice, dog, car'],
          ['Actions / events', 'the next largest', 'up, go, look, give, more'],
          ['Modifying (describing)', 'smaller', 'hot, dirty, mine, nice, big'],
          ['Personal / social', 'smallest (about 8%)', 'no, yes, hi, bye-bye, please']]) +
        `<p>First words are about the child's own world: people, food, toys, animals, body parts, routines. They tend to be things the child can act on or that move and change. Notice that function words ("the", "of") are absent.</p>` +
        `<h4>Aitchison's three processes</h4>` +
        fig(410, 100, bx(6, 22, 118, 50, 'Labelling', 'g', 'word ↔ object') + A(124, 47, 146, 47, 'd') + bx(146, 22, 118, 50, 'Packaging', '', 'find the limits') + A(264, 47, 286, 47, 'd') + bx(286, 22, 118, 50, 'Network-building', 'b', 'link words'), 'Aitchison: learning what words mean in three overlapping steps.') +
        tb([['Process', 'What the child does', 'Evidence'],
          ['Labelling', 'Links a sound pattern to an object', 'Says "ball" when shown a ball'],
          ['Packaging', 'Works out what the label does and does not cover', 'Over- and underextension occur here, then reduce'],
          ['Network-building', 'Connects words: opposites, synonyms, categories', 'Understands that a dog is an animal; uses "big" and "little" as a pair']]) +
        `<h4>Why children overextend</h4><p>Overextension is common between about 1;0 and 2;6. Often the child knows the things are different but lacks the word, so uses the nearest one: a communication strategy, not a confusion. It is evidence that the child is <b>actively forming categories</b> on the basis of shape, movement, sound or function. Adults usually respond by supplying the right word, which is how packaging improves.</p>` +
        ex(`<p>Transcript extract (written for these notes). Child (1;10) at the park with her father.</p>` +
        tb([['Speaker', 'Utterance'],
          ['Child', '[points at a horse] big doggy'],
          ['Father', 'it IS big (.) that\'s a horse (.) a horse says neigh'],
          ['Child', 'horsey (1) doggy [points at a small dog]'],
          ['Father', 'yes (.) that one\'s a doggy (.) clever girl']]) +
        `<p><b>Model paragraph.</b> The child overextends "doggy" to a horse. In Rescorla's terms this is a categorical overextension, since both referents are four-legged animals, and it shows that she has a working category based on shared features. Her modifier "big" suggests she has noticed a difference from familiar dogs, so the overextension may be a strategy for a lexical gap and not a failure to see the difference. In Aitchison's model she is at the packaging stage, testing the boundaries of a label. The father does not say "no"; he first accepts her meaning by echoing "big" with stress on "IS", then supplies the new label twice and adds a characteristic sound, giving her information to separate the categories. She immediately repeats "horsey", with an added vowel, and then applies "doggy" correctly, which he confirms with praise. The exchange supports interactionist accounts in which meaning is refined through adult feedback, and the father's positive reinforcement could also be cited for a behaviourist view. <b>Techniques: classify the overextension, apply Aitchison, analyse the adult's recast, connect to two theories.</b></p>`) +
        tip(`<p>When you see an overextension, always say which type it is and what feature (shape, size, category, function) the child seems to be using.</p>`) +
        trap(`<p>Overextension concerns <b>meaning</b>. Overgeneralisation concerns <b>grammar</b> ("goed", "mouses"). Do not mix the two terms.</p>`) },

      { t: 'P3.5.6 Grammatical development: morphology and syntax', b: ul([
        `<b>Mean length of utterance (MLU)</b>, counted in morphemes, is a better measure of grammatical development than age (Roger Brown).`,
        `<b>Roger Brown (1973)</b> found that children acquire grammatical morphemes in a similar <b>order</b>: <i>-ing</i>, <i>in/on</i>, plural <i>-s</i>, irregular past, possessive <i>'s</i>, copula, articles, regular past <i>-ed</i>, third-person <i>-s</i>, auxiliaries.`,
        `<b>Overgeneralisation</b> (a <b>virtuous error</b>): applying a regular rule to an irregular word ("runned", "mouses", "goodest").`,
        `<b>Jean Berko's "wug" test (1958)</b>: children add correct endings to invented words, proving they use <b>rules</b>, not only imitation.`,
        `Learning of irregular forms is often <b>U-shaped</b>: correct ("went") → overgeneralised ("goed") → correct again.`,
        `Telegraphic speech keeps <b>content words</b> in the right order and omits <b>function words</b>.`]) +
        `<h4>Brown's order of morphemes (simplified)</h4>` +
        tb([['Order', 'Morpheme', 'Example'],
          ['1', 'Present progressive -ing', 'mummy sleeping'],
          ['2–3', 'Prepositions in, on', 'in box, on chair'],
          ['4', 'Regular plural -s', 'two cats'],
          ['5', 'Irregular past', 'went, fell, broke'],
          ['6', 'Possessive \'s', 'daddy\'s hat'],
          ['7', 'Uncontractible copula (be as main verb)', 'there it is'],
          ['8', 'Articles a, the', 'the dog'],
          ['9', 'Regular past -ed', 'jumped'],
          ['10', 'Third person singular -s', 'she runs'],
          ['11–14', 'Irregular third person, auxiliary be, contracted forms', 'he has; she is going; I\'m, he\'s']]) +
        `<p>The order is not explained by how often parents use each morpheme. It seems to reflect how easy each is to hear and how complex its meaning is. "-ing" is a clear syllable with one meaning; third-person "-s" is a single sound that carries person, number and tense together.</p>` +
        `<h4>The wug test</h4><p>Berko showed children aged about 4 to 7 a drawing of an invented creature and said, "This is a wug." Then she showed two and said, "Now there are two..." Most children answered "wugs". They could not have heard this word before, so they cannot have imitated it. They had extracted the plural rule and applied it. Similar results were found for past tenses of invented verbs. This is key evidence against a purely behaviourist account and in favour of rule-learning.</p>` +
        `<h4>U-shaped development</h4>` +
        fig(400, 180, AX(45, 150, 30, 385, 15, 165, 'time', 'correct use') + plot(function (x) { return 0.45 + 0.3 * Math.cos(x); }, 0, 6.28, 45, 150, 50, 120, 'g') + D(45, 60, 'g') + D(202, 132, 'g') + D(359, 60, 'g') + T(58, 50, '“went”', 'start') + T(202, 118, '“goed”', 'middle') + T(356, 50, '“went”', 'end') + T(55, 115, 'memorised', 'start', 'sm') + T(202, 100, 'rule over-applied', 'middle', 'sm') + T(356, 115, 'relearned', 'end', 'sm'), 'U-shaped learning of an irregular past tense: early correct forms are memorised, then the rule is over-applied, then exceptions are relearned.') +
        `<p>The dip looks like going backwards but is really progress. "Goed" shows that the child has discovered the <i>-ed</i> rule. This pattern is often linked with Alan Cruttenden's description of three stages in learning inflections.</p>` +
        `<h4>Building sentences</h4>` +
        tb([['Development', 'Example'],
          ['Two-word meaning relations', 'agent + action ("daddy kick"); action + object ("kick ball"); possessor + thing ("mummy bag"); thing + location ("teddy bed")'],
          ['Telegraphic S V O', '"daddy kick ball"'],
          ['Adding function words', '"daddy is kicking the ball"'],
          ['Coordination', '"I falled and I hurted my knee"'],
          ['Subordination', '"I cried because it hurted"; "the one what I like"']]) +
        ex(`<p>A child aged 3;2 says: "I drawed two mans and they was running. Daddy's car is more bigger." Analyse the grammar.</p><p><b>Model paragraph.</b> The child is in the post-telegraphic stage: her utterances have subjects, auxiliaries, a coordinating conjunction and determiners. Her errors are overgeneralisations. "Drawed" applies the regular past <i>-ed</i> to an irregular verb, and "mans" applies the regular plural <i>-s</i> to an irregular noun. Neither form is likely to have been heard from adults, so they cannot be imitations; they are virtuous errors that show she has internalised productive rules, as Berko's wug experiment demonstrated, and they support Chomsky's claim that children construct grammar actively. "They was" regularises the past of "be" to a single form, and "more bigger" marks the comparative twice. Alongside these, she uses the possessive <i>'s</i> and the progressive <i>-ing</i> accurately, both early items in Brown's order, while third-person and irregular forms are still being worked out, which is consistent with his sequence. <b>Techniques: stage identified, each error classified, linked to Berko, Chomsky and Brown.</b></p>`) +
        tip(`<p>Always comment on what a child gets <b>right</b> as well as on errors. Correct forms show which morphemes have been acquired and let you place the child in Brown's sequence.</p>`) +
        trap(`<p>"Virtuous error" does not mean any error. It means an error made by logically applying a rule, such as "sheeps". A mispronunciation is not a virtuous error.</p>`) },

      { t: 'P3.5.7 Questions, negatives and pronouns', b: ul([
        `<b>Ursula Bellugi</b> described stages in the development of <b>negatives</b>: (1) "no" or "not" at the start or end of the utterance; (2) negative moves <b>inside</b> the utterance ("I no want it"; "can't", "don't" as fixed forms); (3) negative correctly attached to <b>auxiliaries</b> ("she isn't coming").`,
        `<b>Questions</b> develop similarly: (1) <b>rising intonation</b> only; (2) <b>wh-words</b> at the front without inversion ("where daddy going?"); (3) <b>inversion</b> of subject and auxiliary ("where is daddy going?").`,
        `Order of wh-words: <b>what</b> and <b>where</b> first; <b>why</b>, <b>how</b> and <b>when</b> later, because they need more abstract thinking.`,
        `<b>Pronouns</b> (Bellugi): (1) own name ("Sam do it"); (2) I/me used but confused ("me do it"); (3) correct by role ("I do it; give it to me").`,
        `These need <b>auxiliary verbs</b>, so they develop as auxiliaries are acquired.`,
        `David Crystal adds a later, pragmatic stage of negation: <b>implied</b> refusal ("maybe later").`]) +
        `<h4>Negatives</h4>` +
        tb([['Stage', 'Typical age', 'Examples', 'What is missing'],
          ['1', 'around 1;6–2;0', '"no juice"; "no go bed"; "sleep no"', 'Negative is outside the clause'],
          ['2', 'around 2;0–3;0', '"me no like it"; "I not tired"; "I don\'t want it" (unanalysed "don\'t")', 'Auxiliaries not yet separate; no "doesn\'t", "isn\'t"'],
          ['3', 'around 3;0 onwards', '"I didn\'t see it"; "she won\'t play"; "that isn\'t mine"', 'Adult pattern; may still have double marking ("I didn\'t saw")']]) +
        `<h4>Questions</h4>` +
        tb([['Stage', 'Examples', 'Comment'],
          ['1 Intonation', '"daddy gone?" ↗', 'A statement with rising pitch'],
          ['2 Wh-word, no inversion', '"what that?"; "where mummy going?"; "why you are sad?"', 'Question word added to a statement frame'],
          ['3 Inversion', '"what is that?"; "can I have one?"; "did you see it?"', 'Auxiliary before subject; "do" supplied'],
          ['Later', '"you like it, don\'t you?"', 'Tag questions need pronoun, auxiliary and reversed polarity: acquired late']]) +
        `<p>Yes/no questions with inversion ("can I go?") often appear before inverted wh-questions, so a child may say "can I have it?" and "why I can't have it?" in the same week.</p>` +
        `<h4>Pronouns and deixis</h4><p>Pronouns are difficult because they are <b>deictic</b>: "I" means a different person each time the speaker changes. A child who is always addressed as "you" has to work out that she must call herself "I". Many children pass through a phase of using their own name. Subject and object forms are then confused ("me want", "her did it") before the system settles, usually around age 3. Reference with "he", "she" and "it" in longer stories remains unclear for much longer.</p>` +
        ex(`<p>Transcript extract (written for these notes). Omar (2;9) and his mother at bedtime.</p>` +
        tb([['Speaker', 'Utterance'],
          ['Mother', 'time for bed now'],
          ['Omar', 'no (.) me not tired'],
          ['Mother', 'you\'re not tired ↗ (.) but teddy is'],
          ['Omar', 'why teddy is tired ↗'],
          ['Mother', 'because he\'s been playing all day'],
          ['Omar', 'Omar don\'t want bed']]) +
        `<p><b>Model paragraph.</b> Omar's negatives place him in Bellugi's second stage. In "me not tired" the negative particle sits inside the utterance, after the subject, but there is no copula for it to attach to; his mother's recast "you're not tired" supplies the adult model with the contracted verb. In his final utterance "don't" appears, but with a third-person subject where the adult form is "doesn't", which suggests that "don't" is an unanalysed negative unit and not yet a combination of auxiliary and "not". His question "why teddy is tired" belongs to the second stage of question formation: the wh-word is fronted but the subject and verb are not inverted. The use of "why", one of the later question words, shows cognitive growth, since it asks for a cause, and it could be related to Halliday's heuristic function. His pronouns are also in transition: the object form "me" serves as subject, and he then refers to himself by name. The mother does not correct any of these forms explicitly; she models the standard version and continues the conversation, a pattern that research suggests is typical of parents. <b>Techniques: Bellugi's stages for negatives, questions and pronouns; adult recast; Halliday.</b></p>`) +
        tip(`<p>For any negative or question in the transcript, ask "Where is the auxiliary?" Missing, fixed or misplaced auxiliaries are the key to placing the child in a stage.</p>`) +
        trap(`<p>A child who says "I don't like it" has not necessarily mastered stage 3. Check whether "don't" varies correctly ("doesn't", "didn't"). If not, it may be a memorised chunk.</p>`) },

      { t: 'P3.5.8 Pragmatic and discourse development', b: ul([
        `<b>Pragmatic development</b>: learning to use language appropriately to get things done with other people.`,
        `Skills: <b>turn-taking</b>, responding to questions, starting and changing <b>topics</b>, <b>politeness</b> forms, adjusting to the listener, understanding <b>implied meaning</b>, telling jokes and stories.`,
        `<b>John Dore</b> listed early speech acts: labelling, repeating, answering, requesting action, requesting an answer, calling, greeting, protesting, practising.`,
        `<b>Halliday's seven functions</b> (see P3.6.6) classify what children use language for.`,
        `Young children's talk is often <b>egocentric</b> (Piaget): they assume the listener shares their knowledge.`,
        `Politeness words are taught <b>explicitly</b> by adults ("what do you say?"), unlike grammar.`]) +
        `<h4>Dore's speech acts in the one-word stage</h4>` +
        tb([['Speech act', 'Example', 'What the child is doing'],
          ['Labelling', '"car" while looking at a car', 'Naming'],
          ['Repeating', 'Adult: "biscuit" Child: "bikit"', 'Echoing an adult word'],
          ['Answering', 'Adult: "what\'s this?" Child: "ball"', 'Responding to a question'],
          ['Requesting action', '"up!" with arms raised', 'Getting someone to do something'],
          ['Requesting an answer', '"dat?" ↗', 'Asking'],
          ['Calling', '"mummy!" from another room', 'Getting attention'],
          ['Greeting', '"hiya", "bye-bye"', 'Social contact'],
          ['Protesting', '"no!" pushing food away', 'Objecting'],
          ['Practising', 'Says words alone in the cot', 'Rehearsing language with no listener']]) +
        `<h4>Learning conversation</h4>` +
        tb([['Skill', 'Early behaviour', 'Later behaviour'],
          ['Turn-taking', 'Waits for a gap; short turns; adult does most of the work', 'Holds the floor; interrupts; repairs misunderstandings'],
          ['Topic', 'Talks about the here and now; sudden topic changes', 'Maintains a topic; refers to past and future; links to what the other person said'],
          ['Adjacency pairs', 'Answers some questions; may ignore others', 'Completes question–answer, greeting–greeting, offer–acceptance reliably'],
          ['Politeness', 'Bare imperatives: "give me"', '"Please can I have...?"; indirect requests: "I\'m thirsty"'],
          ['Audience awareness', 'Egocentric: "he took it" (who?)', 'Explains background; simplifies for a younger child'],
          ['Narrative', 'Lists events with "and then"', 'Sets the scene, sequences, evaluates; uses story openings']]) +
        `<p>Children as young as four have been observed simplifying their speech for a two-year-old, which shows that sensitivity to the listener develops early. Understanding sarcasm, idiom and indirect hints takes much longer, often well into the school years.</p>` +
        ex(`<p>Transcript extract (written for these notes). Two friends, Aisha (5;4) and Ben (5;1), are playing shops.</p>` +
        tb([['Speaker', 'Utterance'],
          ['Aisha', 'right (.) I\'m the shop lady and you have to buy something'],
          ['Ben', 'can I be the shop man ↗'],
          ['Aisha', 'no cos it\'s MY shop (.) hello sir what would you like today'],
          ['Ben', 'um (.) a ice cream please'],
          ['Aisha', 'that\'ll be a hundred pounds // thank you'],
          ['Ben', '// that\'s too much [laughs]']]) +
        `<p><b>Model paragraph.</b> Both children show advanced pragmatic control. Aisha uses the discourse marker "right" to open the game and assigns roles with the deontic "you have to", language that regulates Ben's behaviour (Halliday's regulatory function) and sets up an imaginary world (the imaginative function). Ben's request to change roles is phrased as a modal interrogative, "can I be...", a polite, indirect form, whereas Aisha refuses directly and justifies herself with the stressed possessive "MY", which suggests she holds more power in this interaction. She then switches register to play the shopkeeper: the vocative "sir" and the formula "what would you like today" show that she has absorbed the conventional script of a service encounter, and that she understands that different roles require different language. Ben completes the adjacency pair with "please". The overlap at the end is cooperative, and his laughter shows he recognises the price as a joke. Role play of this kind supports Vygotsky's view that play lets children practise language slightly beyond their everyday level. <b>Techniques: discourse markers, modality and politeness, register shift in role play, Halliday's functions, Vygotsky.</b></p>`) +
        tip(`<p>In transcripts of children aged 4–8, grammar is often nearly adult. Pragmatics and discourse (who controls topics, how requests are made, how stories are structured, how roles are played) will give you most of your material.</p>`) +
        trap(`<p>Do not describe a child's short answers as "poor turn-taking" without looking at the adult's questions. Closed questions ("is it red?") invite one-word answers; the child may be cooperating perfectly.</p>`) },

      { t: 'P3.5.9 Child-directed speech', b: ul([
        `<b>Child-directed speech (CDS)</b>, once called "motherese" or "caretaker speech", is the special way many adults and older children talk to young children.`,
        `<b>Phonology</b>: higher pitch, exaggerated ("sing-song") intonation, slower pace, clear pauses, stress on key words.`,
        `<b>Lexis</b>: simple, concrete, here-and-now vocabulary; diminutives ("doggy"); naming.`,
        `<b>Grammar</b>: short, simple, complete sentences; many <b>questions</b> and <b>imperatives</b>; repetition; use of names instead of pronouns ("Mummy's coming").`,
        `<b>Interaction</b>: <b>expansion</b> (completing the child's utterance), <b>recast</b> (rephrasing it in a correct or different form), <b>repetition</b>, <b>tag questions</b> to pass the turn, <b>praise</b>, following the child's topic.`,
        `CDS is common but <b>not universal</b>; children in cultures that use little CDS still acquire language.`]) +
        `<h4>Features and their likely functions</h4>` +
        tb([['Feature', 'Example', 'Likely function'],
          ['High pitch, exaggerated intonation', '"LOOK at the DUCKS ↗"', 'Gains and holds attention; marks important words'],
          ['Slow pace and pauses', '"it\'s a (.) big (.) lorry"', 'Makes word boundaries clearer; leaves room for the child'],
          ['Repetition', '"where\'s teddy? where\'s he gone? where\'s teddy?"', 'More chances to process a pattern'],
          ['Present tense, concrete nouns', '"here\'s your cup"', 'Language matches what the child can see'],
          ['Names for pronouns', '"give it to Daddy"', 'Avoids shifting deictic pronouns'],
          ['Questions, especially tags and "what\'s that?"', '"that\'s nice, isn\'t it?"', 'Invites a turn; teaches conversation'],
          ['Expansion', 'Child: "doggy bark" Adult: "yes, the doggy is barking"', 'Supplies missing grammar while keeping the child\'s meaning'],
          ['Recast', 'Child: "I goed park" Adult: "you went to the park, did you?"', 'Models the standard form without direct correction'],
          ['Labelling', '"that\'s a tractor"', 'Builds vocabulary'],
          ['Praise and positive feedback', '"good girl!"', 'Encourages more talk']]) +
        `<h4>Does CDS help?</h4>` +
        tb([['Evidence that it helps', 'Reasons for caution'],
          ['Babies prefer to listen to CDS; it holds attention', 'Some cultures (for example, communities described in Samoa and Papua New Guinea) address little simplified speech to infants, yet children learn normally'],
          ['Studies have found links between the amount of parental talk and children\'s vocabulary size (for example, Clarke-Stewart, 1973)', 'A link is not proof of cause; talkative children may also draw more talk from adults'],
          ['Expansions and recasts give the correct form at the moment the child is interested', 'Children often ignore corrections and recasts until they are developmentally ready'],
          ['Research on CDS (for example, by Catherine Snow) shows input is clearer and more grammatical than Chomsky assumed', 'CDS may help the pace of learning more than it explains how grammar is acquired']]) +
        `<p>Parents seldom correct grammar directly. Roger Brown and Camille Hanlon (1970) found that parents tended to respond to the <b>truth</b> of what children said, not to its grammatical form: "her curl my hair" was approved because it was true. This is a problem for a simple behaviourist theory, since ungrammatical utterances are being rewarded.</p>` +
        ex(`<p>Transcript extract (written for these notes). Father and Mina (1;11) at bath time.</p>` +
        tb([['Speaker', 'Utterance'],
          ['Father', 'where\'s the duck ↗ (1) where\'s Mina\'s duck ↗'],
          ['Mina', 'duck [holds it up]'],
          ['Father', 'THERE he is (.) the yellow duck (.) is he swimming ↗'],
          ['Mina', 'duck wim'],
          ['Father', 'yes the duck\'s swimming (.) splash splash (.) clever Mina']]) +
        `<p><b>Model paragraph.</b> The father's speech has many features of CDS. He repeats his interrogative, replacing "the duck" with "Mina's duck" and using her name where an adult conversation would have "your", which avoids a deictic pronoun. The one-second pause gives her time to respond, treating her as a conversational partner. When she produces the holophrase "duck", he gives emphatic positive feedback through raised volume on "THERE", extends her label with a modifier ("the yellow duck") and asks a yes/no question that offers a new verb. Mina takes up the verb in a two-word utterance, "duck wim", reducing the cluster /sw/ and omitting the auxiliary and inflection. The father's reply is an expansion: "the duck's swimming" restores the determiner, the contracted auxiliary and the <i>-ing</i> morpheme while keeping her meaning. The onomatopoeic reduplication "splash splash" and the praise "clever Mina" keep the interaction playful. This is scaffolding in Bruner's sense, taking place inside a familiar routine, and the father's questions pitch the task just beyond what she can do alone, as Vygotsky's zone of proximal development describes. <b>Techniques: list CDS features with terms; show the child's uptake; link to Bruner and Vygotsky.</b></p>`) +
        tip(`<p>Separate <b>expansion</b> (adding missing grammar to what the child said) from <b>recast</b> (rephrasing, often turning a statement into a question or correcting a form). Using both terms accurately impresses.</p>`) +
        trap(`<p>Do not claim that CDS "teaches" the child grammar. The evidence is that it supports and may speed acquisition. Use careful verbs: supports, models, encourages, may help.</p>`) },

      { t: 'P3.5.10 Later development: ages 5 to 8', b: ul([
        `By age 5 most children have the <b>basic grammar</b> of their language, but development continues for years.`,
        `Still developing: <b>passives</b>, complex <b>subordination</b>, some irregular forms, <b>connectives</b> beyond "and then", <b>pronoun reference</b> in long stories.`,
        `Vocabulary grows rapidly through <b>school</b> and <b>reading</b>; abstract and subject-specific words appear.`,
        `<b>Metalinguistic awareness</b>: the ability to think and talk about language itself (rhyme, jokes, puns, "that's not a real word").`,
        `<b>Narrative skills</b> improve: orientation, sequence, evaluation, ending.`,
        `Children meet new <b>registers</b>: classroom talk, playground talk, written language.`]) +
        `<h4>What changes after five</h4>` +
        tb([['Area', 'About age 5', 'About age 8'],
          ['Sounds', 'Some late consonants (/θ/, /r/) and clusters still unstable', 'Adult system largely complete'],
          ['Vocabulary', 'Several thousand words; concrete', 'Much larger; figurative meanings, synonyms, definitions'],
          ['Morphology', 'Occasional overgeneralisation ("brang", "bestest")', 'Rare; handles derivational suffixes (-ness, -ful, un-)'],
          ['Syntax', 'Mostly simple and compound; "because", "when"', 'Relative clauses, "although", "unless"; passives understood and used'],
          ['Discourse', 'Stories as chains of events', 'Structured stories with characters\' motives'],
          ['Pragmatics', 'Direct; literal', 'Hints, teasing, politeness strategies; beginning to understand irony']]) +
        `<h4>Classroom interaction</h4><p>Transcripts of older children may come from school. Classroom talk has its own pattern, described by Sinclair and Coulthard as <b>Initiation – Response – Feedback (IRF)</b>: the teacher asks, a pupil answers, the teacher evaluates. Teachers use <b>display questions</b> (to which they know the answer) more than genuine questions, and they control turns by naming pupils. Notice whether an adult's questions are <b>closed</b> (one right answer) or <b>open</b> (inviting thought), and how much the child is allowed to say.</p>` +
        tb([['Move', 'Example', 'Function'],
          ['Initiation', 'Teacher: "what do plants need to grow?"', 'Display question; sets topic'],
          ['Response', 'Pupil: "water and (.) sunshine"', 'Short answer'],
          ['Feedback', 'Teacher: "water and sunlight, good, and what else?"', 'Recast to a technical term; praise; new initiation']]) +
        `<h4>Language play and awareness</h4><p>School-age children love riddles, rhymes, secret languages and jokes that depend on double meanings. This shows metalinguistic awareness, which is also needed for learning to read and spell. A six-year-old who laughs at "Why did the teacher wear sunglasses? Because her class was so bright" understands that one word can have two senses.</p>` +
        ex(`<p>Transcript extract (written for these notes). Yusuf (7;2) tells his aunt about a school trip.</p><p>Yusuf: "we went to the farm on Tuesday (.) and first we saw the cows being milked by a machine (.) and Hamza was scared because he thought the goat was going to eat his coat [laughs] (.) goat (.) coat (.) and then the farmer who had a really big beard let us feed the lambs"</p><p><b>Model paragraph.</b> Yusuf's account shows the narrative and grammatical skills expected of a child over seven. He orients his listener with time and place ("to the farm on Tuesday"), sequences events with "first" and "and then", and evaluates by reporting a friend's feeling and its cause in a subordinate clause introduced by "because". His syntax is complex: "being milked by a machine" is a passive with an agent, a late-acquired structure; "he thought the goat was going to eat his coat" embeds a noun clause after a mental verb, showing that he can represent another person's mistaken belief; and "who had a really big beard" is a relative clause. His repetition "goat (.) coat" after laughing reveals metalinguistic awareness: he has noticed the rhyme and enjoys it as sound. Only the reliance on "and" to chain clauses recalls younger narratives. Piaget would relate his ability to take Hamza's perspective to the decline of egocentrism in the concrete operational stage. <b>Techniques: narrative structure terms, clause analysis, metalinguistic awareness, Piaget.</b></p>`) +
        tip(`<p>With an older child, look for the most complex sentence in the transcript and analyse its clauses. It is the best evidence of how far the child has come.</p>`) +
        trap(`<p>Do not apply the labels "holophrastic" or "telegraphic" to a five-year-old who gives a short answer. Ellipsis in conversation ("on Tuesday") is normal adult behaviour.</p>`) }
    ] },

    { g: 'A2 · Paper 3', n: 'Child language acquisition: theories and transcript analysis', s: [
      { t: 'P3.6.1 Behaviourism: Skinner', b: ul([
        `<b>B. F. Skinner</b>, <i>Verbal Behavior</i> (1957): language is <b>learned behaviour</b>, acquired from the environment.`,
        `Mechanism: <b>operant conditioning</b>. The child <b>imitates</b>; adults give <b>positive reinforcement</b> (praise, attention, getting what was asked for) or <b>negative feedback</b>; reinforced behaviour is repeated.`,
        `Language is shaped gradually, as closer approximations to adult speech are rewarded.`,
        `Support: children learn the <b>language, accent and vocabulary</b> around them; imitation is clear in phonology, lexis and politeness routines.`,
        `Problems: <b>novel utterances</b> and <b>virtuous errors</b> that are never heard; parents rarely correct grammar; correction often fails; all children pass through similar stages.`,
        `Skinner's evidence came mainly from experiments on <b>animals</b>, not from studying children's speech.`]) +
        fig(410, 90, bx(6, 22, 82, 44, 'Adult', '', 'model') + A(88, 44, 100, 44, 'd') + bx(100, 22, 80, 44, 'Child', 'g', 'imitates') + A(180, 44, 192, 44, 'd') + bx(192, 22, 116, 44, 'Reinforcement', 'b', 'praise, reward') + A(308, 44, 320, 44, 'd') + bx(320, 22, 84, 44, 'Habit', 'g', 'repeated'), 'The behaviourist account: imitation followed by reinforcement forms language habits.') +
        `<h4>Study summary</h4>` +
        tb([['', 'Skinner and behaviourism'],
          ['Claim', 'Children are born as "blank slates" for language; all language is learned through imitation and conditioning'],
          ['Method', 'Laboratory experiments on rats and pigeons learning behaviour for rewards; the principles were then applied to human language by argument'],
          ['Key terms', 'Stimulus, response, operant conditioning, positive and negative reinforcement, shaping'],
          ['Conclusion', 'Language is a set of habits built by the environment'],
          ['Strength 1', 'Explains why a child in Lahore learns Urdu and a child in Lagos learns Yoruba; accounts for accents, vocabulary and social routines such as "please" and "thank you"'],
          ['Strength 2', 'Reinforcement is easy to observe in transcripts: praise, repetition, the child getting what they asked for'],
          ['Weakness 1', 'Cannot explain overgeneralisations such as "goed" or sentences the child has never heard; Chomsky\'s 1959 review made this criticism forcefully'],
          ['Weakness 2', 'Brown and Hanlon (1970) found parents reinforce truth, not grammar; and children resist explicit correction until ready']]) +
        `<h4>Spotting behaviourism in data</h4>` +
        tb([['In the transcript', 'What to say'],
          ['Child repeats an adult\'s word immediately', 'Imitation; consistent with Skinner, especially for new vocabulary'],
          ['Adult says "good girl", "well done", claps', 'Positive reinforcement'],
          ['Adult gives the biscuit when child says "biccy please"', 'Reinforcement by result: the utterance works'],
          ['Adult says "no, it\'s not a cat, it\'s a rabbit"', 'Negative feedback / correction'],
          ['Child says "I breaked it"', 'Evidence against imitation: a rule-based form not present in the input']]) +
        ex(`<p>Extract (written for these notes): Mother: "say ta" / Child (1;5): "ta" / Mother: "good boy (.) here you are" [gives toy]. Later: Child: "me wented" / Mother: "you went" / Child: "me wented nana house". Evaluate behaviourism with this data.</p><p><b>Model paragraph.</b> The first exchange fits Skinner's model closely. The mother provides a model with the imperative "say ta", the child imitates, and the response is doubly reinforced by praise ("good boy") and by a tangible reward. Politeness formulas are often taught in this explicit way, so behaviourism explains this part of pragmatic development well. The second exchange is harder for the theory. "Wented" is not a form the child can have heard; it adds the regular past inflection to an irregular past, showing that he is applying a rule. When the mother recasts with "you went", he does not imitate the correction but repeats his own form in a longer utterance. Imitation and reinforcement therefore cannot be the whole explanation: the child appears to be constructing grammar actively, as Chomsky argued, and to be unable to adopt a correction that lies beyond his current system. <b>Techniques: match data to the theory, then find data that challenges it, then name the alternative.</b></p>`) +
        tip(`<p>Give behaviourism its due. Saying "Skinner was wrong" is too simple. A balanced line is: it explains <b>what</b> is learned (the particular language, words, routines) better than <b>how</b> grammar develops.</p>`) +
        trap(`<p>Negative reinforcement is not punishment. In Skinner's terms it means strengthening a behaviour by removing something unpleasant. If an adult simply corrects a child, call it correction or negative feedback.</p>`) },

      { t: 'P3.6.2 Nativism: Chomsky and the critical period', b: ul([
        `<b>Noam Chomsky</b>: the ability to acquire language is <b>innate</b>. Humans are born with a <b>Language Acquisition Device (LAD)</b> containing the principles of <b>Universal Grammar</b>.`,
        `Exposure to speech <b>triggers</b> the LAD; the child works out the rules of the particular language.`,
        `Arguments: <b>poverty of the stimulus</b> (input is too limited and messy to explain what children know); <b>speed</b> and <b>uniformity</b> of acquisition; <b>virtuous errors</b>; similar stages across languages and cultures.`,
        `<b>Eric Lenneberg (1967)</b>: the <b>critical period hypothesis</b>. Language must be acquired before about puberty, or it will not develop fully.`,
        `Evidence for the critical period: cases of extreme deprivation, such as <b>Genie</b> (found in 1970, aged 13).`,
        `Criticisms: underestimates <b>interaction</b> and input; the LAD is an abstract idea, not a located organ; little use of real child data.`]) +
        fig(410, 100, bx(6, 28, 100, 46, 'Input', '', 'speech heard') + A(106, 51, 140, 51, 'd') + bx(140, 14, 130, 74, 'LAD', 'g', 'Universal Grammar') + A(270, 51, 304, 51, 'd') + bx(304, 28, 100, 46, 'Output', 'b', 'child\'s grammar'), 'Chomsky\'s model: limited input triggers an innate device, which produces a full grammar.') +
        `<h4>Study summary: Chomsky</h4>` +
        tb([['', 'Nativist theory'],
          ['Claim', 'Humans have an inborn, species-specific capacity for language; children do not need to be taught grammar'],
          ['Method', 'Theoretical argument and analysis of the structure of languages, not observation of children'],
          ['Evidence used', 'All typically developing children acquire complex grammar by about five, with little teaching, despite hearing incomplete, interrupted speech; they produce forms they have never heard'],
          ['Conclusion', 'Input alone cannot account for acquisition; there must be innate knowledge of what human languages can be like'],
          ['Strength 1', 'Explains overgeneralisation ("mouses", "runned") and the wug test results: children extract rules'],
          ['Strength 2', 'Explains the similar order of stages in children everywhere, and why correction has little effect'],
          ['Weakness 1', 'Research on child-directed speech shows the input is clearer and more helpful than Chomsky assumed'],
          ['Weakness 2', 'Children who only hear language (for example, from television) without interaction do not acquire it normally, so exposure alone is not enough']]) +
        `<h4>The critical period and Genie</h4>` +
        tb([['', 'Genie'],
          ['Background', 'A girl in California kept isolated and almost never spoken to until she was found in 1970 at about 13 years of age'],
          ['What was studied', 'After rescue she was taught and studied closely by a team that included the linguist Susan Curtiss'],
          ['Findings', 'She learned many words and could communicate, but her grammar stayed very limited: utterances resembled telegraphic speech, without reliable word order rules, auxiliaries or question forms'],
          ['Conclusion drawn', 'Supports a critical (or at least sensitive) period for grammar: after puberty, full acquisition may be impossible'],
          ['Evaluation 1', 'A single case; she had suffered severe abuse and malnutrition, and may have had cognitive difficulties, so the cause of her limits is uncertain'],
          ['Evaluation 2', 'Vocabulary learning continued, which suggests the critical period affects grammar more than lexis']]) +
        `<p>Further support for an innate capacity comes from deaf children who invent sign systems with grammar when they are given no model, and from the creation of new sign languages by communities of deaf children.</p>` +
        ex(`<p>A child (3;0) says: "we goed to the shops and I holded the basket and there was two mouses in a cage." How would a nativist use this?</p><p><b>Model paragraph.</b> A nativist would treat the three non-standard forms as strong evidence for an innate rule-seeking capacity. "Goed" and "holded" add the regular past morpheme to irregular verbs, and "mouses" adds the regular plural to an irregular noun. Adults do not say these forms, so the child has not copied them; she has analysed the input, extracted the general patterns and over-applied them, exactly the creative, rule-governed behaviour that Chomsky argued a blank-slate learner could not show. The fact that children across the English-speaking world make the same errors at similar points also suggests a shared internal programme. An interactionist would not deny this but would add that the rules were extracted from speech addressed to her in meaningful situations, so innate ability and social input work together. <b>Techniques: virtuous errors as evidence; uniformity; a counter-view for balance.</b></p>`) +
        tip(`<p>Use the phrase "poverty of the stimulus" with a short explanation: children end up knowing more about grammar than the speech they hear could have taught them.</p>`) +
        trap(`<p>The LAD is not a physical part of the brain that has been found. Describe it as a proposed mental mechanism. Chomsky's later work speaks of Universal Grammar; "LAD" is the term still used at A Level.</p>`) },

      { t: 'P3.6.3 Cognitive theory: Piaget', b: ul([
        `<b>Jean Piaget</b>: language is one part of general <b>cognitive development</b>. A child must <b>understand a concept</b> before using the language for it.`,
        `Four stages: <b>sensorimotor</b> (0–2), <b>pre-operational</b> (2–7), <b>concrete operational</b> (7–11), <b>formal operational</b> (11+).`,
        `<b>Object permanence</b> (knowing things exist when out of sight), developing through the first two years, is linked to naming and to the vocabulary spurt.`,
        `Pre-operational children are <b>egocentric</b>: they find it hard to take another's viewpoint. Their speech may not be adapted to the listener.`,
        `Concepts such as size, comparison, time and cause must be grasped before words like "bigger", "yesterday", "because" are used meaningfully.`,
        `Criticism: underestimates children's abilities and the role of social interaction; some children have strong language with weak general cognition, and the reverse.`]) +
        `<h4>Piaget's stages and language</h4>` +
        tb([['Stage', 'Age', 'Thinking', 'Language links'],
          ['Sensorimotor', '0–2', 'Knows the world through senses and actions; develops object permanence', 'First words; words for things that disappear and return ("gone", "more"); naming'],
          ['Pre-operational', '2–7', 'Symbolic thought and pretend play; egocentric; cannot yet reason logically about quantity', 'Rapid language growth; imaginative talk; egocentric speech and monologues; "why?" questions'],
          ['Concrete operational', '7–11', 'Logical thought about real objects; understands conservation and seriation; can take other views', 'Comparatives and superlatives used accurately; clearer explanations; adapts to listener'],
          ['Formal operational', '11+', 'Abstract and hypothetical thought', 'Abstract vocabulary; argument; "what if"']]) +
        `<h4>Key ideas</h4><p><b>Object permanence.</b> A young baby acts as if a hidden toy has ceased to exist. Once the child understands that objects continue to exist, it makes sense to have stable names for them. Some researchers link the sharp rise in nouns around 18 months to this understanding.</p><p><b>Seriation and comparison.</b> A child who cannot yet arrange sticks in order of length is unlikely to use "longer" and "longest" correctly. The concept comes first, then the language.</p><p><b>Egocentric speech.</b> Piaget observed that young children often talk aloud to themselves during play, or talk in each other's company without really responding to each other (a "collective monologue"). He saw this as a sign of immature, self-centred thinking that fades as the child becomes socialised.</p>` +
        `<h4>Study summary</h4>` +
        tb([['', 'Piaget'],
          ['Aim', 'To describe how children\'s thinking develops'],
          ['Method', 'Detailed observation of children (including his own) and "clinical interviews" in which children solved tasks and explained their answers'],
          ['Findings', 'Thinking develops through the same sequence of stages in all children; errors are systematic and show the child\'s current logic'],
          ['Conclusion for language', 'Language reflects thought and depends on it; it does not drive it'],
          ['Strength', 'Explains why children cannot be taught words for concepts they do not yet have, and why certain words appear late'],
          ['Weakness 1', 'Later research showed children can do more, earlier, when tasks make sense to them; stages are less fixed than he claimed'],
          ['Weakness 2', 'Vygotsky argued the opposite about self-talk and showed the importance of social interaction; cases of children with fluent grammar but limited general understanding suggest language is partly separate from cognition']]) +
        ex(`<p>Extract (written for these notes). Sana (3;6) is on the phone to her grandmother: "look at this one (.) I maked it at nursery (.) it\'s the same as that one over there". How would Piaget explain her language?</p><p><b>Model paragraph.</b> Sana's utterances rely on deixis that only works when speaker and listener share a visual context: the imperative "look", the demonstratives "this one" and "that one", and the adverbial "over there". Her grandmother cannot see what she is pointing to, but Sana does not adjust. Piaget would describe this as egocentrism, characteristic of the pre-operational stage (2–7), in which a child assumes that others perceive what she perceives. It is a limit of perspective-taking, not of grammar, because her sentences are otherwise well formed, with a subject, a past tense (overgeneralised in "maked") and a comparison ("the same as"). The example supports Piaget's view that some features of language use depend on cognitive development. However, the telephone is a demanding context even for older speakers, and research after Piaget has shown that pre-school children can adapt to listeners in simpler situations, so the label should be applied with caution. <b>Techniques: identify the linguistic evidence (deixis), apply the stage, evaluate.</b></p>`) +
        tip(`<p>Use Piaget when the transcript shows a link between <b>understanding</b> and <b>language</b>: comparison, number, time, cause, pretend play, or failure to consider the listener.</p>`) +
        trap(`<p>"Egocentric" in Piaget's sense does not mean selfish. It means unable, as yet, to see a situation from another person's position.</p>`) },

      { t: 'P3.6.4 Social interactionism: Vygotsky and Bruner', b: ul([
        `<b>Lev Vygotsky</b> (1896–1934): language and thought develop through <b>social interaction</b>; learning happens first between people and is then <b>internalised</b>.`,
        `<b>Zone of proximal development (ZPD)</b>: the gap between what a child can do alone and what the child can do with help.`,
        `<b>More knowledgeable other (MKO)</b>: a parent, teacher, older child or peer who guides the learner within the ZPD.`,
        `<b>Private speech</b>: talking aloud to oneself guides thinking; it later becomes silent <b>inner speech</b>.`,
        `<b>Jerome Bruner</b>: the <b>Language Acquisition Support System (LASS)</b>, the help adults give, works together with any innate ability. <b>Scaffolding</b>: temporary, adjustable support that is removed as the child becomes able.`,
        `Bruner stressed <b>routines</b> or <b>formats</b> (peekaboo, bath time, book reading) whose predictable structure lets the child work out meaning.`]) +
        fig(420, 210, C(130, 105, 90, 'd dash') + C(130, 105, 60, 'b') + C(130, 105, 30, 'g fill') + L(194, 41, 250, 41, 'd') + T(256, 45, 'cannot do yet', 'start', 'sm') + L(172, 63, 250, 80, 'd') + T(256, 84, 'ZPD: can do with help', 'start', 'b') + L(158, 105, 250, 120, 'd') + T(256, 124, 'can do alone', 'start', 'g') + T(256, 160, 'An MKO scaffolds', 'start', 'sm') + T(256, 176, 'in the blue ring.', 'start', 'sm'), 'Vygotsky\'s zone of proximal development: learning happens just beyond what the child can already do alone.') +
        `<h4>Vygotsky and Piaget on self-talk</h4>` +
        tb([['', 'Piaget', 'Vygotsky'],
          ['What is it?', 'Egocentric speech', 'Private speech'],
          ['Why does it happen?', 'The child cannot yet take the listener\'s view', 'The child is using language as a tool to plan and control actions'],
          ['What happens to it?', 'It fades as the child matures', 'It goes "underground" and becomes inner speech (verbal thought)'],
          ['When does it increase?', 'No special prediction', 'When the task is difficult']]) +
        `<h4>Scaffolding</h4><p>The term was introduced by Wood, Bruner and Ross (1976). A scaffold supports a building while it is being built and is taken away afterwards. In language, adults scaffold by: gaining the child's attention; simplifying the task; asking questions that lead to the next step; modelling the answer; filling in what the child cannot yet do; giving feedback; and gradually handing over responsibility.</p>` +
        `<h4>The book-reading format</h4><p>Bruner (with Anat Ninio) described a four-part routine that parents use with picture books.</p>` +
        tb([['Step', 'Example', 'Function'],
          ['1 Gaining attention', '"Look!"', 'Directs the child to the picture'],
          ['2 Query', '"What\'s that?"', 'Invites a label'],
          ['3 Label', '"It\'s a rabbit."', 'Supplies the word if the child does not'],
          ['4 Feedback', '"Yes, a rabbit, good!"', 'Confirms and encourages']]) +
        `<p>As the child's ability grows, the parent "raises the bar": first accepting a babble, later expecting a word, later asking "what's the rabbit doing?".</p>` +
        `<h4>Evaluation</h4>` +
        tb([['Strengths', 'Limitations'],
          ['Fits what transcripts actually show: adults adjusting, questioning, expanding', 'Children in cultures with little direct adult–child conversation still acquire language'],
          ['Explains why interaction, not mere exposure, is needed (a child with only television input does not acquire speech normally)', 'Does not explain how children extract abstract grammatical rules'],
          ['Combines with nativism: LAD + LASS', 'Hard to measure the ZPD precisely']]) +
        ex(`<p>Extract (written for these notes). Dan (2;10) and his mother do a jigsaw.</p>` +
        tb([['Speaker', 'Utterance'],
          ['Dan', 'no fit (.) no fit'],
          ['Mother', 'it doesn\'t fit ↗ (.) hmm (.) what about turning it round'],
          ['Dan', 'turn round (2) turn it (.) there'],
          ['Mother', 'you turned it round and it fits (.) what\'s next ↗ (.) can you find a corner'],
          ['Dan', '[to himself] corner (.) corner (.) where corner gone']]) +
        `<p><b>Model paragraph.</b> The mother scaffolds both the task and the language. She recasts Dan's stage-one negative "no fit" as "it doesn't fit", supplying subject and auxiliary, and then offers a strategy as a suggestion ("what about turning it round") instead of doing it for him, which keeps the problem inside his zone of proximal development. Dan takes over her verb, first as "turn round" and then, after a two-second pause, with the object pronoun in "turn it", showing uptake of a structure just modelled. Her next turn expands his success into a compound sentence with a regular past tense, and she immediately sets a slightly harder goal with a new noun, "corner": Bruner's raising of the bar. Dan's final utterance is not addressed to her. He repeats the new word and asks himself a question, which Vygotsky would interpret as private speech used to direct his search, increasing because the task is challenging, whereas Piaget would call it egocentric. The data supports the interactionist claim that a more knowledgeable other, working within a familiar activity, extends what the child can say. <b>Techniques: recast, uptake, scaffolding, ZPD, private speech, comparison of Vygotsky and Piaget.</b></p>`) +
        tip(`<p>When the adult asks a question that helps the child say more than before, write "this scaffolds..." and then show the child's <b>uptake</b> in the next turn. Evidence of uptake is what proves the scaffolding worked.</p>`) +
        trap(`<p>Vygotsky did not use the word "scaffolding"; that was Bruner and colleagues. Vygotsky's terms are ZPD, MKO, private speech and internalisation.</p>`) },

      { t: 'P3.6.5 Halliday\'s functions of language', b: ul([
        `<b>Michael Halliday</b> (<i>Learning How to Mean</i>, 1975) studied what children use language <b>for</b>. He proposed <b>seven functions</b>.`,
        `Four early functions meet physical, emotional and social needs: <b>instrumental</b> ("I want"), <b>regulatory</b> ("do as I tell you"), <b>interactional</b> ("me and you"), <b>personal</b> ("here I come").`,
        `Three later functions help the child deal with the environment: <b>heuristic</b> ("tell me why"), <b>imaginative</b> ("let's pretend"), <b>representational</b> or informative ("I've got something to tell you").`,
        `Children are <b>motivated</b> to learn language because it does things for them.`,
        `One utterance can have more than one function.`,
        `This is a <b>functional</b> approach: it explains <b>why</b> children speak, not how grammar is acquired.`]) +
        `<h4>The seven functions</h4>` +
        tb([['Function', 'Purpose', 'Halliday\'s gloss', 'Example'],
          ['Instrumental', 'To get needs met', '"I want"', '"more juice"; "want teddy"'],
          ['Regulatory', 'To control others\' behaviour', '"Do as I tell you"', '"go away"; "daddy push"'],
          ['Interactional', 'To make and keep relationships', '"Me and you"', '"hello nana"; "love you"'],
          ['Personal', 'To express feelings, opinions, identity', '"Here I come"', '"me good girl"; "I don\'t like peas"'],
          ['Heuristic', 'To find out about the world', '"Tell me why"', '"what\'s that?"; "why is it wet?"'],
          ['Imaginative', 'To create a pretend world; to play with language', '"Let\'s pretend"', '"I\'m a lion, roar"; nonsense rhymes'],
          ['Representational (informative)', 'To give information', '"I\'ve got something to tell you"', '"daddy gone work"; "it\'s raining"']]) +
        fig(410, 150, bx(6, 14, 96, 28, 'Instrumental', 'g') + bx(108, 14, 96, 28, 'Regulatory', 'g') + bx(210, 14, 96, 28, 'Interactional', 'g') + bx(312, 14, 92, 28, 'Personal', 'g') + T(205, 62, 'earliest: needs and relationships', 'middle', 'sm') + bx(40, 80, 100, 28, 'Heuristic', 'b') + bx(155, 80, 100, 28, 'Imaginative', 'b') + bx(270, 80, 120, 28, 'Representational', 'b') + T(205, 128, 'later: exploring, pretending, informing', 'middle', 'sm'), 'Halliday\'s seven functions, in two groups.') +
        `<h4>Study summary</h4>` +
        tb([['', 'Halliday'],
          ['Aim', 'To describe how a child learns to mean: the functions language serves from the start'],
          ['Method', 'A detailed diary study of one child, his son Nigel, from about 9 months to about 2;6'],
          ['Findings', 'Before recognisable words, the child had a system of sounds and gestures with consistent functions; the range of functions grew in a regular order, with the informative function last'],
          ['Conclusion', 'Language development is driven by the child\'s need to act on the world and on other people'],
          ['Strength', 'Gives a clear, usable way to classify any child utterance; draws attention to pragmatics and motivation'],
          ['Weakness 1', 'Based on a single child; the categories overlap and classification can be subjective'],
          ['Weakness 2', 'Says little about how syntax and morphology are acquired']]) +
        ex(`<p>Classify these utterances from one child (2;8) by function: (a) "mummy read it" (b) "why the moon is following us?" (c) "this spoon is a aeroplane" (d) "I did a big jump" (e) "night night Grandpa" (f) "biscuit!"</p><p>(a) <b>Regulatory</b>: directs the mother's action. (b) <b>Heuristic</b>: seeks an explanation; note stage-two question syntax. (c) <b>Imaginative</b>: pretend play, giving an object a new identity. (d) <b>Representational</b> (giving information), with a <b>personal</b> element of pride. (e) <b>Interactional</b>: a social routine. (f) <b>Instrumental</b>: a holophrase to obtain something. <b>The presence of heuristic, imaginative and representational uses shows a child who has moved beyond using language only for needs.</b></p>`) +
        tip(`<p>Use Halliday to organise a paragraph: "The child uses language for a range of functions..." then give three examples with labels. It is an efficient way to earn AO4 marks from any transcript.</p>`) +
        trap(`<p>Do not confuse <b>regulatory</b> (controlling someone's behaviour: "sit there") with <b>instrumental</b> (getting something for oneself: "want drink"). Ask whether the focus is on the other person's action or on the child's need.</p>`) },

      { t: 'P3.6.6 Comparing and combining the theories', b: ul([
        `No single theory explains everything. Strong answers use <b>several</b> and <b>weigh</b> them against the data.`,
        `<b>Nature</b> (Chomsky, Lenneberg) versus <b>nurture</b> (Skinner); <b>interactionists</b> (Bruner, Vygotsky) and <b>cognitive</b> theorists (Piaget) take middle positions.`,
        `<b>Usage-based theory</b> (Michael Tomasello): children build grammar gradually from the language they hear, using general abilities to read intentions and find patterns; no special LAD is needed.`,
        `Most linguists today accept that <b>both</b> some inborn capacity <b>and</b> rich interaction are needed.`,
        `Match theory to evidence: imitation → Skinner; virtuous errors → Chomsky; adult support → Bruner and Vygotsky; concepts → Piaget; purposes → Halliday.`,
        `Always <b>evaluate</b>: say how well the theory explains this piece of data.`]) +
        fig(410, 120, A(20, 60, 395, 60, 'd') + A(395, 60, 20, 60, 'd') + D(55, 60, 'b') + D(150, 60, 'g') + D(235, 60, 'g') + D(300, 60, 'g') + D(365, 60, 'b') + T(55, 42, 'Skinner', 'middle') + T(150, 42, 'Bruner', 'middle') + T(235, 42, 'Vygotsky', 'middle') + T(300, 42, 'Piaget', 'middle') + T(365, 42, 'Chomsky', 'middle') + T(55, 82, 'NURTURE', 'middle', 'sm') + T(365, 82, 'NATURE', 'middle', 'sm') + T(210, 82, 'interaction of both', 'middle', 'sm') + T(210, 108, 'environment  ←  →  inborn capacity', 'middle', 'sm'), 'A rough placing of the main theorists between nurture and nature. Positions in the middle are approximate.') +
        `<h4>Summary table</h4>` +
        tb([['Theory', 'Theorist', 'Language is acquired through...', 'Key evidence', 'Main problem'],
          ['Behaviourist', 'Skinner', 'Imitation and reinforcement', 'Children learn the language and accent around them', 'Novel utterances and overgeneralisation'],
          ['Nativist', 'Chomsky', 'An innate LAD triggered by input', 'Virtuous errors; speed; universal stages; critical period', 'Underplays interaction; abstract'],
          ['Cognitive', 'Piaget', 'General mental development; concept before word', 'Late appearance of words for difficult concepts', 'Language and cognition can develop separately'],
          ['Social interactionist', 'Vygotsky; Bruner', 'Interaction with more able speakers; scaffolding; LASS', 'CDS; routines; uptake of recasts', 'Cultural variation in CDS'],
          ['Functional', 'Halliday', 'The need to do things with language', 'Functions observed from pre-verbal stage', 'Little on grammar'],
          ['Usage-based', 'Tomasello', 'Pattern-finding and intention-reading from input', 'Early grammar is tied to particular words and phrases', 'Debated whether it explains all of syntax']]) +
        `<h4>The usage-based view in brief</h4><p>Tomasello observed that young children's early sentences are built around particular words: a child may use "more ___" and "___ gone" freely but not yet generalise to all verbs. Grammar, on this view, grows piece by piece from chunks the child has heard and used, such as "where's the ___?" Children can do this because they are very good at two general skills: working out what other people intend (joint attention begins around 9–12 months) and noticing patterns. This theory challenges Chomsky from the nurture side while accepting that children are active rule-finders.</p>` +
        `<h4>Linking sentence frames</h4>` +
        tb([['Purpose', 'Frame'],
          ['Support', 'This supports ___\'s view that... because...'],
          ['Challenge', 'However, this is difficult for ___ to explain, since...'],
          ['Combine', 'While ___ accounts for..., ___ is needed to explain...'],
          ['Qualify', 'The data is consistent with ___, although one short extract cannot prove...']]) +
        ex(`<p>One utterance, several theories. A girl (2;6), helped by her father to build a tower, says: "Daddy, I builded it all by myself!" Write a paragraph that uses four theories.</p><p><b>Model paragraph.</b> The single utterance can be read through several theories, and each explains a different part of it. The overgeneralised past tense "builded" is the kind of virtuous error that nativists cite: she cannot have imitated it, so she must have formed a rule, as Chomsky's account predicts and as Skinner's cannot easily explain. The vocative "Daddy" and the exclamative intonation show that the utterance is designed to win his attention and approval; any praise that follows would be the positive reinforcement that behaviourists emphasise, and it is plausible that the phrase "all by myself" is a chunk learned whole from adults, as usage-based theory suggests. In Halliday's terms the function is personal, an assertion of pride and identity, as well as representational. Finally, the claim itself is untrue, since her father helped, which neatly illustrates Vygotsky's zone of proximal development: what she achieved with support she experiences as her own, on the way to doing it alone. No one theory covers all of this, which supports the view that acquisition involves innate capacity, input and interaction together. <b>Techniques: one piece of data examined from four theoretical angles with a judgement.</b></p>`) +
        tip(`<p>End your answer with a brief judgement about which theories were most useful <b>for this transcript</b>. A judged conclusion shows evaluation, which the top level requires.</p>`) +
        trap(`<p>Do not write a separate "theory section" at the end of the essay. Theories earn marks when they are attached to particular lines of the transcript.</p>`) },

      { t: 'P3.7.1 How to analyse a child language transcript', b: ul([
        `<b>Step 1</b>: read the context and the key. Note <b>ages</b>, relationships, setting, activity.`,
        `<b>Step 2</b>: read the whole transcript for sense. Who leads? What is the mood? What is the child trying to do?`,
        `<b>Step 3</b>: annotate the <b>child's</b> language by framework: phonology, lexis/semantics, grammar, pragmatics/discourse.`,
        `<b>Step 4</b>: annotate the <b>adult's</b> (or other child's) language: CDS features, questions, recasts, control.`,
        `<b>Step 5</b>: attach a <b>theory or study</b> to each main observation.`,
        `<b>Step 6</b>: plan 5–6 paragraphs, then write. Quote line references or short phrases.`]) +
        `<h4>An annotation grid</h4>` +
        tb([['Look for', 'In the child', 'Theory / research to link'],
          ['Sound simplifications', 'Deletion, substitution, cluster reduction, assimilation, reduplication', 'Order of acquisition; "fis" phenomenon (Berko and Brown)'],
          ['Vocabulary', 'Word classes used; over/underextension; new words taken up', 'Nelson; Rescorla; Aitchison'],
          ['Utterance length and structure', 'Holophrases, two-word, telegraphic, complex', 'Stages; Brown\'s MLU'],
          ['Morphemes', 'Present, missing, overgeneralised', 'Brown\'s order; Berko\'s wug test; Chomsky'],
          ['Questions and negatives', 'Stage of formation', 'Bellugi'],
          ['Functions', 'Requesting, informing, pretending, asking', 'Halliday; Dore'],
          ['Interaction', 'Turn-taking, topic, response to adult', 'Bruner; Vygotsky'],
          ['Thinking shown in talk', 'Egocentrism, comparison, cause, time', 'Piaget']]) +
        tb([['Look for', 'In the adult', 'Theory / research to link'],
          ['Prosody', 'Stress, pitch, pauses left for the child', 'CDS research'],
          ['Sentence types', 'Questions (open/closed, tag), imperatives', 'Scaffolding; IRF in classrooms'],
          ['Responses to errors', 'Recast, expansion, explicit correction, ignoring', 'Brown and Hanlon; Bruner'],
          ['Feedback', 'Praise, repetition, laughter', 'Skinner (reinforcement)'],
          ['Control', 'Who chooses the topic; following the child\'s lead', 'Vygotsky (MKO); LASS']]) +
        `<h4>Paragraph pattern</h4>` +
        fig(410, 80, bx(4, 20, 74, 40, 'Observe', 'g', 'what?') + A(78, 40, 88, 40, 'd') + bx(88, 20, 74, 40, 'Quote', '', 'line, words') + A(162, 40, 172, 40, 'd') + bx(172, 20, 74, 40, 'Label', '', 'term') + A(246, 40, 256, 40, 'd') + bx(256, 20, 74, 40, 'Theorise', 'b', 'who? why?') + A(330, 40, 340, 40, 'd') + bx(340, 20, 66, 40, 'Weigh', 'g', 'fits?'), 'Five moves for each paragraph of a child language answer.') +
        `<h4>A plan for 60 minutes</h4>` +
        tb([['Minutes', 'Activity'],
          ['0–10', 'Read context, key and transcript; annotate child and adult'],
          ['10–15', 'Plan paragraphs; choose the theory for each'],
          ['15–58', 'Write: brief overview; 5–6 analytical paragraphs; short judged conclusion'],
          ['58–65', 'Check terms, names and quotations']]) +
        ex(`<p>A student writes: "Chomsky said children have a LAD. Skinner said children imitate. Bruner said LASS. In the transcript the child says 'I runned'." How should this be improved?</p><p>The theories are listed, not applied, and the data comes last. <b>Improved:</b> "In 'I runned' the child adds the regular past inflection to an irregular verb. Since adults do not produce this form, imitation (Skinner) cannot be its source; it is better explained by Chomsky's claim that children derive rules from the input, as Berko's wug test confirmed. The mother's reply, 'you ran very fast, didn't you', recasts the verb without overt correction, which is the kind of supportive response Bruner includes in the LASS." <b>Data first; theory attached; one theory tested against another.</b></p>`) +
        tip(`<p>Start with a two-sentence overview that states the child's age and likely stage and characterises the interaction (for example, "a supportive, adult-led exchange during play"). It frames everything that follows and earns AO1 credit.</p>`) +
        trap(`<p>Do not work through the transcript line by line. Group your observations by topic (sounds, words, grammar, interaction), or you will repeat yourself and run out of time.</p>`) },

      { t: 'P3.7.2 A model transcript analysis', b: ul([
        `The model below shows the method on a transcript written for these notes.`,
        `It covers <b>child and adult</b>, several <b>frameworks</b>, and a <b>range of theories</b>.`,
        `Each paragraph <b>quotes</b> and <b>labels</b> before it theorises.`,
        `It <b>evaluates</b>: where theories fit, where they do not.`,
        `It ends with a <b>judgement</b>.`,
        `Real exam transcripts are longer, so your answer will have more data to choose from.`]) +
        `<h4>Context</h4><p>Zara is 2 years 7 months old. She is at home with her mother, playing with a toy farm. Key: (.) = micropause; (2) = pause in seconds; CAPITALS = raised volume; ↗ = rising intonation; [ ] = action; / / = phonemic transcription.</p>` +
        tb([['Line', 'Speaker', 'Utterance'],
          ['1', 'Mother', 'what have you got there Zara ↗'],
          ['2', 'Zara', '/ʃiːp/ (.) two sheeps'],
          ['3', 'Mother', 'two sheep (.) lovely (.) and where do the sheep live ↗'],
          ['4', 'Zara', 'in dere [puts sheep in barn] (2) dey sleeping'],
          ['5', 'Mother', 'they\'re sleeping are they ↗ (.) are they tired'],
          ['6', 'Zara', 'yeah (.) dis one not sleeping (.) dis one /nɔːti/'],
          ['7', 'Mother', 'oh he\'s naughty (.) what did he do ↗'],
          ['8', 'Zara', 'he bited the horsey (.) BAD doggy'],
          ['9', 'Mother', 'he bit the horse ↗ (.) oh dear (.) is that a dog or a cow ↗'],
          ['10', 'Zara', '(1) cow (.) moo (.) cow bited horsey'],
          ['11', 'Mother', 'what shall we say to the cow'],
          ['12', 'Zara', 'no biting cow (.) say sorry']]) +
        ex(`<p><b>Model answer.</b></p><p>Zara, at 2;7, is in the telegraphic stage, moving towards the post-telegraphic, which is typical for her age. The interaction is a cooperative, adult-supported episode of pretend play in which the mother asks questions and Zara supplies most of the content.</p>` +
        `<p>Zara's phonology shows one consistent simplification. The voiced dental fricative /ð/ is replaced by the plosive /d/ in "dere", "dey" and "dis", a process of stopping; /ð/ is among the last consonants to be acquired, so this is expected. In contrast she produces the fricative /ʃ/ accurately in /ʃiːp/. She also adds a vowel in "horsey" and "doggy", diminutive forms that she is likely to have heard in child-directed speech, so they may be imitated and not simplifications of her own.</p>` +
        `<p>Her grammar shows rules being acquired in the order Brown described. The progressive <i>-ing</i> is present in "sleeping" and "biting", though without the auxiliary ("dey sleeping"), and she uses the preposition "in" and a plural marker, all early morphemes. Her errors are overgeneralisations: "sheeps" (line 2) adds the regular plural to a noun with an irregular zero plural, and "bited" (lines 8 and 10) adds regular <i>-ed</i> to an irregular verb. These virtuous errors cannot have been copied from adults and so are difficult for Skinner's behaviourism to explain; they support Chomsky's view that children extract and apply rules, as Berko's wug test demonstrated. Her negative "dis one not sleeping" places "not" inside the clause without an auxiliary, Bellugi's second stage, while "no biting cow" in line 12 is a formula for prohibition, perhaps one she has heard addressed to herself.</p>` +
        `<p>The mother responds to these forms with recasts, not explicit correction. "Two sheep" (line 3) and "he bit the horse" (line 9) model the standard forms within replies that accept Zara's meaning, and "they're sleeping are they" (line 5) expands her utterance by supplying the contracted auxiliary. Zara does not take up the recasts: after hearing "bit" she repeats "bited" in line 10. This suggests that she cannot yet adopt a form outside her current rule system, which fits the nativist claim that correction has limited effect, and matches Brown and Hanlon's finding that parents attend mainly to meaning. The recasts may still be useful as input that she will draw on later.</p>` +
        `<p>Semantically, Zara overextends "doggy" to a toy cow in line 8. Following Rescorla, this is a categorical overextension, based on membership of the class of four-legged animals. The mother's response is skilful scaffolding: instead of correcting, she offers a forced-choice question, "is that a dog or a cow", which makes the task manageable. After a one-second pause Zara selects "cow", confirms it with the animal sound "moo", and uses the label correctly in a three-word clause. The pause suggests processing, and the successful repair shows the mother working within Zara's zone of proximal development, as Vygotsky describes: Zara can make the distinction with help that she did not make alone. In Aitchison's terms she is packaging, refining the limits of her labels.</p>` +
        `<p>The mother's speech has many features of child-directed speech. Almost every turn ends in a question, usually with rising intonation, which hands the turn back to Zara and keeps her talking. She uses Zara's name, simple concrete lexis, repetition of Zara's words and positive evaluation ("lovely"). Her questions become more demanding: from "what have you got" (labelling) to "where do the sheep live" (location) to "what did he do" (narrating a past event) to "what shall we say to the cow" (deciding on a social response). This progression is the raising of expectations that Bruner describes, and the toy-farm game functions as a familiar format, part of the LASS.</p>` +
        `<p>Zara uses language for several of Halliday's functions. She informs ("dey sleeping": representational), creates an imaginary story in which a cow bites a horse (imaginative), expresses a judgement ("BAD doggy", with raised volume: personal) and controls the toy's behaviour ("no biting cow (.) say sorry": regulatory). The final utterance shows pragmatic learning: she reproduces the adult script for dealing with bad behaviour, including the politeness routine of apology, which adults usually teach explicitly, as a behaviourist would point out. Her ability to give the toy animals intentions and moral qualities reflects the symbolic play of Piaget's pre-operational stage.</p>` +
        `<p>Overall, the transcript is best explained by a combination of theories. Zara's overgeneralisations show an active, rule-forming learner, as nativists claim, but her vocabulary repair and extended story depend on her mother's carefully pitched questions, which supports interactionist accounts. Imitation and reinforcement seem to matter most for vocabulary and social routines, and least for grammar.</p>`) +
        `<h4>Why this is a high-level answer</h4>` +
        tb([['Assessment objective', 'Evidence'],
          ['AO1 understanding', 'Overview of age, stage and nature of the interaction; accurate reading of what each speaker is doing'],
          ['AO4 concepts and theories', 'Brown, Berko, Bellugi, Rescorla, Aitchison, Skinner, Chomsky, Brown and Hanlon, Vygotsky, Bruner, Halliday, Piaget: all applied and several evaluated'],
          ['AO5 data analysis', 'Line references and quotations; patterns identified (stopping; overgeneralisation; question progression)']]) +
        tip(`<p>Count the theorists in the model: twelve names, each tied to a line of the transcript. You do not need so many, but aim for at least five or six applied accurately.</p>`) +
        trap(`<p>Do not ignore evidence that an adult strategy did <b>not</b> work (such as the ignored recast in line 10). Noticing it and explaining it is exactly the kind of evaluation that earns top marks.</p>`) }
    ] }
  ]);
})();
