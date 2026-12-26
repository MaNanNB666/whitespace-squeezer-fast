// Whitespace squeezer for make.fun (Node 22, standard library only).
// The grader gives one test as the only file in /input and expects the
// answer in /output with the same id. A blank is a space or a tab and
// nothing else; a line ends at LF and nowhere else. Every run of blanks
// between other characters becomes one space, blanks at a line's ends are
// removed, and every other byte (UTF-8 text, BOM, Unicode spaces) is
// copied exactly. One pass over the bytes, no regular expressions, so a
// run of 200,000 blanks costs the same per byte as any other text.
// The output buffer is input-sized; `written` marks the live prefix.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const name = readdirSync('/input')[0];
const input = readFileSync('/input/' + name);
const output = Buffer.alloc(input.length);
let written = 0;
let pendingSpace = false;
let lineStart = true;

for (let i = 0; i < input.length; i++) {
  const byte = input[i];
  if (byte === 10) {
    pendingSpace = false;
    output[written++] = 10;
    lineStart = true;
  } else if (byte === 32 || byte === 9) {
    if (!lineStart) pendingSpace = true;
  } else {
    if (pendingSpace) {
      output[written++] = 32;
      pendingSpace = false;
    }
    output[written++] = byte;
    lineStart = false;
  }
}

writeFileSync('/output/' + name.replace(/\.in$/, '.out'), output.subarray(0, written));
