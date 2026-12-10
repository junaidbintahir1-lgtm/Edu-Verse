/* Practice tasks for the Pseudocode lab. Written by EduVerse in the style of Cambridge papers; not taken from a real paper.
   Each task has lv (oa = both levels, o or a = one level) and free (open without a Lab Pass). */
(function (root) {
  root.EVLab = root.EVLab || {};
  root.EVLab.CS_TASKS = [
    {
      id: 'free', lv: 'oa', free: 1, title: 'Free practice', tag: 'Any syllabus',
      q: 'Write and run any pseudocode you like. The example below keeps a running total of five numbers. Change it, run it, and watch the trace table fill in.',
      inputs: '12\n7\n30\n5\n16',
      code: '// Running total of five numbers\nDECLARE Total : INTEGER\nDECLARE Number : INTEGER\nDECLARE Count : INTEGER\n\nTotal ← 0\nFOR Count ← 1 TO 5\n    INPUT Number\n    Total ← Total + Number\nNEXT Count\n\nOUTPUT "Total is ", Total\nOUTPUT "Average is ", Total / 5',
      tests: null, model: null
    },
    {
      id: 'minmax', lv: 'oa', free: 1, title: 'Highest and lowest temperature', tag: 'IGCSE / O Level · Paper 2 style', marks: 6,
      q: 'A weather station records six temperatures in one day. Write an algorithm, using pseudocode, that:\n• inputs the six temperatures\n• finds the highest and the lowest temperature\n• outputs the highest temperature, then the lowest temperature.',
      inputs: '21\n18\n25\n30\n17\n22',
      code: '// Input six temperatures, then output the highest and the lowest\nDECLARE Temp : REAL\nDECLARE Highest : REAL\nDECLARE Lowest : REAL\nDECLARE Count : INTEGER\n\n',
      tests: [
        { name: 'Normal data', inputs: ['21', '18', '25', '30', '17', '22'], expect: ['30', '17'] },
        { name: 'Negative temperatures', inputs: ['-4', '-9', '-1', '-7', '-3', '-6'], expect: ['-1', '-9'] },
        { name: 'Highest comes first', inputs: ['40', '12', '12', '39', '20', '13'], expect: ['40', '12'] }
      ],
      model: 'DECLARE Temp : REAL\nDECLARE Highest : REAL\nDECLARE Lowest : REAL\nDECLARE Count : INTEGER\n\nINPUT Temp\nHighest ← Temp\nLowest ← Temp\nFOR Count ← 2 TO 6\n    INPUT Temp\n    IF Temp > Highest\n      THEN\n        Highest ← Temp\n    ENDIF\n    IF Temp < Lowest\n      THEN\n        Lowest ← Temp\n    ENDIF\nNEXT Count\nOUTPUT "Highest: ", Highest\nOUTPUT "Lowest: ", Lowest',
      tip: 'Start Highest and Lowest from the first temperature, not from 0. Starting from 0 fails when every temperature is negative, which is exactly what the second test checks.'
    },
    {
      id: 'validate', lv: 'oa', free: 1, title: 'Validating a mark', tag: 'IGCSE / O Level · Paper 2 style', marks: 4,
      q: 'A mark must be a whole number from 0 to 100 inclusive. Write an algorithm, using pseudocode, that:\n• inputs a mark\n• keeps asking again while the mark is outside the range, with a suitable error message\n• outputs the accepted mark.',
      inputs: '150\n-3\n72',
      code: '// Keep asking until the mark is from 0 to 100, then output it\nDECLARE Mark : INTEGER\n\n',
      tests: [
        { name: 'Two rejected, then accepted', inputs: ['150', '-3', '72'], expect: ['72'] },
        { name: 'Boundary value 100', inputs: ['101', '100'], expect: ['100'] },
        { name: 'Boundary value 0', inputs: ['0'], expect: ['0'] }
      ],
      model: 'DECLARE Mark : INTEGER\n\nREPEAT\n    OUTPUT "Enter a mark from 0 to 100"\n    INPUT Mark\n    IF Mark < 0 OR Mark > 100\n      THEN\n        OUTPUT "Invalid mark, try again"\n    ENDIF\nUNTIL Mark >= 0 AND Mark <= 100\nOUTPUT "Accepted mark: ", Mark',
      tip: 'Test the boundaries. 0 and 100 must be accepted; -1 and 101 must be rejected. Examiners give a mark for the correct range check.'
    },
    {
      id: 'search', lv: 'oa', title: 'Linear search in an array', tag: 'IGCSE / O Level · Paper 2 style', marks: 6,
      q: 'An array Names[1:5] stores five names. Write an algorithm, using pseudocode, that:\n• inputs the five names into the array\n• inputs a name to search for\n• outputs the position of the name in the array, or the message "Not found".',
      inputs: 'Ali\nSara\nBilal\nHina\nOmar\nBilal',
      code: '// Fill the array, then search it\nDECLARE Names : ARRAY[1:5] OF STRING\nDECLARE Target : STRING\nDECLARE Index : INTEGER\n\n',
      tests: [
        { name: 'Name in the middle', inputs: ['Ali', 'Sara', 'Bilal', 'Hina', 'Omar', 'Bilal'], expect: ['3'] },
        { name: 'Name in the last position', inputs: ['Ali', 'Sara', 'Bilal', 'Hina', 'Omar', 'Omar'], expect: ['5'] },
        { name: 'Name is missing', inputs: ['Ali', 'Sara', 'Bilal', 'Hina', 'Omar', 'Zain'], expect: ['not found'] }
      ],
      model: 'DECLARE Names : ARRAY[1:5] OF STRING\nDECLARE Target : STRING\nDECLARE Index : INTEGER\nDECLARE Position : INTEGER\n\nFOR Index ← 1 TO 5\n    INPUT Names[Index]\nNEXT Index\nINPUT Target\n\nPosition ← 0\nFOR Index ← 1 TO 5\n    IF Names[Index] = Target\n      THEN\n        Position ← Index\n    ENDIF\nNEXT Index\n\nIF Position > 0\n  THEN\n    OUTPUT "Found at position ", Position\n  ELSE\n    OUTPUT "Not found"\nENDIF',
      tip: 'Use a variable such as Position (or a Boolean flag) to remember whether the name was found. Output the result once, after the loop, not inside it.'
    },
    {
      id: 'vowels', lv: 'a', title: 'A function that counts vowels', tag: 'AS Level 9618 · Paper 2 style', marks: 7,
      q: 'Write pseudocode for a function CountVowels() that:\n• takes a string as a parameter\n• returns the number of vowels (a, e, i, o, u) in the string, in upper or lower case.\n\nThen write a main program that inputs a word and outputs the value returned by the function.',
      inputs: 'Education',
      code: '// Define the function first, then the main program\nFUNCTION CountVowels(Text : STRING) RETURNS INTEGER\n\nENDFUNCTION\n\nDECLARE Word : STRING\n',
      tests: [
        { name: 'Mixed case word', inputs: ['Education'], expect: ['5'] },
        { name: 'No vowels', inputs: ['rhythm'], expect: ['0'] },
        { name: 'All capitals', inputs: ['QUEUE'], expect: ['4'] }
      ],
      model: 'FUNCTION CountVowels(Text : STRING) RETURNS INTEGER\n    DECLARE Count : INTEGER\n    DECLARE Index : INTEGER\n    DECLARE Letter : CHAR\n    Count ← 0\n    FOR Index ← 1 TO LENGTH(Text)\n        Letter ← LCASE(MID(Text, Index, 1))\n        IF Letter = \'a\' OR Letter = \'e\' OR Letter = \'i\' OR Letter = \'o\' OR Letter = \'u\'\n          THEN\n            Count ← Count + 1\n        ENDIF\n    NEXT Index\n    RETURN Count\nENDFUNCTION\n\nDECLARE Word : STRING\nINPUT Word\nOUTPUT CountVowels(Word)',
      tip: 'Convert each character to one case before comparing, so that "E" and "e" both count. MID(Text, Index, 1) picks out one character; positions start at 1.'
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
