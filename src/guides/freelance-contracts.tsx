import { Tool, type Guide } from './parts';

export const guide: Guide = {
  slug: 'freelance-contract-checklist',
  title: 'What to put in a freelance contract',
  short: 'Nine points to agree before any work starts.',
  description: 'The nine points every freelance contract should cover, from scope and deposits to ownership and ending early, explained in plain language with examples.',
  published: '2026-12-31',
  tools: ['contract', 'quote', 'invoice'],
  Body: () => (
    <>
      <p>A contract is not a sign that you distrust a client. It is a way for two people to find out they had different things in mind while it is still cheap to fix. Most freelance arguments are about a few predictable things, so a page or two that settles them is enough for most small jobs.</p>
      <p>This guide gives general information and not legal advice. The law differs from country to country, so ask a lawyer about large, risky or unusual work.</p>
      <h2>1. Who is agreeing</h2>
      <p>Write the full legal names of both sides. If the client is a company, name the company and not only the person you have been talking to. Check that the person signing is allowed to do so.</p>
      <h2>2. What you will deliver</h2>
      <p>This is the most important part. Describe the result so that a stranger could check whether it was done.</p>
      <ul>
        <li>Too loose: “A modern website.”</li>
        <li>Better: “A website of five pages (Home, About, Services, Gallery, Contact) with a contact form, working on phones and computers.”</li>
      </ul>
      <p>Then list what is not included. If you do not provide photos, hosting or translation, say so. One sentence here can save a week of awkward messages.</p>
      <h2>3. When it is due, and what you need from them</h2>
      <p>Give a delivery date, and say what it depends on. If the client sends the text three weeks late, your date should move by three weeks. Without that line, their delay becomes your missed deadline.</p>
      <h2>4. The price, and when it is paid</h2>
      <p>State the total, the currency and whether tax is extra. Then set out the stages. Half before you start and half on delivery is common for small jobs. For longer ones, link payments to stages so that you are never far out of pocket.</p>
      <p>Say how many days they have to pay each <Tool id="invoice">invoice</Tool>, and what happens if they do not. Being allowed to pause work while a bill is overdue is simple, and it is often all you need.</p>
      <h2>5. How many changes are included</h2>
      <p>“Unlimited changes” means the job ends when the client gets bored. Two rounds is a common limit. Explain what a round is: one set of comments, sent together. Anything after that gets its own <Tool id="quote">quote</Tool>, agreed in writing before you begin.</p>
      <p>Also say what happens when you hear nothing. For example, if there is no reply within ten working days of delivery, the work counts as accepted.</p>
      <h2>6. Who owns the work</h2>
      <p>In many countries, the person who creates something owns the rights until they are passed on in writing. Clients often assume they own everything as soon as they pay a deposit. Settle it: ownership of the final work passes to the client when the full fee is paid.</p>
      <p>Mention three more things if they apply. Do you keep unused drafts? Are there fonts, photos or code that belong to someone else and need their own licence? And may you show the work in your portfolio?</p>
      <h2>7. What stays private</h2>
      <p>You may see customer lists, prices or plans. A short promise from both sides to keep private information private, and to use it only for this job, covers most work. If a client sends their own long confidentiality agreement, read how long it lasts and whether it stops you from working for others.</p>
      <h2>8. How either side can stop</h2>
      <p>Projects get cancelled for ordinary reasons. Agree on a notice period, and say that work done up to that day will be paid for. If you turn down other jobs to hold time for this one, it is fair to keep the deposit when a client cancels. Write that down as well.</p>
      <h2>9. Which law applies, and how you settle a dispute</h2>
      <p>When you and the client are in different countries, name the one whose law governs the agreement. It is usually easiest if that is yours. Add that you will both try to talk it through first. For small sums, going to court abroad seldom makes sense, which is one more reason to take a deposit.</p>
      <h2>Does it need to be formal?</h2>
      <p>In many places, a clear email that says “I agree” can be binding. A signed document is easier to rely on, and electronic signatures are accepted in much of the world. Some kinds of agreement need more, so check the rules where you are. What matters most is that both sides have the same words, dated, before the work begins.</p>
      <h2>When the client sends their contract</h2>
      <p>Larger companies will ask you to sign theirs. Read all of it. Look closely at these points, and ask for changes if you need them:</p>
      <ul>
        <li>payment terms of 60 days or more</li>
        <li>unlimited responsibility for losses, with no upper limit</li>
        <li>ownership that passes before you are paid</li>
        <li>a ban on working for others in the same field</li>
      </ul>
      <p>Asking is normal, and the first version is often just the standard one.</p>
      <h2>Start with a draft</h2>
      <p>The <Tool id="contract">freelance contract generator</Tool> covers all nine points. Fill in the details, read it through as if you were the client, and send it with your quote. If they question something, good: you are having that talk now and not after the work is done.</p>
    </>
  ),
};
