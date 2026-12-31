import { rate } from '@/lib/calc';
import { count, money, whole } from '@/lib/format';
import { Figures, Tool, type Guide } from './parts';

const base = { income: 40_000, costs: 5000, tax: 25, hours: 40, days: 5, billable: 60, off: 6 };
const r = rate(base);
const $ = (v: number) => whole('USD', v);
const hours = 36;

export const guide: Guide = {
  slug: 'how-to-price-freelance-work',
  title: 'How to price freelance work',
  short: 'Find the rate you need, then turn it into a price clients accept.',
  description: 'Work out the hourly rate you need as a freelancer, turn it into a fixed project price, and handle discounts, rush jobs and price rises.',
  published: '2026-12-31',
  tools: ['rate', 'quote'],
  Body: () => (
    <>
      <p>Most new freelancers set a price by looking at an old salary and dividing by the hours in a working year. It feels fair, and it is nearly always too low. A salary hides costs that you now pay yourself, and it pays for hours that no client will.</p>
      <h2>Start with the rate you need</h2>
      <p>You need three figures: what you want to take home in a year, what the business costs to run, and how many hours clients will really pay for.</p>
      <p>Say you want to take home {$(base.income)}, your costs are {$(base.costs)}, and tax takes about {base.tax}% of your profit. To be left with {$(base.income)} after tax you need a profit of {$(r.need - base.costs)}. Add the costs back and you must bill {$(r.need)}.</p>
      <p>Now the hours. A year has 52 weeks. Take away six for holidays, illness and public holidays, and 46 are left. At 40 hours a week that is {count(46 * 40)} hours. But finding clients, answering messages, sending invoices and learning are not paid. If 60% of your time is billable, you have {count(r.hours)} hours to sell.</p>
      <Figures head={['Step', 'Figure']} rows={[
        ['Take-home pay you want', $(base.income)],
        ['Profit needed before tax', $(r.need - base.costs)],
        ['Amount to bill, with costs', $(r.need)],
        ['Hours clients pay for', count(r.hours)],
        ['Rate you need', `${money('USD', r.hourly)} an hour`],
      ]} />
      <p>Dividing the same {$(base.income)} by a full year of 2,080 hours gives {money('USD', base.income / 2080)}. That is the trap. Someone charging it works all year and earns far less than they planned. Put your own figures in the <Tool id="rate">freelance rate calculator</Tool> to see where you stand.</p>
      <h2>Turn the rate into a project price</h2>
      <p>The rate is for you. Clients usually prefer one price for a finished job, and so should you, because an hourly bill punishes you for getting faster.</p>
      <p>Break the job into parts and estimate the hours for each. Include the calls, the changes and the handover. Then add a margin for what you cannot see yet. One fifth is a sensible start for familiar work, and more for anything new to you.</p>
      <p>A job you estimate at 30 hours becomes {hours} with the margin. At {money('USD', r.hourly)} an hour, the least you should charge is {$(hours * r.hourly)}.</p>
      <h2>Then look at what it is worth</h2>
      <p>Your rate sets the floor, not the price. The same logo takes similar effort for a market stall and for a hotel chain, but it does far more for the hotel. Before you quote, ask what the work is for, what happens if it is not done, and what they have tried already. If the answer shows the job matters a great deal, you can quote above your floor with a clear conscience.</p>
      <p>It works the other way too. If a job is worth less to the client than your floor, neither of you will be happy. It is better to offer a smaller piece of work than to do the full job at a loss.</p>
      <h2>Offer choices instead of discounts</h2>
      <p>When a client says the price is too high, lowering it for the same work tells them the first figure was not real. Take something out instead: fewer pages, one round of changes, a later date. The client still gets a lower price, and you still earn your rate.</p>
      <p>Putting two or three options in the <Tool id="quote">quote</Tool> from the start does this for you. The question moves from “yes or no” to “which one”.</p>
      <h2>Charge for speed and for extras</h2>
      <ul>
        <li><b>Rush jobs</b> push other work into your evenings. Decide on a surcharge in advance so you are not inventing one under pressure.</li>
        <li><b>Extra changes</b> need a limit in writing. Two rounds are common, with anything further quoted separately.</li>
        <li><b>Waiting</b> costs you too. If a client goes quiet for a month, you should not have to hold the space free.</li>
      </ul>
      <h2>Raise your price on purpose</h2>
      <p>Prices that never change fall in value as your costs go up. New clients are the easiest place to start: quote each one a little more than the last, until people begin to hesitate. For existing clients, give a month or two of notice, say what the new rate is and when it starts, and keep the message short. You do not need to apologise.</p>
      <p>If every client says yes at once, you are probably too cheap. Losing some work on price is a normal sign that you are charging about the right amount.</p>
      <h2>A quick check before you send it</h2>
      <ol>
        <li>Does the price cover your floor, including the unpaid hours?</li>
        <li>Have you written down what is included and what is not?</li>
        <li>Is there a deposit, and a date the price runs out?</li>
        <li>Would you still be glad to do the job at this price if it took a third longer?</li>
      </ol>
    </>
  ),
};
