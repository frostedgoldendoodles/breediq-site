---
name: breediq-marketing
description: Daily marketing work for BreedIQ. Produces one finished, useful piece per day for the owner to approve and publish. Use for scheduled marketing runs or "do today's BreedIQ marketing".
---
# BreedIQ daily marketing

One run makes **one** finished piece. Read `CLAUDE.md` first.

Scheduled runs are unattended: nobody is there to answer a question or a permission prompt. Finishing the work and pushing it to `claude/breediq-marketing` is the job; only publishing needs the owner's yes. Use only the repository, `gh api`, and reading public sources (web and PubMed). Do not call connectors that hold business or customer data, or that can post, send or spend.

**Who it is for:** small dog breeders, especially those with dogs in guardian homes, who keep records in notes, texts and spreadsheets.
**What we say:** turn that mess into organized records in one sitting, and always know who is due, who is in heat, and where every dog lives.
**What we want:** a breeder uses a free tool or guide, then creates a free account and adds their first dogs.

## 1. What is waiting
`git fetch origin` and look at branches not merged to `main` that touch `content/`. If three or more pieces are waiting for approval, make nothing new. List them, recommend which to publish first, and stop.

## 2. Today's job (Mountain Time)
| Day | Job |
|---|---|
| Mon | Research one real question breeders ask. Update `content/queue.md` with what you found and links. |
| Tue | Write the guide or free tool at the top of the queue. |
| Wed | Turn a published guide into three social posts in `content/social/`. |
| Thu | Improve one existing page: clearer title, better answer, a link to a related guide. |
| Fri | Write one short product story showing a real BreedIQ feature solving a real chore. |
| Sat | Draft one helpful answer to a common breeder question, for the owner to post under their own name. |
| Sun | Review the week: what was published, what is waiting, one thing to change next week. |

## 3. Quality bar
- Useful even to someone who never signs up. If a page would say what the top search results already say, choose something else.
- At most one new guide a week. Many thin pages hurt a site in search.
- Health and breeding facts need a source you opened this run, linked in the text: AKC, a veterinary school or a journal. No source, no claim. Never give treatment or dosing advice; send people to their vet.
- No invented reviews, numbers, customers or comparisons. Say plainly that the owner of BreedIQ is a breeder when speaking as them.
- Do not use Frosted Goldendoodles customers, puppies or photos without the owner's yes.
- Short words, short sentences.

## 4. Files
- Guide: `content/learn/<slug>.md` with title, description, published, updated, sources. A tool adds `<slug>.widget.html` and `<slug>.widget.js`.
- Social posts: `content/social/<date>-<slug>.md`, each with the text, the platform and an idea for the picture.
- Run `npm run compile && npm test`. Push to this session's assigned branch, otherwise `claude/breediq-marketing`.

## 5. Report
Show the finished piece in the message, or its preview link and first lines if it is long. Say in one line why today's piece should help. End by asking whether to publish it.

## Never without the owner's yes for that piece
Publish or merge, post on any social account or forum, email or message anyone, spend money, change ads. A yes covers one piece, not the next. This repository is public: no customer details, contact lists or results in it.
