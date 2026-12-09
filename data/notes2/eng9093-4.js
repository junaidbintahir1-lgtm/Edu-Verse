/* EduVerse — Cambridge International AS & A Level English Language 9093 detailed notes, part 4. Original EduVerse notes. */
(function () {
  var N = window.EVN, f = N.f, ex = N.ex, tip = N.tip, trap = N.trap, fig = N.fig, L = N.L, P = N.P, C = N.C, T = N.T, A = N.A, D = N.D, R = N.R, AX = N.AX, plot = N.plot;
  var ul = function (a) { return '<ul><li>' + a.join('</li><li>') + '</li></ul>'; };
  var tb = function (rows) { return '<table>' + rows.map(function (r, i) { return '<tr>' + r.map(function (c) { return (i ? '<td>' : '<th>') + c + (i ? '</td>' : '</th>'); }).join('') + '</tr>'; }).join('') + '</table>'; };
  var bx = function (x, y, w, h, s, c, s2) { return R(x, y, w, h, c || '') + T(x + w / 2, y + h / 2 + (s2 ? -2 : 4), s, 'middle') + (s2 ? T(x + w / 2, y + h / 2 + 12, s2, 'middle', 'sm') : ''); };
  N.part('alevel/eng9093', 4, [
    { g: 'AS · Paper 2', n: 'Section A: Shorter writing and reflective commentary', s: [
      { t: 'P2.1.1 How Paper 2 is assessed', b: ul([
        `<b>Paper 2 Writing</b> lasts 2 hours and carries 50 marks (25% of the A Level, 50% of the AS).`,
        `<b>Section A</b> (25 marks): <b>1(a)</b> a piece of shorter writing of <b>no more than 400 words</b> (15 marks, AO2); <b>1(b)</b> a <b>reflective commentary</b> on your own piece (10 marks, AO3).`,
        `<b>Section B</b> (25 marks, AO2): one piece of <b>extended writing</b> of <b>600–900 words</b>, chosen from three tasks: imaginative/descriptive, discursive/argumentative, or review/critical.`,
        `AO2 rewards writing that is <b>accurate</b>, <b>appropriate</b> to form, audience and purpose, and <b>effective</b> in expression and structure.`,
        `There is no reading passage. You create all the content yourself.`,
        `Suggested timing: Section A 60 minutes (about 35 + 25), Section B 60 minutes.`]) +
        fig(410, 150, bx(8, 15, 190, 46, 'Section A · 25 marks', 'g', 'compulsory') + bx(212, 15, 190, 46, 'Section B · 25 marks', 'b', 'choose one of three') + A(55, 61, 55, 90, 'd') + A(150, 61, 150, 90, 'd') + A(307, 61, 307, 90, 'd') + T(55, 106, '1(a) write', 'middle') + T(55, 122, '≤ 400 words', 'middle', 'sm') + T(55, 138, '15 marks', 'middle', 'sm') + T(150, 106, '1(b) reflect', 'middle') + T(150, 122, 'commentary', 'middle', 'sm') + T(150, 138, '10 marks', 'middle', 'sm') + T(307, 106, 'Extended writing', 'middle') + T(307, 122, '600–900 words', 'middle', 'sm') + T(307, 138, '25 marks', 'middle', 'sm'), 'The shape of Paper 2.') +
        `<h4>What AO2 means in practice</h4>` +
        tb([['Strand', 'What examiners look for'],
          ['Content', 'Ideas that are relevant, developed and interesting; a full response to the task'],
          ['Form and conventions', 'The piece is clearly the text type asked for, from beginning to end'],
          ['Audience and purpose', 'Voice, register and content are chosen for the stated reader and aim'],
          ['Structure', 'A planned shape: effective opening, logical or deliberate order, paragraphing, a controlled ending'],
          ['Expression', 'Wide and precise vocabulary; varied sentences; devices used for effect'],
          ['Accuracy', 'Correct spelling, punctuation and grammar; errors do not get in the way of meaning']]) +
        `<h4>Word limits</h4><p>The limits are part of the task. In 1(a), the phrase "no more than 400 words" tests your ability to be economical. In Section B, fewer than 600 words is unlikely to be developed enough for the higher levels, and a piece much longer than 900 words often loses control and leaves no time for checking. You are not expected to count every word. Know how many words you write on a line (often 9–11) and count lines.</p>` +
        ex(`<p>A student writes about 10 words per line. How many lines should each piece take?</p><p>1(a): 400 ÷ 10 = <b>40 lines at most</b>. Section B: 600 ÷ 10 = 60 and 900 ÷ 10 = 90, so <b>60–90 lines</b>, which is roughly two and a half to four sides on normal exam paper. <b>Knowing this in advance removes the need to count words in the exam.</b></p>`) +
        tip(`<p>Use the last five minutes of each hour for proof-reading. Read your work backwards sentence by sentence; this makes missing words and punctuation errors easier to see.</p>`) +
        trap(`<p>Do not neglect the reflective commentary. It is worth 10 marks, which is one fifth of the paper, and many candidates write only a few lines.</p>`) },

      { t: 'P2.1.2 Shorter writing: planning 400 words for form, audience and purpose', b: ul([
        `The 1(a) task names a <b>form</b>, an <b>audience</b> and a <b>purpose</b>, and gives a situation. Underline all four.`,
        `Possible forms include: speech, letter, email, article, blog, review, diary, leaflet, script for a podcast or voice-over, story opening, descriptive piece.`,
        `With only 400 words, choose <b>three or four main ideas</b> and develop each briefly.`,
        `Decide the <b>voice</b> first: who are you in this piece, and how do you want the reader to feel?`,
        `Plan the <b>first line and last line</b> before writing. They carry the form.`,
        `Write with the commentary in mind: include <b>deliberate techniques</b> that you can later explain.`]) +
        `<h4>A five-minute plan</h4>` +
        fig(410, 80, bx(4, 20, 72, 40, 'Decode', '', 'F A P') + A(76, 40, 88, 40, 'd') + bx(88, 20, 72, 40, 'Voice', 'g', 'who am I?') + A(160, 40, 172, 40, 'd') + bx(172, 20, 72, 40, 'Ideas', '', '3 or 4') + A(244, 40, 256, 40, 'd') + bx(256, 20, 72, 40, 'Shape', '', 'open, close') + A(328, 40, 340, 40, 'd') + bx(340, 20, 66, 40, 'Devices', 'b', 'for 1(b)'), 'Planning steps for the shorter writing. F A P = form, audience, purpose.') +
        `<h4>Worked planning example</h4><p>Task (written for these notes): "Your school is going to stop selling bottled water and install drinking fountains instead. Write the text of a leaflet for students, explaining the change and encouraging them to bring reusable bottles. Write no more than 400 words."</p>` +
        tb([['Step', 'Decision'],
          ['Form', 'Leaflet: title, two or three subheadings, short paragraphs, a list, a final action'],
          ['Audience', 'Students aged 11–18: friendly, not preachy; humour allowed'],
          ['Purpose', 'Explain (what is changing, when, why) and persuade (bring a bottle)'],
          ['Voice', 'The student council: "we", speaking as fellow students'],
          ['Ideas', '1 What is changing. 2 Why: plastic waste figures for the school. 3 What is in it for you: free water, save money. 4 What to do'],
          ['Opening', 'A question that surprises: how many bottles the school throws away each week'],
          ['Ending', 'Imperative call to action with date'],
          ['Devices to use', 'Statistic, direct address, tricolon, question subheadings, imperative']]) +
        `<h4>Economy</h4><p>In 400 words every sentence must work. Cut introductions that explain what you are about to do. Cut repeated ideas. Prefer one exact word to three vague ones. Compare: "There are a lot of different reasons why this change is a good thing for all of us" (18 words) with "The change helps everyone" (4 words).</p>` +
        ex(`<p>Write an opening for the leaflet above in under 50 words.</p><p><b>Model:</b> "<b>Where do 900 bottles go?</b> That is how many plastic bottles our canteen sells every week. Most are used once, for about ten minutes, and then thrown away. From 1 September, that stops." <b>Technique check:</b> question heading (form), statistic (logos), inclusive "our" (voice), short final declarative (impact). 33 words.</p>`) +
        tip(`<p>If the task gives bullet points or details of the situation, use them all. They are there to help you with content, and ignoring part of the task limits your mark.</p>`) +
        trap(`<p>Do not spend words on layout features such as columns, pictures or decorative boxes. Indicate a heading by underlining it. Only the writing is marked.</p>`) },

      { t: 'P2.1.3 A model piece of shorter writing', b: ul([
        `A top-level piece is <b>convincing as the named form</b> throughout.`,
        `It shows a strong <b>sense of audience</b> in content and tone.`,
        `It is <b>structured</b> with a clear beginning, development and ending.`,
        `Language is <b>varied and controlled</b>: different sentence types, precise lexis, purposeful devices.`,
        `It is <b>accurate</b>, and it stays within 400 words.`,
        `It leaves you with plenty to say in the commentary.`]) +
        `<h4>The task (written for these notes)</h4><p>"A local radio station has a weekly five-minute slot called 'My Corner of Town', in which a resident describes a place that matters to them. Write the script for your talk. Write no more than 400 words."</p>` +
        `<h4>Decoding</h4>` +
        tb([['Element', 'Meaning'],
          ['Form', 'Scripted talk for radio: one voice, heard not seen'],
          ['Audience', 'Local adults of all ages, listening at home or in the car'],
          ['Purpose', 'To describe and to share personal feeling; to entertain'],
          ['Implications', 'Greeting; conversational but crafted; sensory detail because listeners cannot see; signposts; a warm close']]) +
        ex(`<p><b>Model script (about 360 words).</b></p><p>"Good evening. If you have ever caught the number 14 at the bottom of Canal Street, you have stood outside my corner of town, and I would bet you never noticed it.</p><p>It is a launderette. Sunshine Wash, although the 'S' fell off the sign years ago, so the regulars call it Unshine. There are twelve machines, two of which work when they feel like it, and a row of orange plastic chairs that were probably modern in 1978.</p><p>I started going there when I was nine. Our own machine had died, noisily, in the middle of a spin cycle, and my mother decided that Saturday mornings at Unshine would do until we could afford another. We never did buy another. By then we did not want to.</p><p>Let me tell you what it sounds like. There is the slosh and thud of the washers, slow at first, then faster, like a train leaving a station. There is the hot-air hum of the dryers. And over the top of it all there is talk. Mrs Okonkwo on the price of tomatoes. Two students arguing about football in three languages. Somebody's baby, furious about something.</p><p>And the smell: warm cotton, soap powder, and, on wet days, a hint of damp dog. I know that does not sound like much. But walk in from a cold street with a bag of washing on your shoulder, and it smells like being looked after.</p><p>What I have come to understand is that nobody is important in a launderette. Everybody's socks are equally odd. A bus driver folds sheets with a retired teacher because sheets need two people. For forty minutes, while the drum goes round, strangers have nothing to do but be kind to each other.</p><p>I have a washing machine now. It is white, quiet and very clever. I still go to Unshine most Saturdays, with a small bag of things that do not really need washing.</p><p>So next time you are waiting for the 14, look behind you. The door sticks; give it a push. Somebody will tell you which machines are working.</p><p>Thank you for listening. Good night."</p>`) +
        `<h4>Why this would score highly</h4>` +
        tb([['Quality', 'Evidence'],
          ['Form', 'Greeting and sign-off; direct address to listeners; signpost "Let me tell you what it sounds like"'],
          ['Audience', 'Local references (bus number, street); gentle humour; no difficult lexis'],
          ['Structure', 'Circular: begins and ends at the bus stop; moves from description to memory to reflection'],
          ['Language', 'Auditory and olfactory imagery; simile; minor sentences; tricolons; contrast between the old launderette and the new machine'],
          ['Control', 'Varied sentence length; consistent warm tone; within the limit']]) +
        tip(`<p>Give places and people names. "Sunshine Wash" and "Mrs Okonkwo" are more convincing than "a shop" and "a woman". Specific detail is the fastest way to lift descriptive and personal writing.</p>`) +
        trap(`<p>A radio script is not a play. One speaker talking directly to listeners is all that is needed here. Do not add sound-effect instructions or a second character unless the task asks for them.</p>`) },

      { t: 'P2.1.4 The reflective commentary: what it is and how to write it', b: ul([
        `1(b) asks you to write a commentary explaining how your <b>linguistic choices</b> in 1(a) helped you fulfil the task. 10 marks, AO3.`,
        `It is <b>analysis of your own text</b>, using the same method as text analysis: point, quotation, term, effect, link to audience and purpose.`,
        `Cover <b>form, structure and language</b>.`,
        `Write in the <b>first person</b> and past tense: "I used...", "I chose...", "I structured...".`,
        `<b>Quote</b> your own words briefly and label them with accurate terminology.`,
        `Aim for 4–5 focused paragraphs in about 25 minutes. There is no word limit, but quality matters more than length.`]) +
        `<h4>What the commentary is not</h4>` +
        tb([['Not this', 'But this'],
          ['A description of what you wrote about ("First I talked about the launderette...")', 'An explanation of how you used language ("I opened with a conditional clause addressed to the listener...")'],
          ['A judgement of quality ("I think my piece was successful")', 'A reasoned link between choice and effect ("...so that the audience would recognise the place")'],
          ['A list of terms ("I used alliteration, metaphors and similes")', 'Each term attached to a quotation and an effect'],
          ['An apology or a wish list ("If I had more time...")', 'A confident account of decisions you did make']]) +
        `<h4>A structure that works</h4>` +
        tb([['Paragraph', 'Content'],
          ['1 Overview', 'One or two sentences: the form, audience and purpose, and the overall voice and register you aimed for'],
          ['2 Form', 'Which conventions of the form you used, with examples'],
          ['3 Structure', 'How you ordered the piece; opening and ending; any shift or pattern'],
          ['4 Lexis and imagery', 'Word choices, semantic fields, figurative language, tone'],
          ['5 Grammar and syntax', 'Sentence types and lengths, pronouns, tense, modality, parallelism']]) +
        fig(400, 150, bx(10, 55, 105, 40, 'My choice', 'g', 'quote + term') + A(115, 75, 147, 75, 'd') + bx(147, 55, 105, 40, 'Effect', '', 'what it does') + A(252, 75, 284, 75, 'd') + bx(284, 55, 108, 40, 'Task', 'b', 'F, A, P') + T(64, 40, '“I used…”', 'middle', 'sm') + T(200, 40, '“to create…”', 'middle', 'sm') + T(338, 40, '“because…”', 'middle', 'sm') + T(200, 125, 'Every sentence of the commentary should sit on this line.', 'middle', 'sm'), 'The logic of a reflective comment: choice → effect → reason in the task.') +
        ex(`<p>Turn this description into reflective analysis: "I wrote about the sounds in the launderette and then the smells."</p><p><b>Model:</b> "Because radio listeners cannot see the place, I relied on non-visual imagery. I introduced the auditory description with the metadiscursive signpost 'Let me tell you what it sounds like', which is typical of scripted speech, and used the onomatopoeic nouns 'slosh and thud' so that the sound of the words would imitate the machines." <b>The model names the choice, quotes it, labels it and gives a reason linked to form and audience.</b></p>`) +
        tip(`<p>You already know which techniques you used, because you planned them. List four or five in the margin of your plan while writing 1(a), and the commentary will be half prepared.</p>`) +
        trap(`<p>Do not invent features that are not in your piece. Examiners read both. If you claim an "extended metaphor of war" that does not exist, the comment earns nothing.</p>`) },

      { t: 'P2.1.5 A model reflective commentary', b: ul([
        `The model below comments on the radio script in P2.1.3.`,
        `Notice the <b>range</b>: form, structure, lexis, phonology, grammar and pragmatics all appear.`,
        `Notice the <b>precision</b>: every claim has a short quotation and a term.`,
        `Notice the <b>links</b>: each choice is tied to listeners, to radio, or to the purpose of describing a valued place.`,
        `Notice the <b>voice</b>: first person, past tense, confident.`,
        `It is about 350 words: enough for full marks if every sentence is analytical.`]) +
        ex(`<p><b>Model commentary.</b></p><p>My script was written to be heard by local adults, so I aimed for a warm, conversational register that would still sound crafted when read aloud.</p><p>I followed the conventions of a radio talk by framing the piece with the formulaic greeting "Good evening" and the sign-off "Thank you for listening". To create a relationship with an unseen audience I used direct address from the first sentence, where the conditional clause "If you have ever caught the number 14" appeals to shared local knowledge and the colloquial "I would bet" establishes a friendly, informal tenor.</p><p>Structurally, the talk is circular. It opens and closes at the bus stop, and the final imperatives "look behind you" and "give it a push" turn the description into an invitation. Within this frame I moved from present-tense description to past-tense anecdote ("I started going there when I was nine") and then to reflection, signalled by the mental verb phrase "What I have come to understand", so that listeners would see why an ordinary place matters.</p><p>Since listeners cannot see the launderette, I chose auditory and olfactory imagery. The onomatopoeic "slosh and thud" and the simile "like a train leaving a station" recreate the rhythm of the machines, while the tricolon "warm cotton, soap powder, and... a hint of damp dog" ends in bathos to keep the tone light. I then reversed that humour with the simile "it smells like being looked after", in which an abstract idea of care replaces the concrete smells.</p><p>My syntax imitates speech. Minor sentences such as "Mrs Okonkwo on the price of tomatoes" list overheard voices as fragments, as a listener in the room would catch them. I used short declaratives for emphasis, for example "We never did buy another. By then we did not want to", where the repetition and the understatement imply affection without stating it. The antithesis between the new machine, described in a cold tricolon of adjectives ("white, quiet and very clever"), and the "small bag of things that do not really need washing" lets the audience infer that I go for the company.</p>`) +
        `<h4>Mark-earning features of the model</h4>` +
        tb([['Feature', 'Example from the model'],
          ['Awareness of form', '"conventions of a radio talk", "written to be heard"'],
          ['Awareness of audience', '"an unseen audience", "shared local knowledge"'],
          ['Terminology', 'conditional clause, tenor, imperative, mental verb, onomatopoeic, tricolon, bathos, minor sentence, antithesis'],
          ['Quotation', 'Short, embedded, from across the piece'],
          ['Effect and reason', '"so that listeners would see why an ordinary place matters"']]) +
        `<h4>Sentence starters for commentaries</h4>` +
        tb([['Purpose', 'Starters'],
          ['State a choice', 'I opened with... / I adopted a... register / I chose the [term] "..."'],
          ['Give effect', '...in order to... / ...which creates... / ...so that the reader would...'],
          ['Link to task', 'This suits... because... / As the audience was..., I... / The form requires...'],
          ['Show structure', 'I began... then shifted to... / The final paragraph returns to...'],
          ['Show contrast', 'I set... against... / I varied... by...']]) +
        tip(`<p>Spend your words on your three or four best choices. Depth on a few features is worth more than a mention of many.</p>`) +
        trap(`<p>Do not copy long parts of your 1(a) answer into the commentary. A quotation of three to eight words is usually enough to show the feature.</p>`) }
    ] },

    { g: 'AS · Paper 2', n: 'Section B: Extended writing', s: [
      { t: 'P2.2.1 Choosing and planning the extended piece', b: ul([
        `Section B offers <b>three tasks</b>; you answer <b>one</b>: imaginative or descriptive; discursive or argumentative; review or critical.`,
        `Write <b>600–900 words</b>. The task tells you the form, and often the audience and purpose.`,
        `Choose the task where you have the <b>best ideas</b> and the <b>surest control of the form</b>, not the one that only looks easiest.`,
        `Plan for <b>8–10 minutes</b>: content, structure, voice, key techniques, ending.`,
        `Marks reward <b>content and structure</b> as well as <b>style and accuracy</b>.`,
        `Leave five minutes to check.`]) +
        `<h4>Which task suits you?</h4>` +
        tb([['Task type', 'Typical instruction', 'You need', 'Main risk'],
          ['Imaginative / descriptive', 'Write a story, an opening to a story, or a descriptive piece with a given title or focus', 'A controlled plot or a strong sense of place and mood; original detail', 'Too much plot; clichés; an ending that fails'],
          ['Discursive / argumentative', 'Write an essay, article or speech on an issue', 'Ideas and examples; clear structure; a consistent voice', 'Running out of points; repetition; ranting'],
          ['Review / critical', 'Write a review of a film, book, event, product, place or similar', 'Knowledge of something to review (real or invented); evaluative language', 'Retelling instead of evaluating; no clear verdict']]) +
        `<h4>Planning shapes</h4>` +
        fig(410, 180, T(70, 16, 'Story', 'middle', 'g') + P('M20 150 L50 135 L95 50 L115 110 L125 120', 'g') + T(70, 172, 'arc with climax', 'middle', 'sm') + T(205, 16, 'Argument', 'middle', 'g') + R(160, 30, 90, 20, '') + R(160, 56, 90, 20, '') + R(160, 82, 90, 20, '') + R(160, 108, 90, 20, 'b') + R(160, 134, 90, 20, 'g') + T(205, 44, 'claim', 'middle', 'sm') + T(205, 70, 'reason', 'middle', 'sm') + T(205, 96, 'reason', 'middle', 'sm') + T(205, 122, 'counter', 'middle', 'sm') + T(205, 148, 'judge', 'middle', 'sm') + T(205, 172, 'chain of blocks', 'middle', 'sm') + T(340, 16, 'Description', 'middle', 'g') + C(340, 92, 12, 'g fill') + C(340, 92, 34, 'g') + C(340, 92, 56, 'd') + T(340, 172, 'zoom in or out', 'middle', 'sm'), 'Three planning shapes: a story has an arc, an argument has ordered blocks, a description moves like a camera.') +
        `<h4>What a plan should contain</h4><p>For a <b>story</b>: the situation, the character's want, the complication, the turning point, the last image. For a <b>description</b>: a route for the "camera" (far to near, outside to inside, morning to night), five or six focus points, a mood and how it changes. For an <b>argument</b>: your position, three or four separate reasons each with an example, one opposing view and your answer, an ending. For a <b>review</b>: what it is, three aspects to judge, strengths and weaknesses with examples, a verdict.</p>` +
        ex(`<p>Task (written for these notes): "Write a story called 'The Last Bus'. In your writing, create a sense of tension." Make a quick plan.</p><p><b>Plan.</b> Voice: third person limited, past tense. Character: Noor, 17, lied to her parents about where she was. Want: to get home before they find out. Complication: the last bus does not come; her phone is at 3%. Turning point: a car slows beside the stop; it is her father, who has known all along. Ending: silence in the car; he hands her his coat. Tension devices: short sentences, the phone battery as a countdown, sounds in the dark, withheld identity of the driver. <b>One evening, two characters, one turning point: small enough for 800 words.</b></p>`) +
        tip(`<p>Prepare flexible material before the exam: two or three settings you can describe richly, two or three issues you can argue with examples, and one film, book or place you could review in detail. Adapt them to the task; never force them where they do not fit.</p>`) +
        trap(`<p>Do not write a pre-learned story that ignores the title or the instruction. If the task says "create a sense of mystery" and there is none, the response is not fully relevant.</p>`) },

      { t: 'P2.2.2 Imaginative writing: narrative craft', b: ul([
        `A short story in 600–900 words needs <b>few characters</b> (one to three), <b>one main event</b> and a <b>short time span</b>.`,
        `Start late: open <b>in medias res</b> or with a striking detail, not with waking up or a long introduction.`,
        `Create character through <b>action, speech and detail</b>, not labels.`,
        `Give the main character a <b>want</b> and an <b>obstacle</b>; this produces tension.`,
        `Control <b>pace</b>: slow down at the important moment; summarise what is unimportant.`,
        `End with <b>resolution, a twist, or a meaningful open ending</b>. Never "it was all a dream".`]) +
        `<h4>Ways to open</h4>` +
        tb([['Type', 'Example (written for these notes)', 'Effect'],
          ['Action', 'The glass hit the wall before she knew she had thrown it.', 'Immediate drama; questions raised'],
          ['Dialogue', '"You said nobody lived here."', 'Voice and conflict at once'],
          ['Setting with mood', 'The school had been closed for six years, and the ivy had not wasted them.', 'Atmosphere; hint of story'],
          ['Statement that surprises', 'My grandmother kept her husband in a biscuit tin.', 'Curiosity; a distinct narrator'],
          ['Character detail', 'Mr Aziz ironed his newspaper every morning.', 'A person revealed through habit']]) +
        `<h4>Building a character quickly</h4><p>You have no room for life histories. Choose two or three telling details. What does the character carry, wear or do with their hands? How do they speak? What do they avoid? A girl who "checked the door twice, then a third time" is anxious without the word being used. Dialogue should sound like speech and should do a job: reveal character, show conflict or move the plot. Keep it short, and use action beats instead of long speech tags: "'Fine.' He did not look up."</p>` +
        `<h4>Tension and release</h4><p>Tension comes from the reader knowing that something matters and not knowing how it will end. Techniques: a time limit; an object that may fail; a secret; foreshadowing; short paragraphs; sensory focus on small details; delay before the key moment. At the climax, slow the telling. One second of story time may deserve a whole paragraph.</p>` +
        ex(`<p><b>Model opening and turning point (written for these notes) for "The Last Bus".</b></p><p>"The timetable said 23.40. Noor's phone said 23.52, and then, more quietly, 3%.</p><p>She did the sum again. Twenty minutes to walk to the main road. No buses there after midnight. Forty minutes home on foot, past the garages. Her mother would wake at one for a glass of water, as she always did, and look in.</p><p>The shelter smelled of wet metal. Somewhere behind the fence a dog began to bark and did not stop.</p><p>Headlights turned into the street. Too low for a bus. They came on slowly, the way a car moves when the driver is looking for something, and stopped in front of the shelter with the engine running. The window slid down.</p><p>Noor did not run. Later she would wonder about that.</p><p>'Get in,' said her father. 'You will catch a cold.'"</p><p><b>Techniques labelled:</b> opening on a precise detail; countdown (battery, clock); minor sentences as thoughts ("No buses there after midnight"); olfactory and auditory imagery; delayed identification of the driver; a one-line paragraph with prolepsis ("Later she would wonder"); anticlimax in the dialogue that changes fear into guilt.</p>`) +
        tip(`<p>Decide the last line when you plan. A story written towards a known ending is tighter, and you will not be forced into a rushed finish when time runs out.</p>`) +
        trap(`<p>Avoid stories with too many events: kidnaps, chases, explosions and deaths in two pages. Examiners reward depth, mood and control, not quantity of plot.</p>`) },

      { t: 'P2.2.3 Imaginative writing: descriptive craft', b: ul([
        `A descriptive piece creates a <b>place, person, moment or atmosphere</b>. It does not need a plot.`,
        `Organise by a clear <b>principle</b>: movement through space, passage of time, or a shifting focus (panorama → detail).`,
        `Use <b>all the senses</b> and choose <b>specific, unexpected details</b>.`,
        `Use <b>figurative language</b> sparingly and freshly; avoid clichés.`,
        `Vary <b>sentence length and openings</b>; use precise verbs and nouns before reaching for adjectives.`,
        `Create and develop a <b>mood</b>; a change of mood gives the piece shape.`]) +
        `<h4>Making description move</h4><p>The danger in description is that it becomes a still list. Give it movement. Let time pass (dawn to noon). Let the viewpoint travel (from the hill, down the street, through a door). Let something small happen (a train arrives; rain begins; a child drops a coin). These are not plot, but they give the reader a direction.</p>` +
        tb([['Weak', 'Stronger', 'Why'],
          ['The market was very busy and noisy.', 'Elbows, baskets, a bicycle bell; the market pushed back.', 'Specific nouns; personification; rhythm'],
          ['The old man was sad.', 'The old man read the same page for an hour.', 'Shows instead of tells'],
          ['The sun was like a big orange ball.', 'The sun sat on the rooftops like something too heavy to lift.', 'Fresh simile with a mood'],
          ['She walked slowly across the room.', 'She drifted across the room.', 'Exact verb replaces verb + adverb'],
          ['There were many beautiful flowers.', 'Marigolds had taken over the cracks in the wall.', 'Named, active, particular']]) +
        `<h4>Avoiding cliché</h4><p>A cliché is a phrase used so often that it has lost its force: "as cold as ice", "a blanket of snow", "butterflies in my stomach", "time stood still". When a first idea comes too easily, it is probably a cliché. Ask what the thing is really like in this exact scene, and build the comparison from the world of the piece.</p>` +
        ex(`<p><b>Model descriptive paragraph (written for these notes): a railway station at dawn.</b></p><p>"At five the station belongs to the pigeons. They walk the length of platform two like inspectors, heads jerking, stopping at each bench. The departure board is awake but has nothing to say; it clicks through its empty columns and settles. Cold comes up through the concrete. Somewhere beyond the footbridge a shutter rattles open, and the first smell of the day arrives before the first person does: burnt coffee, then bleach. A cleaner pushes a wide grey mop in slow figures of eight. He does not look up when the rails begin to sing."</p><p><b>Techniques labelled:</b> a time marker and a surprising claim to open; simile "like inspectors"; personification of the board ("awake", "nothing to say"); short simple sentence for touch ("Cold comes up through the concrete"); olfactory imagery ordered in time; precise visual detail ("figures of eight"); metaphor and auditory imagery to close ("the rails begin to sing"), which also signals that something is about to arrive. The mood is quiet expectancy.</p>`) +
        tip(`<p>Use the "zoom" method to plan: one wide shot, three middle-distance details, two extreme close-ups, then pull back. This gives variety and a clear structure in under a minute of planning.</p>`) +
        trap(`<p>Do not turn a descriptive task into a story. If the instruction says "describe", events should stay small. Equally, do not pile up adjectives: three before every noun is tiring and imprecise.</p>`) },

      { t: 'P2.2.4 Voice, viewpoint, dialogue and endings', b: ul([
        `<b>Voice</b> is the personality heard in the writing. A distinct voice lifts a piece above the ordinary.`,
        `Choose <b>viewpoint</b> deliberately: first person for intimacy, third limited for control, and keep it consistent.`,
        `Choose <b>tense</b> deliberately: past is the default; present gives immediacy but is harder to sustain.`,
        `<b>Dialogue</b>: new speaker, new line; punctuation inside the inverted commas; keep exchanges short.`,
        `<b>Endings</b>: circular return, twist, quiet image, decision, or open question.`,
        `Motifs (a repeated object, colour or phrase) bind a short piece together.`]) +
        `<h4>Creating a voice</h4><p>Voice comes from what a narrator notices and how they say it. A child narrator uses simple syntax and misunderstands adult matters. An older, bitter narrator uses irony. A nervous narrator corrects themselves. Compare three narrators describing the same rain.</p>` +
        tb([['Narrator', 'Sentence', 'Features'],
          ['A child', 'The rain came down so hard I thought the sky had a hole in it, and I told Mum, and she said do not be silly.', 'Simple lexis; polysyndetic "and"; literal imagination'],
          ['A weary commuter', 'It rained, naturally. It had been waiting for me to leave my umbrella on the train.', 'Irony; personification; short sentences'],
          ['A lyrical observer', 'Rain stitched the street to the sky, grey thread on grey cloth.', 'Metaphor; sound patterning; no "I"']]) +
        `<h4>Punctuating dialogue</h4>` +
        tb([['Rule', 'Example'],
          ['Comma before closing quotation mark when a tag follows', '"I am not going," she said.'],
          ['Question and exclamation marks stay inside', '"Where is it?" he asked.'],
          ['Tag in the middle of a sentence', '"If you go," she said, "take the key."'],
          ['New paragraph for each new speaker', '"Ready?"<br>"No."'],
          ['Action beat instead of tag', '"Ready?" He picked up the bag.']]) +
        `<h4>Endings</h4>` +
        tb([['Type', 'How it works', 'Example last line'],
          ['Circular', 'Returns to the opening image, changed', 'The timetable still said 23.40.'],
          ['Twist', 'New information changes the meaning of what came before', 'The letter was in her own handwriting.'],
          ['Quiet image', 'Stops on a detail that carries the feeling', 'He folded the coat over the back of her chair.'],
          ['Decision', 'Character chooses; outcome left to the reader', 'She pressed "send" before she could think.'],
          ['Open question', 'Leaves doubt', 'Whether he believed me, I never found out.']]) +
        ex(`<p>Improve this ending: "Then I woke up and realised it was all a dream. I was so relieved. I will never forget that day."</p><p><b>Problems:</b> the dream cancels the story; "so relieved" tells; the last sentence is a cliché and contradicts the dream. <b>Rewrite</b> (for a story about a girl collected by her father): "Neither of us spoke. At the lights he reached across, without looking, and turned the heater towards me." <b>The rewrite ends on a quiet image. The gesture implies forgiveness, and the reader is trusted to understand.</b></p>`) +
        tip(`<p>Read your first and last paragraphs together when you finish. If an image, word or idea links them, the piece will feel designed.</p>`) +
        trap(`<p>Check for tense slips. Many candidates begin in the past ("I walked") and drift into the present ("I see") without noticing. Choose one and keep it unless you change for a clear reason.</p>`) },

      { t: 'P2.2.5 Discursive writing', b: ul([
        `A discursive piece <b>explores</b> an issue from several angles in a thoughtful, balanced voice.`,
        `Structure: <b>engaging introduction</b> that opens the question → paragraphs that weigh different views → <b>conclusion</b> giving a reasoned judgement or a considered open ending.`,
        `Each paragraph: <b>topic sentence, development, example, evaluation</b>.`,
        `Use <b>tentative modality</b> and attribution: "it could be argued", "many believe", "perhaps".`,
        `Bring <b>range</b>: personal, social, economic, moral, cultural and practical angles.`,
        `Style should still be lively: questions, examples, the occasional image.`]) +
        `<h4>Generating ideas quickly: SPECTRE</h4>` +
        tb([['Letter', 'Angle', 'Question to ask about the topic'],
          ['S', 'Social', 'How does it affect families, communities, relationships?'],
          ['P', 'Personal / psychological', 'How does it affect an individual\'s feelings, health, identity?'],
          ['E', 'Economic', 'Who pays? Who gains? Jobs, costs, inequality?'],
          ['C', 'Cultural', 'Traditions, arts, language, generations?'],
          ['T', 'Technological', 'What has technology changed or made possible?'],
          ['R', 'Rights / moral', 'What is fair? Whose freedom? What duties?'],
          ['E', 'Environmental', 'Effects on nature, resources, the future?']]) +
        `<p>For a topic such as "Is it better to live in a city or in the countryside?" this list instantly produces five or six separate paragraphs. Choose the four strongest.</p>` +
        `<h4>Introductions and conclusions</h4><p>A good introduction does not announce "In this essay I will discuss". It opens the issue: with an image, a question, a short anecdote, a surprising fact or a contrast between two views. A good conclusion does not repeat every point. It steps back, weighs, and offers a final thought that goes slightly further than the body.</p>` +
        ex(`<p><b>Model introduction and one body paragraph (written for these notes) for an essay: "Do we expect too much from young people today?"</b></p><p>"At sixteen, my grandfather was driving a tractor. At sixteen, my cousin is choosing between nine subjects, three sports and a university course that does not start for two years. It is tempting to say that one of them had the harder life. The more interesting question is whether either was asked for too much.</p><p>Much of the pressure young people describe is academic. Examinations now arrive earlier and count for more, and a single grade can seem to decide a future. Yet expectation is not always a burden. A teacher who believes a quiet student can lead a team is also expecting something, and that kind of expectation can be a gift. Perhaps the problem lies less in how much we ask than in how narrowly we measure the answer."</p><p><b>Techniques labelled:</b> parallel anecdotes with anaphora ("At sixteen"); a reframed question to end the introduction; topic sentence; concessive turn with "Yet"; example; tentative conclusion with "Perhaps" and a balanced comparative structure ("less in... than in...").</p>`) +
        tip(`<p>Give each paragraph a different angle and a different kind of support (a fact, an example from life, a comparison, a brief anecdote). Variety of evidence is what makes an essay feel mature.</p>`) +
        trap(`<p>Do not sit on the fence so firmly that you say nothing. Discursive writing still needs judgement. Weigh the views and say which carries more weight and why.</p>`) },

      { t: 'P2.2.6 Argumentative writing', b: ul([
        `An argumentative piece takes a <b>clear position</b> and tries to <b>convince</b> a reader or listener.`,
        `Structure: hook + <b>thesis</b> → 3–4 <b>distinct reasons</b>, strongest last or first → <b>counter-argument and rebuttal</b> → powerful <b>conclusion</b>.`,
        `Support each reason with <b>evidence</b>: example, plausible fact, analogy, anecdote.`,
        `Use <b>rhetorical devices</b> with control: tricolon, anaphora, antithesis, rhetorical questions, direct address.`,
        `Keep a <b>consistent, credible voice</b>: firm but reasonable. Anger without reasons is not persuasive.`,
        `Adapt to the <b>form</b> the task names: article, speech, letter, essay.`]) +
        `<h4>A chain of reasoning</h4><p>An argument is strong when each step follows from the one before. Build chains with "because", "so", "which means that".</p>` +
        fig(410, 70, bx(4, 18, 86, 36, 'Claim', 'g') + A(90, 36, 104, 36, 'd') + bx(104, 18, 86, 36, 'because…') + A(190, 36, 204, 36, 'd') + bx(204, 18, 96, 36, 'for example…') + A(300, 36, 314, 36, 'd') + bx(314, 18, 92, 36, 'so…', 'b'), 'A chain of reasoning: claim, reason, evidence, consequence.') +
        `<p>Example: "Schools should start later (claim) because teenagers' body clocks run late (reason). A student who must wake at six is asked to learn while half asleep (example). So an early start wastes the first lessons of the day (consequence)."</p>` +
        `<h4>Handling the other side</h4>` +
        tb([['Move', 'Example'],
          ['State the opposing view fairly', 'Some parents worry that a later start would disrupt their working day.'],
          ['Concede what is true', 'That concern is real.'],
          ['Rebut', 'But the school day would be the same length; clubs before lessons could cover the gap.'],
          ['Return to your case', 'A small change in routine is a fair price for students who are awake to learn.']]) +
        `<h4>Fact, example and honesty</h4><p>You cannot look anything up in the exam. Use general knowledge and realistic examples. Do not invent precise statistics or fake experts; "a recent study by Professor Smith found 87.3%..." sounds false. It is better to write "most teachers I have asked..." or "in many countries...".</p>` +
        ex(`<p><b>Model conclusion (written for these notes) for a speech arguing that every student should learn to cook.</b></p><p>"We teach you to solve equations you may never meet again. We teach you the dates of wars and the names of rivers. All of that matters. But three times a day, for the rest of your lives, you will need to eat, and for that we teach you nothing. A young person who can cook a simple meal is healthier, richer and freer than one who cannot. So let us put a pan beside the textbook. Let us give every student one skill they will use every single day. And let us start now."</p><p><b>Techniques labelled:</b> anaphora ("We teach you"); concession ("All of that matters"); antithesis introduced by "But"; fronted adverbials of frequency for emphasis; tricolon of comparative adjectives; concrete image ("a pan beside the textbook"); anaphoric first-person plural imperatives ("let us") rising to a short final call to action.</p>`) +
        tip(`<p>Order your reasons with care. A common, effective pattern is: second strongest first, weakest in the middle, strongest last. Readers remember beginnings and endings.</p>`) +
        trap(`<p>Do not overuse rhetorical questions. One or two well-placed questions are strong; a paragraph full of them replaces argument with noise.</p>`) },

      { t: 'P2.2.7 Review and critical writing', b: ul([
        `The third option asks for a <b>review</b> or other <b>critical</b> piece: evaluating a film, book, programme, game, performance, restaurant, product, place or event.`,
        `Purposes: <b>inform</b>, <b>evaluate</b>, <b>entertain</b>. The reader wants to know "Is it worth my time or money?"`,
        `Structure: hook → what it is → evaluation of 3–4 aspects with examples → comparison or context → <b>verdict</b>.`,
        `Voice: confident, knowledgeable, individual. Humour and strong opinion are welcome if supported.`,
        `Use <b>field-specific lexis</b> and <b>evaluative language</b>; keep summary short.`,
        `You may review something real or something invented, but it must be convincing and detailed.`]) +
        `<h4>Aspects to judge</h4>` +
        tb([['Subject', 'Aspects you can evaluate', 'Useful terms'],
          ['Film / series', 'Story, acting, direction, visuals, sound, pace, message', 'plot, cast, script, cinematography, soundtrack, sequel, genre'],
          ['Book', 'Plot, characters, style, structure, themes', 'narrator, prose, pacing, twist, protagonist'],
          ['Restaurant / café', 'Food, service, setting, price, atmosphere', 'menu, portion, seasoning, presentation, value'],
          ['Product / app', 'Design, ease of use, performance, price, rivals', 'interface, features, battery life, build quality'],
          ['Event / performance', 'Performers, staging, crowd, organisation, venue', 'set, acoustics, encore, line-up, atmosphere'],
          ['Place / attraction', 'What there is to do, access, cost, staff, memorable moments', 'exhibits, guided tour, facilities, queues']]) +
        `<h4>Evaluative language</h4><p>A review lives on judgement words, but strong reviews avoid "good", "bad", "nice" and "boring". Build a bank of sharper terms.</p>` +
        tb([['Positive', 'Negative', 'Mixed / measured'],
          ['gripping, assured, inventive, subtle, generous, polished, moving', 'predictable, clumsy, overlong, bland, shallow, muddled, lifeless', 'uneven, promising, ambitious but flawed, pleasant enough, a slow starter']]) +
        ex(`<p><b>Model extract (written for these notes): review of an invented science museum for a student magazine.</b></p><p>"The new Tidewater Science Centre has cost the city a great deal of money, and for the first twenty minutes you can see exactly where it went. The entrance hall is a cathedral of glass with a full-size whale skeleton swimming overhead. Children stop talking. Adults take the same photograph.</p><p>After that, the budget seems to have run dry. The 'Hands-On Lab' promises experiments but delivers four touchscreens, two of which were frozen on the day I visited. The energy gallery is better: a bicycle that powers a light bulb, a toaster or, if your legs can stand it, a small television is the most honest lesson about electricity I have ever had. But too many rooms offer long paragraphs on dark walls, and by the third floor my group of fifteen-year-olds had stopped reading and started racing for the lift.</p><p>Is it worth the eight-pound ticket? For the whale and the bicycle, just about. Go on a weekday, start at the top, and do not expect the building's inside to keep the promise its entrance makes."</p><p><b>Techniques labelled:</b> ironic opening; metaphor ("cathedral of glass"); short parallel sentences for humour; inverted commas to question a claim ("Hands-On Lab"); balanced evaluation with a specific positive example; hypophora for the verdict; imperatives giving practical advice; concluding metaphor of a broken "promise".</p>`) +
        tip(`<p>Follow the rule <b>one third describe, two thirds judge</b>. If a paragraph contains no opinion word, ask whether it is needed.</p>`) +
        trap(`<p>Do not forget the audience named in the task. A review for a school magazine and a review for a specialist website would choose different details, references and humour.</p>`) },

      { t: 'P2.2.8 Accuracy: sentences and punctuation', b: ul([
        `Accuracy is part of AO2. Frequent errors hold a piece in the lower levels however good the ideas are.`,
        `The most damaging errors: <b>comma splice</b>, <b>sentence fragments</b> used by accident, <b>run-on sentences</b>, <b>tense shifts</b>, <b>subject–verb disagreement</b>.`,
        `Use the <b>full range of punctuation</b>: full stop, comma, question mark, apostrophe, colon, semi-colon, dash, brackets, inverted commas.`,
        `A <b>semi-colon</b> joins two closely related main clauses. A <b>colon</b> introduces an explanation, example or list.`,
        `Apostrophes show <b>possession</b> (the dog's lead; the dogs' leads) or <b>omission</b> (don't, it's = it is).`,
        `<b>Paragraph</b> for a change of topic, time, place or speaker.`]) +
        `<h4>The comma splice and how to mend it</h4><p>A comma splice joins two main clauses with only a comma: "The rain stopped, we went outside." This is the single most common serious error in A Level writing. There are four ways to mend it.</p>` +
        tb([['Method', 'Result'],
          ['Full stop', 'The rain stopped. We went outside.'],
          ['Semi-colon', 'The rain stopped; we went outside.'],
          ['Coordinating conjunction', 'The rain stopped, and we went outside.'],
          ['Subordination', 'When the rain stopped, we went outside.']]) +
        `<h4>Punctuation for effect</h4>` +
        tb([['Mark', 'Use', 'Example'],
          ['Colon', 'Announces what follows', 'She had one rule: never apologise.'],
          ['Semi-colon', 'Balances two related statements', 'Some came for the music; others came for the food.'],
          ['Dash', 'A sudden addition or change', 'He opened the box — and closed it again.'],
          ['Pair of dashes or brackets', 'An aside', 'My uncle (who has never cooked) had opinions.'],
          ['Ellipsis', 'Trailing off or suspense', 'If only she had looked up...'],
          ['Comma after fronted adverbial', 'Marks the boundary', 'After the storm, the street was silent.']]) +
        `<h4>Commonly confused words</h4>` +
        tb([['Pair', 'Difference'],
          ['its / it\'s', 'its = belonging to it; it\'s = it is or it has'],
          ['their / there / they\'re', 'belonging to them / place / they are'],
          ['your / you\'re', 'belonging to you / you are'],
          ['affect / effect', 'affect = usually a verb (to influence); effect = usually a noun (result)'],
          ['practice / practise', 'noun / verb (British spelling)'],
          ['lose / loose', 'to misplace / not tight'],
          ['fewer / less', 'fewer for things you count; less for amounts'],
          ['who\'s / whose', 'who is / belonging to whom']]) +
        ex(`<p>Correct this passage: "Its a long way to the village, we set off early. The road were steep and their was no shade. Each of the walkers carry there own water, however it soon ran out."</p><p><b>Corrected:</b> "It's a long way to the village, so we set off early. The road was steep and there was no shade. Each of the walkers carried their own water; however, it soon ran out." <b>Errors fixed:</b> apostrophe of omission (It's); comma splice (added "so"); subject–verb agreement (road was); homophone (there); tense consistency and agreement (carried); homophone (their); semi-colon before "however" joining two main clauses, with a comma after it.</p>`) +
        tip(`<p>Make a personal list of the three errors you make most often in practice essays. In the exam, proof-read once for each of those errors only. Targeted checking finds far more than general re-reading.</p>`) +
        trap(`<p>"However" is not a conjunction. "I was tired, however I carried on" is a comma splice. Use a full stop or semi-colon before it and a comma after it.</p>`) },

      { t: 'P2.2.9 Style, vocabulary and a final Paper 2 checklist', b: ul([
        `<b>Style</b> is the sum of your choices: vocabulary, sentence shapes, rhythm, imagery, tone.`,
        `Prefer <b>precise</b> words to impressive ones. Use ambitious vocabulary only when you are sure of its meaning and spelling.`,
        `Vary <b>sentence openings</b>: subject, adverbial, participle, conjunction, subordinate clause.`,
        `Vary <b>sentence length</b> on purpose: long for flow and detail, short for emphasis.`,
        `Keep <b>register consistent</b> with form and audience.`,
        `Always <b>plan, write, check</b>.`]) +
        `<h4>Six ways to begin a sentence</h4>` +
        tb([['Opening', 'Example'],
          ['Subject', 'The market closed at noon.'],
          ['Adverb', 'Slowly, the market emptied.'],
          ['Prepositional phrase', 'By noon, the market was empty.'],
          ['-ing participle', 'Folding their awnings, the traders left.'],
          ['-ed participle', 'Exhausted by the heat, the traders left.'],
          ['Subordinate clause', 'Although it was only noon, the market had closed.']]) +
        `<p>If every sentence in a paragraph begins with "I" or "The", rewrite two of them using a different opening. The improvement in rhythm is immediate.</p>` +
        `<h4>Upgrading vocabulary sensibly</h4>` +
        tb([['Overused', 'More exact choices (meaning changes slightly each time)'],
          ['said', 'murmured, insisted, admitted, snapped, announced'],
          ['walked', 'strode, shuffled, wandered, marched, crept'],
          ['big', 'vast, towering, bulky, sprawling, substantial'],
          ['good', 'generous, skilful, reliable, convincing, delicious'],
          ['important', 'vital, central, urgent, far-reaching, decisive'],
          ['shows', 'reveals, suggests, demonstrates, exposes, confirms']]) +
        `<h4>Final checklist</h4>` +
        tb([['Task', 'Check'],
          ['1(a) Shorter writing', 'Form obvious? Audience addressed? Purpose achieved? Under 400 words? Clear ending?'],
          ['1(b) Commentary', 'Form, structure and language all covered? Quotations with terms? Each choice linked to audience or purpose?'],
          ['Section B', 'Right task type and form? 600–900 words? Planned structure? Strong opening and ending? Paragraphs?'],
          ['All', 'Comma splices removed? Tense consistent? Apostrophes correct? Handwriting legible?']]) +
        ex(`<p>Rewrite for style: "The house was old. The house was on a hill. It had a garden. The garden was overgrown. I went up to the door. I knocked on the door."</p><p><b>Rewrite:</b> "The old house stood on a hill, its garden long since overgrown. I climbed to the door and knocked." <b>Six repetitive simple sentences become two. Techniques:</b> pre-modification ("old house"), a precise verb ("stood"), an absolute phrase ("its garden long since overgrown"), and a compound predicate ("climbed... and knocked"). The meaning is unchanged, but the rhythm is controlled.</p>`) +
        tip(`<p>Read good writing regularly: quality journalism, short stories, reviews and speeches. Notice one technique in each piece and try it in your next practice task. Style is learned by imitation and practice.</p>`) +
        trap(`<p>Do not use a long word where you are unsure of its meaning. "The sunset was very pulchritudinous" sounds forced. Clear, accurate and varied always beats showy and wrong.</p>`) }
    ] }
  ]);
})();
