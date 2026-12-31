import { offer, type Offer } from '@/lib/calc';
import { count, money, whole } from '@/lib/format';
import { Figures, Tool, type Guide } from './parts';

const TAX = 25;
const a: Offer = { pay: 48_000, bonus: 2000, benefits: 3000, hours: 38, daysOff: 25, travel: 40, travelHours: 1 };
const b: Offer = { pay: 54_000, bonus: 0, benefits: 1000, hours: 42, daysOff: 20, travel: 220, travelHours: 7 };
const x = offer(a, TAX);
const y = offer(b, TAX);
const $ = (v: number) => whole('USD', v);

export const guide: Guide = {
  slug: 'how-to-compare-job-offers',
  title: 'How to compare two job offers fairly',
  short: 'Look past the salary to what each hour of your time earns.',
  description: 'A higher salary is not always the better offer. Compare pay, benefits, hours, travel and time off with a worked example, then use it to negotiate.',
  published: '2026-12-31',
  tools: ['offers', 'takehome'],
  Body: () => (
    <>
      <p>Two offers arrive. One pays {$(b.pay - a.pay)} more. It looks like an easy choice, until you notice it is across the city, the week is longer and there are fewer days off. This guide shows how to put both on the same footing before you answer.</p>
      <h2>Get the full terms first</h2>
      <p>You cannot compare what you do not know. Ask each employer, in writing, for:</p>
      <ul>
        <li>the yearly salary, and how often you are paid</li>
        <li>the bonus: how much, how it is decided, and what people really received last year</li>
        <li>what they pay into your pension, and any health cover</li>
        <li>contracted hours, and what is normal in a busy week</li>
        <li>paid days off, and whether public holidays are included in that number</li>
        <li>how many days you must be in the office</li>
        <li>the length of any trial period, and the notice on both sides</li>
      </ul>
      <p>These are ordinary questions. An employer who will not answer them before you join has told you something.</p>
      <h2>Turn everything into yearly money</h2>
      <p>Start with salary and any bonus you can count on. If a bonus is “up to” an amount, use what was paid last year or leave it out. Take off tax. Then add the benefits at what they would cost you to buy, and take off the cost of getting to work.</p>
      <p>In this example both people pay {TAX}% in tax:</p>
      <Figures head={['In a year', 'Offer A', 'Offer B']} rows={[
        ['Salary and bonus', $(a.pay + a.bonus), $(b.pay + b.bonus)],
        ['After tax', $(x.cash), $(y.cash)],
        ['Benefits', $(a.benefits), $(b.benefits)],
        ['Travel cost', $(a.travel * 12), $(b.travel * 12)],
        ['Real yearly value', $(x.value), $(y.value)],
      ]} />
      <p>Offer B had the larger salary. After benefits and travel, it is worth {$(x.value - y.value)} less.</p>
      <h2>Then count the hours</h2>
      <p>The job takes more than the hours in the contract. Add the time you spend travelling, and take away the weeks you are paid not to be there.</p>
      <Figures head={['In a year', 'Offer A', 'Offer B']} rows={[
        ['Hours a week, with travel', a.hours + a.travelHours, b.hours + b.travelHours],
        ['Weeks worked', count(52 - a.daysOff / 5, 1), count(52 - b.daysOff / 5, 1)],
        ['Hours given to the job', count(x.hours), count(y.hours)],
        ['Value of each hour', money('USD', x.hourly), money('USD', y.hourly)],
      ]} />
      <p>Offer B asks for {count(y.hours - x.hours)} more hours in the year. That is about {count((y.hours - x.hours) / 40)} extra working weeks, for less money. The <Tool id="offers">job offer comparison</Tool> does these sums with your own figures.</p>
      <h2>What the numbers leave out</h2>
      <p>The better figure is not always the better job. Give each offer a mark out of five on the things that matter to you, before you look at the result again:</p>
      <ul>
        <li><b>What you will learn.</b> Two years of strong experience can raise your pay for the next twenty.</li>
        <li><b>The person you will report to.</b> Ask to meet them if you have not. This shapes your days more than anything else.</li>
        <li><b>How safe the job is.</b> Look for news of cuts, and ask how the role is funded and why it is open.</li>
        <li><b>Your life outside work.</b> School runs, caring for someone and health all have a price that no table shows.</li>
        <li><b>Where it leads.</b> Ask what the last person in the role is doing now.</li>
      </ul>
      <h2>Use the gap to negotiate</h2>
      <p>If you prefer the offer that pays less, you now know by how much. Raise its salary in the calculator until the two match, and that is a figure you can explain. It is more convincing than “I was hoping for a bit more”.</p>
      <blockquote>Thank you for the offer. I would like to join the team. I have another offer that is worth about 3,000 a year more once travel and benefits are counted. If you can bring the salary closer to that, I am ready to accept this week.</blockquote>
      <p>Only say you have another offer if you do. If the salary cannot move, ask about something else: extra days off, a working day at home, a training budget, an earlier pay review or a payment for joining. A day at home each week can be worth as much as a raise if your journey is long.</p>
      <h2>Before you accept</h2>
      <ol>
        <li>Get the final terms in writing, including anything agreed by phone.</li>
        <li>Read the parts about notice, overtime and working for competitors.</li>
        <li>Check your <Tool id="takehome">take-home pay</Tool> against your monthly bills.</li>
        <li>Do not resign until the written offer is signed and any checks are complete.</li>
      </ol>
      <p>Then tell the other employer promptly and politely. You may meet them again.</p>
    </>
  ),
};
