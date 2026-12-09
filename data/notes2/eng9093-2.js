/* EduVerse — Cambridge International AS & A Level English Language 9093 detailed notes, part 2. Original EduVerse notes. */
(function () {
  var N = window.EVN, f = N.f, ex = N.ex, tip = N.tip, trap = N.trap, fig = N.fig, L = N.L, P = N.P, C = N.C, T = N.T, A = N.A, D = N.D, R = N.R, AX = N.AX, plot = N.plot;
  var ul = function (a) { return '<ul><li>' + a.join('</li><li>') + '</li></ul>'; };
  var tb = function (rows) { return '<table>' + rows.map(function (r, i) { return '<tr>' + r.map(function (c) { return (i ? '<td>' : '<th>') + c + (i ? '</td>' : '</th>'); }).join('') + '</tr>'; }).join('') + '</table>'; };
  var bx = function (x, y, w, h, s, c, s2) { return R(x, y, w, h, c || '') + T(x + w / 2, y + h / 2 + (s2 ? -2 : 4), s, 'middle') + (s2 ? T(x + w / 2, y + h / 2 + 12, s2, 'middle', 'sm') : ''); };
  N.part('alevel/eng9093', 2, [
    { g: 'AS · Paper 1', n: 'Text types and their conventions', s: [
      { t: 'P1.2.1 Speeches', b: ul([
        `A speech is <b>written to be heard</b>. The audience cannot re-read, so the language must be clear, patterned and memorable.`,
        `Conventions: a <b>greeting</b> and direct address, a clear <b>opening hook</b>, signposting ("first", "let me turn to"), <b>repetition</b>, and a strong <b>closing line</b> or call to action.`,
        `Typical features: inclusive pronouns, rhetorical questions, tricolons, anaphora, antithesis, anecdote, short sentences for emphasis.`,
        `Sentences are built for breath: balanced clauses, lists and pauses, not long embedded structures.`,
        `Register depends on the occasion: a prize-giving, a protest rally and a farewell to colleagues all differ.`,
        `Ethos, pathos and logos are usually all present.`]) +
        `<h4>The shape of a speech</h4>` +
        fig(410, 80, bx(5, 20, 70, 40, 'Greet', '', 'address') + A(75, 40, 88, 40, 'd') + bx(88, 20, 70, 40, 'Hook', '', 'story, fact') + A(158, 40, 171, 40, 'd') + bx(171, 20, 70, 40, 'Points', 'g', 'signposted') + A(241, 40, 254, 40, 'd') + bx(254, 20, 70, 40, 'Answer', '', 'doubts') + A(324, 40, 337, 40, 'd') + bx(337, 20, 68, 40, 'Close', 'g', 'call to act'), 'A common five-part plan for a persuasive speech.') +
        `<h4>Why speeches use so much repetition</h4><p>A reader who loses the thread can look back. A listener cannot. Speech writers therefore say the key idea several times, in slightly different words, and build patterns that the ear can follow. Repeated sentence openings (anaphora) tell the listener "this is another point of the same kind". Lists of three give a feeling of completeness. Short final sentences give the audience a place to applaud.</p>` +
        `<h4>Features to look for when analysing a speech</h4>` +
        tb([['Feature', 'Why a speaker uses it'],
          ['Vocative ("Friends", "Ladies and gentlemen", "Class of 2026")', 'Names the audience and builds the relationship'],
          ['Inclusive "we" and "our"', 'Presents speaker and audience as one group with one aim'],
          ['Anecdote', 'Gives the speaker a human face; proves the point with experience'],
          ['Contrast of past and future', 'Presents the present moment as a turning point'],
          ['Imperatives near the end', 'Turns feeling into action'],
          ['Spoken-style syntax (fronted conjunctions "And", "But")', 'Sounds natural when read aloud']]) +
        ex(`<p><b>Example text (written for these notes), the opening of a speech to new students:</b> "Good morning, everyone. Look to your left. Look to your right. In three years, these strangers will be the people who know you best. That is what this place does. It turns strangers into friends, questions into answers, and nervous first-years into graduates."</p><p><b>Analysis.</b> After a conventional greeting, two parallel imperatives ("Look to your left. Look to your right.") make the audience physically take part, which wins attention at once. The deictic noun phrase "these strangers" depends on the shared place. The short declarative "That is what this place does" works as a signpost for the tricolon that follows, in which three antithetical pairs (strangers/friends, questions/answers, first-years/graduates) rise to the outcome the audience most wants. The tone is warm and confident, suitable for a welcome. <b>Techniques: imperatives, deixis, signposting, tricolon, antithesis.</b></p>`) +
        tip(`<p>When you write a speech yourself, read it in your head at speaking speed. If you run out of breath in a sentence, split it.</p>`) +
        trap(`<p>A speech is not an essay with "Good morning" added at the top. If the audience is never addressed after the first line, the form has not been sustained.</p>`) },

      { t: 'P1.2.2 Letters and emails', b: ul([
        `A <b>formal letter</b> has a salutation ("Dear Ms Rahman" / "Dear Sir or Madam"), a clear opening statement of purpose, ordered paragraphs, and a formal close ("Yours sincerely" with a name, "Yours faithfully" without).`,
        `An <b>informal letter</b> to a friend or relative has a personal greeting, shared references, a chatty voice and a warm sign-off.`,
        `A <b>letter to an editor</b> or an <b>open letter</b> is public: it argues a case to many readers while seeming to address one.`,
        `An <b>email</b> follows letter conventions but is usually shorter, with a subject line and a lighter greeting and close.`,
        `Letters are <b>dialogic</b>: they expect a reply, so they often end with a request, question or next step.`,
        `The relationship between writer and reader (tenor) controls almost every choice.`]) +
        `<h4>Comparison of letter types</h4>` +
        tb([['', 'Formal (complaint, application, enquiry)', 'Informal (friend, family)', 'Letter to the editor'],
          ['Opening', 'States purpose in first sentence', 'Greeting, news, reference to last contact', 'Refers to the article or issue'],
          ['Lexis', 'Formal, exact, polite', 'Colloquial, idioms, in-jokes', 'Formal to semi-formal, evaluative'],
          ['Grammar', 'Complete, complex sentences; some passives', 'Contractions, ellipsis, questions', 'Rhetorical structures'],
          ['Pronouns', 'I / you with distance', 'I / you with closeness', 'I, inclusive we'],
          ['Ending', 'Action wanted; formal close', 'Plans to meet; affectionate close', 'Strong final judgement']]) +
        `<h4>The complaint letter</h4><p>A good complaint is firm but polite. It gives facts in order (what, when, where), states the effect on the writer, and says exactly what the writer wants done. Politeness is strategic: a reader who feels attacked is less likely to help. Look for negative politeness ("I would be grateful if"), modal verbs, and the contrast between calm language and serious content.</p>` +
        ex(`<p><b>Example text (written for these notes):</b> "Dear Mr Okafor, I am writing about the cancellation of the 7.15 service on 3 March, which left forty passengers, several of them elderly, standing in the rain for over an hour. I understand that breakdowns happen. What I cannot understand is why no member of staff came to tell us. I would be grateful if you could explain what went wrong and how the company intends to prevent a repeat. Yours sincerely, Hana Malik"</p><p><b>Analysis.</b> The letter follows formal conventions: named salutation, a first sentence stating purpose, and the matching close "Yours sincerely". Precise details (time, date, number of passengers) give the complaint logos and make it hard to dismiss. The concession "I understand that breakdowns happen" presents the writer as reasonable, and the antithesis with "What I cannot understand" directs blame at the lack of communication, not the breakdown. The request uses negative politeness ("I would be grateful if you could"), which keeps the tone controlled while still requiring an answer. <b>Techniques: formal conventions, specific detail, concession, antithesis, negative politeness.</b></p>`) +
        tip(`<p>If you are asked to write a letter, do not waste time on addresses. A salutation, clear paragraphs and a fitting close are enough to show the form.</p>`) +
        trap(`<p>Match the close to the opening. "Dear Sir or Madam" pairs with "Yours faithfully". A named person pairs with "Yours sincerely". "Love from" at the end of a letter to a head teacher destroys the register.</p>`) },

      { t: 'P1.2.3 News reports and feature articles', b: ul([
        `A <b>news report</b> tells what happened. It is factual, third person, mostly past tense, and follows the <b>inverted pyramid</b>.`,
        `Its first paragraph (the <b>lead</b> or intro) answers who, what, when and where; later paragraphs add why, how, quotations and background.`,
        `A <b>feature article</b> explores a topic in depth. It has a personal or human-interest angle, a hook, description, quotations and a crafted ending.`,
        `<b>Headlines</b> are short and dense: present tense, omitted articles and auxiliaries, puns, alliteration.`,
        `Reports use <b>direct speech</b> and <b>reported speech</b> from witnesses and experts to add authority and balance.`,
        `Popular (tabloid) style is emotive and informal; quality (broadsheet) style is more measured and detailed.`]) +
        `<h4>Report and feature compared</h4>` +
        tb([['', 'News report', 'Feature article'],
          ['Purpose', 'Inform quickly', 'Inform, explore, entertain, sometimes persuade'],
          ['Structure', 'Inverted pyramid', 'Hook → development → reflective or circular ending'],
          ['Voice', 'Impersonal; writer hidden', 'Personal voice allowed; "I" may appear'],
          ['Tense', 'Past for events; present perfect in the lead', 'Mixed; present tense for scene-setting'],
          ['Language', 'Plain, concise, factual', 'Descriptive, figurative, varied sentences'],
          ['Length of paragraphs', 'One or two sentences', 'Longer, more developed']]) +
        `<h4>Headline grammar</h4><p>Headlines use a compressed style sometimes called <b>headlinese</b>. Articles and auxiliary verbs are dropped ("Minister resigns" not "The minister has resigned"). The present tense makes old events feel current. The infinitive shows the future ("City to ban cars"). Noun strings pack in information ("School bus fare row"). Puns and sound patterns attract attention in popular papers.</p>` +
        `<h4>Bias in reporting</h4><p>Even factual reports show attitude through choices. Compare "protesters" with "rioters", "said" with "claimed" or "admitted", and active "Police fired on the crowd" with passive "Shots were fired". Look at whose words are quoted directly, who is quoted first and who gets the last word.</p>` +
        ex(`<p><b>Example text (written for these notes):</b> "Villagers rescue stranded driver. A delivery driver was pulled to safety last night after his van was swept from a flooded road near Hillbrook. Farmer Daniyal Reza, 54, used a tractor to reach the vehicle. 'I just did what anyone would do,' he said."</p><p><b>Analysis.</b> The headline is a present-tense simple sentence with no determiners, typical of headlinese, and its active verb "rescue" makes the villagers the heroes. The lead answers who, what, when and where in one sentence, using the passive "was pulled" to keep the victim as the topic. The post-modified noun phrase "Farmer Daniyal Reza, 54" gives job, name and age in the compact way reports favour. Direct speech ends the extract; the modest declarative supports a human-interest tone of quiet heroism. <b>Techniques: headlinese, inverted pyramid lead, passive for topic focus, appositive noun phrase, direct speech.</b></p>`) +
        tip(`<p>When analysing a feature, compare the first and last paragraphs. Writers often plant an image at the start and return to it at the end.</p>`) +
        trap(`<p>Do not call every newspaper text an "article" without thought. Decide whether it is a report (events), a feature (exploration) or an opinion piece (argument), because the conventions differ.</p>`) },

      { t: 'P1.2.4 Editorials, opinion columns and argument', b: ul([
        `An <b>editorial</b> (leader) gives the view of a newspaper as an institution. It uses "we" or an impersonal voice and a serious, authoritative tone.`,
        `An <b>opinion column</b> gives one named writer's view. The writer's personality, humour and experience are part of the appeal.`,
        `Both are <b>argument</b> texts: they state a position, support it with evidence, deal with the other side and reach a judgement.`,
        `Typical features: evaluative adjectives, modal verbs of obligation ("must", "should"), rhetorical questions, concession and rebuttal, strong last line.`,
        `Columns often open with an anecdote or a provoking statement and use irony.`,
        `Discourse markers of logic (therefore, yet, moreover, nevertheless) hold the argument together.`]) +
        `<h4>How an argument is built</h4>` +
        fig(400, 190, bx(120, 8, 160, 30, 'Claim (thesis)', 'g') + A(200, 38, 200, 54, 'd') + bx(20, 54, 110, 44, 'Reason 1', '', '+ evidence') + bx(145, 54, 110, 44, 'Reason 2', '', '+ evidence') + bx(270, 54, 110, 44, 'Reason 3', '', '+ evidence') + L(75, 98, 75, 112, 'd') + L(325, 98, 325, 112, 'd') + L(75, 112, 325, 112, 'd') + A(200, 98, 200, 124, 'd') + bx(100, 124, 200, 26, 'Counter-argument → rebuttal', 'b') + A(200, 150, 200, 160, 'd') + bx(120, 160, 160, 26, 'Judgement', 'g'), 'The skeleton of an argument text. Look for each part when you analyse; build each part when you write.') +
        `<h4>Language of opinion</h4>` +
        tb([['Feature', 'Example', 'Effect'],
          ['Evaluative lexis', 'a shameful decision; a welcome change', 'States the judgement inside the description'],
          ['Deontic modals', 'The government must act.', 'Urgency and moral pressure'],
          ['Concession + rebuttal', 'Supporters say it saves money. It does not.', 'Appears fair, then defeats the other view'],
          ['Generalising statements', 'Everyone knows that...', 'Presents opinion as common sense'],
          ['Irony and humour', 'Another brilliant plan from the people who lost our luggage.', 'Mocks the target; bonds with the reader'],
          ['Punchy final sentence', 'It is time to stop talking.', 'Leaves a clear message']]) +
        ex(`<p><b>Example text (written for these notes), from a column:</b> "My phone tells me I walked 342 steps yesterday. It delivers this news with a small sad face. I have, it seems, been outperformed by my own sofa. Of course we should all move more. But do we really need a machine to make us feel guilty about it?"</p><p><b>Model paragraph.</b> The columnist opens with a self-mocking anecdote, typical of the personal column. The precise figure "342 steps" and the personification of the phone, which "delivers this news with a small sad face", create gentle humour, and the hyperbolic idea of being "outperformed by my own sofa" invites readers to laugh at a weakness they may share. The discourse marker "Of course" introduces a concession to the health argument, in which the inclusive "we" joins writer and reader. The fronted conjunction "But" then turns the piece towards its real claim, delivered as a rhetorical question whose emotive adjective "guilty" frames fitness technology as a source of shame. Humour therefore prepares the reader to accept a serious criticism. <b>Techniques: anecdote, personification, hyperbole, concession, rhetorical question, inclusive pronoun.</b></p>`) +
        tip(`<p>In an opinion text, find the sentence that states the writer's main claim and underline it. Every later point in your analysis can be linked to how the writer supports that claim.</p>`) +
        trap(`<p>Do not treat irony as the writer's real view. If a columnist writes "What a brilliant idea" about a plan they are attacking, say that the tone is ironic and the meaning is the opposite.</p>`) },

      { t: 'P1.2.5 Blogs and online texts', b: ul([
        `A <b>blog</b> is a web page of dated posts by a person or organisation. The voice is usually <b>personal, informal and conversational</b>.`,
        `Conventions: a catchy title, first person, direct address to followers, short paragraphs, subheadings, questions that invite comments.`,
        `Blogs are <b>interactive</b>: writers refer to earlier posts and to readers' replies, creating a community.`,
        `Language mixes spoken and written modes: contractions, asides in brackets, discourse markers ("So", "Anyway"), humour.`,
        `Online texts are written for <b>scanning</b>: lists, bold key words, links.`,
        `Purposes vary: to share experience, advise, review, campaign or promote.`]) +
        `<h4>The blended mode</h4><p>Blogs sit between speech and writing. They are planned and edited like writing, but they imitate the sound of a person talking to friends. This creates <b>closeness</b>. Readers return to a blog because they like the writer, so the writer's personality is the main product. Look for features that build that personality: catchphrases, self-mockery, strong opinions, confessions.</p>` +
        tb([['Speech-like feature', 'Example', 'Effect'],
          ['Discourse marker opening', '"So. I did a thing."', 'Sounds like a conversation already under way'],
          ['Aside', '"(yes, I know, again)"', 'A private joke with regular readers'],
          ['Direct question', '"Has this ever happened to you?"', 'Invites comment; builds community'],
          ['Informal intensifiers', '"honestly", "literally", "so, so tired"', 'Emphasis in a chatty voice'],
          ['Minor sentences', '"Total disaster."', 'Quick verdicts; comic timing'],
          ['Emphatic capitals or stretched spelling', '"I was NOT ready."', 'Imitates stress in the voice']]) +
        `<h4>Organisational blogs</h4><p>Companies, charities and schools also write blogs. These keep the friendly voice but have a promotional purpose. Look for inclusive "we", success stories, and a link or invitation at the end ("Find out how you can help").</p>` +
        ex(`<p><b>Example text (written for these notes), from a student cooking blog:</b> "Week 3: The Rice Incident. Right. Confession time. I set off the fire alarm (again) and my flatmates now call me 'Chef Smoke'. But! I have finally cracked it, and by the end of this post you will have too. All you need is a pan, a lid and a little patience."</p><p><b>Analysis.</b> The title imitates an episode name and the noun "Incident" promises a comic story. The minor sentences "Right. Confession time." copy the rhythm of speech and set an intimate tone. The bracketed aside "(again)" assumes regular readers who remember earlier failures, and the nickname "Chef Smoke" adds self-mocking humour. The fronted conjunction "But!", with its exclamation mark, marks a turn from entertainment to the blog's second purpose, advice, and the direct address "you will have too" promises the reader a benefit. The final tricolon of simple nouns makes the task sound easy. <b>Techniques: minor sentences, aside, self-deprecating humour, direct address, tricolon.</b></p>`) +
        tip(`<p>If you write a blog in the exam, give it a title and write as one clear personality throughout. Address the reader at least at the start, in the middle and at the end.</p>`) +
        trap(`<p>Informal does not mean careless. A blog in the exam must still be accurately spelled and punctuated. Text-message abbreviations are not appropriate unless used once for a clear effect.</p>`) },

      { t: 'P1.2.6 Reviews', b: ul([
        `A <b>review</b> describes and judges something: a film, book, restaurant, product, performance, place or game.`,
        `Its purposes are to <b>inform</b> (what is it?), to <b>evaluate</b> (is it good?) and to <b>entertain</b> (the review is enjoyable to read).`,
        `Conventions: a hook, brief context (who made it, what kind of thing it is), selected detail without giving everything away, judgement of strengths and weaknesses, and a clear final <b>verdict</b> or recommendation.`,
        `Language: evaluative adjectives and adverbs, comparatives and superlatives, field-specific lexis, present tense for the thing reviewed, first person or confident impersonal voice.`,
        `Good reviews support each judgement with a <b>specific example</b>.`,
        `Tone ranges from admiring to scathing; humour and metaphor are common.`]) +
        `<h4>Typical order</h4>` +
        fig(410, 80, bx(5, 20, 62, 40, 'Hook') + A(67, 40, 80, 40, 'd') + bx(80, 20, 74, 40, 'Context', '', 'what, who') + A(154, 40, 167, 40, 'd') + bx(167, 20, 74, 40, 'Strengths', 'g', '+ examples') + A(241, 40, 254, 40, 'd') + bx(254, 20, 74, 40, 'Limits', 'b', '+ examples') + A(328, 40, 341, 40, 'd') + bx(341, 20, 64, 40, 'Verdict', 'g'), 'A dependable plan for a review. Strengths and limits may be mixed, but the verdict must be clear.') +
        `<h4>The reviewer's language</h4>` +
        tb([['Feature', 'Example'],
          ['Evaluative pre-modification', 'a wonderfully strange, slow-burning thriller'],
          ['Comparison with other works', 'It lacks the warmth of her first novel.'],
          ['Field-specific lexis', 'plot, pacing, cinematography, soundtrack; starter, seasoning, service'],
          ['Present tense', 'The story follows two brothers...'],
          ['Balanced sentence', 'The script is clever, but the ending is weak.'],
          ['Addressing the reader', 'If you love slow trains and bad coffee, book now.'],
          ['Verdict', 'Worth every minute. / One to miss.']]) +
        `<p>A reviewer has two kinds of authority: knowledge of the field and honest personal reaction. Technical terms show the first; the pronoun "I" and humour show the second. Reviews of different things share the same skeleton, so you can prepare one structure and adapt it.</p>` +
        ex(`<p><b>Example text (written for these notes), a restaurant review:</b> "The Lantern Room wants very badly to be noticed. The menu arrives on a wooden board the size of a door. The lamb, though, needs no tricks: slow-cooked, falling apart, and served with a mint sauce sharp enough to wake you up. Service is slower than the lamb. Go for the food; take a book."</p><p><b>Model paragraph.</b> The reviewer personifies the restaurant in the opening sentence, where the adverbial "very badly" hints at criticism of its showy style. The hyperbole "the size of a door" mocks that style and entertains the reader. The discourse marker "though" signals a shift to praise, and a tricolon of modifiers ("slow-cooked, falling apart, and served with...") gives the specific sensory detail that readers expect as evidence. The comparison "slower than the lamb" reuses the earlier adjective for a witty complaint. The verdict is delivered in two balanced imperatives separated by a semi-colon, which gives a recommendation and a warning in seven words. <b>Techniques: personification, hyperbole, tricolon, wit through repetition, imperative verdict.</b></p>`) +
        tip(`<p>In your own review, give one precise detail for every judgement. "The acting is good" is weak. "The lead actor says more with one tired look than the script manages in a page" is evaluation with evidence.</p>`) +
        trap(`<p>Do not retell the whole plot or list every dish. A review selects. Most of the space should be evaluation, not summary.</p>`) },

      { t: 'P1.2.7 Diaries, autobiography, memoir and biography', b: ul([
        `A <b>diary</b> (or journal) is a private, dated record written close to the events. It is first person, immediate and often informal.`,
        `<b>Autobiography</b> tells the writer's own life; <b>memoir</b> focuses on one period or theme. Both look back from a later time.`,
        `<b>Biography</b> tells another person's life in the third person, using research and quotation.`,
        `Life writing has a <b>double perspective</b>: the "I" who experienced and the "I" who now narrates and reflects.`,
        `Diary features: date headings, elliptical sentences ("Woke late."), present and recent-past tense, raw feeling, questions to self.`,
        `Memoir features: past tense narrative, sensory detail, reflective comments, shaped scenes with dialogue.`]) +
        `<h4>Comparison</h4>` +
        tb([['', 'Diary', 'Autobiography / memoir', 'Biography'],
          ['Person', 'First', 'First', 'Third'],
          ['Time of writing', 'Same day or soon after', 'Years later', 'Later, often after the life'],
          ['Audience', 'Self (or imagined reader)', 'Public', 'Public'],
          ['Structure', 'Dated entries; no knowledge of what comes next', 'Shaped chapters; hindsight', 'Chronological or thematic'],
          ['Tone', 'Spontaneous, emotional, uncertain', 'Reflective, selective, sometimes nostalgic', 'Informed, evaluative']]) +
        `<h4>The two selves</h4><p>In a memoir the adult writer describes a younger self. Look for the places where the adult steps in to comment: "I did not know then that...", "Looking back, I see...". These reflective comments use mental verbs (know, realise, understand), the past perfect, and often a change of tone from the child's view to the adult's. This double voice is one of the richest things to analyse in life writing.</p>` +
        `<h4>Diary style</h4><p>Because diary writers write for themselves, they leave out what they already know. Subjects and auxiliaries disappear ("Too tired to think"). Names are not explained. Feelings are stated directly. A diary entry in the exam should sound private and immediate, but it must still give the examiner enough detail to follow.</p>` +
        ex(`<p><b>Example text (written for these notes), a diary entry:</b> "14 August. Results tomorrow. Cannot sleep, cannot eat, cannot stop checking the clock. Mum keeps saying it will be fine in the voice she uses for the dentist. Will it? If I have missed the grade, then what? Wrote a list of other options. It has one item on it."</p><p><b>Analysis.</b> The date heading and the elliptical minor sentence "Results tomorrow" mark the form at once. Anaphora of "cannot" in an asyndetic tricolon conveys restless anxiety, and the omission of the subject "I" is typical of the private, shortened style of a diary. The comparison of the mother's reassurance to "the voice she uses for the dentist" is humorous but also shows that the writer does not believe her. Two interrogatives addressed to the self reveal uncertainty. The final short declarative, "It has one item on it", gives a dry, understated ending that suggests fear beneath the humour. <b>Techniques: ellipsis, anaphora, tricolon, self-directed questions, understatement.</b></p>`) +
        tip(`<p>For a memoir text, write one point on the experiencing self and one on the reflecting self. Quote a mental verb or time phrase that marks the move between them.</p>`) +
        trap(`<p>A diary is not a narrative with a date at the top. If the entry tells a long, polished story with full background, the private voice is lost.</p>`) },

      { t: 'P1.2.8 Advertisements and promotional texts', b: ul([
        `Advertisements aim to <b>persuade</b> the audience to buy, join, give, visit or believe.`,
        `Classic structure: <b>AIDA</b> — <b>A</b>ttention, <b>I</b>nterest, <b>D</b>esire, <b>A</b>ction.`,
        `Features: slogan, direct address, imperatives, superlatives and comparatives, positive evaluative lexis, questions, problem → solution, <b>synthetic personalisation</b>.`,
        `<b>Charity appeals</b> use pathos: a named individual, emotive detail, a small specific request ("£3 buys...").`,
        `Adverts create a <b>presupposed need</b>: they tell readers they have a problem, then offer the product as the answer.`,
        `Language is compressed: minor sentences, noun phrases, puns, alliteration and rhyme for memorability.`]) +
        fig(400, 170, P('M60 15 L340 15 L310 52 L90 52 Z', 'g fill') + P('M90 52 L310 52 L280 89 L120 89 Z', 'g') + P('M120 89 L280 89 L250 126 L150 126 Z', 'g') + P('M150 126 L250 126 L225 160 L175 160 Z', 'g fill') + T(200, 38, 'Attention', 'middle') + T(200, 75, 'Interest', 'middle') + T(200, 112, 'Desire', 'middle') + T(200, 147, 'Action', 'middle') + T(350, 38, 'headline', 'start', 'sm') + T(320, 75, 'problem, facts', 'start', 'sm') + T(290, 112, 'benefits', 'start', 'sm') + T(262, 147, 'buy, call, visit', 'start', 'sm'), 'The AIDA funnel: an advert first catches the eye and ends by telling the reader what to do.') +
        `<h4>Persuasive features of adverts</h4>` +
        tb([['Feature', 'Example', 'Effect'],
          ['Imperative', 'Discover the coast.', 'Friendly instruction; assumes the reader will act'],
          ['Second person', 'You deserve a break.', 'Personal, flattering'],
          ['Superlative', 'our softest ever', 'Claims to be best without proof'],
          ['Unfinished comparative', 'whiter, fresher', 'Suggests improvement but never says "than what"'],
          ['Scientific-sounding lexis', 'clinically tested formula', 'Borrows authority (ethos)'],
          ['Tricolon', 'Rest. Relax. Return.', 'Rhythm; easy to remember'],
          ['Time pressure', 'Offer ends Sunday.', 'Urgency'],
          ['Testimonial', '"It changed my mornings." — Asha, Leeds', 'Ordinary person as proof']]) +
        `<h4>Selling a feeling</h4><p>Many adverts sell an identity or a feeling more than a product. A car advert may say almost nothing about the engine and a great deal about freedom. Look for the semantic field the advert borrows (adventure, family, science, luxury, nature) and ask what kind of person the reader is invited to become.</p>` +
        ex(`<p><b>Example text (written for these notes), a charity appeal:</b> "Tonight, Samir will do his homework by candlelight. Again. He wants to be an engineer. £5 a month gives a child like Samir a solar lamp, a desk and a chance. Will you switch on a light?"</p><p><b>Model paragraph.</b> The appeal opens with a single named child, which turns a large social problem into one human story and appeals to pathos. The time adverbial "Tonight" and the future form "will do" make the hardship present and certain, and the minor sentence "Again." implies that it is repeated daily. The simple declarative "He wants to be an engineer" gives the child an ambition that the reader is likely to respect. A specific, small sum ("£5 a month") makes giving seem affordable, and the tricolon "a solar lamp, a desk and a chance" moves from concrete objects to an abstract noun, suggesting that the gift is really a future. The closing interrogative uses direct address and a metaphor of light that is also literal, so that the reader's choice appears simple and kind. <b>Techniques: individual case, minor sentence, specific figure, tricolon with abstract climax, direct question, metaphor.</b></p>`) +
        tip(`<p>Use AIDA as a ready-made structure point: say which part of the text does each job and quote one feature for each.</p>`) +
        trap(`<p>Do not write that an advert "makes the reader want to buy the product" with no explanation. Say which desire or fear it speaks to and which words do it.</p>`) },

      { t: 'P1.2.9 Leaflets, brochures and information texts', b: ul([
        `A <b>leaflet</b> gives information or advice in a small space, often on health, safety, services or campaigns.`,
        `Conventions: clear title, subheadings (often questions), short paragraphs, bullet points, contact details and a next step.`,
        `Language: second person, imperatives softened by modals, plain lexis, technical terms explained, reassuring tone.`,
        `A <b>brochure</b> (holiday, school, product) is more promotional: positive adjectives, attractive detail, pictures described in words.`,
        `Information texts must be <b>clear</b> and <b>trustworthy</b>: present tense, declaratives, facts, an institutional "we".`,
        `Many leaflets mix purposes: inform + advise + persuade.`]) +
        `<h4>The advice voice</h4><p>Public advice has a difficult job. It must tell people what to do without sounding bossy, and warn them without frightening them. Writers solve this with <b>mitigated directives</b>: "Try to...", "You may want to...", "It is a good idea to...". Conditional clauses fit the advice to the reader's situation: "If you feel dizzy, sit down." Reassurance is given by statements of normality: "Most people feel nervous before an operation."</p>` +
        tb([['Feature', 'Example', 'Why it suits a leaflet'],
          ['Question subheading', 'What happens at my appointment?', 'Speaks in the reader\'s own voice; easy to scan'],
          ['Imperative with reason', 'Wash your hands for 20 seconds to remove germs.', 'Instruction plus explanation builds trust'],
          ['Modal of possibility', 'You may feel tired afterwards.', 'Prepares without alarming'],
          ['Conditional clause', 'If symptoms continue, call us.', 'Covers different cases'],
          ['Gloss of technical term', 'an ECG (a test that records your heartbeat)', 'Keeps accuracy; includes lay readers'],
          ['Inclusive institutional "we"', 'We are here to help.', 'Human face for an organisation']]) +
        `<h4>Promotional brochures</h4><p>A tourist brochure describes a place as the visitor's dream. Look for <b>pre-modified noun phrases</b> ("golden, unspoilt beaches"), verbs of invitation ("wander", "discover", "relax"), the present tense or future "you will", and a lack of any negative detail. The reader is placed inside the experience through second-person narration: "You step off the boat into silence."</p>` +
        ex(`<p><b>Example text (written for these notes), from a health leaflet for teenagers:</b> "Feeling stressed about exams? You are not alone. Nearly every student feels this way at some point. Try these three things: Talk to someone you trust. Take a proper break every hour. Sleep — your brain files what you learned while you rest."</p><p><b>Analysis.</b> The interrogative opening names the reader's problem in informal, elliptical grammar, which sounds like a friendly voice, not an official one. Two short declaratives then reassure, and the quantifier "Nearly every" makes the feeling normal. The verb "Try" is a mitigated imperative: it suggests, not orders, which suits teenagers who may resist being told what to do. The three pieces of advice share a parallel imperative structure and alliteration on /t/ in the first two ("Talk", "Take"), which makes them easy to remember, and the last is supported by a simple explanation in which the metaphor "files" makes brain science easy to grasp. <b>Techniques: question opening, reassurance, mitigated imperative, parallelism, explanatory metaphor.</b></p>`) +
        tip(`<p>If asked to write a leaflet, use two or three short subheadings to show the form, but spend your words on well-written content. Do not draw boxes or pictures.</p>`) +
        trap(`<p>A leaflet for the public should not sound like a textbook. Long paragraphs of unexplained technical language show a poor sense of audience.</p>`) },

      { t: 'P1.2.10 Travel writing and descriptive non-fiction', b: ul([
        `<b>Travel writing</b> describes a journey or place through one person's eyes. It informs and entertains, and often reflects on what the writer learned.`,
        `It combines <b>narrative</b> (what happened), <b>description</b> (what the place is like) and <b>reflection</b> (what it meant).`,
        `Features: first person, sensory detail, figurative language, place names and local words, humour about the writer's own mistakes, encounters with local people.`,
        `Writers present themselves as outsiders or as informed guides; this stance shapes the tone.`,
        `Tense: past for the journey; present for general facts and for vivid scenes.`,
        `Look for how the place is <b>represented</b>: as exotic, harsh, welcoming, spoiled, timeless.`]) +
        `<h4>Three strands</h4>` +
        tb([['Strand', 'Signals', 'Example'],
          ['Narrative', 'Past tense, time adverbials, dynamic verbs', 'By noon we had lost the path twice.'],
          ['Description', 'Noun phrases, adjectives, senses, similes', 'The market smelled of diesel, coriander and rain.'],
          ['Reflection', 'Mental verbs, abstract nouns, present tense', 'I think I had wanted the mountain to notice me.']]) +
        `<h4>The senses</h4><p>Weak description uses only sight. Strong description adds sound, smell, touch and taste. When you analyse, name the sense and the technique: "olfactory imagery in the tricolon 'diesel, coriander and rain' mixes the industrial with the natural, which suggests a busy, real, working place and not a tourist postcard."</p>` +
        tb([['Sense', 'Technical term'], ['Sight', 'visual imagery'], ['Sound', 'auditory (aural) imagery'], ['Smell', 'olfactory imagery'], ['Taste', 'gustatory imagery'], ['Touch', 'tactile imagery'], ['Movement', 'kinaesthetic imagery']]) +
        `<h4>Representation of people and places</h4><p>Travel writers choose what to show. A village can be "sleepy" or "forgotten"; a guide can be "cheerful" or "sly". Ask whether local people are given names and speech, or are part of the background. Ask whether the writer laughs at the place or at himself or herself. These choices reveal attitudes and values, and comments on them reach the higher levels.</p>` +
        ex(`<p><b>Example text (written for these notes):</b> "The bus to Gilgit left when it was full, which is a different thing from leaving on time. For two hours we sat in the heat while boxes, a bicycle and finally a goat were passed over our heads. Nobody but me looked at a watch. When we did move, the road climbed so steeply into the cold blue air that I forgot I had ever been in a hurry."</p><p><b>Model paragraph.</b> The writer presents himself as an impatient outsider. The first sentence turns on a relative clause that defines local practice against the writer's expectation, and its dry, understated tone creates humour at his own expense. The list "boxes, a bicycle and finally a goat" rises to a comic climax, marked by the adverb "finally". The short declarative "Nobody but me looked at a watch" isolates the writer and quietly criticises his own values. In the final complex sentence the tone shifts from comic to reflective: the dynamic verb "climbed" and the pre-modified noun phrase "the cold blue air" bring a sudden sense of space, and the mental verb "forgot" shows the place changing the traveller. <b>Techniques: understatement, climactic list, short declarative, tonal shift, sensory noun phrase, reflection.</b></p>`) +
        tip(`<p>Travel texts nearly always contain a change in the writer's attitude. Find it and build a structure paragraph around "at first... but by the end...".</p>`) +
        trap(`<p>Avoid the comment "the description helps the reader picture the scene". Every description does that. Say what impression of the place is created and how the writer feels about it.</p>`) },

      { t: 'P1.2.11 Scripted speech: podcasts, broadcasts and voice-overs', b: ul([
        `<b>Scripted speech</b> is written in advance to be spoken: radio talks, podcasts, documentary voice-overs, presentations, video scripts.`,
        `It aims to <b>sound natural</b> while being planned. It has fewer errors and hesitations than real talk.`,
        `Features: direct address to listeners, conversational discourse markers ("Now", "So", "OK"), contractions, short sentences, questions, signposting.`,
        `Because listeners cannot see, scripts use <b>verbal signposts</b> and repetition instead of headings.`,
        `Podcasts with two hosts imitate conversation: turn-taking, banter, agreement tokens ("Exactly", "Right").`,
        `Voice-overs for documentaries are slower and more formal, and they refer to what the audience sees or hears.`]) +
        `<h4>Where scripted speech sits</h4>` +
        fig(410, 120, A(25, 50, 390, 50, 'd') + A(390, 50, 25, 50, 'd') + D(50, 50, 'b') + D(130, 50, 'b') + D(210, 50, 'g') + D(290, 50, 'g') + D(365, 50, 'g') + T(50, 32, 'chat', 'middle') + T(130, 32, 'interview', 'middle') + T(210, 32, 'podcast', 'middle') + T(290, 32, 'speech', 'middle') + T(365, 32, 'essay', 'middle') + T(50, 72, 'unplanned', 'middle', 'sm') + T(365, 72, 'planned', 'middle', 'sm') + T(210, 72, 'scripted', 'middle', 'sm') + T(207, 104, 'most spoken  ←  →  most written', 'middle', 'sm'), 'The mode continuum. Scripted speech is planned like writing but performed like talk.') +
        `<h4>Making a script sound spoken</h4>` +
        tb([['Technique', 'Example'],
          ['Greeting and identification', '"Hello and welcome back to The Long Walk. I\'m Zara."'],
          ['Signposting', '"Coming up, we find out why... But first..."'],
          ['Simple, additive syntax', '"And that got me thinking."'],
          ['Questions to the listener', '"Ever wondered where your rubbish goes?"'],
          ['Repetition of key facts', '"That\'s twelve tonnes. Twelve tonnes, every day."'],
          ['References to sound or setting', '"You can probably hear the rain on the roof."'],
          ['Sign-off', '"Thanks for listening. See you next week."']]) +
        ex(`<p><b>Example text (written for these notes), a podcast opening:</b> "Hi, I'm Bilal, and this is Small Science, the show where big ideas get five minutes each. Today: why is the sky blue? Now, you might think you know. I thought I knew. Turns out, I was wrong, and you might be too. Let's find out."</p><p><b>Analysis.</b> The script follows the convention of greeting, self-identification and a tagline, whose antithesis of "big" and "five minutes" promises easy, quick learning. The colon after "Today" imitates an announcer's pause before the topic, which is given as an interrogative to raise curiosity. The discourse marker "Now" and the contractions create a spoken, friendly register. Three short clauses move from "you" to "I" and back, and the elliptical "Turns out" drops the subject as casual speech does. The host admits his own error, which reduces the distance between expert and listener. The first-person plural imperative "Let's find out" presents the episode as a shared activity. <b>Techniques: tagline, question hook, discourse marker, ellipsis, self-correction for rapport, inclusive imperative.</b></p>`) +
        tip(`<p>If you write a script, do not include many stage directions or sound effects. The marks are for the words to be spoken. A brief label for each speaker is enough.</p>`) +
        trap(`<p>Do not fill a script with "um" and "er". Scripted speech removes most non-fluency. Those features belong to spontaneous speech in a transcript.</p>`) },

      { t: 'P1.2.12 Transcribed spontaneous speech', b: ul([
        `A <b>transcript</b> is a written record of real, unplanned talk. It has <b>utterances</b>, not sentences, and no normal punctuation.`,
        `Common conventions: <b>(.)</b> micropause, <b>(2)</b> pause in seconds, <b>//</b> overlapping speech, <b>underlining</b> stressed syllable, <b>CAPITALS</b> louder speech, <b>[laughs]</b> paralinguistic feature, <b>↗ ↘</b> rising or falling intonation.`,
        `<b>Non-fluency features</b> are normal: fillers (er, um), false starts, repairs, repetition, hesitation.`,
        `Conversation is organised by <b>turn-taking</b> and <b>adjacency pairs</b> (question–answer, greeting–greeting).`,
        `Listeners give <b>back-channel</b> support: mm, yeah, right.`,
        `Analyse who holds the floor, who sets the topic, who interrupts, and what this shows about roles and power.`]) +
        `<h4>Terms for spoken interaction</h4>` +
        tb([['Term', 'Meaning', 'Example'],
          ['Filler (voiced pause)', 'A sound that fills thinking time', 'er, um'],
          ['False start', 'Speaker begins, stops and restarts', 'I was (.) we were going home'],
          ['Repair', 'Speaker corrects a slip', 'on Tuesday (.) sorry Wednesday'],
          ['Hedge', 'Softens or makes vague', 'sort of, kind of, maybe'],
          ['Discourse marker', 'Marks a boundary or change', 'so, well, anyway, right'],
          ['Tag question', 'A question added to a statement', 'it is cold, isn\'t it'],
          ['Back-channel', 'Listener feedback that does not take the turn', 'mm, yeah, uh huh'],
          ['Adjacency pair', 'Two linked turns', 'A: thanks B: no problem'],
          ['Overlap / interruption', 'Speech at the same time: supportive or competitive', '// marks'],
          ['Topic shift', 'A speaker changes the subject', 'anyway did you hear about...'],
          ['Phatic talk', 'Social talk with little information', 'all right? lovely day'],
          ['Elision', 'Sounds left out', 'gonna, dunno, cos'],
          ['Vague language', 'Imprecise expressions', 'and stuff, thingy, or something']]) +
        `<h4>An annotated mini-transcript (written for these notes)</h4><p>Context: Maya (17) asks her older cousin Tariq about university.</p>` +
        tb([['Line', 'Speaker', 'Utterance', 'Feature'],
          ['1', 'Maya', 'so (.) what\'s it actually like ↗', 'Discourse marker opens topic; rising intonation marks a question'],
          ['2', 'Tariq', 'er (1) it\'s (.) it\'s good yeah it\'s just a lot of // reading', 'Filler, timed pause, repetition as he plans; hedge "just"'],
          ['3', 'Maya', '// reading yeah', 'Supportive overlap; echoes his word to show she follows'],
          ['4', 'Tariq', 'like nobody TELLS you what to do (.) you just sort of work it out', 'Raised volume for emphasis; hedges "just sort of"'],
          ['5', 'Maya', 'mm (.) sounds scary', 'Back-channel, then an evaluation with subject left out (ellipsis)'],
          ['6', 'Tariq', 'nah you\'ll be fine [laughs]', 'Informal negative; reassurance; laughter lowers tension']]) +
        ex(`<p>Write an analytical paragraph on the relationship between the speakers.</p><p><b>Model paragraph.</b> The interaction is cooperative and the roles are clear: Maya is the questioner and Tariq the more experienced speaker. Maya sets the agenda with the opening interrogative, whose adverb "actually" asks for honesty beyond an official answer. Tariq's reply contains a filler, a one-second pause and a repeated start ("it's (.) it's"), non-fluency features that suggest he is thinking carefully, not reciting. Maya's overlap in line 3 is supportive, since she echoes "reading" instead of taking the floor, and her back-channel "mm" encourages him to continue. Tariq's stress on "TELLS" shows what he found hardest, while his hedges ("just sort of") soften the claim so as not to alarm her. When Maya admits fear in an elliptical utterance, he responds with the colloquial "nah" and laughter, positive politeness that protects her face. The informal lexis and smooth turn-taking reflect a close, equal family relationship. <b>Techniques: adjacency pairs, non-fluency, supportive overlap, back-channel, prosodic stress, hedging, positive politeness.</b></p>`) +
        tip(`<p>Always read the key to the transcript symbols printed with the text. Conventions vary a little, and the key tells you exactly what each mark means in that paper.</p>`) +
        trap(`<p>Never call non-fluency "mistakes" or "bad English". Pauses, fillers and repairs are normal in all spontaneous speech and often have a function, such as holding the turn.</p>`) },

      { t: 'P1.2.13 Narrative and descriptive prose', b: ul([
        `<b>Narrative</b> tells a sequence of events with characters, setting, conflict and resolution.`,
        `<b>Narrative voice</b>: first person (inside one mind), third person limited (one character's view), third person omniscient (all-knowing).`,
        `<b>Descriptive</b> writing creates a place, person or moment through detail; little needs to happen.`,
        `Key techniques: sensory imagery, figurative language, <b>show, don't tell</b>, varied sentence length, controlled pace, dialogue, symbolism.`,
        `Structure choices: chronological, <b>in medias res</b> (starting in the middle), flashback, foreshadowing, twist, open ending.`,
        `Passages from novels, short stories and memoirs can appear as reading texts, and you write these forms in Paper 2.`]) +
        `<h4>A classic story shape</h4>` +
        fig(400, 190, AX(40, 160, 25, 385, 15, 175, 'time', 'tension') + P('M40 150 L110 140 L250 45 L300 120 L370 135', 'g') + D(40, 150, 'g') + D(110, 140, 'g') + D(250, 45, 'g') + D(300, 120, 'g') + D(370, 135, 'g') + T(78, 128, 'exposition', 'middle', 'sm') + T(165, 80, 'rising action', 'end', 'sm') + T(250, 34, 'climax', 'middle') + T(318, 100, 'falling', 'start', 'sm') + T(372, 152, 'resolution', 'end', 'sm'), 'The narrative arc (often called Freytag\'s pyramid): tension rises to a climax and then falls.') +
        `<h4>Narrative voice</h4>` +
        tb([['Voice', 'Strength', 'Limit'],
          ['First person', 'Close, personal, a distinct voice; reader shares thoughts', 'Knows only what the narrator knows; may be unreliable'],
          ['Third person limited', 'Follows one character closely but can describe them from outside', 'Other minds stay closed'],
          ['Third person omniscient', 'Can move between minds and places; can comment', 'Less intimate'],
          ['Second person', 'Unusual; puts the reader in the action', 'Hard to sustain']]) +
        `<h4>Show, don't tell</h4><p>"She was nervous" tells. "She folded the bus ticket into smaller and smaller squares" shows. Showing uses action, detail and speech so that the reader infers the feeling. When you analyse narrative, look for what is implied about a character through actions, speech and setting.</p>` +
        `<h4>Pace</h4><p>Writers slow time with long descriptive sentences and inner thoughts. They speed it with short sentences, dynamic verbs and few adjectives. Dialogue moves at the speed of real time. A single-line paragraph can freeze a key moment.</p>` +
        ex(`<p><b>Example text (written for these notes):</b> "The letter lay on the mat for two days. Farah stepped over it on her way out and on her way in. On the third morning she picked it up, turned it over, and put it in the drawer with the others."</p><p><b>Model paragraph.</b> The writer uses third-person limited narration and reveals feeling entirely through action. The inanimate subject of the first sentence ("The letter lay") gives the object a waiting presence, and the adverbial "for two days" shows avoidance before the character appears. The balanced prepositional phrases "on her way out and on her way in" suggest a repeated, deliberate act. A tricolon of dynamic verbs ("picked it up, turned it over, and put it in the drawer") builds an expectation that she will open it, which the final phrase reverses. The closing detail "with the others" is a small revelation: the plural noun implies a long history of unopened letters and leaves the reader with questions about debt, grief or a broken relationship. Nothing is told directly; the reader must infer. <b>Techniques: show-don't-tell, tricolon of verbs, withheld information, implied back-story.</b></p>`) +
        tip(`<p>For any narrative extract, ask "What does the reader know, and when?" Writers control interest by holding information back and releasing it at chosen moments.</p>`) +
        trap(`<p>Do not confuse the narrator with the author. In fiction and even in memoir, the "I" is a constructed voice. Write "the narrator" or "the writer presents herself as...".</p>`) },

      { t: 'P1.2.14 Discursive and argumentative writing as text types', b: ul([
        `<b>Discursive</b> writing explores different views of an issue in a balanced way and may or may not reach a firm conclusion.`,
        `<b>Argumentative</b> writing takes a clear position from the start and aims to convince.`,
        `Both need a clear <b>line of thought</b>: introduction, developed paragraphs with topic sentences, linking, and a conclusion.`,
        `Discursive signals: "some argue", "on the other hand", "it could be said", tentative modals, third person.`,
        `Argumentative signals: firm modals, evaluative lexis, rhetorical devices, rebuttal of the other side.`,
        `Evidence types: facts, examples, expert views, analogy, anecdote, reasoning from cause to effect.`]) +
        `<h4>The two compared</h4>` +
        tb([['', 'Discursive', 'Argumentative'],
          ['Stance', 'Open, weighing', 'Committed'],
          ['Tone', 'Measured, thoughtful, objective', 'Confident, urgent, sometimes passionate'],
          ['Treatment of other views', 'Given fair space', 'Raised in order to be answered'],
          ['Modality', 'may, might, could, perhaps', 'must, should, will, clearly'],
          ['Typical ending', 'A balanced judgement or an open question', 'A strong restatement and call to act'],
          ['Typical forms', 'Essay, magazine feature, radio talk', 'Editorial, speech, letter to editor, campaign text']]) +
        `<h4>Paragraph logic</h4><p>A well-built argumentative paragraph has four moves. First a <b>topic sentence</b> states the point. Then <b>evidence</b> supports it. Then <b>explanation</b> shows why the evidence matters. Finally a <b>link</b> ties the point to the question or to the next paragraph. Discourse markers show the relationships: addition (moreover), contrast (however, yet), cause (because, therefore), example (for instance), concession (admittedly, although).</p>` +
        tb([['Relationship', 'Markers'],
          ['Adding', 'furthermore, in addition, equally, not only... but also'],
          ['Contrasting', 'however, yet, on the other hand, whereas, in contrast'],
          ['Cause and result', 'because, therefore, as a result, consequently, thus'],
          ['Conceding', 'admittedly, it is true that, although, granted'],
          ['Illustrating', 'for example, for instance, such as, consider'],
          ['Concluding', 'overall, in the end, on balance, ultimately']]) +
        ex(`<p><b>Example paragraph (written for these notes), from a discursive essay on school uniform:</b> "Supporters of uniform often argue that it hides differences in wealth. There is some truth in this: when everyone wears the same blazer, expensive labels lose their power. Yet differences do not disappear. They move to shoes, bags and phones. Uniform may reduce one kind of competition, but it is unlikely to end it."</p><p><b>Analysis.</b> The paragraph is discursive in method. It attributes a view to others ("Supporters... often argue") instead of claiming it directly. The concession "There is some truth in this" is followed by a colon and a supporting example, which gives the view fair space. The contrastive marker "Yet" introduces the limit of the argument in a short declarative, and the tricolon "shoes, bags and phones" supplies concrete evidence. The final compound sentence balances two clauses around "but", with the tentative modals "may" and "is unlikely to" producing a measured judgement. <b>Techniques: attribution, concession, contrastive discourse marker, concrete examples, hedged conclusion.</b></p>`) +
        tip(`<p>Read the task word carefully in Paper 2. "Discuss" or "consider both sides" needs discursive balance. "Argue" or "persuade" needs a committed case.</p>`) +
        trap(`<p>A discursive piece is not a list of points for and then a list against. Each paragraph should weigh, compare and move the thinking forward.</p>`) }
    ] }
  ]);
})();
