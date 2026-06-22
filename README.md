# Crossroads — Meet who you could become

> Built for the **Youth Code x AI** Hackathon (2026) · Track: AI for Social Good / Career Planning

**Crossroads** turns a decision you're afraid of into a conversation. You tell it where you
stand today and what you're torn about. It imagines **three different versions of you, ten
years from now** — each one shaped by a different choice you could make right now — and lets
you *talk to each one*. They stay in character, speak from the life that choice gave them, and
end by helping you see today more clearly.

It's not a fortune teller. It's a mirror for reflection — a way to feel the weight and the
possibility of a choice *before* you make it.

---

## Why it matters

Every teenager faces forks in the road — what to study, whether to leave home, which dream to
chase — usually with no way to feel what's on the other side. Adults get to say "if I knew then
what I know now." Crossroads gives that hindsight *back to the person who still has the choice*,
by letting them sit across from their own possible futures.

---

## How it works

1. **Your crossroad** — share your name, age, the decision you're facing, and what you care about.
2. **Three futures** — the AI generates three distinct future selves (e.g. *The Creator*,
   *The Innovator*, *The Caretaker*), each with the pivotal choice that led there and the life
   they now live.
3. **The conversation** — talk to any of them by text or voice. They answer in first person,
   honest about the trade-offs, and ask you questions back.
4. **The letter** — a closing "letter from all of you" synthesizes their wisdom into three small,
   concrete things you could actually do this week.

---

## What makes it original

- **A new interaction, not a chatbot wrapper.** Instead of one assistant, you meet *three
  divergent versions of yourself* and converse with each as a distinct character.
- **Each future owns a color.** Amber, teal, and rose thread through every screen so each self
  has its own identity.
- **Voice in and out.** Speak to your future self and hear it reply (Web Speech API).
- **Emotionally honest prompting.** Futures include an aspirational path, a cautionary path
  (shown with empathy, never cruelty), and an unexpected one — each with real trade-offs.

---

## Tech stack

- **Framework:** Next.js 14 (App Router) + TypeScript
- **Styling:** Tailwind CSS (custom "twilight" design system)
- **AI:** Groq API — `llama-3.3-70b-versatile` (fast streaming + JSON mode)
- **Voice:** Web Speech API (recognition + speech synthesis)
- **State:** React Context + `sessionStorage` (no account, nothing stored server-side)

---

## Running locally

```bash
npm install

# add your key (free at https://console.groq.com/keys)
echo "GROQ_API_KEY=your-key-here" > .env.local

npm run dev   # http://localhost:3000
```

---

## Project structure

```
src/
├── app/
│   ├── page.tsx              # Landing + onboarding form
│   ├── selves/page.tsx       # The three future selves
│   ├── talk/[id]/page.tsx    # Conversation with one self (voice + text)
│   ├── reflection/page.tsx   # Closing letter + action steps
│   └── api/
│       ├── personas/route.ts # Generate the three futures (JSON)
│       ├── chat/route.ts     # Stream a future self's reply
│       └── reflection/route.ts
├── components/               # PersonaCard, chat UI, buttons, voice
├── hooks/                    # useChat, useSpeechRecognition, useTextToSpeech
└── lib/                      # llm client, prompts, store, constants
```

---

## Safety

Every AI prompt includes a guardrail: if a user expresses thoughts of self-harm or being in
danger, the AI steps out of character and points them toward someone they trust and the 988
crisis line, rather than role-playing through a crisis.

---

## A note on building

Crossroads reuses the streaming-chat, voice, and accessibility foundation from an earlier
project of mine and rebuilds it into an entirely new idea, interface, and experience.
