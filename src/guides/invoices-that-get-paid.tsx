import { Tool, type Guide } from './parts';

export const guide: Guide = {
  slug: 'how-to-write-an-invoice',
  title: 'How to write an invoice that gets paid on time',
  short: 'What to include, when to send it, and how to chase politely.',
  description: 'What every invoice needs, how to set payment terms, and three short messages to send when a client is late. Written for freelancers and small businesses.',
  published: '2026-12-31',
  tools: ['invoice', 'receipt', 'quote'],
  Body: () => (
    <>
      <p>Late payment is not always bad faith. Often the invoice sat in an inbox because something was missing: no bank details, no order number, no clear date. You cannot control how fast a client pays, but you can remove every reason to put yours aside.</p>
      <h2>What to put on it</h2>
      <ul>
        <li><b>The word “Invoice”</b> at the top, so nobody takes it for a quote.</li>
        <li><b>A number that you never use twice.</b> INV-001, INV-002 and so on is enough.</li>
        <li><b>Your name and address</b>, and the client’s. Ask for the exact legal name of the company, since accounts teams may reject anything else.</li>
        <li><b>The date</b>, and the date payment is due.</li>
        <li><b>What you did</b>, one line for each part, with the amount.</li>
        <li><b>Tax</b>, on its own line, if you are registered to charge it. Add your tax number.</li>
        <li><b>The total</b>, and the currency. A dollar sign alone is unclear, because many countries use it.</li>
        <li><b>How to pay.</b> Bank, account name and account number. Clients abroad may also need a SWIFT code or an IBAN.</li>
      </ul>
      <p>Some countries ask for more, or require invoices to go through an official electronic system. Check with your tax office once and save the answer.</p>
      <h2>Describe the work so a stranger can approve it</h2>
      <p>The person who pays may never have met you. “Design work” makes them stop and ask. “Homepage design, two rounds of changes, delivered 3 March” does not. If the client gave you a purchase order number, put it near the top. In large companies, an invoice without one can wait for weeks.</p>
      <h2>Write a date, not a rule</h2>
      <p>“Net 14” means payment within 14 days, but it is not clear to everyone, and it leaves the client to count. Write “Due 26 March 2027”. Spell the month out as well, because 03/04 is March in some countries and April in others.</p>
      <p>Seven or 14 days is reasonable for small jobs. Big companies may insist on 30 or 60. If so, agree it before you start and raise your price or your deposit to make up for the wait.</p>
      <h2>Ask for some of it first</h2>
      <p>The best protection against late payment is to be owed less. Ask for a deposit before you begin, and split long jobs into stages. A client who pays the first small invoice quickly will probably pay the last one too. A client who does not has shown you something useful, early on.</p>
      <h2>Send it the same day</h2>
      <p>Your work is worth the most to a client on the day they receive it. Send the invoice then, not at the end of the month. Attach it as a PDF, put the number and due date in the subject line, and ask them to confirm it has arrived.</p>
      <p>The <Tool id="invoice">invoice generator</Tool> keeps your details and moves the number up each time, so this takes a couple of minutes. If you sent a <Tool id="quote">quote</Tool> first, you can turn it straight into the invoice.</p>
      <h2>When it is late</h2>
      <p>Most late payments need one reminder. Be brief and assume the best at first.</p>
      <p><b>A few days before it is due:</b></p>
      <blockquote>Hi Sam, a quick note that invoice INV-014 is due on Friday 26 March. I have attached it again in case it helps. Is there anything you need from me?</blockquote>
      <p><b>A few days after:</b></p>
      <blockquote>Hi Sam, invoice INV-014 was due on 26 March and I have not seen the payment yet. Could you tell me when it will be sent?</blockquote>
      <p><b>Two weeks after:</b></p>
      <blockquote>Hi Sam, invoice INV-014 is now two weeks overdue. As our agreement says, I am pausing work until it is paid. Please send me the payment date today, or call me if there is a problem.</blockquote>
      <p>Each message asks for a date. “I will look into it” is not a date, so ask again. If email is not working, telephone. It is harder to ignore a person than a message.</p>
      <h2>If it still does not arrive</h2>
      <p>Look at what your contract says about late payment. Some countries give businesses a legal right to interest on overdue bills. Many also have a low-cost court or mediation service for small debts, and a formal letter saying you intend to use it is sometimes enough. Compare the cost and stress with the amount owed before you go further.</p>
      <h2>Close the loop</h2>
      <p>When the money arrives, say thank you and send a <Tool id="receipt">receipt</Tool>. It costs nothing, it keeps both sets of records straight, and it leaves the client with a good last impression. Then keep copies of everything. Tax offices commonly ask for several years of records.</p>
    </>
  ),
};
