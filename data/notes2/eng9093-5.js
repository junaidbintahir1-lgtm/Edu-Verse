/* EduVerse — Cambridge International AS & A Level English Language 9093 detailed notes, part 5. Original EduVerse notes. */
(function () {
  var N = window.EVN, f = N.f, ex = N.ex, tip = N.tip, trap = N.trap, fig = N.fig, L = N.L, P = N.P, C = N.C, T = N.T, A = N.A, D = N.D, R = N.R, AX = N.AX, plot = N.plot;
  var ul = function (a) { return '<ul><li>' + a.join('</li><li>') + '</li></ul>'; };
  var tb = function (rows) { return '<table>' + rows.map(function (r, i) { return '<tr>' + r.map(function (c) { return (i ? '<td>' : '<th>') + c + (i ? '</td>' : '</th>'); }).join('') + '</tr>'; }).join('') + '</table>'; };
  var bx = function (x, y, w, h, s, c, s2) { return R(x, y, w, h, c || '') + T(x + w / 2, y + h / 2 + (s2 ? -2 : 4), s, 'middle') + (s2 ? T(x + w / 2, y + h / 2 + 12, s2, 'middle', 'sm') : ''); };
  var TXA = `"To the gentle Reader. It hath beene my chaunce of late to trauell into the North partes of this Realme, where I did obserue many thinges worthie of Note. The common people there doe liue verie hardly, and eate but little flesh; yet are they of a merrie Disposition. I asked a certaine husbandman wherefore he laboured so late in his field. He answered me, Sir, I know not how to be idle. Thou seest, good Reader, that Vertue dwelleth not onely in great houses, but is oft found in the meanest cottage."`;
  N.part('alevel/eng9093', 5, [
    { g: 'A2 · Paper 3', n: 'Language change: the history of English', s: [
      { t: 'P3.1.1 Paper 3 and the language change question', b: ul([
        `<b>Paper 3 Language Analysis</b>: 2 hours 15 minutes, 50 marks. <b>Section A Language change</b> (25 marks) and <b>Section B Child language acquisition</b> (25 marks). Answer both.`,
        `Section A gives three pieces of data: <b>Text A</b>, a prose text of about 300–400 words from any time between about <b>1500 and the present</b>; <b>Text B</b> and <b>Text C</b>, small sets of <b>corpus data</b> such as an <b>n-gram graph</b> and a <b>word or collocation table</b>.`,
        `The task: analyse how Text A shows the ways English has <b>changed over time</b>, referring to Texts B and C and to your <b>wider study</b>.`,
        `Marks: <b>AO2</b> 5 (clear, accurate writing), <b>AO4</b> 5 (concepts, theories, approaches), <b>AO5</b> 15 (analysis and synthesis of the data).`,
        `Most marks are for <b>working closely with the data</b>, so quote and classify examples from all three texts.`,
        `Spend about 65 minutes on each section, including reading time.`]) +
        `<h4>What the three texts do</h4>` +
        fig(410, 170, bx(10, 15, 120, 50, 'Text A', 'g', 'older prose text') + bx(10, 100, 120, 50, 'Texts B and C', 'b', 'n-gram, word table') + bx(280, 15, 120, 50, 'Wider study', '', 'theories, history') + bx(175, 100, 110, 50, 'Your essay', 'g', 'synthesis') + A(70, 65, 180, 100, 'd') + A(130, 125, 175, 125, 'd') + A(340, 65, 275, 100, 'd'), 'A language change answer joins three sources: the old text, the corpus data and your own knowledge.') +
        `<p><b>Text A</b> is your main source. It may be a letter, diary, pamphlet, advertisement, travel account, recipe, sermon, newspaper item, novel extract or any other prose. It might be from 1590 or from 1950. The more recent the text, the more subtle the differences from today's English, and the more you must look at lexis, semantics, style and pragmatics instead of spelling.</p><p><b>Texts B and C</b> are chosen to connect with words or patterns in Text A. An n-gram graph may show two forms competing over time. A table may show the words that most often appear beside a key word (its collocates) in two periods. You are expected to describe the pattern, link it to Text A and explain it with ideas about how language changes.</p>` +
        `<h4>A framework for the essay</h4>` +
        tb([['Area', 'What to look for in Text A'],
          ['Orthography and graphology', 'Spelling variation, letter forms, capitals, punctuation, layout'],
          ['Lexis', 'Archaic or obsolete words, borrowings, words still used, formality'],
          ['Semantics', 'Words whose meaning has shifted since the text was written'],
          ['Grammar and syntax', 'Verb endings, pronouns, auxiliaries, negation, word order, sentence length'],
          ['Pragmatics and discourse', 'Forms of address, politeness, attitudes and values, genre conventions'],
          ['Context', 'Printing, education, religion, science, empire, technology, audience']]) +
        ex(`<p>How should the 25 marks shape your answer?</p><p>AO5 carries 15 of the 25 marks, which is three fifths. So about three fifths of your sentences should contain a quoted example from Text A, B or C together with a comment on it. AO4 carries 5 marks, so name and apply perhaps three or four concepts or theories where they truly fit the data. AO2 carries 5 marks, so write in clear paragraphs with accurate terms. <b>Data first, theory in support, clear expression throughout.</b></p>`) +
        tip(`<p>Read the dates and source lines of all three texts before anything else. The date of Text A tells you which period label to use and which features to expect.</p>`) +
        trap(`<p>Do not write a prepared history of English. An essay that never quotes Text A, or that ignores Texts B and C, cannot reach the higher levels, however much knowledge it shows.</p>`) },

      { t: 'P3.1.2 A timeline of English', b: ul([
        `<b>Old English</b> (about 450–1100): Germanic language of the Anglo-Saxons; many inflections; later Norse influence.`,
        `<b>Middle English</b> (about 1100–1500): after the Norman Conquest of <b>1066</b>; thousands of French loanwords; inflections lost; Chaucer.`,
        `<b>Early Modern English</b> (about 1500–1700): printing (Caxton, <b>1476</b>), the Renaissance, Shakespeare, the King James Bible (<b>1611</b>); the Great Vowel Shift is completed.`,
        `<b>Late Modern English</b> (about 1700–1900): standardisation, dictionaries and grammars, Industrial Revolution, empire.`,
        `<b>Present-Day English</b> (about 1900 onwards): mass media, global spread, digital communication.`,
        `Dates are approximate. Change is gradual; the labels are for convenience.`]) +
        fig(420, 150, A(15, 70, 410, 70, 'd') + L(30, 62, 30, 78, '') + L(110, 62, 110, 78, '') + L(200, 62, 200, 78, '') + L(280, 62, 280, 78, '') + L(350, 62, 350, 78, '') + T(30, 96, '450', 'middle', 'sm') + T(110, 96, '1100', 'middle', 'sm') + T(200, 96, '1500', 'middle', 'sm') + T(280, 96, '1700', 'middle', 'sm') + T(350, 96, '1900', 'middle', 'sm') + T(70, 52, 'Old', 'middle') + T(155, 52, 'Middle', 'middle') + T(240, 52, 'Early Mod.', 'middle', 'g') + T(315, 52, 'Late Mod.', 'middle', 'g') + T(383, 52, 'PDE', 'middle', 'g') + R(200, 60, 210, 20, 'g fill') + T(305, 122, 'period tested in Paper 3', 'middle', 'sm') + A(305, 110, 305, 84, 'd') + D(98, 70, 'b') + T(98, 20, '1066', 'middle', 'b') + L(98, 26, 98, 62, 'b dash') + D(195, 70, 'b') + T(182, 20, '1476', 'middle', 'b') + L(195, 26, 195, 62, 'b dash'), 'The periods of English. Paper 3 texts come from about 1500 onwards. 1066 = Norman Conquest; 1476 = Caxton\'s press.') +
        `<h4>Key events and their effects on the language</h4>` +
        tb([['Date', 'Event', 'Effect on English'],
          ['5th century', 'Angles, Saxons and Jutes settle in Britain', 'Germanic core vocabulary and grammar'],
          ['8th–11th centuries', 'Viking settlement', 'Norse words (sky, egg, they, take); simpler inflections'],
          ['1066', 'Norman Conquest', 'French becomes the language of power; about 10,000 French words enter (court, judge, beef, royal)'],
          ['1476', 'Caxton sets up a printing press at Westminster', 'Texts are copied identically; the London (East Midland) dialect spreads; spelling begins to be fixed'],
          ['16th century', 'Renaissance; Reformation; English Bibles', 'Borrowing from Latin and Greek; English used for learning and religion'],
          ['1604', 'Cawdrey\'s <i>Table Alphabeticall</i>', 'First English dictionary, a list of "hard words"'],
          ['1611', 'King James Bible', 'A widely heard model of formal prose'],
          ['1755', 'Samuel Johnson\'s <i>Dictionary</i>', 'Authority for spelling and meaning'],
          ['1762', 'Robert Lowth\'s grammar', 'Prescriptive rules for "correct" usage'],
          ['18th–19th centuries', 'Industrial Revolution; British Empire', 'New technical words; borrowing from many languages; English spreads abroad'],
          ['1870', 'Elementary Education Act in England', 'Mass literacy; standard English taught in schools'],
          ['1884–1928', 'Oxford English Dictionary published in parts', 'Historical, descriptive record of words'],
          ['1922', 'BBC begins radio broadcasting', 'A standard accent (RP) is widely heard'],
          ['Late 20th century onwards', 'Internet, mobile phones, social media', 'New words and text types; informal written styles; global contact']]) +
        ex(`<p>Text A is dated 1712. Which period label fits, and what should you expect?</p><p>1712 is in the early part of <b>Late Modern English</b>. Expect: spelling close to modern but with some differences (extra capitals on nouns, "-ick" in "publick", perhaps the long s); grammar largely modern; long, balanced sentences; formal politeness; some words with older meanings. Do not expect "thou" or "-eth" in ordinary prose. <b>Dating the text tells you which features are likely and which would be surprising.</b></p>`) +
        tip(`<p>Learn six dates firmly: 1066, 1476, 1611, 1755, 1762, 1870. A date attached to a named cause of change is strong AO4 knowledge in very few words.</p>`) +
        trap(`<p>Do not call a text from 1600 "Old English". Old English ended about 1100 and is unreadable without study. Shakespeare wrote Early Modern English.</p>`) },

      { t: 'P3.1.3 Early Modern English: spelling, letters and punctuation', b: ul([
        `Before standardisation, <b>spelling varied</b>, even inside one text. Writers and printers spelled by sound and habit.`,
        `<b>u and v</b> were one letter with two shapes: v at the start of a word, u inside (<i>vnder</i>, <i>loue</i>). <b>i and j</b> likewise (<i>iudge</i>).`,
        `The <b>long s (ſ)</b> was used at the start and middle of words until about 1800 (<i>ſeaſon</i>).`,
        `Extra <b>final -e</b> and <b>doubled consonants</b>: <i>goode</i>, <i>sonne</i>, <i>shippe</i>. <b>y</b> and <b>i</b> were interchangeable: <i>tyme</i>, <i>verie</i>.`,
        `<b>Capital letters</b> were used freely for important nouns, especially 1650–1750.`,
        `<b>Punctuation</b> marked pauses for reading aloud more than grammar. Apostrophes showed omission (<i>lov'd</i>) before they showed possession.`]) +
        `<h4>Features and explanations</h4>` +
        tb([['Feature', 'Example', 'Explanation to give'],
          ['Variable spelling', '<i>beene / bene / been</i>', 'No authoritative dictionary yet; spelling reflected pronunciation and printer\'s choice'],
          ['u / v by position', '<i>vp, haue</i>', 'Graphs were positional variants, not separate letters; separated in the 17th century'],
          ['i / j', '<i>ioy, maiestie</i>', 'j began as a decorated i; separated in the 17th century'],
          ['Long s', '<i>ſtrange, poſſeſs</i>', 'Inherited from handwriting; dropped by printers around 1800 because it was confused with f'],
          ['Final -e', '<i>olde, booke</i>', 'A relic of Middle English endings; printers also added letters to even out lines'],
          ['-ie for -y', '<i>verie, merrie</i>', 'Alternative convention; -y became standard later'],
          ['-ick', '<i>publick, musick</i>', 'Standard in Johnson\'s time; simplified in the 19th century'],
          ['Contractions with macron or tilde', '<i>frõ</i> for from', 'Handwriting habit used by printers to save space'],
          ['<i>ye</i> for "the"', '<i>ye olde</i>', 'y stood for the old letter thorn (þ = th); it was pronounced "the"'],
          ['Capitalised nouns', 'the <i>Honour</i> of the <i>Nation</i>', 'Emphasis; fashion; declined after about 1750'],
          ['Ampersand and abbreviations', '<i>&amp;, wch, yr</i>', 'Common in letters and diaries to save time and paper']]) +
        `<h4>Why spelling settled</h4><p>Printing created the need and the means for uniformity. Printers wanted books that could be sold anywhere, so they tended to follow London practice. By about 1650 printed spelling was largely fixed, although private letters stayed variable much longer. Dictionaries, especially Johnson's in 1755, then gave an authority that people could consult. Because spelling was fixed while pronunciation went on changing, English spelling often records old sounds: the <i>k</i> in "knight" and the <i>gh</i> in "light" were once pronounced.</p>` +
        ex(`<p><b>Example text (written for these notes in the style of about 1600):</b> "I haue receiued your louing letter, and am verie glad to heare that you are in good health, for the which I thanke God. I pray you ſend me worde how my ſonne doth."</p><p><b>Model paragraph.</b> The orthography is typical of Early Modern English before standardisation. The graph &lt;u&gt; represents the consonant /v/ in the medial position in "haue", "receiued" and "louing", which shows that u and v were still positional variants of one letter. The long s appears initially in "ſend" and "ſonne", while the round s is kept for word endings, as it would be in a word such as "is". Final &lt;-e&gt; in "heare", "thanke" and "worde" and the doubled consonant in "ſonne" are survivals of older spelling habits that were regularised once printers and, later, dictionaries promoted fixed forms. The spelling "verie" with &lt;-ie&gt; shows that &lt;y&gt; and &lt;ie&gt; were alternatives. None of these features changes the sound of the words; they are differences of convention. <b>Techniques: identify the feature, give the linguistic term, explain with context of standardisation.</b></p>`) +
        tip(`<p>Put graphemes (letters) in angle brackets, such as &lt;u&gt;, and sounds in slashes, such as /v/. This small habit shows the examiner that you separate spelling from pronunciation.</p>`) +
        trap(`<p>Never say that people in the past "could not spell" or "made mistakes". There was no single correct spelling to break. Describe variation, and explain it by the lack of a standard.</p>`) },

      { t: 'P3.1.4 Early Modern English: grammar and syntax', b: ul([
        `<b>Second-person pronouns</b>: <i>thou/thee/thy</i> (singular, familiar or to an inferior) and <i>ye/you/your</i> (plural, or singular polite). <i>Thou</i> faded from standard use during the 17th century.`,
        `<b>Verb endings</b>: <i>-est</i> with thou (<i>thou knowest</i>); <i>-eth</i> for third person singular (<i>she knoweth</i>), replaced by <i>-s</i>. <i>Hath</i> and <i>doth</i> lasted longest.`,
        `<b>Do-support</b> was not yet fixed: questions and negatives could be formed without <i>do</i> (<i>Know you not?</i> <i>I think not so</i>), and <i>do</i> could appear in plain statements (<i>I did observe</i>).`,
        `<b>Multiple negation</b> and <b>double comparatives</b> (<i>most unkindest</i>) were acceptable for emphasis.`,
        `<b>Be</b> as perfect auxiliary with verbs of motion: <i>he is come</i>. <b>His</b> often served for <i>its</i>; <b>which</b> could refer to people.`,
        `<b>Syntax</b>: long sentences with many subordinate clauses, modelled on Latin; freer word order.`]) +
        `<h4>The pronoun system</h4>` +
        tb([['', 'Subject', 'Object', 'Possessive', 'Used for'],
          ['Singular familiar', 'thou', 'thee', 'thy / thine', 'Close friends, children, servants, God, insults'],
          ['Plural, or singular polite', 'ye (later you)', 'you', 'your / yours', 'More than one person; a superior or a stranger']]) +
        `<p>The choice between <i>thou</i> and <i>you</i> was <b>pragmatic</b>. It showed power and closeness, like <i>tu</i> and <i>vous</i> in French. Using <i>thou</i> to a stranger could be an insult. As society became more mobile and politeness more important, speakers avoided the risk and used <i>you</i> for everyone. By 1700 <i>thou</i> survived mainly in religion, poetry and some regional dialects.</p>` +
        `<h4>Verb forms</h4>` +
        tb([['Early Modern form', 'Present-day form', 'Comment'],
          ['he goeth, she saith', 'he goes, she says', '-s spread from northern dialects; -eth became formal, then archaic'],
          ['thou art, thou hast, thou wilt', 'you are, you have, you will', 'Lost with thou'],
          ['Went he? / What say you?', 'Did he go? / What do you say?', 'Inversion of subject and main verb; do-support later became compulsory'],
          ['I know not / I care not', 'I do not know / I do not care', 'Negative after the main verb'],
          ['I did see him (unstressed)', 'I saw him', 'Non-emphatic do later lost in statements'],
          ['The ship is arrived', 'The ship has arrived', 'Be-perfect with motion and change verbs'],
          ['spake, holp, digged', 'spoke, helped, dug', 'Some past tense forms have changed']]) +
        `<h4>Sentence style</h4><p>Educated writers admired Latin and copied its long, periodic sentences, with many subordinate clauses and the main verb delayed. Punctuation was lighter and less regular, so a single "sentence" may run for a whole paragraph, joined by <i>and</i>, <i>for</i>, <i>which</i> and <i>whereby</i>. From the later 17th century a plainer style was encouraged for science and journalism, and sentence length has, on average, fallen ever since.</p>` +
        ex(`<p><b>Example text (written for these notes in the style of about 1590):</b> "Thinke not, good Master Hale, that I haue forgot thee. Thou knowest I loue thee well. What saith thy brother? Commeth he not to London this yeere?"</p><p><b>Model paragraph.</b> The writer addresses his reader with the familiar second-person singular forms "thee", "thou" and "thy", which in this period signalled closeness between equals or friends; a present-day writer has only "you" and must show warmth by other means. The verb "knowest" carries the second-person inflection <i>-est</i>, and "saith" and "commeth" carry the third-person <i>-eth</i>, endings that were later replaced by zero and by <i>-s</i>. Negation and question formation are also different. The imperative "Thinke not" places the negative particle after the main verb, and the interrogatives "What saith thy brother?" and "Commeth he not" invert subject and lexical verb, where Present-Day English requires the dummy auxiliary: "Do not think", "What does your brother say?", "Is he not coming". The text therefore predates the regularisation of do-support. <b>Techniques: pronoun system, inflections, syntax of negatives and questions, comparison with the modern equivalent.</b></p>`) +
        tip(`<p>For each grammatical feature you spot, write the Present-Day English version beside it. The contrast is your evidence of change, and it proves that you understand the old form.</p>`) +
        trap(`<p><i>Thou</i> was not the "formal" pronoun. It sounds grand today only because we know it from prayers and old plays. In its own time it was the familiar form.</p>`) },

      { t: 'P3.1.5 Early Modern English: the growth of vocabulary', b: ul([
        `The Renaissance brought a flood of <b>loanwords from Latin and Greek</b> for learning, science and the arts: <i>education, skeleton, atmosphere, crisis</i>.`,
        `Critics called showy Latin borrowings <b>inkhorn terms</b>. The <b>inkhorn controversy</b> was an early argument between purists and innovators.`,
        `Trade and exploration brought words from <b>French, Italian, Spanish, Dutch, Arabic, Persian</b> and languages of the Americas and Asia.`,
        `Writers also <b>coined</b> words by affixation, compounding and conversion. Shakespeare is the first recorded user of many.`,
        `Borrowing created <b>sets of synonyms</b> at different levels of formality: <i>ask</i> (Germanic), <i>question</i> (French), <i>interrogate</i> (Latin).`,
        `Many words in older texts are now <b>archaic</b> (old-fashioned) or <b>obsolete</b> (no longer used).`]) +
        `<h4>Sources of new words, 1500–1700</h4>` +
        tb([['Source', 'Why', 'Examples'],
          ['Latin', 'Language of scholarship, law, the Church', 'exist, necessary, species, formula, industrial'],
          ['Greek', 'Science, medicine, philosophy', 'chaos, climax, pneumonia, theory'],
          ['French', 'Fashion, diplomacy, war, food', 'detail, passport, vogue, ticket'],
          ['Italian', 'Music, art, architecture, trade', 'opera, balcony, sonnet, traffic'],
          ['Spanish and Portuguese', 'Exploration, the Americas', 'cargo, mosquito, tobacco, banana'],
          ['Dutch', 'Seafaring and painting', 'yacht, deck, landscape, sketch'],
          ['Arabic, Persian, Turkish, Hindi', 'Trade with the East', 'coffee, sherbet, bazaar, pundit']]) +
        `<h4>The inkhorn controversy</h4><p>An inkhorn was a small container for ink. "Inkhorn terms" were long words taken from Latin that critics thought were used to show off. Some writers argued that English should be kept "clean and pure" and should make new words from its own roots. Others replied that English needed new words to deal with new knowledge. Many inkhorn terms survived (<i>capacity, celebrate, fact</i>) and others died (<i>fatigate</i>, to tire; <i>expede</i>, to make happen). The argument is the same one that is heard today about text-speak or business jargon, and it shows that <b>complaints about language change are themselves very old</b>.</p>` +
        `<h4>Three layers of English lexis</h4>` +
        tb([['Germanic (everyday)', 'French (polite)', 'Latin (learned)'],
          ['rise', 'mount', 'ascend'],
          ['ask', 'question', 'interrogate'],
          ['kingly', 'royal', 'regal'],
          ['fire', 'flame', 'conflagration'],
          ['holy', 'sacred', 'consecrated']]) +
        `<h4>Archaic and obsolete words to recognise</h4>` +
        tb([['Word', 'Meaning', 'Word', 'Meaning'],
          ['wherefore', 'why', 'anon', 'soon'],
          ['whither / whence', 'to where / from where', 'ere', 'before'],
          ['hither / thither', 'to here / to there', 'oft', 'often'],
          ['forsooth', 'truly', 'prithee', 'I pray thee; please'],
          ['methinks', 'it seems to me', 'perchance', 'perhaps'],
          ['betwixt', 'between', 'husbandman', 'farmer'],
          ['apothecary', 'pharmacist', 'physic', 'medicine']]) +
        ex(`<p><b>Example sentence (written for these notes in the style of about 1650):</b> "The Physician did prescribe a Decoction of herbs to fortifie the Stomack, and bade the sicke man abstaine from flesh."</p><p><b>Analysis.</b> The lexis shows the layered sources of Early Modern vocabulary. "Physician", "prescribe", "Decoction", "fortifie" and "abstaine" are Latinate, reaching English directly or through French, and they cluster in the field of medicine, which reflects the prestige of classical learning in the professions. Beside them stand plain Germanic words: "sicke", "man", "bade" and "flesh". "Bade", the past tense of "bid", is now archaic, and "flesh" is used in its older, wider sense of meat for eating, which Present-Day English has narrowed. The spelling "Stomack" and the capitalised nouns are typical of the 17th century. <b>Techniques: etymology, semantic field, archaism, semantic narrowing, orthography.</b></p>`) +
        tip(`<p>You are not expected to know the origin of every word. A reliable guide: short, common words are usually Germanic; long words ending in <i>-tion, -ity, -ate, -ous</i> are usually Latinate.</p>`) +
        trap(`<p>"Archaic" and "obsolete" are different. An archaic word is still understood and used for special effect (<i>thou</i>, <i>behold</i>). An obsolete word has gone out of use (<i>fatigate</i>).</p>`) },

      { t: 'P3.1.6 Standardisation and prescriptivism', b: ul([
        `<b>Standardisation</b> is the process by which one variety becomes the accepted norm for writing and public use.`,
        `<b>Haugen's four stages</b>: <b>selection</b> of a variety, <b>codification</b> of its forms, <b>elaboration</b> of its functions, <b>acceptance</b> (implementation) by the community.`,
        `For English the selected variety was the <b>East Midland dialect</b> of London, Oxford and Cambridge, spread by <b>printing</b> from 1476.`,
        `Codifiers: <b>Samuel Johnson</b>, <i>A Dictionary of the English Language</i> (1755); <b>Robert Lowth</b>, <i>A Short Introduction to English Grammar</i> (1762); <b>Lindley Murray</b>, <i>English Grammar</i> (1795).`,
        `<b>Prescriptivism</b>: the belief that there are correct forms that should be taught and protected. <b>Descriptivism</b>: the study of how language is actually used, without judgement.`,
        `Many 18th-century "rules" were based on Latin or logic, not on English usage.`]) +
        fig(410, 110, bx(5, 25, 90, 46, 'Selection', 'g', 'choose variety') + A(95, 48, 108, 48, 'd') + bx(108, 25, 94, 46, 'Codification', '', 'fix the forms') + A(202, 48, 215, 48, 'd') + bx(215, 25, 92, 46, 'Elaboration', '', 'widen its uses') + A(307, 48, 320, 48, 'd') + bx(320, 25, 86, 46, 'Acceptance', 'b', 'people adopt') + T(50, 92, 'London dialect', 'middle', 'sm') + T(155, 92, 'dictionaries', 'middle', 'sm') + T(261, 92, 'law, science', 'middle', 'sm') + T(363, 92, 'schools', 'middle', 'sm'), 'Haugen\'s model of standardisation, with an English example of each stage.') +
        `<h4>The 18th-century urge to fix English</h4><p>In the early 1700s writers such as Jonathan Swift complained that English was decaying and proposed an academy, like the one in France, to "fix" the language for ever. No academy was created. Instead, authority came from books. Johnson began his dictionary hoping to fix the language, but in his preface he admitted that no dictionary can stop change. His work was still hugely influential: it gave fixed spellings and illustrated meanings with quotations.</p>` +
        `<h4>Some prescriptive rules and where they came from</h4>` +
        tb([['Rule', 'Example condemned', 'Origin'],
          ['No double negatives', 'I did not see nothing', 'Logic: "two negatives make a positive" (Lowth)'],
          ['Do not end a sentence with a preposition', 'the man I spoke to', 'Latin grammar; style preference'],
          ['Do not split an infinitive', 'to boldly go', 'Latin infinitives are one word; a 19th-century rule'],
          ['Use "whom" for objects', 'Who did you see?', 'Preservation of older case forms'],
          ['"Different from", not "different to/than"', 'different to mine', 'Latin etymology']]) +
        `<p>These rules shaped formal written English and are still taught, but they describe a preferred style, not the natural grammar of English. Double negatives, for example, were normal in Chaucer and Shakespeare and remain normal in many dialects.</p>` +
        `<h4>Prescriptive and descriptive attitudes compared</h4>` +
        tb([['', 'Prescriptivist', 'Descriptivist'],
          ['Aim', 'To say how language should be used', 'To record how language is used'],
          ['View of change', 'Often decay or carelessness', 'Natural and inevitable; neither good nor bad'],
          ['View of variation', 'One correct standard; other forms are errors', 'All varieties are rule-governed; the standard is one dialect with social prestige'],
          ['Typical statement', '"That is wrong."', '"That is non-standard" or "That is a newer form."']]) +
        ex(`<p>Text A, dated 1770, contains: "It is a Publick Duty, to which no Man of Sense will object." How does this reflect its period?</p><p><b>Model paragraph.</b> The text belongs to the decades just after the great codifying works of Johnson (1755) and Lowth (1762), and it shows their influence. The preposition is carefully placed before the relative pronoun in "to which no Man... will object", avoiding the stranded preposition ("which no man will object to") that prescriptive grammarians condemned on the model of Latin. The spelling "Publick" with &lt;-ck&gt; is the form recorded in Johnson's dictionary, later simplified. Capitalisation of the nouns "Duty", "Man" and "Sense" follows a fashion that was already declining by 1770. In Haugen's terms, the text reflects the codification stage of standardisation: spelling and formal syntax are close to fixed, though not yet identical to present norms. <b>Techniques: date linked to codifiers, named prescriptive rule, Haugen's model applied.</b></p>`) +
        tip(`<p>Use "standard" and "non-standard" in your own writing, not "correct" and "incorrect". This shows a descriptive, linguistic approach, which is what the syllabus expects of you.</p>`) +
        trap(`<p>Johnson did not write the first English dictionary. Earlier ones existed, starting with Cawdrey's list of hard words in 1604. Johnson's was the first to be widely treated as an authority.</p>`) },

      { t: 'P3.1.7 Late Modern and Present-Day English', b: ul([
        `<b>1700–1900</b>: grammar and spelling are close to modern; the main changes are in <b>vocabulary</b>, <b>style</b> and <b>pragmatics</b>.`,
        `The <b>Industrial Revolution</b> and <b>science</b> created thousands of terms, many from Latin and Greek roots: <i>locomotive, telegraph, oxygen, photograph</i>.`,
        `<b>Empire and trade</b> brought loanwords from around the world: <i>bungalow, pyjamas, safari, kangaroo, tycoon</i>.`,
        `Older texts tend to be <b>more formal and more elaborate</b>: long sentences, polite formulas, Latinate lexis.`,
        `<b>20th and 21st centuries</b>: <b>informalisation</b>, American influence, mass media, <b>technology</b> (email, texting, social media), awareness of <b>inclusive language</b>.`,
        `New text types have blended speech and writing.`]) +
        `<h4>What to look for in a text from 1750–1950</h4>` +
        tb([['Area', 'Typical older feature', 'Present-day tendency'],
          ['Sentence length', 'Long, with several subordinate clauses and semi-colons', 'Shorter; more simple and compound sentences'],
          ['Address and politeness', '"Sir, I have the honour to remain your obedient servant"', '"Dear Sam... Best wishes"'],
          ['Lexis', 'Formal, Latinate; euphemism for the body and money', 'More colloquial and direct'],
          ['Contractions', 'Rare in print', 'Common, even in journalism and business'],
          ['Modal verbs', '<i>shall</i>, <i>ought to</i>, <i>may</i> for permission', '<i>will</i>, <i>should</i>, <i>can</i>; rise of <i>have to</i>, <i>going to</i>'],
          ['Subjunctive', '"If it be true..."', '"If it is true..."'],
          ['Gender', 'Generic <i>he</i>, <i>man</i>, <i>mankind</i>; <i>authoress</i>', 'Singular <i>they</i>, <i>people</i>, <i>humanity</i>; <i>author</i> for all'],
          ['Punctuation', 'Heavy: many commas, semi-colons, dashes', 'Lighter']]) +
        `<h4>Technology and English</h4>` +
        tb([['Technology', 'Effects'],
          ['Printing (from 1476)', 'Standard spelling; wide distribution; fixed texts'],
          ['Telegraph (19th century)', 'Compressed "telegraphic" style because each word cost money'],
          ['Radio, film, television (20th century)', 'Spread of standard accents, then of American and informal styles'],
          ['Computers and the internet', 'New lexis (<i>download, blog, spam</i>); old words with new senses (<i>mouse, cloud, stream, tablet</i>)'],
          ['Texting and social media', 'Abbreviations, initialisms, emoji, hashtags; writing that imitates speech; rapid spread of new words']]) +
        `<p>The linguist <b>David Crystal</b> has argued that texting and online language are not destroying English. Abbreviations are old (the Victorians enjoyed them too), users know when to switch to a formal style, and playing with language needs skill. This is a descriptive view that you can set against popular complaints.</p>` +
        `<h4>Informalisation</h4><p>Since about 1900, public English has moved closer to conversation. <b>Sharon Goodman</b> called this <b>informalisation</b>, and <b>Norman Fairclough</b> used the term <b>conversationalisation</b>: institutions such as banks, governments and broadcasters now address people in a friendly, personal style. Compare a 1930s notice, "Patrons are requested to refrain from smoking", with a modern one, "Thanks for not smoking". Social changes lie behind this: less rigid class divisions, mass media, advertising and the wish of organisations to seem approachable.</p>` +
        ex(`<p><b>Example text (written for these notes in the style of an 1890s advertisement):</b> "Messrs. Hartley beg to inform the Nobility and Gentry that they have lately received a superior assortment of Ladies' Mantles, which may be inspected at their Establishment daily."</p><p><b>Model paragraph.</b> Although the spelling and grammar are those of Present-Day English, the text is clearly of its time in lexis and pragmatics. The advertiser adopts a deferential stance through the formula "beg to inform", in which the verb "beg" performs negative politeness towards social superiors, and the audience is named by rank as "the Nobility and Gentry", reflecting a society ordered openly by class. The lexis is formal and Latinate ("superior assortment", "inspected", "Establishment"), and "Mantles", meaning loose cloaks, is now archaic, having dropped out of use with the fashion. The modal "may" grants permission politely. A modern advertisement would be likely to use direct second-person address, imperatives and informal lexis ("Come and see our new range"), a contrast that illustrates Goodman's concept of informalisation. <b>Techniques: pragmatics of politeness, formality of lexis, archaism linked to cultural change, theory applied.</b></p>`) +
        tip(`<p>When Text A is recent (say 1900–1980), do not hunt for spelling differences that are not there. Focus on formality, politeness, gender representation, attitudes, and words whose meanings or connotations have shifted.</p>`) +
        trap(`<p>Do not claim that a text is "more complex because people then were more educated". Mass literacy came late. The formal style reflects who wrote and read printed texts, and the conventions of the genre at that time.</p>`) }
    ] },

    { g: 'A2 · Paper 3', n: 'Language change: processes, causes and theories', s: [
      { t: 'P3.2.1 Lexical change: how new words are made', b: ul([
        `<b>Neologism</b>: a new word or expression. Most new words are made from existing material.`,
        `<b>Borrowing</b> (loanwords) from other languages. <b>Coinage</b>: a completely new invention (rare).`,
        `<b>Compounding</b>: two words joined (<i>laptop</i>). <b>Blending</b>: parts of two words merged (<i>brunch</i>).`,
        `<b>Affixation</b>: adding a prefix or suffix (<i>unfriend, selfie</i>). <b>Conversion</b>: a change of word class with no change of form (<i>to google, a big ask</i>).`,
        `<b>Clipping</b>: shortening (<i>exam, app</i>). <b>Back-formation</b>: removing a supposed affix (<i>edit</i> from <i>editor</i>).`,
        `<b>Acronym</b>: initials said as a word (<i>radar</i>). <b>Initialism</b>: initials said as letters (<i>DVD</i>). <b>Eponym</b>: from a name (<i>sandwich, hoover</i>).`]) +
        `<h4>Word-formation processes</h4>` +
        tb([['Process', 'How it works', 'Examples'],
          ['Borrowing', 'A word is taken from another language', 'ballet (French), yoga (Sanskrit), tsunami (Japanese), safari (Swahili, from Arabic)'],
          ['Compounding', 'Whole words combine', 'railway, bookshop, smartphone, crowdfund'],
          ['Blending', 'Parts of words combine', 'smog (smoke + fog), motel, podcast, brunch'],
          ['Derivation by prefix', 'Affix added at the front', 'disconnect, rewind, microplastic, cyberspace'],
          ['Derivation by suffix', 'Affix added at the end', 'blogger, clickable, vaccination, kindness'],
          ['Conversion', 'New word class, same form', 'to email, to text, a download, to friend'],
          ['Clipping', 'Part of the word is cut', 'phone, flu, fridge, bus (from omnibus), pram'],
          ['Back-formation', 'A shorter word is made by removing a real or apparent affix', 'televise (from television), burgle (from burglar), donate'],
          ['Acronym', 'Initials pronounced as a word', 'laser, scuba, NATO, PIN'],
          ['Initialism', 'Initials pronounced letter by letter', 'BBC, USB, ATM'],
          ['Eponym', 'From a person or brand name', 'cardigan, diesel, biro, wellington'],
          ['Coinage', 'A wholly new form', 'quiz (origin uncertain), some brand names'],
          ['Reduplication', 'Repetition with or without change', 'zigzag, hush-hush, flip-flop']]) +
        `<h4>Why new words are needed</h4><p>The simplest explanation is the <b>lexical gap</b>: a new thing or idea has no name, so a word is made or borrowed. Inventions (<i>telephone</i>), discoveries (<i>oxygen</i>), social changes (<i>teenager</i>, first common in the mid 20th century) and contact with other cultures (<i>curry</i>) all create gaps. Other words appear for social reasons: slang marks membership of a group, euphemisms replace words that have become uncomfortable, and brand names are invented to sell.</p>` +
        `<h4>The life of a new word</h4><p>Most neologisms die quickly. A word survives if it is useful, easy to say, spread by influential people or media, and not replaced by a rival. Dictionaries add a word only after it has been used widely for some years. This fits Aitchison's sequence (see P3.3.2): potential, implementation, diffusion, codification.</p>` +
        ex(`<p>Classify the formation of these words, which might be highlighted in a word table: (a) <i>staycation</i> (b) <i>babysit</i> (c) <i>to message</i> (d) <i>ad</i> (e) <i>anti-vaxxer</i>.</p><p>(a) <b>Blend</b> of "stay" and "vacation". (b) <b>Back-formation</b> from "babysitter", itself a compound. (c) <b>Conversion</b> of the noun "message" to a verb. (d) <b>Clipping</b> of "advertisement". (e) <b>Affixation</b>: the prefix "anti-" and suffix "-er" added to "vax", which is a <b>clipping</b> of "vaccine". <b>One word can show more than one process.</b></p>`) +
        tip(`<p>If Text A or the word table contains a word that did not exist at an earlier date, name its formation process and give the social or technological cause. That is one tidy AO5 + AO4 point in two sentences.</p>`) +
        trap(`<p>Do not confuse blends and compounds. In a compound both words are whole (<i>keyboard</i>). In a blend at least one word has lost a part (<i>brunch</i>).</p>`) },

      { t: 'P3.2.2 Semantic change: how meanings shift', b: ul([
        `<b>Broadening</b> (generalisation): a meaning becomes wider. <b>Narrowing</b> (specialisation): a meaning becomes more specific.`,
        `<b>Amelioration</b>: a meaning becomes more positive. <b>Pejoration</b>: a meaning becomes more negative.`,
        `<b>Weakening</b> (bleaching): a word loses force. <b>Metaphor</b>: a word gains a new sense by comparison.`,
        `<b>Euphemism</b> replaces a taboo or unpleasant term; the euphemism itself may then become tainted and be replaced (the "euphemism treadmill").`,
        `Words often keep old senses beside new ones: this is <b>polysemy</b>.`,
        `When reading old texts, beware of <b>familiar words with unfamiliar meanings</b>.`]) +
        fig(410, 164, T(100, 16, 'Broadening', 'middle', 'g') + C(100, 85, 18, 'g fill') + C(100, 85, 50, 'g dash') + A(100, 67, 100, 40, 'd') + A(100, 103, 100, 130, 'd') + A(82, 85, 55, 85, 'd') + A(118, 85, 145, 85, 'd') + T(100, 154, 'meaning grows', 'middle', 'sm') + T(310, 16, 'Narrowing', 'middle', 'b') + C(310, 85, 50, 'b dash') + C(310, 85, 18, 'b fillb') + A(310, 37, 310, 64, 'd') + A(310, 133, 310, 106, 'd') + A(262, 85, 289, 85, 'd') + A(358, 85, 331, 85, 'd') + T(310, 154, 'meaning shrinks', 'middle', 'sm'), 'Broadening: a word comes to cover more. Narrowing: a word comes to cover less.') +
        `<h4>Types of semantic change with examples</h4>` +
        tb([['Process', 'Word', 'Earlier meaning', 'Later meaning'],
          ['Broadening', 'holiday', 'a holy day', 'any day without work'],
          ['Broadening', 'bird', 'a young bird', 'any bird'],
          ['Broadening', 'dog', 'one strong breed', 'all dogs'],
          ['Narrowing', 'meat', 'food of any kind', 'animal flesh as food'],
          ['Narrowing', 'deer', 'any animal', 'one kind of animal'],
          ['Narrowing', 'girl', 'a young person of either sex', 'a female child'],
          ['Narrowing', 'starve', 'to die', 'to die or suffer from hunger'],
          ['Amelioration', 'nice', 'foolish, ignorant', 'pleasant'],
          ['Amelioration', 'pretty', 'cunning, clever', 'attractive'],
          ['Amelioration', 'knight', 'boy, servant', 'man of noble rank'],
          ['Pejoration', 'silly', 'happy, blessed', 'foolish'],
          ['Pejoration', 'villain', 'farm worker', 'wicked person'],
          ['Pejoration', 'cunning', 'knowledgeable', 'sly'],
          ['Weakening', 'awful', 'inspiring awe', 'very bad; or just an intensifier ("awfully nice")'],
          ['Weakening', 'terribly, literally', 'causing terror; in a literal sense', 'very; used for emphasis'],
          ['Metaphor', 'mouse, virus, web', 'animal; infection; spider\'s net', 'computer senses added'],
          ['Slang reversal', 'wicked, sick', 'evil; ill', 'excellent (informal)']]) +
        `<h4>Why meanings change</h4><p>Meanings shift because the world changes (a "carriage" was once drawn by horses), because society's attitudes change, and because speakers stretch words for effect. Strong words used often lose their force, so new intensifiers are always needed. Words for women and for lower social classes have often undergone pejoration: <i>mistress</i> and <i>master</i>, <i>spinster</i> and <i>bachelor</i> began as parallel terms, but the female terms gained negative connotations, which reflects social attitudes (see P4 on language and gender).</p>` +
        `<h4>Political correctness and language reform</h4><p>From the later 20th century, many speakers and institutions have deliberately replaced terms seen as offensive or excluding: <i>firefighter</i> for <i>fireman</i>, <i>chair</i> for <i>chairman</i>, <i>disabled people</i> for older labels. Supporters argue that language shapes attitudes, an idea linked to linguistic relativity (see P4.2). Critics complain of restriction or of the euphemism treadmill. This is an example of conscious, planned change, unlike most semantic change, which is gradual and unplanned.</p>` +
        ex(`<p><b>Example sentence (written for these notes in the style of 1680):</b> "He was a nice fellow in his diet, and would eat no meat but bread and a little cheese; his neighbours thought him silly, yet he was a cunning man of business."</p><p><b>Model paragraph.</b> Several words here are false friends for a modern reader, because their forms survive but their senses have moved. "Nice" means fussy or over-particular, a stage in the word's long amelioration from "foolish" to "pleasant". "Meat" must have its older, broad sense of "food", since it includes "bread" and "cheese"; the word has since undergone narrowing to animal flesh. "Silly" is likely to mean harmless or simple, part of its pejoration from "blessed" to "foolish", and "cunning" is a term of praise meaning skilful, before its pejoration to "sly". Read with present-day meanings, the sentence would be contradictory, so the context of the 17th century is necessary to recover its sense. <b>Techniques: identify the shifted word, use context to prove the older sense, name the process.</b></p>`) +
        tip(`<p>If a common word in Text A seems odd in its sentence, suspect semantic change. Work out its meaning from context, state the present-day meaning, and name the process that links them.</p>`) +
        trap(`<p>Amelioration and pejoration are about <b>value</b> (better or worse). Broadening and narrowing are about <b>range</b> (more or fewer things). A word can change in both ways, so check which you mean.</p>`) },

      { t: 'P3.2.3 Changes in sounds, grammar and spelling', b: ul([
        `<b>Phonological change</b>: pronunciation shifts over time, often leaving spelling behind.`,
        `The <b>Great Vowel Shift</b> (about 1400–1700): the long vowels of English moved upward in the mouth; the highest became diphthongs.`,
        `Other sound changes: loss of /k/ in <i>knee</i>, of /x/ (written <i>gh</i>) in <i>night</i>, of /r/ after vowels in many accents.`,
        `<b>Grammatical change</b> is slow: loss of inflections, fixed word order (S V O), growth of auxiliary verbs and the progressive.`,
        `<b>Regularisation</b> (analogy): irregular forms become regular (<i>holp → helped</i>).`,
        `<b>Orthographic change</b>: from variation to a fixed standard; later small reforms (American <i>color</i>, <i>center</i>).`]) +
        `<h4>The Great Vowel Shift in outline</h4>` +
        tb([['Word', 'Middle English vowel (roughly)', 'Sound today', 'Modern rhyme guide for the old sound'],
          ['time', '/iː/', '/aɪ/', 'like "team"'],
          ['house', '/uː/', '/aʊ/', 'like "hoose"'],
          ['see', '/eː/', '/iː/', 'like "say"'],
          ['name', '/aː/', '/eɪ/', 'like "nahm"'],
          ['moon', '/oː/', '/uː/', 'like "moan"'],
          ['stone', '/ɔː/', '/əʊ/', 'like "stawn"']]) +
        `<p>The shift explains why English vowel letters have different values from the same letters in other European languages, and why spelling and sound match so poorly: spelling was being fixed by printers at the same time as the vowels were moving. In an older text, rhymes or puns that no longer work can be evidence of earlier pronunciation.</p>` +
        `<h4>Long-term grammatical trends</h4>` +
        tb([['Trend', 'Explanation', 'Example'],
          ['From synthetic to analytic', 'Meaning once shown by word endings is now shown by word order and small grammatical words', 'Old English had case endings on nouns; today we use prepositions and position'],
          ['Loss of verb inflections', 'Endings reduced to -s, -ed, -ing', 'thou goest → you go'],
          ['Growth of auxiliaries', 'do, be, have and modals carry tense, aspect, questions and negation', 'I go not → I do not go'],
          ['Rise of the progressive', 'be + -ing has spread steadily, including the progressive passive', 'the house is building (18th c.) → the house is being built'],
          ['Regularisation by analogy', 'Rare irregular forms copy the main pattern', 'shoon → shoes; clomb → climbed'],
          ['Decline of the subjunctive and of "whom" and "shall"', 'Formal distinctions weaken', 'if I were / if I was; who(m)'],
          ['New quotatives and intensifiers', 'Recent spoken changes', 'She was like, "No way"; so not ready']]) +
        `<h4>Ease of articulation</h4><p>Many sound changes make words easier to say. <b>Omission</b> drops sounds (the /t/ in <i>castle</i>). <b>Assimilation</b> makes neighbouring sounds alike (<i>handbag</i> said as "hambag"). Speakers save effort, as long as they are still understood. Complaints about "lazy" speech usually describe these normal processes.</p>` +
        ex(`<p>Text A (1740) contains: "The new Bridge is building at great Expence; and the Workmen are oft hinder'd by the Tide." Comment on grammar and orthography.</p><p><b>Model paragraph.</b> The clause "The new Bridge is building" uses an active progressive form with passive meaning, known as the passival; the modern progressive passive "is being built" only became established in the late 18th and 19th centuries, so the text predates a grammatical innovation that some writers of the time condemned as clumsy. The elided past participle "hinder'd" uses an apostrophe to mark the omitted vowel, a printing convention showing that the <i>-ed</i> ending was not pronounced as a separate syllable. "Expence" with &lt;c&gt; is a spelling variant later fixed as "expense", and the capitalised common nouns follow 18th-century practice. The adverb "oft" is now archaic, replaced by "often". <b>Techniques: precise grammatical label, modern equivalent, link to date, orthographic convention explained.</b></p>`) +
        tip(`<p>You will not be asked for a phonetic transcription, but one sentence showing you know why spelling and sound diverge (printing fixed spelling during the Great Vowel Shift) is useful wider knowledge.</p>`) +
        trap(`<p>Do not exaggerate grammatical difference. The core grammar of a 1650 text is the same as today's. Pick out the specific points of difference and name them exactly.</p>`) },

      { t: 'P3.2.4 Causes of language change', b: ul([
        `<b>Internal causes</b> come from inside the language system: ease of articulation, analogy and regularisation, the need to fill gaps or restore lost distinctions.`,
        `<b>External causes</b> come from society: invasion, migration, trade, technology, education, media, fashion, social attitudes.`,
        `<b>Language contact</b> produces borrowing and, sometimes, new varieties.`,
        `<b>Social prestige</b>: people copy the speech of groups they admire (<b>overt prestige</b> of the standard; <b>covert prestige</b> of non-standard, local or youth forms).`,
        `<b>Change from above</b> is conscious, towards a prestige form; <b>change from below</b> is unconscious, spreading within a community (Labov).`,
        `Change is constant. A living language cannot be "fixed".`]) +
        `<h4>Internal and external causes</h4>` +
        tb([['Cause', 'Type', 'Example'],
          ['Ease of articulation', 'Internal', 'Loss of /k/ in "knight"; "going to" → "gonna"'],
          ['Analogy', 'Internal', 'Irregular plurals and past tenses become regular'],
          ['Filling a gap', 'Internal', '"You" lost its singular/plural contrast; dialects create "y\'all", "youse"'],
          ['Invasion and settlement', 'External', 'Norse and Norman French vocabulary'],
          ['Trade, exploration, empire', 'External', 'Words for foods, animals, goods from around the world'],
          ['Science and technology', 'External', '"Vaccine", "railway", "broadband"'],
          ['Printing and education', 'External', 'Standard spelling and grammar'],
          ['Mass media and the internet', 'External', 'Rapid spread of American and youth forms'],
          ['Social and political movements', 'External', 'Gender-neutral job titles; "Ms"'],
          ['Fashion and identity', 'External', 'Slang that marks a generation']]) +
        `<h4>Prestige and social factors</h4><p>The American sociolinguist <b>William Labov</b> studied how change spreads through communities. In New York City in the 1960s he found that the pronunciation of /r/ after vowels (as in "fourth floor") was used more by higher social groups and in careful speech: a prestige feature that speakers moved towards. On the island of Martha's Vineyard he found the opposite direction: some islanders strengthened a local vowel pronunciation, without being aware of it, to mark their identity against summer visitors. The lesson is that speakers change their language to signal who they are and who they wish to be like.</p>` +
        tb([['Term', 'Meaning', 'Example'],
          ['Overt prestige', 'Status openly attached to standard forms', 'Using Received Pronunciation in a job interview'],
          ['Covert prestige', 'Hidden status attached to non-standard forms; signals toughness, loyalty, belonging', 'Keeping a local accent among friends'],
          ['Change from above', 'Above the level of awareness; towards an admired norm', 'Adopting a prestige pronunciation'],
          ['Change from below', 'Below the level of awareness; from within the community', 'A vowel gradually shifting in local speech']]) +
        ex(`<p>An n-gram graph shows "wireless" (noun) falling sharply after 1950 and "radio" rising, then "wireless" rising again from about 2000. Explain.</p><p><b>Model paragraph.</b> The first pattern shows lexical replacement. "Wireless" was the usual British term for a radio set in the early 20th century; "radio", favoured in American usage and by broadcasters, displaced it, which suggests the influence of American English and the media after the Second World War, an external cause. The later recovery of "wireless" is not a return of the old noun but a semantic shift: the form was revived as an adjective for a new technology, internet connections without cables, filling a lexical gap. The graph therefore records two separate words sharing one form, a reminder that n-gram data counts spellings and cannot by itself distinguish meanings. <b>Techniques: describe the pattern, give dated external causes, name the processes, note a limit of the data.</b></p>`) +
        tip(`<p>When you explain any change, try to give one internal and one external cause. This shows you understand that change has both linguistic and social sides.</p>`) +
        trap(`<p>Avoid saying that language changes because people are "lazy" or "uneducated". These are prescriptive value judgements. Use neutral terms such as ease of articulation, analogy or informalisation.</p>`) },

      { t: 'P3.3.1 Attitudes to change: Aitchison, Crystal and the complaint tradition', b: ul([
        `People have complained about "declining" English for centuries. Linguists call this the <b>complaint tradition</b>.`,
        `<b>Jean Aitchison</b> described three mistaken popular views as metaphors: the <b>damp spoon syndrome</b>, the <b>crumbling castle view</b>, and the <b>infectious disease assumption</b>.`,
        `Aitchison's own view: change is <b>natural and inevitable</b>, neither progress nor decay.`,
        `<b>David Crystal</b> compares language to a <b>tide</b>: it brings new things in and takes others away; change is constant and not directional.`,
        `<b>Prescriptivists</b> see standards slipping; <b>descriptivists</b> see one norm replacing another.`,
        `Know the arguments on both sides and reach your own judgement.`]) +
        `<h4>Aitchison's three metaphors</h4>` +
        tb([['Metaphor', 'The popular belief', 'Aitchison\'s reply'],
          ['Damp spoon syndrome', 'Change comes from laziness and sloppiness, like leaving a wet spoon in the sugar bowl', 'The only truly lazy speech is slurred speech from drink or illness; forms such as glottal stops take effort and follow rules'],
          ['Crumbling castle view', 'English was once a perfect building and must be preserved from decay', 'There was never a golden age; the language has always been changing, and each period complained about the one after'],
          ['Infectious disease assumption', 'Bad habits are "caught" from others and spread like germs', 'People do pick up forms through contact, but they adopt them because they want to: change is social choice, not illness']]) +
        `<p>These three ideas come from Aitchison's 1996 radio lectures and related writing. Use them to label attitudes in data. If Text A, or a comment quoted in the data, complains that new words are "corrupting" the language, you can identify the crumbling castle view and then evaluate it.</p>` +
        `<h4>The complaint tradition through time</h4>` +
        tb([['Period', 'Complaint'],
          ['16th century', 'Inkhorn terms from Latin are spoiling plain English'],
          ['Early 18th century', 'Swift objects to clipped words such as "mob" and to fashionable slang; calls for an academy'],
          ['19th century', 'Americanisms; the "vulgar" speech of the new industrial cities'],
          ['20th century', 'Slang, broadcasting standards, split infinitives'],
          ['21st century', 'Texting, emoji, "like", business jargon']]) +
        `<p>The pattern is striking: each generation believes that decline has just begun. Yet many of the forms once attacked (such as "mob" and "bus") are now ordinary words. This is strong evidence for the descriptive view.</p>` +
        `<h4>Is anything ever lost?</h4><p>A balanced answer admits that prescriptive concerns are not always foolish. A shared standard helps people communicate across regions and generations, and clear public writing matters. Some changes do remove useful distinctions for a time (for example, "disinterested" and "uninterested"). But languages repair themselves: if a distinction is needed, speakers find a new way to make it.</p>` +
        ex(`<p>Text A is an 1860s letter to a newspaper: "The slovenly habit of abbreviating words, lately caught from the lower sort of journals, will, if unchecked, reduce our noble tongue to a ruin." Apply Aitchison.</p><p><b>Model paragraph.</b> The writer expresses all three of the attitudes that Aitchison identifies. The evaluative adjective "slovenly" presents change as carelessness, the damp spoon syndrome. The participle "caught", with its source in "the lower sort of journals", treats new forms as a contagion passed from socially inferior texts, the infectious disease assumption, and reveals that the objection is partly about class. Finally, the metaphor in "reduce our noble tongue to a ruin" is the crumbling castle view exactly: English is imagined as a grand building that will fall "if unchecked". From a descriptive viewpoint the prediction has plainly failed, since clipping is a productive word-formation process that gave English "bus", "exam" and "photo", and the language has continued to serve all its functions. The letter is best read as evidence of social anxiety, not of linguistic decline. <b>Techniques: quote, match to theory, evaluate with evidence.</b></p>`) +
        tip(`<p>Do not just name a theorist. Follow the name with a "which means that..." clause and a link to a quotation from the data. Named theory without application earns little.</p>`) +
        trap(`<p>Aitchison does not hold the damp spoon, crumbling castle or infectious disease views. She invented the labels to criticise them. State clearly that these are views she rejects.</p>`) },

      { t: 'P3.3.2 Models of how change spreads', b: ul([
        `<b>S-curve model</b> (Chen; developed by Aitchison): a change starts slowly, speeds up as it catches on, then slows as it nears completion.`,
        `<b>Wave model</b> (Bailey): a change spreads outwards from a centre, like ripples; people closer (geographically or socially) adopt it first and most strongly.`,
        `<b>Aitchison's stages</b>: <b>potential</b> → <b>implementation</b> → <b>diffusion</b> → <b>codification</b>.`,
        `<b>Functional theory</b> (Halliday): language changes to meet the needs of its users.`,
        `<b>Random fluctuation</b> (Hockett; Postal): change is unpredictable, like fashion, arising from chance errors and trends.`,
        `<b>Substratum theory</b>: change comes from contact with other languages or varieties, as learners carry features across.`]) +
        fig(400, 200, AX(45, 165, 30, 385, 15, 180, 'time', 'users of new form') + plot(function (x) { return 1 / (1 + Math.exp(-1.5 * (x - 4))); }, 0, 8, 45, 165, 40, 125, 'g') + T(85, 150, 'slow start', 'middle', 'sm') + T(150, 95, 'rapid spread', 'end', 'sm') + T(330, 58, 'slows down', 'middle', 'sm') + L(45, 40, 365, 40, 'd dash') + T(42, 44, '100%', 'end', 'sm'), 'The S-curve: the share of speakers using a new form over time.') +
        `<h4>The S-curve and the data</h4><p>The S-curve is the model you are most likely to apply, because n-gram graphs often show its shape. When a new form replaces an old one, the new form's line rises slowly, then steeply, then levels, while the old form's line falls in a mirror image. If the graph shows only part of the curve, say which stage it shows. If a line rises and then falls again, the change did not complete, and the S-curve does not fit; say so.</p>` +
        fig(400, 212, C(200, 95, 10, 'g fill') + C(200, 95, 35, 'g') + C(200, 95, 60, 'b') + C(200, 95, 85, 'd dash') + T(200, 99, '●', 'middle', 'sm') + A(214, 95, 280, 95, 'd') + T(330, 50, 'far: late, weak', 'middle', 'sm') + T(60, 50, 'near: early, strong', 'middle', 'sm') + T(200, 203, 'change starts at the centre and spreads', 'middle', 'sm'), 'The wave model: a new form spreads outwards from where it began, weakening with distance.') +
        `<h4>The theories compared</h4>` +
        tb([['Theory', 'Main idea', 'Good for explaining', 'Limit'],
          ['Functional (Halliday)', 'Language changes because users need it to', 'New technical lexis; loss of words for obsolete objects', 'Does not explain changes with no clear need, such as sound shifts or fashionable slang'],
          ['Random fluctuation (Hockett)', 'Chance errors and passing fashions spread', 'Unpredictable slang and spellings', 'Many changes show regular patterns across languages'],
          ['Substratum', 'Contact with other languages and non-native speakers', 'Loanwords; features of new Englishes', 'Not all change comes from contact'],
          ['S-curve (Chen)', 'Rate of adoption: slow, fast, slow', 'The shape of n-gram lines', 'Describes; does not explain why'],
          ['Wave (Bailey)', 'Spread from a centre, weakening with distance', 'Regional and social spread; internet-era spread is faster', 'Modern media allow change to jump distance'],
          ['Aitchison\'s PIDC', 'Potential, implementation, diffusion, codification', 'The life of a neologism', 'Stages overlap']]) +
        `<h4>Tree and wave thinking</h4><p>Older models pictured languages as a family <b>tree</b>, with branches splitting off cleanly. The wave model was proposed because real changes do not respect neat branches; they overlap and spread across boundaries. In an age of global media, a new word can now reach millions of users in days, so "distance" is increasingly social (age group, interest group) more than geographical.</p>` +
        ex(`<p>A word table shows that "selfie" was absent from a corpus in 2000, rare in 2010, very frequent by 2014 and added to major dictionaries about then. Apply two models.</p><p><b>Model paragraph.</b> The history of "selfie" fits Aitchison's four stages. The potential lay in existing resources: the reflexive morpheme "self" and the informal suffix "-ie". Implementation came when a few users coined the word for a new social practice made possible by front-facing phone cameras, a lexical gap that Halliday's functional theory would predict. Diffusion was rapid, through social media, and the figures suggest the steep middle section of an S-curve between 2010 and 2014. Codification followed when dictionaries recorded it. The speed of the spread shows how digital communication compresses the wave model: the word did not travel outwards slowly from one place but appeared almost at once among connected users worldwide. <b>Techniques: stages applied to dated evidence; functional cause; S-curve stage identified; wave model evaluated.</b></p>`) +
        tip(`<p>Learn one sentence for each model that states its idea in plain words, and one limitation. Evaluation of a theory against the data is what separates the top level from the one below.</p>`) +
        trap(`<p>Do not force every theory into every answer. Choose the two or three that actually help to explain the data in front of you.</p>`) },

      { t: 'P3.4.1 Reading n-gram graphs', b: ul([
        `An <b>n-gram</b> is a sequence of <i>n</i> words: a 1-gram is one word (<i>hath</i>), a 2-gram is two (<i>hath been</i>).`,
        `An <b>n-gram graph</b> plots how often words or phrases appear in a large collection of printed texts (a <b>corpus</b>) for each year.`,
        `The vertical axis shows <b>relative frequency</b>: the item as a percentage of all words (or n-grams of that length) printed that year. The horizontal axis shows <b>time</b>.`,
        `Describe: <b>overall trend</b>, <b>start and end values</b>, <b>peaks, dips and crossover points</b> with approximate dates.`,
        `Then <b>explain</b> using processes, causes and theories, and <b>link</b> to Text A.`,
        `Know the <b>limitations</b> of the data.`]) +
        `<h4>A sample graph (invented for these notes)</h4>` +
        fig(420, 220, AX(50, 180, 35, 405, 15, 195, 'year', 'frequency') + plot(function (x) { return 1 / (1 + Math.exp(2.2 * (x - 1.6))); }, 0, 4, 50, 180, 85, 130, 'g') + plot(function (x) { return 1 / (1 + Math.exp(-2.2 * (x - 1.6))); }, 0, 4, 50, 180, 85, 130, 'b') + T(50, 196, '1600', 'middle', 'sm') + T(135, 196, '1700', 'middle', 'sm') + T(220, 196, '1800', 'middle', 'sm') + T(305, 196, '1900', 'middle', 'sm') + L(135, 176, 135, 184, 'd') + L(220, 176, 220, 184, 'd') + L(305, 176, 305, 184, 'd') + T(100, 48, 'hath', 'middle', 'g') + T(330, 48, 'has', 'middle', 'b') + D(186, 115, '') + L(186, 38, 186, 108, 'd dash') + T(186, 30, 'lines cross c.1760', 'middle', 'sm'), 'Invented n-gram graph for teaching: relative frequency of “hath” and “has” in printed English, 1600–2000.') +
        `<h4>Describing the graph step by step</h4>` +
        tb([['Step', 'Sentence'],
          ['1 Identify', 'The graph compares the relative frequency of the third-person verb forms "hath" and "has" in printed texts from 1600 to 2000.'],
          ['2 Overall trend', '"Hath" declines from the dominant form to near zero, while "has" rises from rare to dominant.'],
          ['3 Key points', 'The lines cross at about 1760; the steepest change is between roughly 1700 and 1800; after 1850 "hath" is marginal.'],
          ['4 Shape', 'The rise of "has" follows an S-curve: slow in the 17th century, rapid in the 18th, levelling in the 19th.'],
          ['5 Explain', 'The -s inflection, northern in origin, replaced -eth; "hath" lasted longer than most -eth verbs because very frequent words resist change and because of its use in religious and legal prose.'],
          ['6 Link to Text A', 'Text A (1640) uses "hath" throughout, which matches the graph: at that date "hath" was still far more frequent in print.'],
          ['7 Evaluate', 'Print lags behind speech, so -s was probably normal in conversation well before the crossover.']]) +
        `<h4>Limitations of n-gram data</h4>` +
        tb([['Limitation', 'Why it matters'],
          ['Printed books only', 'No speech, letters or informal writing; change shows later than it happened in speech'],
          ['The mix of books changes', 'Early centuries are dominated by religious and legal texts; later ones by science and fiction'],
          ['Scanning errors', 'The long s was often read as f by scanning software, distorting early data'],
          ['Counts forms, not meanings', 'Cannot separate senses of one spelling (e.g. "gay", "web")'],
          ['Fewer early books', 'Small samples before about 1800 give uneven lines'],
          ['Reprints and quotations', 'Old forms continue to appear in new editions of old texts']]) +
        ex(`<p>An invented graph shows "shall" falling steadily from 1900 to 2000 and "going to" rising over the same years. Write an analytical comment.</p><p><b>Model paragraph.</b> The two lines move in opposite directions across the 20th century, with the modal "shall" declining to well under half its 1900 frequency and the semi-modal "going to" increasing steadily. The pattern suggests a shift in how future time and intention are expressed in print. "Shall" has connotations of formality and of prescriptive grammar teaching, which once required it with first-person subjects; its fall is consistent with the informalisation of written English described by Goodman. "Going to" began as a verb of motion and has been grammaticalised into a marker of future, a slow internal change that entered print as writing moved closer to speech. If Text A, from 1905, uses "we shall be happy to", it sits near the top of the falling line and would sound noticeably formal today. The data cannot show the spoken contraction "gonna", so the real extent of the change in speech is probably greater. <b>Techniques: trend, contrast, process named, theory, link to Text A, limitation.</b></p>`) +
        tip(`<p>Use approximate language for figures you read from a graph: "about 1760", "roughly doubles", "near zero". Precision that the graph cannot support looks careless.</p>`) +
        trap(`<p>A rising line does not prove that a word was invented at the starting date, and a falling line does not prove that it died. Describe frequency in print, and be careful with claims about speech.</p>`) },

      { t: 'P3.4.2 Reading word tables and collocation data', b: ul([
        `A <b>corpus</b> is a large, searchable collection of real texts. Corpus tools count words and show the company they keep.`,
        `<b>Collocation</b>: words that occur together more often than chance predicts. A <b>collocate</b> is a word found near the search word (the <b>node</b>).`,
        `A <b>collocation table</b> lists the commonest collocates of a word, sometimes for two different periods.`,
        `A <b>word table</b> may list related words (synonyms, spellings, forms) with dates or frequencies.`,
        `Collocates reveal <b>meaning and connotation</b>. If a word's collocates change, its meaning or use has probably changed.`,
        `<b>Semantic prosody</b>: the positive or negative colouring a word gains from its usual collocates.`]) +
        `<h4>A sample collocation table (invented for these notes)</h4><p>Top collocates of the adjective <b>awful</b> in two periods.</p>` +
        tb([['Rank', '1700–1750', '1950–2000'],
          ['1', 'majesty', 'lot'],
          ['2', 'silence', 'mess'],
          ['3', 'presence', 'noise'],
          ['4', 'solemn', 'weather'],
          ['5', 'God', 'truth'],
          ['6', 'thunder', 'feeling']]) +
        `<h4>How to analyse it</h4>` +
        tb([['Step', 'Comment'],
          ['Group the collocates', 'Earlier: religious and sublime field (majesty, God, solemn, presence). Later: everyday, negative or neutral nouns (mess, weather, noise) and the quantifier phrase "an awful lot".'],
          ['Infer meaning', 'Earlier: "inspiring awe or reverence". Later: "very bad" or simply an intensifier.'],
          ['Name the process', 'Pejoration (from reverent to bad) and weakening or bleaching (loss of force, as in "an awful lot").'],
          ['Explain', 'Strong words are overused for emphasis in speech and lose strength; religious awe is less central in everyday discourse.'],
          ['Link to Text A', 'If Text A (1720) refers to "the awful power of the sea", the collocation data confirms the meaning "awe-inspiring", not "terrible".']]) +
        `<h4>Other tables you may meet</h4>` +
        tb([['Type of table', 'What it shows', 'What to do'],
          ['Synonyms with first-recorded dates', 'When each word entered English', 'Link dates to borrowing periods and causes; comment on formality layers'],
          ['Variant spellings with frequencies', 'Competition between forms', 'Relate to standardisation; note when one form wins'],
          ['Word frequency in two corpora (e.g. 1900s vs 2000s)', 'Rise or fall of a word', 'Give cause: technology, social change, informalisation'],
          ['Words formed from one root or affix', 'Productivity of a process', 'Name the word-formation processes'],
          ['Collocates before and after the node word', 'Typical phrases', 'Identify fixed expressions and connotations']]) +
        ex(`<p>An invented table gives the top collocates of "web" in 1900–1950 as: spider, tangled, lies, silk, woven; and in 2000–2010 as: site, page, world, wide, browser. Text A (1890) contains "caught in a web of debt". Write a paragraph.</p><p><b>Model paragraph.</b> The collocation data shows that "web" has acquired a dominant new sense. In the earlier corpus its collocates belong to the literal field of spiders ("spider", "silk", "woven") and to a metaphorical extension meaning a trap or complication ("tangled", "lies"). Text A's phrase "a web of debt" is an example of this figurative use, already conventional in 1890. In the later corpus the collocates are entirely technological ("site", "page", "browser"), and "world" and "wide" reflect the fixed phrase from which the modern sense derives. This is semantic change by metaphor: the network of linked documents was named after the spider's net. The older senses survive, so the word is now polysemous, but their collocates have been pushed out of the top ranks by the frequency of the new one, an effect of technological change that functional theory would predict. <b>Techniques: group collocates into fields, connect to Text A, name process, note polysemy, apply theory.</b></p>`) +
        tip(`<p>Always sort collocates into two or three semantic groups before writing. A comment on a pattern across several collocates is worth more than a comment on one.</p>`) +
        trap(`<p>Do not just copy out the table. "In 1700 the collocates were majesty, silence and presence" is description. Marks come from saying what the collocates show about meaning and why it changed.</p>`) },

      { t: 'P3.4.3 A method and model answer for the language change question', b: ul([
        `<b>Read</b> the question and all three texts (10 minutes). Note dates and sources.`,
        `<b>Annotate Text A</b> by framework: orthography, lexis, semantics, grammar, pragmatics/discourse. Aim for 10–12 examples.`,
        `<b>Connect</b> Texts B and C to particular words in Text A.`,
        `<b>Plan</b> five or six paragraphs; place B and C where they fit, not at the end as an afterthought.`,
        `In each paragraph: <b>example → term → present-day comparison → explanation (cause, theory)</b>.`,
        `Keep a <b>descriptive</b> stance and tentative phrasing where evidence is limited.`]) +
        `<h4>Text A (written for these notes in the style of a 1640s preface)</h4><p>${TXA}</p>` +
        `<h4>Text B (invented)</h4><p>An n-gram graph of "hath" and "has", 1600–2000, as shown in P3.4.1: "hath" dominant until the mid 18th century, the lines crossing about 1760, "hath" near zero after 1850.</p>` +
        `<h4>Text C (invented)</h4><p>Collocates of "flesh" in two periods.</p>` +
        tb([['1600–1650', '2000–2010'], ['eat', 'blood'], ['fish', 'wound'], ['bread', 'bare'], ['abstain', 'crawl'], ['roast', 'pound']]) +
        ex(`<p><b>Model answer (shortened).</b></p><p>Text A is a preface addressed to the reader of a printed book of the 1640s, and it shows Early Modern English at a point when printing had made the language widely readable but before the codification of the 18th century.</p>` +
        `<p>The orthography is not yet standardised. The graph &lt;u&gt; is used medially for the consonant in "trauell", "obserue" and "liue", and "Vertue" shows &lt;V&gt; in initial position, so the two shapes are still positional variants of one letter. Final &lt;-e&gt; appears in "beene", "doe", "eate" and "Realme", and "worthie", "verie" and "merrie" have &lt;-ie&gt; where Present-Day English has &lt;-y&gt;. Spellings such as "chaunce" and "onely" reflect a period when printers followed habit and pronunciation because no dictionary carried authority; Johnson's would not appear for another century. Capitals mark the nouns "Reader", "Realme", "Note" and "Disposition", an emphatic convention of the time. In Haugen's terms the variety has been selected and is spreading through print, but codification is incomplete.</p>` +
        `<p>The grammar shows both older and newer patterns. The third-person verbs "hath" and "dwelleth" carry the <i>-eth</i> inflection. Text B confirms that this was normal in print: in the 1640s "hath" is far more frequent than "has", and the lines do not cross until about 1760. The rising line for "has" resembles an S-curve, slow in the 17th century and steep in the 18th. Since <i>-s</i> forms were probably common in speech earlier than in books, the graph, which records only printed texts, is likely to understate how advanced the change was when Text A was written. The writer also uses "do" in affirmative statements ("I did obserue", "doe liue") but not in the negative "I know not", where the modern language requires "I do not know". Do-support was therefore still variable. The inversion "yet are they" after an adverbial shows freer word order.</p>` +
        `<p>The pronouns are significant pragmatically. The reader is addressed as "Thou" with the matching verb form "seest". Although "thou" could signal superiority, here it is combined with the vocative "good Reader" and expresses friendly closeness, a conventional stance in prefaces. The husbandman, by contrast, addresses the gentleman traveller as "Sir", marking the social distance between them. The later loss of "thou" removed this means of encoding relationships in grammar.</p>` +
        `<p>Lexically, the text contains items that are now archaic. "Wherefore" (why) and "oft" survive only in literary use, and "husbandman" has been replaced by "farmer". Other words remain but have shifted in meaning. "Hardly" means "with hardship", not "scarcely"; "meanest" means "poorest, most humble", having since undergone pejoration to "most unkind". "Flesh" refers to meat as food. Text C supports this reading: in 1600–1650 its collocates are from the field of diet ("eat", "fish", "bread", "roast", "abstain"), whereas in 2000–2010 they concern the body and injury ("blood", "wound", "bare"). The word has narrowed, losing its everyday food sense to "meat", which itself narrowed from "food" in general. The change can be explained functionally: once "meat" took over the dietary sense, "flesh" specialised.</p>` +
        `<p>Finally, the text reflects the values of its period. The capitalised abstract noun "Vertue" and the moral drawn from the encounter show a didactic purpose common in early printed prose, and the surprise that virtue is found in a "cottage" assumes a hierarchical society. The sentence structure, with clauses joined by "where", "yet" and "but", is longer and more loosely punctuated than modern prose, since punctuation still marked pauses for the voice.</p>` +
        `<p>Overall, Text A shows that the most visible changes since the 1640s are orthographic, while the changes that most affect understanding are semantic. The corpus data supports a view of change as gradual and overlapping, in keeping with descriptive accounts such as Aitchison's, and not as sudden decay.</p>`) +
        tip(`<p>Notice how the model weaves Texts B and C into the grammar and lexis paragraphs. Integration of the three sources is the meaning of "synthesis" in AO5.</p>`) +
        trap(`<p>Do not spend half the essay on spelling because it is easy to see. Give orthography one solid paragraph, then move to grammar, lexis, semantics and pragmatics, where deeper understanding is shown.</p>`) }
    ] }
  ]);
})();
