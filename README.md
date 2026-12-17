# For the Love of Zeus

A 10-question game show about Zeus the party poodle. Hosted by Zeus himself. Mom (Sakura) is the contestant and changes outfits every four questions (FAMU gear, then business suit, then a black satin gown with shades), with Zeus’s little sister Zazu on stage. The dogs wear shades for questions 9, 10 and Bonus 1. Zeus starts out brown and turns grayer after every question (15 questions plus 2 bonus rounds) until he's a full silver fox at the finale. Works on phones, and on a TV with the keyboard (A–D or 1–4 to answer, Enter for the next question).

- `index.html`: the page
- `game.js`: the questions, answers and scoring. Edit the `QUESTIONS` list to change them.
- `art.js`: the cartoon drawings of Zeus and Sakura, in SVG code
- `game.css`: layout and animation

Extras: sound effects (made in the browser; 🔊 button to mute), an optional 15- or 20-second countdown timer, a drumroll before the final score, a red-carpet finale with Zeus crowned, a "Share my score" button, and a high-score leaderboard.

The leaderboard stores names and scores in Supabase (`zeus_show_scores` table, Atlas project). Visitors can only read and add scores. It works once the site is on a real web address.

Halftime show: after question 8, a slideshow of real photos of Zeus (in `photos/`, captions in the `HALFTIME` list in `game.js`) plays while Mom changes outfits, set to an original sing-along song, "The Zeus Is Loose" (lyrics and melody in the `SONG` list in `game.js`, made in the browser with no audio files). Videos can be added to the photo list too. Preview it directly at `/#halftime`.

Tribute ending: after the results, "One last thing…" plays a farewell. Zeus turns young again and trots into a Miami sunset, then his face glows in the sky above the sun, followed by an "In Loving Memory" card and a memory wall. Edit the card text in the `TRIBUTE` section of `game.js` (add his dates in `dates`). Memories are stored in Supabase (`zeus_memories` table); visitors can only read and add them.

Static site: deploy on Vercel with no build step.
