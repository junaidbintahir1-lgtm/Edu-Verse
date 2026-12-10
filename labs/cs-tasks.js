/* Practice tasks for the Pseudocode lab. Written by EduVerse in the style of Cambridge papers; not taken from a real paper.
   Each task has lv (oa = both levels, o or a = one level) and free (open without a Lab Pass).
   tests: each expect list holds values that must appear in the output, in order. Every model answer passes all of its tests. */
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
    },

    /* ---------- more tasks: IGCSE / O Level first, then AS and A Level ---------- */
    {
      id: 'rogue', lv: 'o', title: 'Totalling until a rogue value', tag: 'IGCSE / O Level · Paper 2 style', marks: 6,
      q: 'A shop assistant enters the price of each item in a basket. The rogue value -1 is entered after the last item.\nWrite an algorithm, using pseudocode, that:\n• inputs prices until -1 is entered\n• totals the prices and counts the items\n• outputs the number of items, then the total cost, then the average price\n• outputs only the message "No items" if -1 is the first value entered.',
      inputs: '4\n6\n11\n-1',
      code: '// Input prices until -1 is entered, then output the count, the total and the average\nDECLARE Price : REAL\nDECLARE Total : REAL\nDECLARE Count : INTEGER\n\n',
      tests: [
        { name: 'Normal data: three items', inputs: ['4', '6', '11', '-1'], expect: ['3', '21', '7'] },
        { name: 'Boundary: one item only', inputs: ['12.5', '-1'], expect: ['1', '12.5', '12.5'] },
        { name: 'Rogue value entered first', inputs: ['-1'], expect: ['no items'] }
      ],
      model: 'DECLARE Price : REAL\nDECLARE Total : REAL\nDECLARE Count : INTEGER\n\nTotal ← 0\nCount ← 0\nINPUT Price\nWHILE Price <> -1 DO\n    Total ← Total + Price\n    Count ← Count + 1\n    INPUT Price\nENDWHILE\n\nIF Count = 0\n  THEN\n    OUTPUT "No items"\n  ELSE\n    OUTPUT "Items: ", Count\n    OUTPUT "Total: ", Total\n    OUTPUT "Average: ", Total / Count\nENDIF',
      tip: 'Input the first price before the loop and the next price at the end of the loop. WHILE is the right loop because it may need to run zero times. Do not add the rogue value to the total, and do not divide by a count of zero.'
    },
    {
      id: 'count', lv: 'o', title: 'Counting passes and fails', tag: 'IGCSE / O Level · Paper 2 style', marks: 6,
      q: 'A teacher enters the marks for a class test. The pass mark is 50.\nWrite an algorithm, using pseudocode, that:\n• inputs the number of students in the class\n• inputs a mark for each student\n• counts the passes (50 or more) and the fails (below 50)\n• ignores any mark below 0 or above 100, so that it is not counted as a pass or as a fail\n• outputs the number of passes, then the number of fails.',
      inputs: '5\n50\n49\n80\n12\n67',
      code: '// Input the class size, then one mark for each student. Output the passes, then the fails\nDECLARE NumStudents : INTEGER\nDECLARE Mark : INTEGER\nDECLARE Passes : INTEGER\nDECLARE Fails : INTEGER\nDECLARE Count : INTEGER\n\n',
      tests: [
        { name: 'Normal data', inputs: ['5', '50', '49', '80', '12', '67'], expect: ['3', '2'] },
        { name: 'Boundary marks 0, 49, 50 and 100', inputs: ['4', '0', '49', '50', '100'], expect: ['2', '2'] },
        { name: 'Invalid marks are not counted', inputs: ['6', '75', '-5', '120', '30', '50', '88'], expect: ['3', '1'] }
      ],
      model: 'DECLARE NumStudents : INTEGER\nDECLARE Mark : INTEGER\nDECLARE Passes : INTEGER\nDECLARE Fails : INTEGER\nDECLARE Count : INTEGER\n\nPasses ← 0\nFails ← 0\nINPUT NumStudents\nFOR Count ← 1 TO NumStudents\n    INPUT Mark\n    IF Mark >= 0 AND Mark <= 100\n      THEN\n        IF Mark >= 50\n          THEN\n            Passes ← Passes + 1\n          ELSE\n            Fails ← Fails + 1\n        ENDIF\n    ENDIF\nNEXT Count\nOUTPUT "Passes: ", Passes\nOUTPUT "Fails: ", Fails',
      tip: 'Set every counter to zero before the loop starts. Counting is always Counter ← Counter + 1. Check that the mark is in range first, then decide between pass and fail with a nested IF.'
    },
    {
      id: 'grade', lv: 'o', title: 'Grades with nested IF', tag: 'IGCSE / O Level · Paper 2 style', marks: 6,
      q: 'A college gives a grade for each exam mark:\n• 80 to 100: Distinction\n• 60 to 79: Merit\n• 40 to 59: Pass\n• 0 to 39: Fail\nAny other mark is given the message "Invalid".\nWrite an algorithm, using pseudocode, that inputs four marks and outputs the grade for each mark.',
      inputs: '85\n65\n45\n20',
      code: '// Input four marks. Output Distinction, Merit, Pass, Fail or Invalid for each one\nDECLARE Mark : INTEGER\nDECLARE Count : INTEGER\n\n',
      tests: [
        { name: 'Normal data: one mark in each band', inputs: ['85', '65', '45', '20'], expect: ['distinction', 'merit', 'pass', 'fail'] },
        { name: 'Boundary marks 80, 79, 60 and 59', inputs: ['80', '79', '60', '59'], expect: ['distinction', 'merit', 'merit', 'pass'] },
        { name: 'Erroneous marks 101 and -1, then 40 and 39', inputs: ['101', '-1', '40', '39'], expect: ['invalid', 'invalid', 'pass', 'fail'] }
      ],
      model: 'DECLARE Mark : INTEGER\nDECLARE Count : INTEGER\n\nFOR Count ← 1 TO 4\n    INPUT Mark\n    IF Mark < 0 OR Mark > 100\n      THEN\n        OUTPUT "Invalid"\n      ELSE\n        IF Mark >= 80\n          THEN\n            OUTPUT "Distinction"\n          ELSE\n            IF Mark >= 60\n              THEN\n                OUTPUT "Merit"\n              ELSE\n                IF Mark >= 40\n                  THEN\n                    OUTPUT "Pass"\n                  ELSE\n                    OUTPUT "Fail"\n                ENDIF\n            ENDIF\n        ENDIF\n    ENDIF\nNEXT Count',
      tip: 'Test the bands in order from the highest down. Each ELSE then already means "below the band above", so you only need one comparison for each band. Every IF needs its own ENDIF.'
    },
    {
      id: 'ticket', lv: 'o', title: 'Ticket prices with CASE', tag: 'IGCSE / O Level · Paper 2 style', marks: 5,
      q: 'A cinema sells three types of ticket:\n• A (adult): $12\n• C (child): $7\n• S (senior): $9\nWrite an algorithm, using pseudocode, that:\n• inputs the ticket type as a single letter, in upper or lower case\n• inputs the number of tickets\n• uses a CASE statement to find the price of one ticket\n• outputs the total cost, or the message "Invalid ticket type" for any other letter.',
      inputs: 'A\n3',
      code: '// Input a ticket type (A, C or S) and the number of tickets. Output the total cost\nDECLARE TicketType : CHAR\nDECLARE Number : INTEGER\nDECLARE Price : INTEGER\n\n',
      tests: [
        { name: 'Normal data: three adult tickets', inputs: ['A', '3'], expect: ['36'] },
        { name: 'Lower-case letter, one child ticket', inputs: ['c', '1'], expect: ['7'] },
        { name: 'Erroneous ticket type', inputs: ['X', '2'], expect: ['invalid'] }
      ],
      model: 'DECLARE TicketType : CHAR\nDECLARE Number : INTEGER\nDECLARE Price : INTEGER\n\nINPUT TicketType\nINPUT Number\nTicketType ← UCASE(TicketType)\nPrice ← 0\nCASE OF TicketType\n    \'A\' : Price ← 12\n    \'C\' : Price ← 7\n    \'S\' : Price ← 9\n    OTHERWISE OUTPUT "Invalid ticket type"\nENDCASE\nIF Price > 0\n  THEN\n    OUTPUT "Total cost: ", Price * Number\nENDIF',
      tip: 'CASE is clearer than a chain of IF statements when one variable is compared with a list of fixed values. Always include OTHERWISE to catch a value that is not in the list.'
    },
    {
      id: 'doubling', lv: 'o', title: 'Doubling bacteria (WHILE loop)', tag: 'IGCSE / O Level · Paper 2 style', marks: 5,
      q: 'The number of bacteria in a dish doubles every hour.\nWrite an algorithm, using pseudocode, that:\n• inputs the number of bacteria at the start\n• inputs a target number\n• uses a loop to find how many whole hours pass before the number of bacteria reaches or passes the target\n• outputs the number of hours, then the number of bacteria at that time.\nIf the starting number has already reached the target, the number of hours is 0.',
      inputs: '100\n1000',
      code: '// Input the starting number and the target. Output the hours needed, then the number of bacteria\nDECLARE Bacteria : INTEGER\nDECLARE Target : INTEGER\nDECLARE Hours : INTEGER\n\n',
      tests: [
        { name: 'Normal data', inputs: ['100', '1000'], expect: ['4', '1600'] },
        { name: 'Target already reached at the start', inputs: ['500', '500'], expect: ['0', '500'] },
        { name: 'Target reached exactly', inputs: ['3', '48'], expect: ['4', '48'] }
      ],
      model: 'DECLARE Bacteria : INTEGER\nDECLARE Target : INTEGER\nDECLARE Hours : INTEGER\n\nINPUT Bacteria\nINPUT Target\nHours ← 0\nWHILE Bacteria < Target DO\n    Bacteria ← Bacteria * 2\n    Hours ← Hours + 1\nENDWHILE\nOUTPUT "Hours: ", Hours\nOUTPUT "Bacteria: ", Bacteria',
      tip: 'Use WHILE when you cannot know in advance how many times the loop will run and it may not need to run at all. A REPEAT loop always runs at least once, so it gives the wrong answer when the target has already been reached.'
    },
    {
      id: 'verify', lv: 'o', title: 'Validating and verifying a password', tag: 'IGCSE / O Level · Paper 2 style', marks: 6,
      q: 'A program sets a new password.\nWrite an algorithm, using pseudocode, that:\n• inputs a new password and asks again until it is at least 8 characters long, with the message "Too short" each time a password is rejected\n• inputs the password a second time, as a double entry check\n• outputs "Password set" if the two entries match, or "No match" if they are different.',
      inputs: 'seven77\neight888\neight888',
      code: '// Length check on the new password, then a double entry check\nDECLARE Password : STRING\nDECLARE Again : STRING\n\n',
      tests: [
        { name: 'Normal data: accepted first time', inputs: ['sunflower9', 'sunflower9'], expect: ['password set'] },
        { name: 'Boundary: 7 characters rejected, 8 accepted', inputs: ['seven77', 'eight888', 'eight888'], expect: ['too short', 'password set'] },
        { name: 'Second entry is different', inputs: ['mountain42', 'mountain24'], expect: ['no match'] }
      ],
      model: 'DECLARE Password : STRING\nDECLARE Again : STRING\n\nREPEAT\n    OUTPUT "Enter a new password"\n    INPUT Password\n    IF LENGTH(Password) < 8\n      THEN\n        OUTPUT "Too short"\n    ENDIF\nUNTIL LENGTH(Password) >= 8\n\nOUTPUT "Enter the password again"\nINPUT Again\nIF Again = Password\n  THEN\n    OUTPUT "Password set"\n  ELSE\n    OUTPUT "No match"\nENDIF',
      tip: 'Validation checks that data is sensible (here, a length check). Verification checks that data has been entered correctly (here, double entry). Examiners expect you to know the difference and to name the type of check.'
    },
    {
      id: 'above', lv: 'o', title: 'Values above the average (1D array)', tag: 'IGCSE / O Level · Paper 2 style', marks: 7,
      q: 'An array Rain[1:8] stores the rainfall, in mm, for each of eight days.\nWrite an algorithm, using pseudocode, that:\n• inputs the eight values into the array\n• calculates the average rainfall\n• counts the days with rainfall above the average\n• outputs the average, then the number of days above the average.',
      inputs: '2\n4\n6\n8\n10\n12\n14\n16',
      code: '// Fill the array, find the average, then count the days above the average\nDECLARE Rain : ARRAY[1:8] OF REAL\nDECLARE Total : REAL\nDECLARE Average : REAL\nDECLARE DaysAbove : INTEGER\nDECLARE Day : INTEGER\n\n',
      tests: [
        { name: 'Normal data', inputs: ['2', '4', '6', '8', '10', '12', '14', '16'], expect: ['9', '4'] },
        { name: 'Every day the same', inputs: ['5', '5', '5', '5', '5', '5', '5', '5'], expect: ['5', '0'] },
        { name: 'Seven dry days and one wet day', inputs: ['0', '0', '0', '0', '0', '0', '0', '4'], expect: ['0.5', '1'] }
      ],
      model: 'DECLARE Rain : ARRAY[1:8] OF REAL\nDECLARE Total : REAL\nDECLARE Average : REAL\nDECLARE DaysAbove : INTEGER\nDECLARE Day : INTEGER\n\nTotal ← 0\nFOR Day ← 1 TO 8\n    INPUT Rain[Day]\n    Total ← Total + Rain[Day]\nNEXT Day\nAverage ← Total / 8\n\nDaysAbove ← 0\nFOR Day ← 1 TO 8\n    IF Rain[Day] > Average\n      THEN\n        DaysAbove ← DaysAbove + 1\n    ENDIF\nNEXT Day\n\nOUTPUT "Average rainfall: ", Average\nOUTPUT "Days above average: ", DaysAbove',
      tip: 'The array is needed because every value is used twice: once to find the total and again to compare it with the average. That takes two loops, one after the other, not one inside the other.'
    },
    {
      id: 'bubble', lv: 'o', title: 'Bubble sort', tag: 'IGCSE / O Level · Paper 2 style', marks: 7,
      q: 'An array Scores[1:6] stores six whole numbers.\nWrite an algorithm, using pseudocode, that:\n• inputs six numbers into the array\n• sorts the array into ascending order using a bubble sort\n• outputs the six numbers in order, one per line.',
      inputs: '34\n12\n45\n9\n27\n18',
      code: '// Fill the array, sort it with a bubble sort, then output it\nDECLARE Scores : ARRAY[1:6] OF INTEGER\nDECLARE Index : INTEGER\nDECLARE Temp : INTEGER\nDECLARE Swapped : BOOLEAN\n\n',
      tests: [
        { name: 'Normal data', inputs: ['34', '12', '45', '9', '27', '18'], expect: ['9', '12', '18', '27', '34', '45'] },
        { name: 'Already in order', inputs: ['1', '2', '3', '4', '5', '6'], expect: ['1', '2', '3', '4', '5', '6'] },
        { name: 'Reverse order, with repeats and negative numbers', inputs: ['8', '8', '5', '0', '-3', '-3'], expect: ['-3', '-3', '0', '5', '8', '8'] }
      ],
      model: 'DECLARE Scores : ARRAY[1:6] OF INTEGER\nDECLARE Index : INTEGER\nDECLARE Temp : INTEGER\nDECLARE Swapped : BOOLEAN\nDECLARE Last : INTEGER\n\nFOR Index ← 1 TO 6\n    INPUT Scores[Index]\nNEXT Index\n\nLast ← 5\nREPEAT\n    Swapped ← FALSE\n    FOR Index ← 1 TO Last\n        IF Scores[Index] > Scores[Index + 1]\n          THEN\n            Temp ← Scores[Index]\n            Scores[Index] ← Scores[Index + 1]\n            Scores[Index + 1] ← Temp\n            Swapped ← TRUE\n        ENDIF\n    NEXT Index\n    Last ← Last - 1\nUNTIL NOT Swapped OR Last = 0\n\nFOR Index ← 1 TO 6\n    OUTPUT Scores[Index]\nNEXT Index',
      tip: 'Compare each element with its neighbour and swap them using a temporary variable. A flag that records whether a pass made any swaps lets the loop stop as soon as the array is in order.'
    },
    {
      id: 'sales2d', lv: 'o', title: 'Shop sales in a 2D array', tag: 'IGCSE / O Level · Paper 2 style', marks: 6,
      q: 'A 2D array Sales[1:3, 1:4] stores the sales of three shops for each of four weeks. The first index is the shop and the second index is the week.\nWrite an algorithm, using pseudocode, that:\n• inputs the twelve sales figures, shop by shop\n• outputs the total sales for each shop in turn\n• then outputs the total sales for all three shops.',
      inputs: '10\n20\n30\n40\n5\n5\n5\n5\n0\n1\n2\n3',
      code: '// Fill the 2D array, then output a total for each shop and a grand total\nDECLARE Sales : ARRAY[1:3, 1:4] OF INTEGER\nDECLARE Shop : INTEGER\nDECLARE Week : INTEGER\nDECLARE ShopTotal : INTEGER\nDECLARE GrandTotal : INTEGER\n\n',
      tests: [
        { name: 'Normal data', inputs: ['10', '20', '30', '40', '5', '5', '5', '5', '0', '1', '2', '3'], expect: ['100', '20', '6', '126'] },
        { name: 'Boundary: no sales at all', inputs: ['0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0'], expect: ['0', '0', '0', '0'] },
        { name: 'Large and small values', inputs: ['100', '200', '300', '400', '1', '1', '1', '1', '50', '0', '50', '0'], expect: ['1000', '4', '100', '1104'] }
      ],
      model: 'DECLARE Sales : ARRAY[1:3, 1:4] OF INTEGER\nDECLARE Shop : INTEGER\nDECLARE Week : INTEGER\nDECLARE ShopTotal : INTEGER\nDECLARE GrandTotal : INTEGER\n\nFOR Shop ← 1 TO 3\n    FOR Week ← 1 TO 4\n        INPUT Sales[Shop, Week]\n    NEXT Week\nNEXT Shop\n\nGrandTotal ← 0\nFOR Shop ← 1 TO 3\n    ShopTotal ← 0\n    FOR Week ← 1 TO 4\n        ShopTotal ← ShopTotal + Sales[Shop, Week]\n    NEXT Week\n    OUTPUT "Shop ", Shop, " total: ", ShopTotal\n    GrandTotal ← GrandTotal + ShopTotal\nNEXT Shop\nOUTPUT "All shops: ", GrandTotal',
      tip: 'Use nested FOR loops: the outer loop for the shop (the row) and the inner loop for the week (the column). Set the shop total back to zero inside the outer loop, before the inner loop starts.'
    },
    {
      id: 'userid', lv: 'o', title: 'Making a username (string handling)', tag: 'IGCSE / O Level · Paper 2 style', marks: 6,
      q: 'A school makes a username for each new student. The username is:\n• the first letter of the first name\n• followed by the first four letters of the family name, or the whole family name if it has fewer than four letters\n• all in lower case\n• followed by the number of characters in the family name.\nFor example, Sara Ahmed has the username sahme5.\nWrite an algorithm, using pseudocode, that inputs the first name, then the family name, and outputs the username on one line.',
      inputs: 'Sara\nAhmed',
      code: '// Input the first name and the family name. Output the username on one line\nDECLARE FirstName : STRING\nDECLARE FamilyName : STRING\nDECLARE Part : STRING\n\n',
      tests: [
        { name: 'Normal data', inputs: ['Sara', 'Ahmed'], expect: ['sahme5'] },
        { name: 'Family name shorter than four letters', inputs: ['Omar', 'Li'], expect: ['oli2'] },
        { name: 'Boundary: family name of exactly four letters', inputs: ['BILAL', 'KHAN'], expect: ['bkhan4'] }
      ],
      model: 'DECLARE FirstName : STRING\nDECLARE FamilyName : STRING\nDECLARE Part : STRING\n\nINPUT FirstName\nINPUT FamilyName\nIF LENGTH(FamilyName) >= 4\n  THEN\n    Part ← SUBSTRING(FamilyName, 1, 4)\n  ELSE\n    Part ← FamilyName\nENDIF\nOUTPUT LCASE(SUBSTRING(FirstName, 1, 1)), LCASE(Part), LENGTH(FamilyName)',
      tip: 'SUBSTRING(Text, Start, Length) counts positions from 1. Check LENGTH before you take four characters, or the program stops when the family name is too short. Put all the parts in one OUTPUT statement so they appear on one line.'
    },
    {
      id: 'proc', lv: 'o', title: 'A procedure with parameters', tag: 'IGCSE / O Level · Paper 2 style', marks: 6,
      q: 'Write pseudocode for a procedure ShowTable() that:\n• takes two integer parameters, Number and Rows\n• outputs the first Rows multiples of Number, one per line. For example, ShowTable(7, 3) outputs 7, 14 and 21.\n\nThen write a main program that:\n• inputs a number\n• inputs how many rows are wanted, and asks again until this is from 1 to 12 inclusive\n• calls the procedure.',
      inputs: '7\n3',
      code: '// Define the procedure first, then write the main program\nPROCEDURE ShowTable(Number : INTEGER, Rows : INTEGER)\n\nENDPROCEDURE\n\nDECLARE Value : INTEGER\nDECLARE HowMany : INTEGER\n',
      tests: [
        { name: 'Normal data: 7 for 3 rows', inputs: ['7', '3'], expect: ['7', '14', '21'] },
        { name: 'Boundary: 12 rows', inputs: ['5', '12'], expect: ['5', '10', '15', '20', '25', '30', '35', '40', '45', '50', '55', '60'] },
        { name: 'Erroneous: 0 rows and 13 rows are rejected', inputs: ['4', '0', '13', '2'], expect: ['4', '8'] }
      ],
      model: 'PROCEDURE ShowTable(Number : INTEGER, Rows : INTEGER)\n    DECLARE Count : INTEGER\n    FOR Count ← 1 TO Rows\n        OUTPUT Number * Count\n    NEXT Count\nENDPROCEDURE\n\nDECLARE Value : INTEGER\nDECLARE HowMany : INTEGER\n\nINPUT Value\nREPEAT\n    INPUT HowMany\n    IF HowMany < 1 OR HowMany > 12\n      THEN\n        OUTPUT "The number of rows must be from one to twelve"\n    ENDIF\nUNTIL HowMany >= 1 AND HowMany <= 12\nCALL ShowTable(Value, HowMany)',
      tip: 'A procedure is defined once with its parameters, then run with CALL and the values in the same order. The parameter names in the definition do not have to match the variable names used in the main program.'
    },
    {
      id: 'func', lv: 'o', title: 'A function that returns a cost', tag: 'IGCSE / O Level · Paper 2 style', marks: 6,
      q: 'A printing shop charges a price for each poster. An order of 10 or more posters gets a discount of 20% on the whole order.\nWrite pseudocode for a function OrderCost() that:\n• takes the price of one poster and the number of posters as parameters\n• returns the cost of the order, after any discount.\n\nThen write a main program that inputs the price, then the number of posters, and outputs the value returned by the function.',
      inputs: '4\n5',
      code: '// Define the function first, then write the main program\nFUNCTION OrderCost(Price : REAL, Quantity : INTEGER) RETURNS REAL\n\nENDFUNCTION\n\nDECLARE PosterPrice : REAL\nDECLARE Posters : INTEGER\n',
      tests: [
        { name: 'Normal data: no discount', inputs: ['4', '5'], expect: ['20'] },
        { name: 'Boundary: 9 posters, no discount', inputs: ['3', '9'], expect: ['27'] },
        { name: 'Boundary: 10 posters, discount starts', inputs: ['3', '10'], expect: ['24'] }
      ],
      model: 'FUNCTION OrderCost(Price : REAL, Quantity : INTEGER) RETURNS REAL\n    DECLARE Cost : REAL\n    Cost ← Price * Quantity\n    IF Quantity >= 10\n      THEN\n        Cost ← Cost * 0.8\n    ENDIF\n    RETURN Cost\nENDFUNCTION\n\nDECLARE PosterPrice : REAL\nDECLARE Posters : INTEGER\n\nINPUT PosterPrice\nINPUT Posters\nOUTPUT "Cost of the order: ", OrderCost(PosterPrice, Posters)',
      tip: 'A function gives a value back with RETURN, and its heading states the data type after RETURNS. Use a function inside an expression or an OUTPUT statement. CALL is only for procedures.'
    },
    {
      id: 'swap', lv: 'a', title: 'Swapping two values with BYREF', tag: 'AS Level 9618 · Paper 2 style', marks: 6,
      q: 'Write pseudocode for a procedure Swap() that takes two integer parameters by reference and exchanges their values.\n\nThen write a main program that:\n• inputs three integers\n• uses calls to Swap() to put the three values into ascending order\n• outputs the three values in order, one per line.',
      inputs: '9\n4\n6',
      code: '// BYREF applies to both parameters in this header\nPROCEDURE Swap(BYREF First : INTEGER, Second : INTEGER)\n\nENDPROCEDURE\n\nDECLARE NumA : INTEGER\nDECLARE NumB : INTEGER\nDECLARE NumC : INTEGER\n',
      tests: [
        { name: 'Normal data', inputs: ['9', '4', '6'], expect: ['4', '6', '9'] },
        { name: 'Already in order', inputs: ['1', '2', '3'], expect: ['1', '2', '3'] },
        { name: 'Descending, with a repeat and a negative number', inputs: ['7', '7', '-2'], expect: ['-2', '7', '7'] }
      ],
      model: 'PROCEDURE Swap(BYREF First : INTEGER, Second : INTEGER)\n    DECLARE Temp : INTEGER\n    Temp ← First\n    First ← Second\n    Second ← Temp\nENDPROCEDURE\n\nDECLARE NumA : INTEGER\nDECLARE NumB : INTEGER\nDECLARE NumC : INTEGER\n\nINPUT NumA\nINPUT NumB\nINPUT NumC\nIF NumA > NumB THEN\n    CALL Swap(NumA, NumB)\nENDIF\nIF NumB > NumC THEN\n    CALL Swap(NumB, NumC)\nENDIF\nIF NumA > NumB THEN\n    CALL Swap(NumA, NumB)\nENDIF\nOUTPUT NumA\nOUTPUT NumB\nOUTPUT NumC',
      tip: 'BYREF passes the address of the variable, so a change made inside the procedure is still there after it ends. With BYVAL the procedure works on a copy, and the swap would be lost when the procedure ends.'
    },
    {
      id: 'find', lv: 'a', title: 'Linear search that stops early', tag: 'AS Level 9618 · Paper 2 style', marks: 8,
      q: 'A global array Codes[1:6] of type STRING stores six product codes.\nWrite pseudocode for a procedure Search() that:\n• takes the code to find as a parameter passed by value\n• takes two integer parameters passed by reference, Position and Comparisons\n• searches the array using a conditional loop that stops as soon as the code is found\n• sets Position to the index of the code, or to 0 if the code is not in the array\n• sets Comparisons to the number of array elements that were checked.\n\nThen write a main program that inputs the six codes, then the code to find, calls the procedure, and outputs the position, then the number of comparisons.',
      inputs: 'P104\nK220\nT315\nB098\nM561\nR777\nT315',
      code: 'DECLARE Codes : ARRAY[1:6] OF STRING\n\nPROCEDURE Search(BYVAL Target : STRING, BYREF Position : INTEGER, BYREF Comparisons : INTEGER)\n\nENDPROCEDURE\n\nDECLARE Wanted : STRING\nDECLARE Found : INTEGER\nDECLARE Checks : INTEGER\nDECLARE Count : INTEGER\n',
      tests: [
        { name: 'Code in the middle of the array', inputs: ['P104', 'K220', 'T315', 'B098', 'M561', 'R777', 'T315'], expect: ['3', '3'] },
        { name: 'Boundary: code in the first element', inputs: ['P104', 'K220', 'T315', 'B098', 'M561', 'R777', 'P104'], expect: ['1', '1'] },
        { name: 'Code is not in the array', inputs: ['P104', 'K220', 'T315', 'B098', 'M561', 'R777', 'X000'], expect: ['0', '6'] }
      ],
      model: 'DECLARE Codes : ARRAY[1:6] OF STRING\n\nPROCEDURE Search(BYVAL Target : STRING, BYREF Position : INTEGER, BYREF Comparisons : INTEGER)\n    DECLARE Index : INTEGER\n    Position ← 0\n    Comparisons ← 0\n    Index ← 1\n    WHILE Index <= 6 AND Position = 0\n        Comparisons ← Comparisons + 1\n        IF Codes[Index] = Target THEN\n            Position ← Index\n        ENDIF\n        Index ← Index + 1\n    ENDWHILE\nENDPROCEDURE\n\nDECLARE Wanted : STRING\nDECLARE Found : INTEGER\nDECLARE Checks : INTEGER\nDECLARE Count : INTEGER\n\nFOR Count ← 1 TO 6\n    INPUT Codes[Count]\nNEXT Count\nINPUT Wanted\nCALL Search(Wanted, Found, Checks)\nOUTPUT "Position: ", Found\nOUTPUT "Comparisons: ", Checks',
      tip: 'A FOR loop would always check all six elements. A WHILE loop with two conditions stops at the first match, which is what a mark scheme means by an efficient search. BYREF is how a procedure passes results back.'
    },
    {
      id: 'bsort', lv: 'a', title: 'An efficient bubble sort procedure', tag: 'AS Level 9618 · Paper 2 style', marks: 8,
      q: 'A global array Names[1:6] of type STRING stores six names.\nWrite pseudocode for a procedure SortNames() that sorts the array into ascending alphabetical order using an efficient bubble sort:\n• it stops as soon as a pass makes no swaps\n• each pass checks one element fewer than the pass before.\n\nThen write a main program that inputs the six names, calls the procedure and outputs the names in order, one per line.',
      inputs: 'Zara\nOmar\nBilal\nHina\nAli\nSara',
      code: 'DECLARE Names : ARRAY[1:6] OF STRING\n\nPROCEDURE SortNames()\n\nENDPROCEDURE\n\nDECLARE Count : INTEGER\n',
      tests: [
        { name: 'Normal data', inputs: ['Zara', 'Omar', 'Bilal', 'Hina', 'Ali', 'Sara'], expect: ['ali', 'bilal', 'hina', 'omar', 'sara', 'zara'] },
        { name: 'Already in order', inputs: ['Ali', 'Bilal', 'Hina', 'Omar', 'Sara', 'Zara'], expect: ['ali', 'bilal', 'hina', 'omar', 'sara', 'zara'] },
        { name: 'Repeated names and names that start the same', inputs: ['Dan', 'Dana', 'Dan', 'Ann', 'Anna', 'Ann'], expect: ['ann', 'ann', 'anna', 'dan', 'dan', 'dana'] }
      ],
      model: 'DECLARE Names : ARRAY[1:6] OF STRING\n\nPROCEDURE SortNames()\n    DECLARE Index : INTEGER\n    DECLARE Boundary : INTEGER\n    DECLARE Temp : STRING\n    DECLARE NoSwaps : BOOLEAN\n    Boundary ← 5\n    REPEAT\n        NoSwaps ← TRUE\n        FOR Index ← 1 TO Boundary\n            IF Names[Index] > Names[Index + 1] THEN\n                Temp ← Names[Index]\n                Names[Index] ← Names[Index + 1]\n                Names[Index + 1] ← Temp\n                NoSwaps ← FALSE\n            ENDIF\n        NEXT Index\n        Boundary ← Boundary - 1\n    UNTIL NoSwaps = TRUE OR Boundary = 0\nENDPROCEDURE\n\nDECLARE Count : INTEGER\n\nFOR Count ← 1 TO 6\n    INPUT Names[Count]\nNEXT Count\nCALL SortNames()\nFOR Count ← 1 TO 6\n    OUTPUT Names[Count]\nNEXT Count',
      tip: 'After each pass the largest remaining value is in its final place, so the next pass can stop one element earlier. The flag lets the procedure stop early when the data is already in order.'
    },
    {
      id: 'fmtname', lv: 'a', title: 'Formatting a name with LEFT, RIGHT and MID', tag: 'AS Level 9618 · Paper 2 style', marks: 7,
      q: 'A string holds a first name, one space, then a family name, for example "Sara Ahmed".\nWrite pseudocode for a function FormatName() that:\n• takes the string as a parameter\n• returns the family name in upper case, then a comma and a space, then the first letter of the first name and a full stop. For example, "Sara Ahmed" returns "AHMED, S."\n• returns "ERROR" if the string has no space, or if there is nothing before or nothing after the space.\n\nThen write a main program that inputs a name and outputs the value returned.',
      inputs: 'Sara Ahmed',
      code: '// Define the function first, then write the main program\nFUNCTION FormatName(FullName : STRING) RETURNS STRING\n\nENDFUNCTION\n\nDECLARE Name : STRING\n',
      tests: [
        { name: 'Normal data', inputs: ['Sara Ahmed'], expect: ['ahmed, s.'] },
        { name: 'Boundary: the shortest valid name', inputs: ['A Li'], expect: ['li, a.'] },
        { name: 'Erroneous: no space in the string', inputs: ['Madonna'], expect: ['error'] }
      ],
      model: 'FUNCTION FormatName(FullName : STRING) RETURNS STRING\n    DECLARE Index : INTEGER\n    DECLARE SpaceAt : INTEGER\n    DECLARE Family : STRING\n    DECLARE Result : STRING\n    SpaceAt ← 0\n    FOR Index ← 1 TO LENGTH(FullName)\n        IF MID(FullName, Index, 1) = " " AND SpaceAt = 0 THEN\n            SpaceAt ← Index\n        ENDIF\n    NEXT Index\n    IF SpaceAt <= 1 OR SpaceAt = LENGTH(FullName) THEN\n        Result ← "ERROR"\n    ELSE\n        Family ← RIGHT(FullName, LENGTH(FullName) - SpaceAt)\n        Result ← TO_UPPER(Family) & ", " & LEFT(FullName, 1) & "."\n    ENDIF\n    RETURN Result\nENDFUNCTION\n\nDECLARE Name : STRING\n\nINPUT Name\nOUTPUT FormatName(Name)',
      tip: 'RIGHT(Text, n) needs the number of characters to keep, not a start position: here that is LENGTH(FullName) - SpaceAt. Work it out on paper with a short example before you write the line.'
    },
    {
      id: 'palin', lv: 'a', title: 'A palindrome function', tag: 'AS Level 9618 · Paper 2 style', marks: 7,
      q: 'A palindrome is a word that reads the same forwards and backwards, for example "Level".\nWrite pseudocode for a function IsPalindrome() that:\n• takes a string as a parameter\n• returns TRUE if the string is a palindrome and FALSE if it is not, ignoring the difference between upper and lower case.\n\nThen write a main program that inputs a word and outputs the Boolean value returned.',
      inputs: 'Level',
      code: '// Define the function first, then write the main program\nFUNCTION IsPalindrome(Text : STRING) RETURNS BOOLEAN\n\nENDFUNCTION\n\nDECLARE Word : STRING\n',
      tests: [
        { name: 'Even number of letters, mixed case', inputs: ['Noon'], expect: ['true'] },
        { name: 'Boundary: one character', inputs: ['x'], expect: ['true'] },
        { name: 'Not a palindrome', inputs: ['Racecars'], expect: ['false'] }
      ],
      model: 'FUNCTION IsPalindrome(Text : STRING) RETURNS BOOLEAN\n    DECLARE Front : INTEGER\n    DECLARE Back : INTEGER\n    DECLARE Same : BOOLEAN\n    Text ← TO_LOWER(Text)\n    Front ← 1\n    Back ← LENGTH(Text)\n    Same ← TRUE\n    WHILE Front < Back AND Same = TRUE\n        IF MID(Text, Front, 1) <> MID(Text, Back, 1) THEN\n            Same ← FALSE\n        ENDIF\n        Front ← Front + 1\n        Back ← Back - 1\n    ENDWHILE\n    RETURN Same\nENDFUNCTION\n\nDECLARE Word : STRING\n\nINPUT Word\nOUTPUT IsPalindrome(Word)',
      tip: 'Compare the first character with the last, the second with the last but one, and so on. You only need to go as far as the middle, and the loop can stop as soon as one pair is different.'
    },
    {
      id: 'words', lv: 'a', title: 'Counting the words in a sentence', tag: 'AS Level 9618 · Paper 2 style', marks: 7,
      q: 'Write pseudocode for a function CountWords() that takes a sentence as a parameter and returns the number of words in it. Words are separated by one or more spaces, and there may be spaces at the start or at the end of the sentence.\n\nThen write a main program that inputs a sentence and outputs the value returned.',
      inputs: 'The quick brown fox',
      code: '// Define the function first, then write the main program\nFUNCTION CountWords(Sentence : STRING) RETURNS INTEGER\n\nENDFUNCTION\n\nDECLARE Line : STRING\n',
      tests: [
        { name: 'Normal data: four words', inputs: ['The quick brown fox'], expect: ['4'] },
        { name: 'Boundary: one word', inputs: ['Hello'], expect: ['1'] },
        { name: 'Extra spaces at the start, in the middle and at the end', inputs: ['  two   words '], expect: ['2'] }
      ],
      model: 'FUNCTION CountWords(Sentence : STRING) RETURNS INTEGER\n    DECLARE Count : INTEGER\n    DECLARE Index : INTEGER\n    DECLARE InWord : BOOLEAN\n    Count ← 0\n    InWord ← FALSE\n    FOR Index ← 1 TO LENGTH(Sentence)\n        IF MID(Sentence, Index, 1) = " " THEN\n            InWord ← FALSE\n        ELSE\n            IF InWord = FALSE THEN\n                Count ← Count + 1\n            ENDIF\n            InWord ← TRUE\n        ENDIF\n    NEXT Index\n    RETURN Count\nENDFUNCTION\n\nDECLARE Line : STRING\n\nINPUT Line\nOUTPUT CountWords(Line)',
      tip: 'Counting the spaces and adding 1 fails when two spaces come together. Count the places where a word starts instead: a character that is not a space, straight after a space or at the very start.'
    },
    {
      id: 'code', lv: 'a', title: 'Validating a product code', tag: 'AS Level 9618 · Paper 2 style', marks: 8,
      q: 'A valid product code has exactly six characters: two upper-case letters followed by four digits, for example "KP0042".\nWrite pseudocode for a function ValidCode() that takes a string as a parameter and returns TRUE if it is a valid product code, or FALSE if it is not.\n\nThen write a main program that inputs three codes and outputs the Boolean value returned for each one, in order.',
      inputs: 'KP0042\nKP042\nkp0042',
      code: '// Define the function first, then write the main program\nFUNCTION ValidCode(Code : STRING) RETURNS BOOLEAN\n\nENDFUNCTION\n\nDECLARE ThisCode : STRING\nDECLARE Count : INTEGER\n',
      tests: [
        { name: 'Normal and boundary characters: three valid codes', inputs: ['KP0042', 'AZ0909', 'ZA9990'], expect: ['true', 'true', 'true'] },
        { name: 'Erroneous: too short and too long', inputs: ['KP042', 'MN5678', 'KP00421'], expect: ['false', 'true', 'false'] },
        { name: 'Erroneous: a lower-case letter, a digit for a letter, a letter for a digit', inputs: ['Kp0042', 'K90042', 'ZZ99B9'], expect: ['false', 'false', 'false'] }
      ],
      model: 'FUNCTION ValidCode(Code : STRING) RETURNS BOOLEAN\n    DECLARE Valid : BOOLEAN\n    DECLARE Index : INTEGER\n    DECLARE ThisChar : CHAR\n    Valid ← TRUE\n    IF LENGTH(Code) <> 6 THEN\n        Valid ← FALSE\n    ELSE\n        FOR Index ← 1 TO 6\n            ThisChar ← MID(Code, Index, 1)\n            IF Index <= 2 THEN\n                IF ThisChar < \'A\' OR ThisChar > \'Z\' THEN\n                    Valid ← FALSE\n                ENDIF\n            ELSE\n                IF ThisChar < \'0\' OR ThisChar > \'9\' THEN\n                    Valid ← FALSE\n                ENDIF\n            ENDIF\n        NEXT Index\n    ENDIF\n    RETURN Valid\nENDFUNCTION\n\nDECLARE ThisCode : STRING\nDECLARE Count : INTEGER\n\nFOR Count ← 1 TO 3\n    INPUT ThisCode\n    OUTPUT ValidCode(ThisCode)\nNEXT Count',
      tip: 'Do the length check first. If the string is too short, MID() asks for a character that is not there and the program stops with a run-time error. This is a format check; name it if the question asks for the type of validation.'
    },
    {
      id: 'bin2den', lv: 'a', title: 'Binary string to denary', tag: 'AS Level 9618 · Paper 2 style', marks: 7,
      q: 'Write pseudocode for a function BinToDen() that:\n• takes a string of binary digits as a parameter, for example "1011"\n• returns the denary value of the binary number as an INTEGER\n• returns -1 if the string is empty, or if it contains any character other than 0 or 1.\n\nThen write a main program that inputs a string and outputs the value returned.',
      inputs: '1011',
      code: '// Define the function first, then write the main program\nFUNCTION BinToDen(Bits : STRING) RETURNS INTEGER\n\nENDFUNCTION\n\nDECLARE Pattern : STRING\n',
      tests: [
        { name: 'Normal data: 1011', inputs: ['1011'], expect: ['11'] },
        { name: 'Boundary: eight bits, all ones', inputs: ['11111111'], expect: ['255'] },
        { name: 'Erroneous: a character that is not a binary digit', inputs: ['10201'], expect: ['-1'] }
      ],
      model: 'FUNCTION BinToDen(Bits : STRING) RETURNS INTEGER\n    DECLARE Total : INTEGER\n    DECLARE Index : INTEGER\n    DECLARE Digit : CHAR\n    Total ← 0\n    IF LENGTH(Bits) = 0 THEN\n        Total ← -1\n    ENDIF\n    Index ← 1\n    WHILE Index <= LENGTH(Bits) AND Total <> -1\n        Digit ← MID(Bits, Index, 1)\n        IF Digit = \'1\' THEN\n            Total ← Total * 2 + 1\n        ELSE\n            IF Digit = \'0\' THEN\n                Total ← Total * 2\n            ELSE\n                Total ← -1\n            ENDIF\n        ENDIF\n        Index ← Index + 1\n    ENDWHILE\n    RETURN Total\nENDFUNCTION\n\nDECLARE Pattern : STRING\n\nINPUT Pattern\nOUTPUT BinToDen(Pattern)',
      tip: 'Work from left to right: multiply the running total by 2, then add the new bit. This avoids working out powers of 2. Declare the input as a STRING so that leading zeros are kept.'
    },
    {
      id: 'cipher', lv: 'a', title: 'A Caesar cipher with ASC and CHR', tag: 'AS Level 9618 · Paper 2 style', marks: 8,
      q: 'A Caesar cipher replaces each letter with the letter a fixed number of places further on in the alphabet, going back to A after Z.\nWrite pseudocode for a function Encrypt() that:\n• takes a message and a shift (from 1 to 25) as parameters\n• returns the message with every upper-case letter shifted\n• leaves every other character unchanged.\nFor example, Encrypt("HELLO", 3) returns "KHOOR".\n\nThen write a main program that inputs a message, then a shift, and outputs the value returned.',
      inputs: 'HELLO\n3',
      code: '// Define the function first, then write the main program\nFUNCTION Encrypt(Plain : STRING, Shift : INTEGER) RETURNS STRING\n\nENDFUNCTION\n\nDECLARE Message : STRING\nDECLARE Key : INTEGER\n',
      tests: [
        { name: 'Normal data', inputs: ['HELLO', '3'], expect: ['khoor'] },
        { name: 'Boundary: letters that wrap round from Z to A', inputs: ['XYZ', '4'], expect: ['bcd'] },
        { name: 'Characters that are not letters stay the same', inputs: ['A-Z 9', '1'], expect: ['b-a 9'] }
      ],
      model: 'FUNCTION Encrypt(Plain : STRING, Shift : INTEGER) RETURNS STRING\n    DECLARE Cipher : STRING\n    DECLARE Index : INTEGER\n    DECLARE Code : INTEGER\n    DECLARE ThisChar : CHAR\n    Cipher ← ""\n    FOR Index ← 1 TO LENGTH(Plain)\n        ThisChar ← MID(Plain, Index, 1)\n        IF ThisChar >= \'A\' AND ThisChar <= \'Z\' THEN\n            Code ← ASC(ThisChar) + Shift\n            IF Code > ASC(\'Z\') THEN\n                Code ← Code - 26\n            ENDIF\n            ThisChar ← CHR(Code)\n        ENDIF\n        Cipher ← Cipher & ThisChar\n    NEXT Index\n    RETURN Cipher\nENDFUNCTION\n\nDECLARE Message : STRING\nDECLARE Key : INTEGER\n\nINPUT Message\nINPUT Key\nOUTPUT Encrypt(Message, Key)',
      tip: 'ASC() gives the character code and CHR() turns a code back into a character. After adding the shift, test whether the code has gone past ASC(\'Z\') and subtract 26 if it has.'
    },
    {
      id: 'rain2d', lv: 'a', title: 'The wettest station (2D array)', tag: 'AS Level 9618 · Paper 2 style', marks: 8,
      q: 'A global 2D array Rain[1:3, 1:4] of type INTEGER stores the rainfall at three weather stations for each of four months. The first index is the station.\nWrite pseudocode for a function StationTotal() that takes a station number as a parameter and returns the total rainfall for that station.\n\nThen write a main program that:\n• inputs the twelve values, station by station\n• uses the function to find the station with the highest total\n• outputs the number of that station, then its total. If two stations share the highest total, output the first of them.',
      inputs: '12\n30\n8\n10\n20\n20\n20\n20\n5\n0\n40\n14',
      code: 'DECLARE Rain : ARRAY[1:3, 1:4] OF INTEGER\n\nFUNCTION StationTotal(Station : INTEGER) RETURNS INTEGER\n\nENDFUNCTION\n\nDECLARE Row : INTEGER\nDECLARE Column : INTEGER\nDECLARE Best : INTEGER\nDECLARE BestTotal : INTEGER\n',
      tests: [
        { name: 'Normal data: station 2 is the wettest', inputs: ['12', '30', '8', '10', '20', '20', '20', '20', '5', '0', '40', '14'], expect: ['2', '80'] },
        { name: 'Two stations share the highest total', inputs: ['10', '10', '10', '10', '10', '10', '10', '10', '1', '1', '1', '1'], expect: ['1', '40'] },
        { name: 'Boundary: the last station, with zero values', inputs: ['0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '1'], expect: ['3', '1'] }
      ],
      model: 'DECLARE Rain : ARRAY[1:3, 1:4] OF INTEGER\n\nFUNCTION StationTotal(Station : INTEGER) RETURNS INTEGER\n    DECLARE Month : INTEGER\n    DECLARE Total : INTEGER\n    Total ← 0\n    FOR Month ← 1 TO 4\n        Total ← Total + Rain[Station, Month]\n    NEXT Month\n    RETURN Total\nENDFUNCTION\n\nDECLARE Row : INTEGER\nDECLARE Column : INTEGER\nDECLARE Best : INTEGER\nDECLARE BestTotal : INTEGER\n\nFOR Row ← 1 TO 3\n    FOR Column ← 1 TO 4\n        INPUT Rain[Row, Column]\n    NEXT Column\nNEXT Row\n\nBest ← 1\nBestTotal ← StationTotal(1)\nFOR Row ← 2 TO 3\n    IF StationTotal(Row) > BestTotal THEN\n        Best ← Row\n        BestTotal ← StationTotal(Row)\n    ENDIF\nNEXT Row\nOUTPUT "Wettest station: ", Best\nOUTPUT "Total rainfall: ", BestTotal',
      tip: 'Start with station 1 as the best so far, then compare the others with it. Using > and not >= keeps the first station when two totals are equal.'
    },
    {
      id: 'stepwise', lv: 'a', title: 'Stepwise refinement: test statistics', tag: 'AS Level 9618 · Paper 2 style', marks: 9,
      q: 'A program analyses five test marks. The problem has been broken down into three modules that share a global array Marks[1:5] of type INTEGER:\n• GetMarks(): a procedure that inputs the five marks into the array. A mark must be from 0 to 100; any other value is rejected and input again.\n• Mean(): a function that returns the mean of the five marks as a REAL.\n• Spread(): a function that returns the range of the marks: the highest mark minus the lowest mark.\n\nWrite pseudocode for the three modules. Then write a main program that calls GetMarks(), then outputs the mean, then the range.',
      inputs: '40\n60\n80\n55\n65',
      code: 'DECLARE Marks : ARRAY[1:5] OF INTEGER\n\nPROCEDURE GetMarks()\n\nENDPROCEDURE\n\nFUNCTION Mean() RETURNS REAL\n\nENDFUNCTION\n\nFUNCTION Spread() RETURNS INTEGER\n\nENDFUNCTION\n\n// Main program\n',
      tests: [
        { name: 'Normal data', inputs: ['40', '60', '80', '55', '65'], expect: ['60', '40'] },
        { name: 'Boundary marks 0 and 100', inputs: ['0', '100', '100', '0', '50'], expect: ['50', '100'] },
        { name: 'Erroneous marks 101 and -1 are input again', inputs: ['70', '101', '-1', '70', '70', '70', '70'], expect: ['70', '0'] }
      ],
      model: 'DECLARE Marks : ARRAY[1:5] OF INTEGER\n\nPROCEDURE GetMarks()\n    DECLARE Index : INTEGER\n    FOR Index ← 1 TO 5\n        REPEAT\n            INPUT Marks[Index]\n        UNTIL Marks[Index] >= 0 AND Marks[Index] <= 100\n    NEXT Index\nENDPROCEDURE\n\nFUNCTION Mean() RETURNS REAL\n    DECLARE Index : INTEGER\n    DECLARE Total : INTEGER\n    Total ← 0\n    FOR Index ← 1 TO 5\n        Total ← Total + Marks[Index]\n    NEXT Index\n    RETURN Total / 5\nENDFUNCTION\n\nFUNCTION Spread() RETURNS INTEGER\n    DECLARE Index : INTEGER\n    DECLARE Highest : INTEGER\n    DECLARE Lowest : INTEGER\n    Highest ← Marks[1]\n    Lowest ← Marks[1]\n    FOR Index ← 2 TO 5\n        IF Marks[Index] > Highest THEN\n            Highest ← Marks[Index]\n        ENDIF\n        IF Marks[Index] < Lowest THEN\n            Lowest ← Marks[Index]\n        ENDIF\n    NEXT Index\n    RETURN Highest - Lowest\nENDFUNCTION\n\n// Main program\nCALL GetMarks()\nOUTPUT "Mean: ", Mean()\nOUTPUT "Range: ", Spread()',
      tip: 'Give each module one job and a clear interface. The main program is then only a few lines long, and each module can be tested on its own before the modules are put together.'
    },
    {
      id: 'recur', lv: 'a', title: 'A recursive function: highest common factor', tag: 'A Level 9618 · Recursion', marks: 6,
      q: 'The highest common factor (HCF) of two non-negative integers can be defined recursively:\n• HCF(a, b) = a, when b = 0\n• HCF(a, b) = HCF(b, a MOD b), when b > 0\nWrite pseudocode for a recursive function HCF() that uses this definition.\n\nThen write a main program that inputs two integers and outputs the value returned by the function.',
      inputs: '48\n18',
      code: '// Define the recursive function first, then write the main program\nFUNCTION HCF(A : INTEGER, B : INTEGER) RETURNS INTEGER\n\nENDFUNCTION\n\nDECLARE First : INTEGER\nDECLARE Second : INTEGER\n',
      tests: [
        { name: 'Normal data: 48 and 18', inputs: ['48', '18'], expect: ['6'] },
        { name: 'Boundary: the base case straight away', inputs: ['7', '0'], expect: ['7'] },
        { name: 'No common factor except 1', inputs: ['17', '5'], expect: ['1'] }
      ],
      model: 'FUNCTION HCF(A : INTEGER, B : INTEGER) RETURNS INTEGER\n    DECLARE Result : INTEGER\n    IF B = 0 THEN\n        Result ← A\n    ELSE\n        Result ← HCF(B, A MOD B)\n    ENDIF\n    RETURN Result\nENDFUNCTION\n\nDECLARE First : INTEGER\nDECLARE Second : INTEGER\n\nINPUT First\nINPUT Second\nOUTPUT HCF(First, Second)',
      tip: 'A recursive function needs a base case that returns without calling itself, and a general case that calls itself with values that move towards the base case. State both when a question asks you to explain recursion.'
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
