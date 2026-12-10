(function () {
"use strict";
var L = window.EVLab;
L.add({
  id: 'cs-binary',
  title: 'Binary, hexadecimal and two’s complement',
  papers: { a: '9618 Paper 1: Theory Fundamentals' },
  aim: 'Use an 8-bit register and randomised drills to master binary, hexadecimal, two’s complement, BCD, ASCII and binary floating point.',
  theory: 'An 8-bit unsigned register represents 0 to 255; two’s complement represents −128 to 127. In the floating-point activity, an 8-bit two’s-complement mantissa has its binary point after the leftmost bit and a 4-bit two’s-complement exponent, so value = mantissa × 2^exponent.',
  apparatus: ['interactive 8-bit register', 'randomised conversion and arithmetic drills', 'BCD and ASCII reference activities', '8-bit mantissa and 4-bit exponent floating-point converter'],
  method: ['Flip register switches and observe unsigned, signed, hexadecimal, BCD and ASCII values.', 'Choose a drill, type your answer and check the worked explanation.', 'Use the floating-point panel to decode, normalise and convert denary values.', 'Compare the reconstructed value with the original to see rounding error.'],
  safety: ['Check the place value of every bit before converting.', 'Keep signed and unsigned interpretations distinct.', 'For floating point, state the mantissa length, exponent length and binary-point position before calculating.'],
  mount: function (host, ctx) {
    ctx.level = 'a';
    var alive = true, register = 0, attempts = 0, correct = 0, current = null;
    var drillType = 'den2bin';

    host.innerHTML = '<style>' +
      '.csb-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}.csb-bit{min-height:62px;font:600 16px "JetBrains Mono",monospace}.csb-bit small{display:block;font:10px Inter,sans-serif;margin-top:5px}.csb-bit.on{background:#f0b429;color:#111;border-color:#f0b429}.csb-values{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.csb-value{padding:10px;background:#0d1117;border:1px solid rgba(255,255,255,.12);border-radius:8px}.csb-value small{display:block;color:#8b939c}.csb-value b{font:600 18px "JetBrains Mono",monospace;color:#2fe0cd;word-break:break-word}.csb-answer{width:100%;box-sizing:border-box;min-height:44px;background:#0d1117;color:#eceee8;border:1px solid rgba(255,255,255,.2);border-radius:7px;padding:10px;font:14px "JetBrains Mono",monospace}.csb-q{padding:12px;border-left:3px solid #f0b429;background:rgba(240,180,41,.07);white-space:pre-wrap;line-height:1.5}.csb-feedback{white-space:pre-wrap;line-height:1.5}.csb-float{display:grid;gap:10px}.csb-actions{display:flex;gap:8px;flex-wrap:wrap}.csb-score{font-weight:600;color:#5ee39a}@media(min-width:700px){.csb-grid{grid-template-columns:repeat(8,minmax(0,1fr))}.csb-values{grid-template-columns:repeat(3,minmax(0,1fr))}}' +
      '</style><div class="lbBench"><div class="lbCol">' +
      '<div class="lbBox"><h3><span>8-bit register</span><span class="pill gold">click every switch</span></h3><div class="csb-grid" id="csbBits"></div><p class="small muted">Place values: 128, 64, 32, 16, 8, 4, 2, 1. The leftmost bit is the sign bit in two’s complement.</p><div class="csb-values">' +
      '<div class="csb-value"><small>Unsigned denary</small><b id="csbUnsigned"></b></div><div class="csb-value"><small>Hexadecimal</small><b id="csbHex"></b></div><div class="csb-value"><small>Two’s-complement signed</small><b id="csbSigned"></b></div><div class="csb-value"><small>BCD interpretation</small><b id="csbBCD"></b></div><div class="csb-value"><small>ASCII interpretation</small><b id="csbASCII"></b></div><div class="csb-value"><small>Binary point after bit 7</small><b id="csbMantissa"></b></div></div></div>' +
      '<div class="lbBox"><h3><span>Floating point: 8-bit mantissa + 4-bit exponent</span></h3><div class="csb-float"><p class="small muted" style="margin:0">The mantissa is two’s complement with the binary point after its leftmost bit. Normalised non-zero mantissas begin 01 (positive) or 10 (negative).</p><label>Mantissa / 8 bits<input class="csb-answer" id="csbFM" value="01010000" maxlength="8"></label><label>Exponent / 4 bits<input class="csb-answer" id="csbFE" value="0010" maxlength="4"></label><div class="csb-actions"><button class="btn sm gold" id="csbDecode" type="button">Decode and normalise</button></div><label>Denary value to convert<input class="csb-answer" id="csbDenary" value="5.25"></label><div class="csb-actions"><button class="btn sm" id="csbConvert" type="button">Convert to floating point</button></div><div class="csb-feedback" id="csbFloatOut"></div></div></div>' +
      '</div><div class="lbCol">' +
      '<div class="lbBox"><h3><span>Randomised drills</span><span class="csb-score" id="csbScore">0 / 0</span></h3><label class="lbCtl"><span>Drill</span><select id="csbType">' +
      '<option value="den2bin">Denary → 8-bit binary</option><option value="bin2den">8-bit binary → denary</option><option value="bin2hex">Binary → hexadecimal</option><option value="hex2den">Hexadecimal → denary</option><option value="addition">8-bit addition and overflow</option><option value="shift">Logical shifts</option><option value="twos">Two’s complement</option><option value="bcd">Binary-coded decimal</option><option value="ascii">ASCII codes</option><option value="subtract">Subtraction by two’s complement</option></select></label><div class="csb-q" id="csbQuestion"></div><p><input class="csb-answer" id="csbAnswer" autocomplete="off"></p><div class="csb-actions"><button class="btn sm gold" id="csbCheck" type="button">Check answer</button><button class="btn sm" id="csbNext" type="button">New question</button></div><p class="small muted" id="csbFormat"></p><div class="csb-feedback" id="csbFeedback"></div></div>' +
      '<div class="lbBox"><h3><span>Progress and reset</span></h3><p id="csbSummary">Your score and explanations appear as you work. Nothing is marked until you press Check answer.</p><button class="btn sm" id="csbReset" type="button">Start again</button></div>' +
      '</div></div>';

    function q(id) { return host.querySelector('#' + id); }
    function bits(v, n) { var s = (v < 0 ? 0 : v).toString(2); while (s.length < n) s = '0' + s; return s.slice(-n); }
    function signed8(v) { return v >= 128 ? v - 256 : v; }
    function signed4(v) { return v >= 8 ? v - 16 : v; }
    function hex(v, n) { var s = v.toString(16).toUpperCase(); while (s.length < n) s = '0' + s; return s; }
    function randomInt(lo, hi) { return lo + Math.floor(Math.random() * (hi - lo + 1)); }
    function clean(s) { return String(s == null ? '' : s).replace(/\s/g, '').toUpperCase(); }
    function validBinary(s, n) { return new RegExp('^[01]{' + n + '}$').test(clean(s)); }

    function renderRegister() {
      var unsigned = register, signed = signed8(register), hi = register >> 4, lo = register & 15;
      q('csbUnsigned').textContent = unsigned;
      q('csbHex').textContent = '0x' + hex(register, 2);
      q('csbSigned').textContent = signed;
      q('csbBCD').textContent = hi <= 9 && lo <= 9 ? String(hi * 10 + lo) + ' (valid packed BCD)' : 'Invalid BCD: a nibble exceeds 9';
      q('csbASCII').textContent = register >= 32 && register <= 126 ? "'" + String.fromCharCode(register) + "' (printable)" : register === 10 ? 'Line feed (control)' : 'Non-printing control code';
      q('csbMantissa').textContent = (signed / 128).toFixed(5);
      var buttons = host.querySelectorAll('[data-bit]'), i;
      for (i = 0; i < buttons.length; i++) {
        var bit = parseInt(buttons[i].getAttribute('data-bit'), 10), on = !!(register & (1 << bit));
        buttons[i].classList.toggle('on', on); buttons[i].setAttribute('aria-pressed', on ? 'true' : 'false');
      }
    }

    function makeRegister() {
      var html = '', i;
      for (i = 7; i >= 0; i--) html += '<button class="btn sm csb-bit" type="button" data-bit="' + i + '" aria-pressed="false">0<small>' + Math.pow(2, i) + '</small></button>';
      q('csbBits').innerHTML = html;
    }

    function newQuestion() {
      var a, b, n, result, text, answer, explanation, format = 'Type your answer, then press Check answer.';
      if (drillType === 'den2bin') {
        n = randomInt(0, 255); answer = bits(n, 8);
        text = 'Convert denary ' + n + ' to 8-bit binary.'; explanation = answer + ' = ' + n + '. Check by adding the place values of every 1 bit.';
      } else if (drillType === 'bin2den') {
        n = randomInt(0, 255); answer = String(n); text = 'Convert ' + bits(n, 8) + ' to unsigned denary.'; explanation = 'Add the place values with 1 bits. The total is ' + n + '.';
      } else if (drillType === 'bin2hex') {
        n = randomInt(0, 255); answer = hex(n, 2); text = 'Convert ' + bits(n, 8) + ' to two hexadecimal digits.'; explanation = bits(n, 4) + ' = ' + hex(n >> 4, 1) + ' and ' + bits(n & 15, 4) + ' = ' + hex(n & 15, 1) + ', giving ' + answer + '.';
        format = 'Use two hexadecimal digits, for example 0A or F4.';
      } else if (drillType === 'hex2den') {
        n = randomInt(0, 255); answer = String(n); text = 'Convert hexadecimal ' + hex(n, 2) + ' to denary.'; explanation = hex(n >> 4, 1) + ' × 16 + ' + hex(n & 15, 1) + ' = ' + (n >> 4) + ' × 16 + ' + (n & 15) + ' = ' + n + '.';
      } else if (drillType === 'addition') {
        a = randomInt(0, 255); b = randomInt(0, 255); n = a + b; result = n & 255;
        var carry = n > 255 ? 1 : 0, sa = signed8(a), sb = signed8(b), sr = signed8(result);
        var overflow = (sa >= 0 && sb >= 0 && sr < 0) || (sa < 0 && sb < 0 && sr >= 0) ? 1 : 0;
        answer = bits(result, 8) + ',' + carry + ',' + overflow;
        text = 'Add ' + bits(a, 8) + ' and ' + bits(b, 8) + '.\nGive the 8-bit result, carry out, and signed overflow (0 or 1).';
        explanation = 'Denary sum = ' + n + '; stored 8-bit result = ' + bits(result, 8) + ', carry = ' + carry + '. Signed overflow = ' + overflow + ': overflow occurs when two same-sign operands produce a result with the opposite sign.';
        format = 'Answer format: 8bits,carry,overflow — for example 10101010,1,0';
      } else if (drillType === 'shift') {
        n = randomInt(1, 255); a = randomInt(1, 3);
        if (Math.random() < .5) { result = (n << a) & 255; answer = bits(result, 8); text = 'Shift ' + bits(n, 8) + ' logically left by ' + a + ' bit' + (a === 1 ? '' : 's') + '.'; explanation = 'Move every bit left by ' + a + ', discard bits beyond bit 7 and insert zeros on the right: ' + answer + '.'; }
        else { result = n >> a; answer = bits(result, 8); text = 'Shift ' + bits(n, 8) + ' logically right by ' + a + ' bit' + (a === 1 ? '' : 's') + '.'; explanation = 'Move every bit right by ' + a + ', discard bits beyond bit 0 and insert zeros on the left: ' + answer + '.'; }
      } else if (drillType === 'twos') {
        if (Math.random() < .5) { n = -randomInt(1, 128); answer = bits(256 + n, 8); text = 'Represent signed denary ' + n + ' in 8-bit two’s complement.'; explanation = 'Write ' + (-n) + ' in binary, invert every bit and add 1. The result is ' + answer + '. Alternatively, 256 + (' + n + ') = ' + (256 + n) + '.'; }
        else { n = randomInt(128, 255); answer = String(signed8(n)); text = 'Interpret ' + bits(n, 8) + ' as an 8-bit two’s-complement signed value.'; explanation = 'The sign bit is 1, so subtract 256: ' + n + ' − 256 = ' + signed8(n) + '.'; }
      } else if (drillType === 'bcd') {
        if (Math.random() < .65) { n = randomInt(0, 99); answer = bits(Math.floor(n / 10), 4) + ' ' + bits(n % 10, 4); text = 'Encode denary ' + n + ' as packed BCD using two 4-bit nibbles.'; explanation = 'Encode each denary digit separately: ' + Math.floor(n / 10) + ' = ' + bits(Math.floor(n / 10), 4) + ' and ' + (n % 10) + ' = ' + bits(n % 10, 4) + '.'; format = 'You may include a space between the two nibbles.'; }
        else { a = randomInt(10, 15); b = randomInt(0, 9); n = (a << 4) | b; answer = 'INVALID'; text = 'Is ' + bits(n, 8) + ' valid packed BCD? Answer VALID or INVALID.'; explanation = 'INVALID: the upper nibble ' + bits(a, 4) + ' has value ' + a + ', but a BCD digit must be between 0 and 9.'; }
      } else if (drillType === 'ascii') {
        var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        var ch = chars.charAt(randomInt(0, chars.length - 1)), code = ch.charCodeAt(0);
        if (Math.random() < .5) { answer = String(code); text = 'What is the denary ASCII code for the character ' + ch + '?'; explanation = 'The ASCII code for ' + ch + ' is ' + code + ', which is ' + hex(code, 2) + ' in hexadecimal.'; }
        else { answer = ch; text = 'Which character has denary ASCII code ' + code + '?'; explanation = 'ASCII code ' + code + ' represents ' + ch + '. ASCII codes are case-sensitive.'; }
      } else {
        b = randomInt(1, 200); a = randomInt(b, 255); result = a - b;
        answer = bits(result, 8); text = 'Subtract using 8-bit two’s complement:\n' + bits(a, 8) + ' − ' + bits(b, 8) + ' (' + a + ' − ' + b + ').\nGive the 8-bit result.';
        explanation = 'Invert ' + bits(b, 8) + ' and add 1 to form −' + b + '. Add it to ' + bits(a, 8) + ' and discard the carry out. The result is ' + answer + ' = ' + result + '.';
      }
      current = { answer: clean(answer), explanation: explanation };
      q('csbQuestion').textContent = text; q('csbFormat').textContent = format; q('csbFeedback').textContent = ''; q('csbAnswer').value = '';
    }

    function checkAnswer() {
      if (!current) return;
      attempts++;
      var given = clean(q('csbAnswer').value), ok = given === current.answer;
      if (ok) correct++;
      q('csbFeedback').textContent = (ok ? 'Correct.\n\n' : 'Not correct.\nCorrect answer: ' + current.answer + '\n\n') + current.explanation;
      q('csbFeedback').style.color = ok ? '#5ee39a' : '#ff8f8f';
      q('csbScore').textContent = correct + ' / ' + attempts;
      q('csbSummary').textContent = attempts ? 'You answered ' + correct + ' of ' + attempts + ' correctly (' + (correct / attempts * 100).toFixed(0) + '%). Review the working before starting a new question.' : 'No answers checked yet.';
    }

    function floatInputs() {
      var m = clean(q('csbFM').value), e = clean(q('csbFE').value);
      if (!validBinary(m, 8) || !validBinary(e, 4)) return null;
      return { m: parseInt(m, 2), e: parseInt(e, 2) };
    }
    function floatText(m, e) {
      var sm = signed8(m), se = signed4(e), value = sm / 128 * Math.pow(2, se);
      return 'Mantissa ' + bits(m, 8) + ' = ' + sm + '/128 = ' + (sm / 128).toFixed(6) + '.\nExponent ' + bits(e, 4) + ' = ' + se + '.\nValue = ' + (sm / 128) + ' × 2^' + se + ' = ' + value.toPrecision(7) + '.';
    }
    function decodeAndNormalise() {
      var f = floatInputs();
      if (!f) { q('csbFloatOut').textContent = 'Enter exactly 8 binary digits for the mantissa and 4 for the exponent.'; return; }
      var text = floatText(f.m, f.e), m = f.m, e = f.e;
      if (m === 0) text += '\n\nZero is a special case; it has no normalised 01 or 10 mantissa.';
      else {
        var shifts = 0;
        while (((m >> 7) & 1) === ((m >> 6) & 1) && shifts < 8 && signed4(e) > -8) { m = (m << 1) & 255; e = (e - 1) & 15; shifts++; }
        var normal = ((m >> 7) & 1) !== ((m >> 6) & 1);
        text += '\n\nNormalisation shifts left ' + shifts + ' time' + (shifts === 1 ? '' : 's') + ' and subtracts ' + shifts + ' from the exponent.\nNormalised form: ' + bits(m, 8) + ' with exponent ' + bits(e, 4) + '.\n' + (normal ? 'The top two mantissa bits differ, so it is normalised.' : 'It cannot be normalised further in this format.');
        if (normal) { q('csbFM').value = bits(m, 8); q('csbFE').value = bits(e, 4); }
      }
      q('csbFloatOut').textContent = text;
    }
    function convertDenary() {
      var x = parseFloat(q('csbDenary').value);
      if (!isFinite(x)) { q('csbFloatOut').textContent = 'Type a finite denary number.'; return; }
      if (x === 0) { q('csbFM').value = '00000000'; q('csbFE').value = '0000'; q('csbFloatOut').textContent = 'Zero: mantissa 00000000, exponent 0000.'; return; }
      var exponent = Math.floor(Math.log(Math.abs(x)) / Math.LN2) + 1;
      var raw = Math.round(x / Math.pow(2, exponent) * 128);
      if (raw === 128) { raw = 64; exponent++; }
      if (exponent < -8 || exponent > 7) { q('csbFloatOut').textContent = 'This value is outside the exponent range −8 to 7, so it cannot be represented in this format.'; return; }
      var m = raw < 0 ? 256 + raw : raw, e = exponent < 0 ? 16 + exponent : exponent;
      var reconstructed = raw / 128 * Math.pow(2, exponent), error = reconstructed - x;
      q('csbFM').value = bits(m, 8); q('csbFE').value = bits(e, 4);
      q('csbFloatOut').textContent = 'Normalised mantissa before rounding = ' + (x / Math.pow(2, exponent)).toPrecision(8) + '.\nRounded stored mantissa = ' + bits(m, 8) + ' (' + raw + '/128); exponent = ' + bits(e, 4) + ' (' + exponent + ').\n\n' + floatText(m, e) + '\n\nReconstructed value = ' + reconstructed.toPrecision(8) + '.\nRounding error = ' + error.toExponential(3) + (x ? '; relative error = ' + (Math.abs(error / x) * 100).toFixed(4) + '%.' : '.');
    }

    function click(event) {
      var bit = event.target.closest('[data-bit]');
      if (bit) {
        var n = parseInt(bit.getAttribute('data-bit'), 10); register ^= 1 << n;
        bit.firstChild.nodeValue = register & (1 << n) ? '1' : '0'; renderRegister();
      }
    }
    q('csbType').addEventListener('change', function () { drillType = this.value; newQuestion(); });
    q('csbCheck').addEventListener('click', checkAnswer);
    q('csbNext').addEventListener('click', newQuestion);
    q('csbAnswer').addEventListener('keydown', function (event) { if (event.key === 'Enter') checkAnswer(); });
    q('csbDecode').addEventListener('click', decodeAndNormalise);
    q('csbConvert').addEventListener('click', convertDenary);
    q('csbReset').addEventListener('click', function () {
      register = 0; attempts = 0; correct = 0; drillType = 'den2bin'; q('csbType').value = drillType;
      q('csbScore').textContent = '0 / 0'; q('csbSummary').textContent = 'Your score and explanations appear as you work. Nothing is marked until you press Check answer.';
      q('csbFM').value = '01010000'; q('csbFE').value = '0010'; q('csbDenary').value = '5.25'; q('csbFloatOut').textContent = '';
      makeRegister(); renderRegister(); newQuestion();
    });
    host.addEventListener('click', click);
    makeRegister(); renderRegister(); newQuestion();
    return function () { alive = false; host.removeEventListener('click', click); host.innerHTML = ''; };
  }
});
})();
