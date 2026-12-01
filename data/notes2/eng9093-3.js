/* EduVerse — Cambridge International AS & A Level English Language 9093 detailed notes, part 3. Original EduVerse notes. */
(function () {
  var N = window.EVN, f = N.f, ex = N.ex, tip = N.tip, trap = N.trap, fig = N.fig, L = N.L, P = N.P, C = N.C, T = N.T, A = N.A, D = N.D, R = N.R, AX = N.AX, plot = N.plot;
  var ul = function (a) { return '<ul><li>' + a.join('</li><li>') + '</li></ul>'; };
  var tb = function (rows) { return '<table>' + rows.map(function (r, i) { return '<tr>' + r.map(function (c) { return (i ? '<td>' : '<th>') + c + (i ? '</td>' : '</th>'); }).join('') + '</tr>'; }).join('') + '</table>'; };
  var bx = function (x, y, w, h, s, c, s2) { return R(x, y, w, h, c || '') + T(x + w / 2, y + h / 2 + (s2 ? -2 : 4), s, 'middle') + (s2 ? T(x + w / 2, y + h / 2 + 12, s2, 'middle', 'sm') : ''); };
  var SRC = `"Every Saturday at nine, the gates of Marlow Lane open and the swap begins. Nobody pays for anything at the Marlow Lane Repair Café. You bring a toaster that will not toast or a jacket with a broken zip, and one of our forty volunteers sits down beside you and shows you how to mend it. Since we opened three years ago, we have saved more than six tonnes of goods from landfill. But the numbers miss the point. Ask Mr Bashir, 81, who came with a silent radio and now runs our electrical table. Ask the teenagers who arrive for the free tea and leave knowing how to sew on a button. In a town where the high street is half empty, we have built a place where people fix things, and sometimes each other. We need more hands. No skill is too small."`;
  N.part('alevel/eng9093', 3, [
    { g: 'AS · Paper 1', n: 'Section A: Directed response', s: [
      { t: 'P1.3.1 Understanding the directed response task', b: ul([
        `Question 1(a) gives you a text of about 550–750 words and asks you to write <b>150–200 words</b> in a <b>different form</b>, for a stated audience and purpose, using the text's ideas.`,
        `Marks: <b>AO1</b> (5) for understanding the text, shown by the content you select; <b>AO2</b> (5) for accurate, well-shaped writing in the right form and register.`,
        `You must <b>re-cast</b> the material: change the form, the voice, the audience or the purpose, as the task says.`,
        `Use the text's <b>ideas</b>, not its sentences. Copying phrases shows no understanding.`,
        `The word limit is strict. Writing far more than 200 words wastes time and usually weakens control.`,
        `The task instructions contain four things to underline: <b>form, audience, purpose, content focus</b>.`]) +
        `<h4>What the task tests</h4><p>The directed response checks two things at once. First, can you read a text closely enough to pick out what matters for a new purpose? Second, can you write in a named form with the right conventions and voice? A response that is beautifully written but ignores the source text cannot score well for AO1. A response that includes all the right content but in the wrong register cannot score well for AO2.</p>` +
        fig(410, 150, bx(6, 50, 112, 50, 'Source text', '', 'form A') + A(118, 75, 150, 75, 'd') + R(150, 25, 110, 100, 'g') + T(205, 52, 'YOU', 'middle', 'g') + T(205, 76, 'select ideas', 'middle') + T(205, 94, 'reshape', 'middle', 'sm') + T(205, 110, 'new voice', 'middle', 'sm') + A(260, 75, 292, 75, 'd') + bx(292, 50, 112, 50, 'New text', 'b', 'form B'), 'Directed response: the ideas travel from the source to your text, but the form, voice and audience change.') +
        `<h4>Reading the task</h4><p>Consider a task like this one, written for these notes: "You are a volunteer at the centre described in the text. Write the text for a short speech to be given at a local school assembly, encouraging students to volunteer." Break it down.</p>` +
        tb([['Element', 'In this task', 'What it means for your writing'],
          ['Role / voice', 'A volunteer', 'First person; enthusiasm; inside knowledge'],
          ['Form', 'Speech', 'Greeting, direct address, spoken rhythm, strong close'],
          ['Audience', 'School students', 'Clear, lively, respectful; examples that matter to teenagers'],
          ['Purpose', 'Encourage volunteering', 'Persuasive; benefits to them; call to action'],
          ['Content', 'The centre in the text', 'Select the details that would attract students; leave out the rest']]) +
        ex(`<p>A task asks for an email to a friend recommending a museum described in a formal brochure. A student writes a formal, impersonal summary of the brochure. What would be the result?</p><p>The content might be accurate, so some AO1 credit is possible, but the response is not an email to a friend: there is no greeting, no personal voice and no recommendation. The register does not fit the audience, so AO2 would be low. <b>The task is to transform, not to summarise.</b></p>`) +
        tip(`<p>Before writing, complete this sentence in your head: "I am ___ writing a ___ to ___ in order to ___." If you cannot fill all four gaps from the task, read it again.</p>`) +
        trap(`<p>Do not add large amounts of invented material. Small invented details that fit the text (a name, a brief example) are fine, but the main content must come from the passage.</p>`) },

      { t: 'P1.3.2 Selecting and reshaping content', b: ul([
        `<b>Select</b>: choose 4–6 ideas from the text that suit the new audience and purpose. You cannot use everything in 200 words.`,
        `<b>Reorder</b>: put the ideas in the order that suits the new form, not the order of the source.`,
        `<b>Reword</b>: express each idea in your own words and in the new register.`,
        `<b>Reframe</b>: change the viewpoint. What the source says about "customers" may become "you" in your text.`,
        `<b>Infer</b>: show deeper understanding by using what the text implies as well as what it states.`,
        `Plan in three minutes: a list of chosen ideas, numbered in their new order, plus an opening and a closing idea.`]) +
        `<h4>From source idea to new form</h4><p>Suppose a newspaper report states: "The library's visitor numbers fell by 40% after opening hours were cut to three days a week." Here is how the same idea changes for different tasks.</p>` +
        tb([['New form and audience', 'The idea reshaped'],
          ['Letter of complaint to the council', '"Since you reduced our library to three days a week, almost half its visitors have disappeared. That is not a lack of interest; it is a lack of access."'],
          ['Speech to local residents', '"Four in ten of us have stopped coming. Not because we stopped reading, but because the doors are locked."'],
          ['Diary of a librarian', '"Counted eleven people all day. Two years ago the reading room was full by ten."'],
          ['Leaflet asking for volunteers', '"Our library is open only three days a week, and visitors are staying away. With your help, we can open the doors again."']]) +
        `<p>Notice what happens each time. The fact (fewer visitors, shorter hours) stays. The <b>person</b> changes (you, us, I, our). The <b>attitude</b> changes (angry, rallying, sad, hopeful). The <b>grammar</b> changes (complex formal sentences, balanced spoken clauses, elliptical diary notes, direct address). This is exactly the skill that question 1(a) rewards.</p>` +
        `<h4>Choosing what to leave out</h4><p>Ask of each detail: would my new reader care? A group of teenagers hearing a speech about volunteering will care about what they would do, who they would meet and what they would gain. They will care less about funding history. An investor reading a business letter would want the opposite. Selection is itself evidence of understanding.</p>` +
        ex(`<p><b>Source sentence (written for these notes):</b> "Staff turnover at the hotel has been high, with many employees citing long shifts and low wages." Reshape this for (a) a job advertisement by the hotel's new owner, and (b) a blog by a former employee.</p><p>(a) "We are building a new team. Fair pay, sensible hours and proper training come as standard." The negative fact is turned into a positive promise, because the purpose is to attract staff. (b) "Fourteen-hour shifts for wages that barely covered the bus fare: no wonder nobody stayed." First person experience, informal lexis and a critical tone, because the purpose is to expose. <b>The same information supports opposite purposes.</b></p>`) +
        tip(`<p>Tick each idea in the source as you use it. Aim for a spread from the beginning, middle and end of the passage. This shows you have understood the whole text, not only the first paragraph.</p>`) +
        trap(`<p>Lifting whole phrases is the most common reason for a low AO1 mark. If a phrase from the passage appears in your answer, change it unless it is a name or a necessary technical term.</p>`) },

      { t: 'P1.3.3 A model directed response', b: ul([
        `A strong response is <b>clearly in the form</b> from its first line.`,
        `It uses <b>several ideas from across the text</b>, reworded and reordered.`,
        `It has a <b>consistent voice</b> suited to the audience.`,
        `It is <b>shaped</b>: an opening that engages, a developed middle, an ending that completes the purpose.`,
        `It stays inside <b>150–200 words</b> and is accurate in spelling, punctuation and grammar.`,
        `It contains features you can later <b>discuss in 1(b)</b>. Write with the comparison in mind.`]) +
        `<h4>The source text (written for these notes)</h4><p>This is an extract from the website of a community project. It is shorter than a real exam text, but it shows the method.</p><p>${SRC}</p>` +
        `<h4>The task</h4><p>"You volunteer at the Repair Café. Write the text of a short speech for a school assembly, encouraging students aged 14–16 to come along. Write between 150 and 200 words."</p>` +
        `<h4>Planning notes</h4>` +
        tb([['Idea from the source', 'Use for teenagers?', 'How to reshape'],
          ['Free; nobody pays', 'Yes', 'Stress "costs nothing"'],
          ['Volunteers teach you to mend', 'Yes', 'A skill for life; phones and headphones as examples that fit the audience'],
          ['Six tonnes saved from landfill', 'Yes', 'Environmental appeal; keep it short'],
          ['Mr Bashir, 81', 'Briefly', 'Meeting different people'],
          ['Teenagers, free tea, sewing', 'Yes', 'Shows people like them already attend'],
          ['Empty high street', 'No', 'Less relevant to the purpose'],
          ['"We need more hands. No skill is too small."', 'Yes', 'Call to action, reworded']]) +
        ex(`<p><b>Model response (about 190 words).</b></p><p>"Good morning, everyone. Hands up if you own something that is broken. A cracked phone case? Headphones that only work in one ear? Keep your hand up if you know how to fix it.</p><p>That is what I thought.</p><p>My name is Imran, and every Saturday I volunteer at the Repair Café on Marlow Lane. It costs nothing. You walk in with something that does not work, and someone sits next to you and teaches you to mend it yourself. Not for you. With you.</p><p>In three years we have kept six tonnes of so-called rubbish out of the ground. But honestly, that is not why I go. I go because last month an eighty-one-year-old taught me to rewire a plug, and I taught him to use video calls. I go because fixing something with your own hands feels better than buying a new one.</p><p>Some of you already drop in for the free tea. Stay a little longer. You do not need to be an expert; you only need to be curious.</p><p>Saturday. Nine o'clock. Marlow Lane. Bring something broken, and bring a friend."</p><p><b>Why it works.</b> Form: greeting, audience participation, spoken rhythm, a memorable close. Content: five source ideas, all reworded. Audience: examples (phones, headphones) chosen for teenagers. Purpose: benefits to them, then a clear call to action.</p>`) +
        tip(`<p>Open with the form, not with background. The first ten words should tell the examiner that this is a speech, a blog, a letter or whatever was asked for.</p>`) +
        trap(`<p>Do not write the word count at the expense of the ending. A response that stops in the middle with no close reads as unshaped. Plan the last line before you start.</p>`) },

      { t: 'P1.3.4 Question 1(b): how to compare your response with the text', b: ul([
        `1(b) asks you to compare your 1(a) response with the original text, analysing <b>form, structure and language</b>. It is worth 15 marks: AO1 5, AO3 10.`,
        `The focus is <b>how and why the two texts differ and where they are alike</b>, explained through audience, purpose and context.`,
        `Quote from <b>both</b> texts in every paragraph. Use linguistic terms for both.`,
        `Organise by <b>feature</b> (form, structure, lexis, grammar, voice), not text by text.`,
        `Write about your own text as a writer who made <b>deliberate choices</b>: "I used... because my audience...".`,
        `There is no set length; three or four well-developed comparative paragraphs in about 30 minutes is a sensible aim.`]) +
        `<h4>Why this task exists</h4><p>The comparison shows whether you understand that language depends on context. You have just changed a text for a new audience. Now you explain, with terminology, what you changed and why. The best answers treat both texts with equal analytical care. Weaker answers describe the original well and say little about their own, or the reverse.</p>` +
        `<h4>A comparison frame</h4>` +
        tb([['Paragraph focus', 'Questions to answer'],
          ['Form and conventions', 'What form is each text? Which conventions does each follow? How do these suit each audience?'],
          ['Structure', 'How does each open, develop and close? What is the order of ideas and why?'],
          ['Voice and address', 'Which pronouns? What relationship with the audience? How formal?'],
          ['Lexis and imagery', 'What kinds of words? Any semantic fields, figurative language, statistics?'],
          ['Grammar and syntax', 'Sentence types and functions? Parallelism, minor sentences, modality?']]) +
        fig(410, 190, C(150, 95, 85, 'g') + C(260, 95, 85, 'b') + T(115, 60, 'Original', 'middle', 'g') + T(295, 60, 'My text', 'middle', 'b') + T(115, 88, 'its form', 'middle', 'sm') + T(115, 104, 'its audience', 'middle', 'sm') + T(115, 120, 'its features', 'middle', 'sm') + T(295, 88, 'new form', 'middle', 'sm') + T(295, 104, 'new audience', 'middle', 'sm') + T(295, 120, 'my choices', 'middle', 'sm') + T(205, 92, 'shared', 'middle') + T(205, 108, 'ideas', 'middle'), 'A good 1(b) answer covers both circles and the overlap: differences and similarities.') +
        `<h4>Comparative language</h4>` +
        tb([['To show difference', 'To show similarity', 'To explain'],
          ['whereas, while, in contrast, unlike, however', 'similarly, both, likewise, in the same way, also', 'because, in order to, so that, this reflects, this suits']]) +
        ex(`<p>Improve this weak comparison: "The original text uses facts. My speech uses questions. The original is formal and mine is informal."</p><p><b>Improved:</b> "Both texts use the statistic of six tonnes saved from landfill as an appeal to logos, but they frame it differently. The website presents it in a full declarative with the present perfect ('we have saved more than six tonnes'), which suits readers who are judging whether the project deserves support. In my speech I kept the figure but followed it with the adverb 'honestly' and the concession 'that is not why I go', because a teenage audience is more likely to be moved by personal experience than by data." <b>The improved version quotes both texts, names features and links each to its audience.</b></p>`) +
        tip(`<p>Start each paragraph with a comparative topic sentence that mentions both texts, such as: "Both texts address their audience directly, but they do so to create different relationships."</p>`) +
        trap(`<p>Do not evaluate how good your own writing is ("I think my speech is effective"). Analyse the choices and their intended effects. Evaluation of quality earns nothing here.</p>`) },

      { t: 'P1.3.5 A model comparison for question 1(b)', b: ul([
        `Begin with a short <b>overview</b>: form, audience and purpose of each text.`,
        `Then write feature-based paragraphs, each with <b>evidence from both texts</b>.`,
        `Include at least one paragraph on <b>structure</b>.`,
        `Mention <b>similarities</b> as well as differences; texts on the same topic share a lexical field and often a purpose.`,
        `Keep quotations short: single words and phrases.`,
        `End with one sentence that sums up the main reason for the differences.`]) +
        `<h4>Model answer (based on the Repair Café text and the model speech in P1.3.3)</h4>` +
        ex(`<p><b>Overview.</b> The original is a web page for a community project, written for adult local residents who may give time or support; its purpose is to inform and to recruit. My text is a speech for an assembly of 14–16-year-olds, with the narrower purpose of persuading them to attend. Both are promotional, but the change of mode from written to spoken and the younger audience led me to alter form, structure and language.</p>` +
        `<p><b>Form and address.</b> The web text uses an institutional voice. The exclusive first-person plural in "our forty volunteers" and "we have saved" speaks for the organisation, while the reader is the generic second person of "You bring a toaster". In my speech I replaced this with an individual voice, introducing myself by name ("My name is Imran") and using the first-person singular in the anaphoric "I go because...". A single named speaker gives personal ethos, which matters when the audience can see who is talking. I also followed speech conventions that the web page does not need: a greeting, and the participatory imperative "Hands up", which involves listeners physically from the start.</p>` +
        `<p><b>Structure.</b> The original opens with a scene, "Every Saturday at nine, the gates... open", a fronted adverbial that sets a routine in the present tense, and then moves through explanation and evidence to an appeal in its final two short sentences. I kept this movement from engagement to appeal but changed the opening to a hook built from interrogatives ("A cracked phone case?") because listeners must be caught immediately. Both texts end with a call for help. The original uses declaratives, "We need more hands. No skill is too small", whereas my ending is a series of minor sentences and imperatives, "Saturday. Nine o'clock. Marlow Lane. Bring something broken", since a listening audience needs the practical details in a form that is easy to remember.</p>` +
        `<p><b>Lexis.</b> The texts share a semantic field of repair ("mend", "fix", "broken"), which reflects their common subject. The original chooses household examples for an adult reader, the "toaster that will not toast" and the "jacket with a broken zip". I substituted "phone case" and "headphones" so that the examples would belong to my audience's daily life. The web page also carries a second, more reflective layer of meaning in the metaphor of people who "fix things, and sometimes each other", which implies loneliness in the town. I simplified this idea into the concrete anecdote of the plug and the video call, because younger listeners are likely to respond to a specific story more readily than to an abstract suggestion.</p>` +
        `<p><b>Syntax.</b> Parallelism is used in both texts for persuasion. The original repeats the imperative "Ask" at the start of two sentences to introduce its evidence. I used the same technique with "I go because", and added very short contrasting sentences, "Not for you. With you.", whose antithesis on the prepositions stresses learning over service. These elliptical structures suit speech, where rhythm carries emphasis that a web page can give through layout.</p>` +
        `<p><b>Summary.</b> Overall, the content is largely shared, but the move to a spoken form and a teenage audience makes my text more personal, more direct and more simply patterned than the original.</p>`) +
        `<h4>What this answer does well</h4>` +
        tb([['Quality', 'Where it is shown'],
          ['Comparison throughout', 'Each paragraph discusses both texts and uses linking words such as "whereas" and "both"'],
          ['Terminology', 'Exclusive pronoun, anaphora, fronted adverbial, minor sentence, semantic field, antithesis'],
          ['Evidence', 'Short quotations from both texts'],
          ['Explanation', 'Each choice is linked to audience, purpose or mode'],
          ['Range', 'Form, structure, lexis and syntax are all covered']]) +
        tip(`<p>While writing 1(a), put a small mark in the margin beside three or four features you used on purpose. They become your evidence in 1(b), and you will not waste time searching.</p>`) +
        trap(`<p>Do not spend half the answer explaining what the original text is about. Content summary earns very little. Move quickly from <b>what</b> to <b>how</b> and <b>why</b>.</p>`) }
    ] },

    { g: 'AS · Paper 1', n: 'Section B: Text analysis', s: [
      { t: 'P1.4.1 Reading and annotating the unseen text', b: ul([
        `Question 2 gives one text of about 550–750 words and asks you to analyse it, focusing on <b>form, structure and language</b>. It is worth 25 marks: AO1 5, AO3 20.`,
        `Read the <b>introduction line</b> above the text first. It tells you the source, date and often the form.`,
        `Read once for <b>meaning and attitude</b>; read again with a pen for <b>features</b>.`,
        `Work out <b>form, audience, purpose, context, tone</b> before you look for techniques.`,
        `Annotate with a system: underline quotations, label the feature in the margin, add a one-word effect.`,
        `Mark the <b>shifts</b>: where the topic, tone, tense or pronoun changes.`]) +
        `<h4>A two-reading method</h4>` +
        tb([['Reading', 'Aim', 'Questions'],
          ['First (about 5 minutes)', 'Understand', 'What is this text? Who wrote it and for whom? What is the writer\'s attitude? How does it begin and end?'],
          ['Second (about 10 minutes)', 'Collect evidence', 'Which words stand out? What patterns repeat? How are sentences built? Where does it change direction?']]) +
        `<h4>A checklist for annotation: the frameworks</h4>` +
        fig(400, 215, C(200, 108, 40, 'g fill') + T(200, 104, 'MEANING', 'middle', 'g') + T(200, 120, 'and effect', 'middle', 'sm') + bx(150, 6, 100, 28, 'Form') + bx(280, 40, 110, 28, 'Structure') + bx(290, 96, 104, 28, 'Lexis') + bx(280, 152, 110, 28, 'Semantics') + bx(150, 182, 100, 28, 'Grammar') + bx(10, 152, 110, 28, 'Phonology') + bx(6, 96, 104, 28, 'Pragmatics') + bx(10, 40, 110, 28, 'Graphology') + L(200, 34, 200, 68, 'd') + L(280, 62, 236, 88, 'd') + L(290, 110, 240, 110, 'd') + L(280, 158, 236, 130, 'd') + L(200, 182, 200, 148, 'd') + L(120, 158, 164, 130, 'd') + L(110, 110, 160, 110, 'd') + L(120, 62, 164, 88, 'd'), 'Eight lenses for looking at any text. You will not need all of them every time; choose those that matter most in the text in front of you.') +
        `<h4>What good annotation looks like</h4><p>Do not underline everything. Aim for about twelve to fifteen marked features across the whole text, spread from beginning to end, and covering at least three different frameworks. Next to each, write a label and an effect: "tricolon — builds urgency", "passive — hides blame", "shift to 'we' — unity". These notes become your paragraphs.</p>` +
        ex(`<p><b>Example sentence from an unseen text (written for these notes):</b> "By the time the committee had finished discussing whether the roof could wait another year, it had stopped being a roof."</p><p><b>Annotation.</b> Fronted adverbial clause of time → delays the main clause. "discussing whether... could wait" → bureaucratic slowness; modal "could". Main clause short → punchline. "stopped being a roof" → understatement; comic irony; implied criticism of the committee. Tone: dry, mocking. <b>Four labels and an attitude from one sentence.</b></p>`) +
        tip(`<p>If you are stuck for an overall view, complete this sentence: "The writer wants the reader to think or feel ___ about ___." Everything in your analysis can be linked to that.</p>`) +
        trap(`<p>Do not start writing immediately. Fifteen minutes of reading and planning produces a more organised answer than fifty minutes of writing whatever you notice first.</p>`) },

      { t: 'P1.4.2 Planning and organising the analysis', b: ul([
        `A plan takes 3–5 minutes and saves much more.`,
        `Open with a brief <b>overview</b>: form, audience, purpose, context, tone, and the writer's main attitude.`,
        `Then 5–7 analytical paragraphs. Two sound ways to organise: by <b>framework</b> (form → structure → lexis → grammar...) or by <b>progression through the text</b> (opening → development → ending).`,
        `Each paragraph makes <b>one clear point</b> about how meaning is created.`,
        `Cover <b>form, structure and language</b>: all three are named in the question.`,
        `A short conclusion can draw the points together, but new analysis is worth more than repetition.`]) +
        `<h4>Two ways to organise</h4>` +
        tb([['', 'By framework', 'By progression'],
          ['Method', 'One paragraph or more on each of form, structure, lexis, grammar, and so on', 'Follow the text in sections, analysing the key features of each'],
          ['Strength', 'Ensures range; clear and systematic', 'Shows how the text develops; good for texts with clear shifts'],
          ['Risk', 'Can become a list of features with no sense of the whole', 'Can slide into retelling the content'],
          ['Best for', 'Adverts, leaflets, information texts', 'Narratives, speeches, memoirs, articles that change tone']]) +
        `<p>Many strong answers mix the two: an overview, a paragraph on form and structure, then paragraphs that follow the text while naming features from different frameworks.</p>` +
        `<h4>A plan in note form</h4><p>Suppose the text is a newspaper column mocking the craze for expensive bottled water. A plan might look like this.</p>` +
        tb([['Paragraph', 'Point', 'Evidence to use'],
          ['1 Overview', 'Humorous opinion column; adult readers; purpose to entertain and criticise consumer habits', 'Introduction line; mocking tone'],
          ['2 Form / voice', 'Personal, confessional columnist voice builds rapport', 'First person; self-mockery'],
          ['3 Structure', 'Anecdote → wider point → return to anecdote with a twist', 'Opening and closing lines'],
          ['4 Lexis', 'Mock-luxury lexis parodies advertising', 'Pre-modified noun phrases; brand-like names'],
          ['5 Semantics', 'Religious and scientific semantic fields used ironically', 'Three or four quoted words'],
          ['6 Grammar', 'Contrast of long, elaborate sentences with blunt short ones for comic timing', 'One long, one short example'],
          ['7 Pragmatics', 'Reader is expected to share the writer\'s values; implicature', 'Rhetorical question; irony']]) +
        ex(`<p>A student's plan lists: "simile, alliteration, rhetorical question, short sentence, metaphor, repetition". What is wrong with it?</p><p>It is a list of devices, not a plan of points. It has no overview, nothing on form or structure, and no sense of what the writer is trying to achieve. A better plan groups features under ideas: "how the writer builds trust", "how the tone shifts from humour to anger", "how the ending pressures the reader". <b>Plan points about meaning; let the devices be the evidence.</b></p>`) +
        tip(`<p>Number your annotations in the order you will use them. Then you write straight through without stopping to decide what comes next.</p>`) +
        trap(`<p>Avoid a long introduction that defines terms or repeats the question. Two or three sentences of overview are enough; marks come from the analysis that follows.</p>`) },

      { t: 'P1.4.3 Writing the analytical paragraph', b: ul([
        `A reliable pattern: <b>Point → Evidence → Label → Explain → Link</b> to audience, purpose or context.`,
        `<b>Embed</b> short quotations inside your own sentences.`,
        `Use <b>precise terminology</b> with the quotation: "the stative verb 'seems'", not "the word 'seems'".`,
        `Explain the <b>specific</b> effect in this text; then, if you can, add a second layer ("this also suggests...").`,
        `Use <b>tentative</b> language for interpretation: suggests, implies, may reflect, is likely to.`,
        `Link features together: a strong paragraph often shows two or three features working towards one effect.`]) +
        fig(410, 80, bx(4, 20, 68, 40, 'Point', 'g') + A(72, 40, 84, 40, 'd') + bx(84, 20, 76, 40, 'Evidence', '', 'short quote') + A(160, 40, 172, 40, 'd') + bx(172, 20, 68, 40, 'Label', '', 'term') + A(240, 40, 252, 40, 'd') + bx(252, 20, 72, 40, 'Explain', 'g', 'effect') + A(324, 40, 336, 40, 'd') + bx(336, 20, 70, 40, 'Link', 'b', 'context'), 'The five moves of an analytical paragraph.') +
        `<h4>From weak to strong</h4><p><b>Text (written for these notes), from a charity leaflet:</b> "Every night, hundreds of young people in this city have nowhere safe to sleep. You walked past one of them today."</p>` +
        tb([['Level', 'Paragraph', 'Why'],
          ['Weak', 'The writer uses a short sentence and the word "you" to make the reader feel bad.', 'Features are vague; no quotation; effect is general'],
          ['Sound', 'The writer uses direct address in "You walked past one of them today". This makes the reader feel guilty and more likely to donate.', 'Quote, label and effect are present but brief'],
          ['Strong', 'See the model below.', 'Several linked features; exact terms; layered explanation; context']]) +
        ex(`<p><b>Strong paragraph.</b> The leaflet moves from the general to the personal in order to make the reader feel responsible. Its first sentence gives the scale of the problem through the vague but large quantifier "hundreds" and the fronted adverbial "Every night", which presents homelessness as constant. The second sentence is much shorter, and its direct address places the reader inside the problem: the simple past "walked past" states as fact something the writer cannot know, a presupposition that the reader has already failed to notice. The pronoun phrase "one of them" turns the statistic into an individual, while the deictic "today" brings the issue into the reader's own day. The implied accusation is softened because it is common to everyone in "this city", so the reader is likely to feel uncomfortable but not attacked, a state of mind in which a request for money is more likely to succeed. <b>Techniques: quantifier, fronted adverbial, direct address, presupposition, deixis, link to persuasive purpose.</b></p>`) +
        `<h4>Useful sentence frames</h4>` +
        tb([['Job', 'Frames'],
          ['Introduce a point', 'The writer presents... as... / The text creates a sense of... through...'],
          ['Introduce evidence', 'This is seen in the [term] "..." / For example, the [term] "..."'],
          ['Explain', 'which suggests... / This implies that... / The effect is to...'],
          ['Develop', 'This is reinforced by... / In addition, the... / At a deeper level...'],
          ['Link', 'This suits an audience of... because... / This supports the purpose of...']]) +
        tip(`<p>After every quotation, ask yourself "So what?" twice. The first answer gives the obvious effect; the second usually gives the deeper one that reaches the higher levels.</p>`) +
        trap(`<p>Do not quote three lines of the text and then say "this shows the writer is angry". Long quotations with short comments are the opposite of what is needed. Quote little; say much.</p>`) },

      { t: 'P1.4.4 A full model text analysis', b: ul([
        `A complete answer has an <b>overview</b>, analysis of <b>form</b>, <b>structure</b> and <b>language</b>, and a sense of the <b>whole text</b>.`,
        `It moves between the large scale (the shape of the text) and the small scale (a single word).`,
        `It keeps the <b>writer, reader and context</b> in view in every paragraph.`,
        `Terminology is used <b>accurately and naturally</b>, not as decoration.`,
        `Study this model for its method, then practise the method on new texts.`,
        `In the exam your text will be longer, so you will have more material to choose from.`]) +
        `<h4>The text (written for these notes)</h4><p>From a magazine article in which a journalist describes giving up her smartphone for a month.</p><p>"Day one was easy. I felt light, almost holy, like someone who has given up sugar and wishes to tell you about it. By day three I had reached for my pocket four hundred times. My hand knew the way without me: thumb to pocket, pocket to nothing. It was the nothing that frightened me. What had I been reaching for? Not messages; nobody writes that often. Not news; the news can wait. I think I was reaching for the feeling of being needed. On day nine I got lost in a part of the city I have lived beside for ten years, asked a stranger for directions, and had the longest conversation I have had with anyone I did not already know since 2015. She was called Ruth. She sold buttons. I would never have met her on a map."</p>` +
        ex(`<p><b>Model analysis.</b></p><p>This extract is from a first-person magazine feature, a "challenge" article in which the writer tries something and reports the results. It is written for adult general readers who are likely to own smartphones themselves, and its purposes are to entertain and to prompt reflection on a shared habit. The tone moves from self-mocking humour to something more thoughtful.</p>` +
        `<p>The structure is chronological and uses the convention of the diary-style countdown: "Day one", "By day three", "On day nine". These fronted time adverbials organise the article as an experiment with stages, and the growing gaps between them suggest that only the significant moments have been selected. The extract also has an emotional structure. It opens with confidence in a four-word simple sentence, "Day one was easy", falls into anxiety in the middle, and ends in a quiet discovery. This movement from problem to insight is typical of the reflective feature and gives the reader a satisfying sense of progress.</p>` +
        `<p>The writer creates a personal voice that laughs at itself. The tricolon of adjectives and simile in "light, almost holy, like someone who has given up sugar and wishes to tell you about it" borrows from a religious semantic field ("holy") and then undercuts it with the comparison to a boastful dieter. The second-person "you" draws the reader into the joke as a person who has met such people. By mocking her own sense of virtue, the writer avoids lecturing readers about their phone use, which makes them more willing to follow her argument.</p>` +
        `<p>The description of habit is carried by syntax as well as lexis. The hyperbolic figure "four hundred times" is comic, but the following sentence is more disturbing: "My hand knew the way without me". Here the body part is the subject of the mental verb "knew", a kind of personification that separates the hand from the self and presents the habit as something outside the writer's control. The elliptical, mirrored phrases after the colon, "thumb to pocket, pocket to nothing", imitate the automatic movement, and the abstract pronoun "nothing" lands at the end of the sentence with an anticlimax. It is then repeated as a noun in the short declarative "It was the nothing that frightened me", a cleft sentence that pushes "nothing" into the position of emphasis and marks the change of tone from light to serious.</p>` +
        `<p>The middle of the extract imitates a mind questioning itself. The interrogative "What had I been reaching for?" is answered in two parallel minor sentences beginning with "Not", each followed by a semi-colon and a dismissive clause. This pattern of hypophora sets aside the practical reasons for carrying a phone and prepares for the real answer, which is hedged by the mental verb phrase "I think". The tentative modality suits a confession: the abstract noun phrase "the feeling of being needed" names an emotional need, and the passive participle "needed" quietly admits loneliness. Readers are invited to ask the same question of themselves.</p>` +
        `<p>The final section replaces analysis with narrative. One long compound sentence lists three actions ("got lost... asked... and had the longest conversation"), and its length, with the superlative "longest" and the precise date "2015", gently exaggerates how rare contact with strangers has become. In contrast, the three last sentences are very short. "She was called Ruth. She sold buttons." are simple declaratives with the plainest lexis in the extract; their flatness gives the stranger dignity and reality. The last sentence, "I would never have met her on a map", works by implicature. A map here stands by metonymy for the phone, and the conditional perfect "would never have met" implies the article's argument without stating it: convenience has a human cost. Ending on a concrete person and not on a moral is characteristic of skilful feature writing, since it trusts the reader to draw the conclusion.</p>`) +
        `<h4>Why this would be placed in a high level</h4>` +
        tb([['Criterion', 'Evidence in the model'],
          ['Understanding of text, audience, purpose', 'Overview; repeated links to readers who own phones'],
          ['Form', 'Challenge feature; diary-style conventions'],
          ['Structure', 'Chronological and emotional movement; contrast of long and short sentences at the end'],
          ['Language across frameworks', 'Lexis, semantics, grammar (cleft, ellipsis, modality), pragmatics (implicature)'],
          ['Precise, integrated terminology', 'Terms attached to short quotations throughout']]) +
        tip(`<p>Notice that the model never says "this is effective" or "this makes the reader want to read on". Each comment states a particular meaning or reaction.</p>`) +
        trap(`<p>Do not try to memorise this answer. Examiners reward a response to the text on the paper. Memorise the moves: overview, structure, then close analysis linked to context.</p>`) },

      { t: 'P1.4.5 Analytical vocabulary and what the levels reward', b: ul([
        `Examiners place answers in <b>levels</b>. Higher levels need <b>sophisticated understanding</b>, <b>analysis of how meaning is shaped</b>, and <b>precise terminology</b>.`,
        `Lower levels: describing content, spotting features, general effects.`,
        `Middle levels: clear points with evidence and some explanation.`,
        `Higher levels: detailed, perceptive analysis; awareness of subtle meanings, attitudes and context; coverage of form, structure and language.`,
        `Verbs for analysis: suggests, implies, conveys, evokes, reinforces, undercuts, foregrounds, positions, constructs, mirrors.`,
        `Words to avoid because they say nothing: "effective", "interesting", "catchy", "flows", "paints a picture", "draws the reader in".`]) +
        `<h4>The ladder of comment</h4>` +
        fig(400, 190, R(20, 150, 360, 30, 'd') + R(60, 115, 320, 30, '') + R(100, 80, 280, 30, 'b') + R(140, 45, 240, 30, 'g') + R(180, 10, 200, 30, 'g fill') + T(200, 170, '1 Retell: what the text says', 'middle', 'sm') + T(220, 135, '2 Identify: name a feature', 'middle') + T(240, 100, '3 Explain: its effect here', 'middle') + T(260, 65, '4 Link: to audience and purpose', 'middle') + T(280, 30, '5 Interpret: attitudes, values', 'middle'), 'Each step up adds marks. Aim to reach at least step 4 in every paragraph.') +
        `<h4>One feature at five levels</h4><p>Text: "Our award-winning chefs lovingly prepare each dish." (from a hotel brochure)</p>` +
        tb([['Step', 'Comment'],
          ['1', 'The text says the chefs prepare the food.'],
          ['2', 'The writer uses the adverb "lovingly" and the compound adjective "award-winning".'],
          ['3', 'The adverb "lovingly" suggests care and personal attention, and "award-winning" suggests quality judged by others.'],
          ['4', 'These suit the promotional purpose: the reader, a possible guest, is promised both expert quality and a personal touch.'],
          ['5', 'The possessive "Our" presents the staff as part of the hotel\'s property and pride, while "lovingly" borrows the language of home cooking, so that a commercial service is represented as an act of affection. The brochure sells a relationship, not only a meal.']]) +
        `<h4>Words for effects on readers</h4>` +
        tb([['Instead of...', 'Try...'],
          ['makes the reader feel sorry', 'evokes sympathy; appeals to the reader\'s conscience'],
          ['grabs attention', 'unsettles the reader\'s expectations; raises a question the text will answer'],
          ['makes it more interesting', 'adds humour; creates suspense; varies the pace'],
          ['makes it sound good', 'creates positive connotations of...; flatters the reader'],
          ['makes it seem real', 'adds authenticity; gives the claim authority'],
          ['makes the reader agree', 'positions the reader to share the writer\'s view; presents opinion as common sense']]) +
        ex(`<p>Rewrite at a higher level: "The writer uses a rhetorical question, 'Is this the future we want?', which is effective and makes the reader think."</p><p><b>Improved:</b> "The interrogative 'Is this the future we want?' is rhetorical: the negative answer is assumed. The inclusive pronoun 'we' joins writer and readers as people with a shared stake, and the demonstrative 'this' points back to the bleak description just given, so that agreeing with the writer appears to be the only reasonable response." <b>The improved version explains the mechanism: which words produce which response.</b></p>`) +
        tip(`<p>Learn ten analytical verbs and vary them. Using "shows" in every sentence makes analysis sound mechanical; "implies", "reinforces" and "undercuts" each say something more exact.</p>`) +
        trap(`<p>Terminology does not earn marks by itself. "This is a compound-complex sentence with a fronted adverbial" earns little unless you say what the structure does.</p>`) },

      { t: 'P1.4.6 Common weaknesses and a final Paper 1 checklist', b: ul([
        `<b>Feature spotting</b>: naming devices with no effect or context.`,
        `<b>Paraphrase</b>: retelling what the text says instead of how it says it.`,
        `<b>Imbalance</b>: writing only about lexis; ignoring form and structure.`,
        `<b>Generalised effects</b>: comments that could apply to any text.`,
        `<b>Front-loading</b>: analysing only the first third of the text.`,
        `<b>Poor timing</b>: too long on Section A, too little on Section B.`]) +
        `<h4>Fixing the common weaknesses</h4>` +
        tb([['Weakness', 'What it looks like', 'Fix'],
          ['Feature spotting', '"There is alliteration, a simile and a list of three."', 'Choose fewer features; give each at least two sentences of explanation'],
          ['Paraphrase', '"The writer then goes to the market and buys fruit."', 'Start sentences with "The writer uses / presents / structures"'],
          ['Imbalance', 'Six paragraphs on word choice', 'Plan at least one paragraph each on form and structure, and one on grammar'],
          ['General effects', '"This makes the reader want to read on."', 'Name the exact feeling, idea or attitude'],
          ['Front-loading', 'No quotation from the last third', 'Annotate the ending first on the second reading'],
          ['Wrong terms', '"The verb \'beautiful\'"', 'Use a broader term if unsure; learn the word classes']]) +
        `<h4>Section A checklist</h4>` +
        tb([['1(a)', '1(b)'],
          ['Form clear in the first line', 'Overview of both texts'],
          ['Voice fits audience and purpose', 'Every paragraph compares'],
          ['4–6 ideas from across the source, reworded', 'Quotations from both texts'],
          ['Shaped opening and ending', 'Form, structure and language covered'],
          ['150–200 words; accurate', 'Choices explained by audience, purpose, mode']]) +
        `<h4>Section B checklist</h4>` +
        tb([['Before writing', 'While writing', 'Before finishing'],
          ['Read the introduction line', 'Overview first', 'Is the ending of the text discussed?'],
          ['Decide form, audience, purpose, tone', 'One point per paragraph', 'Are there at least three frameworks?'],
          ['Mark shifts and patterns', 'Short embedded quotations with terms', 'Is every effect specific?'],
          ['Plan 5–7 points', 'Link to reader and context', 'Check spelling of terms']]) +
        ex(`<p>Here is a student paragraph. Identify two weaknesses and correct them. "The writer uses lots of adjectives like 'ancient' and 'crumbling' which paint a picture in the reader's mind. This is effective."</p><p>Weakness 1: the effect is general ("paint a picture"). Weakness 2: no link to purpose or attitude, and "effective" adds nothing. <b>Corrected:</b> "The pre-modifying adjectives 'ancient' and 'crumbling' share connotations of age and decay. In a travel article this presents the town as romantic and untouched by modern tourism, which appeals to readers who see themselves as travellers in search of authenticity."</p>`) +
        tip(`<p>Practise with any real-world text you meet: a cereal box, a bus notice, a news site. Ask the four questions (form, audience, purpose, context) and find three features. Ten minutes a day builds speed for unseen texts.</p>`) +
        trap(`<p>Do not leave the comparison in 1(b) or the analysis in question 2 unfinished in order to perfect 1(a). The marks are heavily weighted towards the analytical tasks: 40 of the 50 marks on this paper are not for 1(a).</p>`) }
    ] }
  ]);
})();
