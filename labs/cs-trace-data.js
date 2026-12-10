/* Algorithms for the Trace table drills lab (labs/cs-trace.js). Written by EduVerse in the style of Cambridge papers; not taken from a real paper.
   lv is 'o' (IGCSE / O Level style pseudocode) or 'a' (9618 style). Each drill has:
     code    the algorithm the student sees, one string per line (line 1 is the first string)
     pre     optional set-up lines that run first but are not shown: they fill the arrays that the question "gives" to the student
     inputs  the values read by INPUT, in order
     ask / answer  an exam-style follow-up question and a mark-scheme style answer
     tip     one examiner-style tip, shown after the table has been checked
   Rules the lab relies on when it turns the engine's trace into rows (keep to them when adding a drill):
     - no PROCEDURE or FUNCTION definitions
     - every pass of a WHILE or REPEAT loop must run at least one assignment, INPUT or OUTPUT that is not inside an IF
     - when one loop is inside another, the outer loop must store something before the inner loop starts (a FOR loop always does)
     - avoid results with long decimal parts */
(function (root) {
  root.EVLab = root.EVLab || {};
  root.EVLab.CS_TRACES = [
    /* ------------------------------ IGCSE / O Level ------------------------------ */
    {
      id: 'o-repeat', lv: 'o', title: 'Validation with REPEAT ... UNTIL', topic: 'Validation',
      code: [
        'Attempts ← 0',
        'REPEAT',
        '    INPUT Mark',
        '    Attempts ← Attempts + 1',
        'UNTIL Mark >= 0 AND Mark <= 100',
        'OUTPUT Mark, " accepted after ", Attempts, " tries"'
      ],
      inputs: ['120', '-5', '100'],
      ask: 'State the type of validation check this algorithm carries out, and explain why a REPEAT loop suits it.',
      answer: 'It is a range check: the mark must be from 0 to 100 inclusive. A REPEAT loop suits it because the mark must be input at least once before it can be tested, and the condition is tested at the end of each pass.',
      tip: 'A REPEAT loop tests its condition after the pass, so the body always runs at least once. 100 is accepted because the condition uses <= and not <.'
    },
    {
      id: 'o-rogue', lv: 'o', title: 'Totalling with a rogue value', topic: 'Totalling',
      code: [
        'Total ← 0',
        'Count ← 0',
        'INPUT Number',
        'WHILE Number <> -1 DO',
        '    Total ← Total + Number',
        '    Count ← Count + 1',
        '    INPUT Number',
        'ENDWHILE',
        'OUTPUT Total / Count'
      ],
      inputs: ['6', '9', '3', '-1'],
      ask: 'State the purpose of this algorithm.',
      answer: 'It totals and counts the numbers that are input until the rogue value -1 is entered, then outputs their average (mean). The rogue value itself is not added to the total or counted.',
      tip: 'The WHILE condition is tested before each pass. The pass that inputs -1 is the last one, so -1 is never added to Total.'
    },
    {
      id: 'o-count', lv: 'o', title: 'Counting passes and fails', topic: 'Counting',
      code: [
        'Passes ← 0',
        'Fails ← 0',
        'FOR Student ← 1 TO 5',
        '    INPUT Mark',
        '    IF Mark >= 50',
        '      THEN',
        '        Passes ← Passes + 1',
        '      ELSE',
        '        Fails ← Fails + 1',
        '    ENDIF',
        'NEXT Student',
        'OUTPUT Passes, " passed, ", Fails, " failed"'
      ],
      inputs: ['62', '50', '49', '85', '30'],
      ask: 'Give one item of boundary test data for the pass mark, and the result you expect.',
      answer: '50 is boundary data and should be counted as a pass (49 is the boundary on the other side and should be counted as a fail).',
      tip: 'Only one of the two counters changes in each pass. Leave the other box blank, or copy its value down: do not add 1 to both.'
    },
    {
      id: 'o-largest', lv: 'o', title: 'Finding the largest value', topic: 'Maximum',
      code: [
        'INPUT Largest',
        'Position ← 1',
        'FOR Index ← 2 TO 5',
        '    INPUT Value',
        '    IF Value > Largest',
        '      THEN',
        '        Largest ← Value',
        '        Position ← Index',
        '    ENDIF',
        'NEXT Index',
        'OUTPUT Largest, " at position ", Position'
      ],
      inputs: ['14', '22', '9', '22', '31'],
      ask: 'The value 22 is input twice. Explain why Position is not changed the second time.',
      answer: 'The condition is Value > Largest. When the second 22 is input, 22 > 22 is false, so the statements inside the IF are not carried out. The algorithm keeps the position of the first time the largest value appears.',
      tip: 'When the IF condition is false nothing inside it changes. Do not write a new value for Largest or Position in that pass.'
    },
    {
      id: 'o-digits', lv: 'o', title: 'Digit sum with DIV and MOD', topic: 'DIV and MOD',
      code: [
        'INPUT Number',
        'Sum ← 0',
        'WHILE Number > 0 DO',
        '    Digit ← MOD(Number, 10)',
        '    Sum ← Sum + Digit',
        '    Number ← DIV(Number, 10)',
        'ENDWHILE',
        'OUTPUT Sum'
      ],
      inputs: ['4725'],
      ask: 'State the purpose of this algorithm.',
      answer: 'It adds up the digits of the whole number that is input and outputs the digit sum (for 4725 the output is 18).',
      tip: 'MOD(Number, 10) gives the remainder, which is the last digit. DIV(Number, 10) gives the whole-number part of the division, which removes the last digit.'
    },
    {
      id: 'o-letters', lv: 'o', title: 'Counting a letter in a string', topic: 'String handling',
      code: [
        'INPUT Word',
        'Count ← 0',
        'FOR Index ← 1 TO LENGTH(Word)',
        '    Letter ← UCASE(SUBSTRING(Word, Index, 1))',
        '    IF Letter = "A"',
        '      THEN',
        '        Count ← Count + 1',
        '    ENDIF',
        'NEXT Index',
        'OUTPUT Count'
      ],
      inputs: ['Banana'],
      ask: 'Explain why UCASE is used in line 4.',
      answer: 'UCASE changes each letter to upper case before it is compared with "A", so that both "a" and "A" in the word are counted.',
      tip: 'SUBSTRING(Word, Index, 1) takes one character, and the first character is at position 1. LENGTH("Banana") is 6, so the loop makes six passes.'
    },
    {
      id: 'o-search', lv: 'o', title: 'Linear search with a flag', topic: 'Linear search',
      pre: [
        'DECLARE Stock : ARRAY[1:6] OF INTEGER',
        'Stock[1] ← 27', 'Stock[2] ← 14', 'Stock[3] ← 35', 'Stock[4] ← 9', 'Stock[5] ← 41', 'Stock[6] ← 18'
      ],
      code: [
        'INPUT Target',
        'Found ← FALSE',
        'Index ← 1',
        'WHILE Found = FALSE AND Index <= 6 DO',
        '    IF Stock[Index] = Target',
        '      THEN',
        '        Found ← TRUE',
        '      ELSE',
        '        Index ← Index + 1',
        '    ENDIF',
        'ENDWHILE',
        'IF Found',
        '  THEN',
        '    OUTPUT "Found at position ", Index',
        '  ELSE',
        '    OUTPUT "Not found"',
        'ENDIF'
      ],
      inputs: ['9'],
      ask: 'State the value of Index when the loop ends if the target is not in the array, and explain why.',
      answer: 'Index is 7. It is increased by 1 each time an element does not match, so after the sixth element it becomes 7. The condition Index <= 6 is then false and the loop ends with Found still FALSE.',
      tip: 'In each pass only one thing changes: either Found becomes TRUE or Index goes up by 1, never both.'
    },
    {
      id: 'o-grid', lv: 'o', title: 'Nested FOR loops', topic: 'Nested loops',
      code: [
        'FOR Row ← 1 TO 2',
        '    FOR Column ← 1 TO 3',
        '        Product ← Row * Column',
        '        OUTPUT Product',
        '    NEXT Column',
        'NEXT Row'
      ],
      inputs: [],
      ask: 'State how many times line 3 is carried out, and show how you worked it out.',
      answer: '6 times. The inner loop runs 3 times for each of the 2 passes of the outer loop: 2 x 3 = 6.',
      tip: 'The inner loop runs all of its passes before the outer loop moves on. Column goes back to 1 each time Row changes.'
    },
    {
      id: 'o-votes', lv: 'o', title: 'Counting votes with CASE', topic: 'CASE',
      code: [
        'CountA ← 0',
        'CountB ← 0',
        'Spoilt ← 0',
        'FOR Voter ← 1 TO 6',
        '    INPUT Vote',
        '    CASE OF Vote',
        '        "A" : CountA ← CountA + 1',
        '        "B" : CountB ← CountB + 1',
        '        OTHERWISE Spoilt ← Spoilt + 1',
        '    ENDCASE',
        'NEXT Voter',
        'IF CountA > CountB',
        '  THEN',
        '    OUTPUT "A wins"',
        '  ELSE',
        '    OUTPUT "A does not win"',
        'ENDIF'
      ],
      inputs: ['A', 'B', 'B', 'X', 'A', 'A'],
      ask: 'State the purpose of the OTHERWISE line in this algorithm.',
      answer: 'It deals with any vote that is not "A" or "B": the vote is counted as spoilt, so it is not added to either candidate.',
      tip: 'A CASE statement carries out one branch only. In each pass exactly one of the three counters goes up by 1.'
    },
    {
      id: 'o-sequence', lv: 'o', title: 'A number sequence', topic: 'Sequences',
      code: [
        'First ← 1',
        'Second ← 1',
        'FOR Term ← 3 TO 7',
        '    NewTerm ← First + Second',
        '    First ← Second',
        '    Second ← NewTerm',
        'NEXT Term',
        'OUTPUT Second'
      ],
      inputs: [],
      ask: 'State the purpose of this algorithm.',
      answer: 'It works out a sequence in which each term is the sum of the two terms before it (1, 1, 2, 3, 5, 8, 13 ...), and outputs the 7th term, which is 13.',
      tip: 'Carry out the three lines inside the loop in order. Line 5 uses the old value of Second, before line 6 changes it.'
    },

    /* ------------------------------ AS and A Level (9618) ------------------------------ */
    {
      id: 'a-rogue', lv: 'a', title: 'Totalling with a rogue value', topic: 'Totalling',
      code: [
        'Total ← 0',
        'Count ← 0',
        'INPUT Value',
        'WHILE Value <> 0',
        '    IF Value > 0 THEN',
        '        Total ← Total + Value',
        '        Count ← Count + 1',
        '    ENDIF',
        '    INPUT Value',
        'ENDWHILE',
        'OUTPUT Total / Count'
      ],
      inputs: ['8', '-3', '12', '4', '0'],
      ask: 'Give one set of input data that makes this algorithm fail, and explain why it fails.',
      answer: 'Any data with no positive value before the 0, for example 0 on its own, or -3 then 0. Count is still 0 when the loop ends, so line 11 divides by zero and causes a run-time error.',
      tip: 'Negative values are input but skipped by the IF: nothing is added and Count does not change in that pass. Only the rogue value 0 ends the loop.'
    },
    {
      id: 'a-min', lv: 'a', title: 'Index of the smallest value in an array', topic: 'Minimum',
      pre: [
        'DECLARE Temps : ARRAY[1:6] OF INTEGER',
        'Temps[1] ← 18', 'Temps[2] ← 15', 'Temps[3] ← 21', 'Temps[4] ← 15', 'Temps[5] ← 9', 'Temps[6] ← 12'
      ],
      code: [
        'MinIndex ← 1',
        'FOR Index ← 2 TO 6',
        '    IF Temps[Index] < Temps[MinIndex] THEN',
        '        MinIndex ← Index',
        '    ENDIF',
        'NEXT Index',
        'OUTPUT Temps[MinIndex], " at index ", MinIndex'
      ],
      inputs: [],
      ask: 'The value 15 is stored twice in the array. State which index the algorithm would output if 15 were the smallest value, and justify your answer.',
      answer: 'Index 2, the first of them. Line 3 uses <, so a later value that is equal to the current smallest value does not change MinIndex.',
      tip: 'The algorithm stores the index of the smallest value, not the value. Look up Temps[MinIndex] again each time you compare.'
    },
    {
      id: 'a-search', lv: 'a', title: 'Linear search with a flag', topic: 'Linear search',
      pre: [
        'DECLARE Names : ARRAY[1:5] OF STRING',
        'Names[1] ← "Ali"', 'Names[2] ← "Sara"', 'Names[3] ← "Bilal"', 'Names[4] ← "Hina"', 'Names[5] ← "Omar"'
      ],
      code: [
        'INPUT Target',
        'Found ← FALSE',
        'Index ← 0',
        'REPEAT',
        '    Index ← Index + 1',
        '    IF Names[Index] = Target THEN',
        '        Found ← TRUE',
        '    ENDIF',
        'UNTIL Found = TRUE OR Index = 5',
        'IF Found = TRUE THEN',
        '    OUTPUT "Found at index ", Index',
        'ELSE',
        '    OUTPUT "Not found"',
        'ENDIF'
      ],
      inputs: ['Zain'],
      ask: 'Explain why the condition in line 9 needs both parts.',
      answer: 'Found = TRUE stops the loop as soon as the name is found, so no more elements are checked. Index = 5 stops the loop after the last element when the name is not in the array; without it the loop would try to read Names[6], which is outside the bounds of the array.',
      tip: 'This is an unsuccessful search, so the flag never changes. The loop ends only because Index reaches the upper bound of the array.'
    },
    {
      id: 'a-check', lv: 'a', title: 'A check digit with DIV and MOD', topic: 'DIV and MOD',
      code: [
        'INPUT Number',
        'Total ← 0',
        'Weight ← 2',
        'WHILE Number > 0',
        '    Digit ← Number MOD 10',
        '    Total ← Total + Digit * Weight',
        '    Weight ← Weight + 1',
        '    Number ← Number DIV 10',
        'ENDWHILE',
        'CheckDigit ← Total MOD 11',
        'OUTPUT CheckDigit'
      ],
      inputs: ['4173'],
      ask: 'State what Number MOD 10 and Number DIV 10 each do to the value 4173.',
      answer: '4173 MOD 10 gives 3, the remainder after dividing by 10, which is the right-hand digit. 4173 DIV 10 gives 417, the whole-number part of the division, which removes the right-hand digit.',
      tip: 'Line 6 uses the old value of Weight; line 7 changes it afterwards. Multiply before you add: Digit * Weight is worked out first.'
    },
    {
      id: 'a-binary', lv: 'a', title: 'Denary to binary string', topic: 'DIV and MOD',
      code: [
        'INPUT Number',
        'Binary ← ""',
        'WHILE Number > 0',
        '    Bit ← Number MOD 2',
        '    Binary ← NUM_TO_STR(Bit) & Binary',
        '    Number ← Number DIV 2',
        'ENDWHILE',
        'OUTPUT Binary'
      ],
      inputs: ['13'],
      ask: 'Explain why line 5 joins the new bit to the front of the string and not to the end.',
      answer: 'Repeated division by 2 produces the bits in reverse order: the first remainder is the least significant bit. Joining each new bit to the front puts the most significant bit on the left, so the string reads as the correct binary number.',
      tip: 'Binary is a string, so & joins characters; it does not add. Write the string exactly, including any leading 0.'
    },
    {
      id: 'a-rotate', lv: 'a', title: 'Rotating a string with LEFT and RIGHT', topic: 'String handling',
      code: [
        'INPUT Text',
        'FOR Count ← 1 TO 3',
        '    Text ← RIGHT(Text, LENGTH(Text) - 1) & LEFT(Text, 1)',
        '    OUTPUT Text',
        'NEXT Count'
      ],
      inputs: ['CODE'],
      ask: 'State how many passes of the loop would be needed to return Text to its original value, and justify your answer.',
      answer: '4 passes. Each pass moves the first character to the end. The string has 4 characters, so after 4 passes every character is back in its starting position.',
      tip: 'RIGHT(Text, LENGTH(Text) - 1) is everything except the first character. LEFT(Text, 1) is the first character on its own.'
    },
    {
      id: 'a-reverse', lv: 'a', title: 'Building a string with MID', topic: 'String handling',
      code: [
        'INPUT Word',
        'Result ← ""',
        'FOR Index ← LENGTH(Word) TO 1 STEP -1',
        '    Result ← Result & MID(Word, Index, 1)',
        'NEXT Index',
        'OUTPUT Result'
      ],
      inputs: ['TRACE'],
      ask: 'State the purpose of this algorithm.',
      answer: 'It builds a new string that holds the characters of the input string in reverse order, and outputs it.',
      tip: 'STEP -1 makes the loop count down, so the first character taken is the last one in the word. MID(Word, Index, 1) takes one character at position Index.'
    },
    {
      id: 'a-triangle', lv: 'a', title: 'Nested loops', topic: 'Nested loops',
      code: [
        'FOR Row ← 1 TO 3',
        '    Total ← 0',
        '    FOR Column ← 1 TO Row',
        '        Total ← Total + Column',
        '    NEXT Column',
        '    OUTPUT Total',
        'NEXT Row'
      ],
      inputs: [],
      ask: 'State how many times line 4 is carried out, and show how you worked it out.',
      answer: '6 times. The inner loop runs Row times for each pass of the outer loop: 1 + 2 + 3 = 6.',
      tip: 'The end value of the inner loop is Row, so the inner loop gets one pass longer each time. Total is set back to 0 at the start of every outer pass.'
    },
    {
      id: 'a-columns', lv: 'a', title: 'Column totals in a 2D array', topic: '2D arrays',
      pre: [
        'DECLARE Sales : ARRAY[1:2, 1:3] OF INTEGER',
        'Sales[1, 1] ← 4', 'Sales[1, 2] ← 7', 'Sales[1, 3] ← 2',
        'Sales[2, 1] ← 5', 'Sales[2, 2] ← 1', 'Sales[2, 3] ← 9'
      ],
      code: [
        'Highest ← 0',
        'FOR Column ← 1 TO 3',
        '    ColTotal ← 0',
        '    FOR Row ← 1 TO 2',
        '        ColTotal ← ColTotal + Sales[Row, Column]',
        '    NEXT Row',
        '    IF ColTotal > Highest THEN',
        '        Highest ← ColTotal',
        '    ENDIF',
        'NEXT Column',
        'OUTPUT Highest'
      ],
      inputs: [],
      ask: 'State the purpose of this algorithm.',
      answer: 'It adds up each column of the 2D array in turn and outputs the highest column total.',
      tip: 'In Sales[Row, Column] the first index is the row. The outer loop here goes across the columns, so the inner loop goes down one column at a time.'
    },
    {
      id: 'a-bubble', lv: 'a', title: 'One pass of a bubble sort', topic: 'Bubble sort',
      pre: [
        'DECLARE Data : ARRAY[1:5] OF INTEGER',
        'Data[1] ← 34', 'Data[2] ← 12', 'Data[3] ← 45', 'Data[4] ← 9', 'Data[5] ← 27'
      ],
      code: [
        'Swapped ← FALSE',
        'FOR Index ← 1 TO 4',
        '    IF Data[Index] > Data[Index + 1] THEN',
        '        Temp ← Data[Index]',
        '        Data[Index] ← Data[Index + 1]',
        '        Data[Index + 1] ← Temp',
        '        Swapped ← TRUE',
        '    ENDIF',
        'NEXT Index',
        'OUTPUT Swapped'
      ],
      inputs: [],
      ask: 'State what is certain about the array after this one pass, and explain how the value of Swapped is used in a complete bubble sort.',
      answer: 'The largest value (45) is certain to be in its final position, the last element. In a complete bubble sort the pass is repeated until Swapped is still FALSE at the end of a pass: no swaps means the array is in order, so the sort can stop.',
      tip: 'A swap needs three steps and a temporary variable. Always compare the values that are in the array now, not the values it started with.'
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
