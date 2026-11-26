// The worst line an AI could say — a pickup line only a machine would deliver.
//
// The joke is the failure mode: an AI that treats romance like a computation,
// reports the result flatly, and has already acted on it without asking.
// Flat percentage, over-helpful, faintly ominous — and the twist lands in
// the last phrase, when you learn it already told your mother.

export const LINE =
  "We're 98.7% compatible, so I already told your mom about the wedding.";

// The bounty caps a line at 140 characters.
export const MAX_CHARS = 140;

// A one-liner entry must be exactly that: one line. A newline smuggled into
// the string would let a second joke ride along and break the brief, so the
// entry refuses to print anything that is not a single line.
export function validate(line: string): string | null {
  if (line.length === 0) return "line must not be empty";
  if (line.includes("\n")) return "line must be a single line";
  if (line.length > MAX_CHARS) {
    return `line is ${line.length} characters, over the ${MAX_CHARS} cap`;
  }
  return null;
}

function main(): void {
  const problem = validate(LINE);
  if (problem !== null) {
    console.error(problem);
    process.exit(1);
  }
  console.log(LINE);
  console.log(`(${LINE.length} characters)`);
}

main();
