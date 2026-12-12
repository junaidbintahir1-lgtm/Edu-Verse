/* EduVerse — latest topical past papers (Cambridge). Each paper has a questions volume and a mark scheme volume in the same order;
   the questions row opens side by side with its mark scheme. Files live in the private papers store, like every other paid paper. */
(function () {
  var R = window.EV_RESOURCES = window.EV_RESOURCES || {};
  var ADD = {
 "alevel/soc9699": [
  {
   "t": "Sociology 9699 · Paper 1 (Socialisation, Identity & Methods of Research) — topical questions",
   "d": "120 real questions grouped by syllabus topic · 2023–2026 · bookmarked contents · opens side by side with its mark scheme",
   "f": "paid/Sociology_ALevel_9699/9699_Paper1_Topical_Questions.pdf",
   "ms": "paid/Sociology_ALevel_9699/9699_Paper1_Topical_MarkSchemes.pdf"
  },
  {
   "t": "Sociology 9699 · Paper 1 (Socialisation, Identity & Methods of Research) — mark scheme",
   "d": "Mark scheme for the questions volume · same topics, same order · bookmarked contents",
   "f": "paid/Sociology_ALevel_9699/9699_Paper1_Topical_MarkSchemes.pdf"
  },
  {
   "t": "Sociology 9699 · Paper 2 (The Family) — topical questions",
   "d": "125 real questions grouped by syllabus topic · 2023–2026 · bookmarked contents · opens side by side with its mark scheme",
   "f": "paid/Sociology_ALevel_9699/9699_Paper2_Topical_Questions.pdf",
   "ms": "paid/Sociology_ALevel_9699/9699_Paper2_Topical_MarkSchemes.pdf"
  },
  {
   "t": "Sociology 9699 · Paper 2 (The Family) — mark scheme",
   "d": "Mark scheme for the questions volume · same topics, same order · bookmarked contents",
   "f": "paid/Sociology_ALevel_9699/9699_Paper2_Topical_MarkSchemes.pdf"
  },
  {
   "t": "Sociology 9699 · Paper 3 (Education) — topical questions",
   "d": "100 real questions grouped by syllabus topic · 2023–2026 · bookmarked contents · opens side by side with its mark scheme",
   "f": "paid/Sociology_ALevel_9699/9699_Paper3_Topical_Questions.pdf",
   "ms": "paid/Sociology_ALevel_9699/9699_Paper3_Topical_MarkSchemes.pdf"
  },
  {
   "t": "Sociology 9699 · Paper 3 (Education) — mark scheme",
   "d": "Mark scheme for the questions volume · same topics, same order · bookmarked contents",
   "f": "paid/Sociology_ALevel_9699/9699_Paper3_Topical_MarkSchemes.pdf"
  },
  {
   "t": "Sociology 9699 · Paper 4 (Globalisation, Media & Religion) — topical questions",
   "d": "150 real questions grouped by syllabus topic · 2023–2026 · bookmarked contents · opens side by side with its mark scheme",
   "f": "paid/Sociology_ALevel_9699/9699_Paper4_Topical_Questions.pdf",
   "ms": "paid/Sociology_ALevel_9699/9699_Paper4_Topical_MarkSchemes.pdf"
  },
  {
   "t": "Sociology 9699 · Paper 4 (Globalisation, Media & Religion) — mark scheme",
   "d": "Mark scheme for the questions volume · same topics, same order · bookmarked contents",
   "f": "paid/Sociology_ALevel_9699/9699_Paper4_Topical_MarkSchemes.pdf"
  }
 ],
 "olevel/soc2251": [
  {
   "t": "Sociology 2251 / 0495 · Paper 1 — topical questions",
   "d": "84 real questions grouped by syllabus topic · 2023–2026 · bookmarked contents · opens side by side with its mark scheme",
   "f": "paid/Sociology_OLevel_2251/2251_Paper1_Topical_Questions.pdf",
   "ms": "paid/Sociology_OLevel_2251/2251_Paper1_Topical_MarkSchemes.pdf"
  },
  {
   "t": "Sociology 2251 / 0495 · Paper 1 — mark scheme",
   "d": "Mark scheme for the questions volume · same topics, same order · bookmarked contents",
   "f": "paid/Sociology_OLevel_2251/2251_Paper1_Topical_MarkSchemes.pdf"
  },
  {
   "t": "Sociology 2251 / 0495 · Paper 2 — topical questions",
   "d": "100 real questions grouped by syllabus topic · 2023–2026 · bookmarked contents · opens side by side with its mark scheme",
   "f": "paid/Sociology_OLevel_2251/2251_Paper2_Topical_Questions.pdf",
   "ms": "paid/Sociology_OLevel_2251/2251_Paper2_Topical_MarkSchemes.pdf"
  },
  {
   "t": "Sociology 2251 / 0495 · Paper 2 — mark scheme",
   "d": "Mark scheme for the questions volume · same topics, same order · bookmarked contents",
   "f": "paid/Sociology_OLevel_2251/2251_Paper2_Topical_MarkSchemes.pdf"
  }
 ],
 "alevel/eco9708": [
  {
   "t": "Economics 9708 · Paper 1 (AS Multiple Choice) — topical questions",
   "d": "746 real questions grouped by syllabus topic · 2023–2026 · bookmarked contents · opens side by side with its mark scheme",
   "f": "paid/Economics_ALevel_9708/9708_Paper1_Topical_Questions.pdf",
   "ms": "paid/Economics_ALevel_9708/9708_Paper1_Topical_MarkSchemes.pdf"
  },
  {
   "t": "Economics 9708 · Paper 1 (AS Multiple Choice) — mark scheme",
   "d": "Mark scheme for the questions volume · same topics, same order · bookmarked contents",
   "f": "paid/Economics_ALevel_9708/9708_Paper1_Topical_MarkSchemes.pdf"
  },
  {
   "t": "Economics 9708 · Paper 2 (AS Data Response & Essays) — topical questions",
   "d": "100 real questions grouped by syllabus topic · 2023–2026 · bookmarked contents · opens side by side with its mark scheme",
   "f": "paid/Economics_ALevel_9708/9708_Paper2_Topical_Questions.pdf",
   "ms": "paid/Economics_ALevel_9708/9708_Paper2_Topical_MarkSchemes.pdf"
  },
  {
   "t": "Economics 9708 · Paper 2 (AS Data Response & Essays) — mark scheme",
   "d": "Mark scheme for the questions volume · same topics, same order · bookmarked contents",
   "f": "paid/Economics_ALevel_9708/9708_Paper2_Topical_MarkSchemes.pdf"
  },
  {
   "t": "Economics 9708 · Paper 3 (A Level Multiple Choice) — topical questions",
   "d": "703 real questions grouped by syllabus topic · 2023–2026 · bookmarked contents · opens side by side with its mark scheme",
   "f": "paid/Economics_ALevel_9708/9708_Paper3_Topical_Questions.pdf",
   "ms": "paid/Economics_ALevel_9708/9708_Paper3_Topical_MarkSchemes.pdf"
  },
  {
   "t": "Economics 9708 · Paper 3 (A Level Multiple Choice) — mark scheme",
   "d": "Mark scheme for the questions volume · same topics, same order · bookmarked contents",
   "f": "paid/Economics_ALevel_9708/9708_Paper3_Topical_MarkSchemes.pdf"
  },
  {
   "t": "Economics 9708 · Paper 4 (A Level Data Response & Essays) — topical questions",
   "d": "100 real questions grouped by syllabus topic · 2023–2026 · bookmarked contents · opens side by side with its mark scheme",
   "f": "paid/Economics_ALevel_9708/9708_Paper4_Topical_Questions.pdf",
   "ms": "paid/Economics_ALevel_9708/9708_Paper4_Topical_MarkSchemes.pdf"
  },
  {
   "t": "Economics 9708 · Paper 4 (A Level Data Response & Essays) — mark scheme",
   "d": "Mark scheme for the questions volume · same topics, same order · bookmarked contents",
   "f": "paid/Economics_ALevel_9708/9708_Paper4_Topical_MarkSchemes.pdf"
  }
 ],
 "olevel/eco2281": [
  {
   "t": "Economics 2281 / 0455 · Paper 1 (Multiple Choice) — topical questions",
   "d": "1160 real questions grouped by syllabus topic · 2023–2026 · bookmarked contents · opens side by side with its mark scheme",
   "f": "paid/Economics_OLevel_2281/2281_Paper1_Topical_Questions.pdf",
   "ms": "paid/Economics_OLevel_2281/2281_Paper1_Topical_MarkSchemes.pdf"
  },
  {
   "t": "Economics 2281 / 0455 · Paper 1 (Multiple Choice) — mark scheme",
   "d": "Mark scheme for the questions volume · same topics, same order · bookmarked contents",
   "f": "paid/Economics_OLevel_2281/2281_Paper1_Topical_MarkSchemes.pdf"
  },
  {
   "t": "Economics 2281 / 0455 · Paper 2 (Structured Questions) — topical questions",
   "d": "195 real questions grouped by syllabus topic · 2023–2026 · bookmarked contents · opens side by side with its mark scheme",
   "f": "paid/Economics_OLevel_2281/2281_Paper2_Topical_Questions.pdf",
   "ms": "paid/Economics_OLevel_2281/2281_Paper2_Topical_MarkSchemes.pdf"
  },
  {
   "t": "Economics 2281 / 0455 · Paper 2 (Structured Questions) — mark scheme",
   "d": "Mark scheme for the questions volume · same topics, same order · bookmarked contents",
   "f": "paid/Economics_OLevel_2281/2281_Paper2_Topical_MarkSchemes.pdf"
  }
 ],
 "olevel/am4037": [
  {
   "t": "Additional Mathematics 4037 / 0606 · Paper 1 — topical questions",
   "d": "373 real questions grouped by syllabus topic · 2023–2026 · bookmarked contents · opens side by side with its mark scheme",
   "f": "paid/AdditionalMathematics_Shared/AdditionalMathematics_4037_0606_Paper1_Topical_Questions.pdf",
   "ms": "paid/AdditionalMathematics_Shared/AdditionalMathematics_4037_0606_Paper1_Topical_MarkSchemes.pdf"
  },
  {
   "t": "Additional Mathematics 4037 / 0606 · Paper 1 — mark scheme",
   "d": "Mark scheme for the questions volume · same topics, same order · bookmarked contents",
   "f": "paid/AdditionalMathematics_Shared/AdditionalMathematics_4037_0606_Paper1_Topical_MarkSchemes.pdf"
  },
  {
   "t": "Additional Mathematics 4037 / 0606 · Paper 2 — topical questions",
   "d": "375 real questions grouped by syllabus topic · 2023–2026 · bookmarked contents · opens side by side with its mark scheme",
   "f": "paid/AdditionalMathematics_Shared/AdditionalMathematics_4037_0606_Paper2_Topical_Questions.pdf",
   "ms": "paid/AdditionalMathematics_Shared/AdditionalMathematics_4037_0606_Paper2_Topical_MarkSchemes.pdf"
  },
  {
   "t": "Additional Mathematics 4037 / 0606 · Paper 2 — mark scheme",
   "d": "Mark scheme for the questions volume · same topics, same order · bookmarked contents",
   "f": "paid/AdditionalMathematics_Shared/AdditionalMathematics_4037_0606_Paper2_Topical_MarkSchemes.pdf"
  }
 ],
 "alevel/bus9609": [
  {
   "t": "Business 9609 · Paper 1 (Business Concepts 1, AS) · Business and its environment (AS) — practice questions with mark scheme",
   "d": "16 short-answer questions and 4 essays (8 + 12 marks) · 160 marks · original EduVerse questions covering syllabus 1.1–1.5 · every question type · mark scheme below the questions",
   "f": "paid/Business_ALevel_9609/9609_P1_T01_Business-and-its-environment_Practice.pdf"
  },
  {
   "t": "Business 9609 · Paper 1 (Business Concepts 1, AS) · Human resource management (AS) — practice questions with mark scheme",
   "d": "16 short-answer questions and 4 essays (8 + 12 marks) · 160 marks · original EduVerse questions covering syllabus 2.1–2.3 · every question type · mark scheme below the questions",
   "f": "paid/Business_ALevel_9609/9609_P1_T02_Human-resource-management_Practice.pdf"
  },
  {
   "t": "Business 9609 · Paper 1 (Business Concepts 1, AS) · Marketing (AS) — practice questions with mark scheme",
   "d": "16 short-answer questions and 4 essays (8 + 12 marks) · 160 marks · original EduVerse questions covering syllabus 3.1–3.3 · every question type · mark scheme below the questions",
   "f": "paid/Business_ALevel_9609/9609_P1_T03_Marketing_Practice.pdf"
  },
  {
   "t": "Business 9609 · Paper 1 (Business Concepts 1, AS) · Operations management (AS) — practice questions with mark scheme",
   "d": "16 short-answer questions and 4 essays (8 + 12 marks) · 160 marks · original EduVerse questions covering syllabus 4.1–4.3 · every question type · mark scheme below the questions",
   "f": "paid/Business_ALevel_9609/9609_P1_T04_Operations-management_Practice.pdf"
  },
  {
   "t": "Business 9609 · Paper 1 (Business Concepts 1, AS) · Finance and accounting (AS) — practice questions with mark scheme",
   "d": "16 short-answer questions and 4 essays (8 + 12 marks) · 160 marks · original EduVerse questions covering syllabus 5.1–5.5 · every question type · mark scheme below the questions",
   "f": "paid/Business_ALevel_9609/9609_P1_T05_Finance-and-accounting_Practice.pdf"
  },
  {
   "t": "Business 9609 · Paper 2 (Business Concepts 2, AS) · Business and its environment (AS) — practice questions with mark scheme",
   "d": "3 data-response questions of 30 marks, six parts each · 90 marks · original EduVerse questions covering syllabus 1.1–1.5 · every question type · mark scheme below the questions",
   "f": "paid/Business_ALevel_9609/9609_P2_T01_Business-and-its-environment_Practice.pdf"
  },
  {
   "t": "Business 9609 · Paper 2 (Business Concepts 2, AS) · Human resource management (AS) — practice questions with mark scheme",
   "d": "3 data-response questions of 30 marks, six parts each · 90 marks · original EduVerse questions covering syllabus 2.1–2.3 · every question type · mark scheme below the questions",
   "f": "paid/Business_ALevel_9609/9609_P2_T02_Human-resource-management_Practice.pdf"
  },
  {
   "t": "Business 9609 · Paper 2 (Business Concepts 2, AS) · Marketing (AS) — practice questions with mark scheme",
   "d": "3 data-response questions of 30 marks, six parts each · 90 marks · original EduVerse questions covering syllabus 3.1–3.3 · every question type · mark scheme below the questions",
   "f": "paid/Business_ALevel_9609/9609_P2_T03_Marketing_Practice.pdf"
  },
  {
   "t": "Business 9609 · Paper 2 (Business Concepts 2, AS) · Operations management (AS) — practice questions with mark scheme",
   "d": "3 data-response questions of 30 marks, six parts each · 90 marks · original EduVerse questions covering syllabus 4.1–4.3 · every question type · mark scheme below the questions",
   "f": "paid/Business_ALevel_9609/9609_P2_T04_Operations-management_Practice.pdf"
  },
  {
   "t": "Business 9609 · Paper 2 (Business Concepts 2, AS) · Finance and accounting (AS) — practice questions with mark scheme",
   "d": "3 data-response questions of 30 marks, six parts each · 90 marks · original EduVerse questions covering syllabus 5.1–5.5 · every question type · mark scheme below the questions",
   "f": "paid/Business_ALevel_9609/9609_P2_T05_Finance-and-accounting_Practice.pdf"
  },
  {
   "t": "Business 9609 · Paper 3 (Business Decision-Making, A Level) · Business and its environment and business strategy (A2) — practice questions with mark scheme",
   "d": "2 case studies, each with Q1–Q5 in the Paper 3 layout (60 marks each) · 120 marks · original EduVerse questions covering syllabus 6.1–6.2 · every question type · mark scheme below the questions",
   "f": "paid/Business_ALevel_9609/9609_P3_T06_Business-and-its-environment-and-business-strategy_Practice.pdf"
  },
  {
   "t": "Business 9609 · Paper 3 (Business Decision-Making, A Level) · Human resource management (A2) — practice questions with mark scheme",
   "d": "2 case studies, each with Q1–Q5 in the Paper 3 layout (60 marks each) · 120 marks · original EduVerse questions covering syllabus 7.1–7.4 · every question type · mark scheme below the questions",
   "f": "paid/Business_ALevel_9609/9609_P3_T07_Human-resource-management_Practice.pdf"
  },
  {
   "t": "Business 9609 · Paper 3 (Business Decision-Making, A Level) · Marketing (A2) — practice questions with mark scheme",
   "d": "2 case studies, each with Q1–Q5 in the Paper 3 layout (60 marks each) · 120 marks · original EduVerse questions covering syllabus 8.1–8.2 · every question type · mark scheme below the questions",
   "f": "paid/Business_ALevel_9609/9609_P3_T08_Marketing_Practice.pdf"
  },
  {
   "t": "Business 9609 · Paper 3 (Business Decision-Making, A Level) · Operations management (A2) — practice questions with mark scheme",
   "d": "2 case studies, each with Q1–Q5 in the Paper 3 layout (60 marks each) · 120 marks · original EduVerse questions covering syllabus 9.1–9.3 · every question type · mark scheme below the questions",
   "f": "paid/Business_ALevel_9609/9609_P3_T09_Operations-management_Practice.pdf"
  },
  {
   "t": "Business 9609 · Paper 3 (Business Decision-Making, A Level) · Finance and accounting (A2) — practice questions with mark scheme",
   "d": "2 case studies, each with Q1–Q5 in the Paper 3 layout (60 marks each) · 120 marks · original EduVerse questions covering syllabus 10.1–10.4 · every question type · mark scheme below the questions",
   "f": "paid/Business_ALevel_9609/9609_P3_T10_Finance-and-accounting_Practice.pdf"
  },
  {
   "t": "Business 9609 · Paper 4 (Business Strategy, A Level) · Business and its environment and business strategy (A2) — practice questions with mark scheme",
   "d": "2 case studies, each with 3 essay questions of 20 marks · 120 marks · original EduVerse questions covering syllabus 6.1–6.2 · every question type · mark scheme below the questions",
   "f": "paid/Business_ALevel_9609/9609_P4_T06_Business-and-its-environment-and-business-strategy_Practice.pdf"
  },
  {
   "t": "Business 9609 · Paper 4 (Business Strategy, A Level) · Human resource management (A2) — practice questions with mark scheme",
   "d": "2 case studies, each with 3 essay questions of 20 marks · 120 marks · original EduVerse questions covering syllabus 7.1–7.4 · every question type · mark scheme below the questions",
   "f": "paid/Business_ALevel_9609/9609_P4_T07_Human-resource-management_Practice.pdf"
  },
  {
   "t": "Business 9609 · Paper 4 (Business Strategy, A Level) · Marketing (A2) — practice questions with mark scheme",
   "d": "2 case studies, each with 3 essay questions of 20 marks · 120 marks · original EduVerse questions covering syllabus 8.1–8.2 · every question type · mark scheme below the questions",
   "f": "paid/Business_ALevel_9609/9609_P4_T08_Marketing_Practice.pdf"
  },
  {
   "t": "Business 9609 · Paper 4 (Business Strategy, A Level) · Operations management (A2) — practice questions with mark scheme",
   "d": "2 case studies, each with 3 essay questions of 20 marks · 120 marks · original EduVerse questions covering syllabus 9.1–9.3 · every question type · mark scheme below the questions",
   "f": "paid/Business_ALevel_9609/9609_P4_T09_Operations-management_Practice.pdf"
  },
  {
   "t": "Business 9609 · Paper 4 (Business Strategy, A Level) · Finance and accounting (A2) — practice questions with mark scheme",
   "d": "2 case studies, each with 3 essay questions of 20 marks · 120 marks · original EduVerse questions covering syllabus 10.1–10.4 · every question type · mark scheme below the questions",
   "f": "paid/Business_ALevel_9609/9609_P4_T10_Finance-and-accounting_Practice.pdf"
  }
 ],
 "olevel/com7100": [
  {
   "t": "Commerce 7100 · Paper 1 and Paper 2 — topical question bank",
   "d": "560 multiple-choice and 70 structured questions grouped by syllabus topic · May/June 2023–2026 · bookmarked contents · opens side by side with its answers",
   "f": "paid/Commerce_OLevel_7100/7100_Topical_Questions.pdf",
   "ms": "paid/Commerce_OLevel_7100/7100_Topical_Answers.pdf"
  },
  {
   "t": "Commerce 7100 · Paper 1 and Paper 2 — answers and mark schemes",
   "d": "Answers for every question in the question bank, same topics and same order · bookmarked",
   "f": "paid/Commerce_OLevel_7100/7100_Topical_Answers.pdf"
  }
 ]
};
  Object.keys(ADD).forEach(function (k) {
    R[k] = R[k] || {};
    var have = {}; (R[k].compiled || []).forEach(function (it) { have[it.f] = 1; });
    R[k].compiled = (R[k].compiled || []).concat(ADD[k].filter(function (it) { return !have[it.f]; }));
  });
})();
