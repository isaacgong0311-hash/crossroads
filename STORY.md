# Crossroads — Our Story

## Inspiration

Every big decision in my life has come with the same helpless feeling: *I won't know if this
was right until it's too late to change it.* Which classes to take. Whether to leave home for
school. Which dream is worth the risk and which is just a fantasy. Adults always say "if I knew
then what I know now" — but that knowledge arrives *after* the choice, when it can't help you
anymore.

I wanted to flip that. What if you could borrow hindsight *before* the fork in the road? What
if, instead of one piece of AI advice, you could actually sit down and talk to the people you
might become — and let them tell you, honestly, what their path cost and what it gave?

That's Crossroads.

## What it does

You tell Crossroads where you stand: your age, the decision weighing on you, and what you love.
It imagines **three distinct versions of you ten years from now**, each branching from a
different choice you could make today. One bold, one cautious, one unexpected — each a real
person with a name, a life, and regrets.

Then you talk to them. By text or by voice, each future self answers in first person, drawing on
the life that choice gave them, honest about the trade-offs, and asking you questions back. When
you're done, all three write you a single closing letter — and three small things you could
actually do this week.

## How we built it

Crossroads is a Next.js 14 app with three AI endpoints powered by Groq's Llama 3.3 70B:
one generates the three futures as structured JSON, one streams a future self's reply in
character, and one synthesizes the closing letter. Each future self is given its own system
prompt built from its backstory, so it can only speak from *its* path. Voice input and spoken
replies use the browser's Web Speech API. The whole experience is private — nothing is stored
on a server; your session lives only in your own browser.

The hardest design problem was emotional honesty: early versions made every future sound like
a motivational poster. We rewrote the prompts so the futures include a genuine cautionary path —
shown with empathy, never cruelty — and so every self admits what their choice cost them. That's
what makes talking to them feel real.

## Challenges we ran into

- Making three futures that are *genuinely* different instead of three flavors of "successful."
- Keeping each character anchored to its own life without leaking the other two.
- Building a safety guardrail so the AI never role-plays through a moment of real distress.

## What we learned

That the point was never to predict the future — it's to help someone feel the weight of their
own choice clearly enough to make it on purpose.

## What's next

Saving past crossroads to revisit, sharing a future self's letter with a friend or mentor, and
generating a portrait for each self so meeting them feels even more vivid.
