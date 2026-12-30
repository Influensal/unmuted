# Batch links: a change for the agent

The homepage shows one line that fits the founder's batch when the link carries it.

Add `batch` to every link the agent sends to the homepage:

| Founder's batch | Link |
|---|---|
| Winter 2027 | `https://www.unmutedstudio.com/?batch=w27` |
| Fall 2026 | `https://www.unmutedstudio.com/?batch=f26` |
| Summer 2026 | `https://www.unmutedstudio.com/?batch=s26` |
| Spring 2026 | `https://www.unmutedstudio.com/?batch=x26` |

- The values are the agent's own `SHORT_BATCH` names in `src/pipeline/founder.ts`. Upper or lower case both work.
- No batch, or one not listed: send the plain link. The page then shows a line that fits anyone.
- Only the W27 line mentions Demo Day, and it stops by itself after March 24, 2027.
- Homepage links only. Plan pages and `/pilot` do not read it.
- Do not switch this on until the new homepage is live. Before that the extra text does nothing.
