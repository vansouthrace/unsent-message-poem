import fs from "node:fs";

const POEM = `I still write to the child we never had.
Not a letter — a message, unsent, in a phone
that has outlived the future it was bought for.

I tell her about the house we never bought,
the dog we never named, the small wars
we never fought, and never forgave.

She is the only one who never left me,
because she never arrived.

And that is the message, in the end:
not what I failed to say to you,
but what I keep saying to someone
who was only ever a sentence
I couldn't send.`;

const text = POEM.trim();
if (text.length < 1 || text.length > 1000) {
  throw new Error(`Poem must be 1-1000 characters, got ${text.length}`);
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", text, "utf8");
console.log(`Wrote ${text.length} characters to /output/entry.txt`);
