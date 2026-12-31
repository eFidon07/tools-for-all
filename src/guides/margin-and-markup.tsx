import { margin } from '@/lib/calc';
import { money, percent } from '@/lib/format';
import { Figures, Tool, type Guide } from './parts';

const $ = (v: number) => money('USD', v);
const at = (price: number, cost = 12) => margin({ mode: 'margin', cost, price, target: 0, fixed: 1500 });
const full = at(20);
const sale = at(18);

export const guide: Guide = {
  slug: 'margin-vs-markup',
  title: 'Margin and markup: how to set a price that makes money',
  short: 'Two numbers people mix up, and what it costs them.',
  description: 'Margin and markup are not the same. Learn the difference, set prices that cover your costs, find your break-even point and see what discounts really cost.',
  published: '2026-12-31',
  tools: ['margin', 'landed'],
  Body: () => (
    <>
      <p>You buy something for {$(12)} and sell it for {$(20)}. You made {$(full.profit)}. Is that a 40% profit or a 67% profit? Both are right, and mixing them up is one of the most common ways small businesses end up short of money.</p>
      <h2>The difference</h2>
      <ul>
        <li><b>Margin</b> is profit as a share of the selling price. {$(8)} out of {$(20)} is {percent(full.margin, 0)}.</li>
        <li><b>Markup</b> is profit as a share of the cost. {$(8)} on top of {$(12)} is {percent(full.markup, 0)}.</li>
      </ul>
      <p>Markup is how you build a price up from the cost. Margin tells you how much of each sale you keep. Markup is always the larger number when you are making a profit.</p>
      <Figures head={['Markup on cost', 'Price of a $12 item', 'Margin']} rows={[25, 50, 100, 200].map((m) => [`${m}%`, $(12 * (1 + m / 100)), percent(at(12 * (1 + m / 100)).margin)])} />
      <h2>Where the mistake happens</h2>
      <p>Suppose you need a 40% margin to cover rent and wages. You take the {$(12)} cost, add 40%, and charge {$(12 * 1.4)}. That is a 40% markup, but the margin is only {percent(at(12 * 1.4).margin)}. On every sale you keep less than you planned, and nothing looks wrong until the bills arrive.</p>
      <p>To get a 40% margin, divide the cost by one minus the margin: {$(12)} divided by 0.6 is {$(20)}. The <Tool id="margin">price and profit calculator</Tool> does this for you.</p>
      <h2>Count the whole cost</h2>
      <p>A margin is only as honest as the cost behind it. Include everything that you pay again each time you sell one more:</p>
      <ul>
        <li>the item or the materials, and the share that is damaged or wasted</li>
        <li>packaging, and delivery when you pay for it</li>
        <li>card fees and marketplace fees</li>
        <li>returns, spread across the items that are not returned</li>
        <li>shipping and duty if you import, which the <Tool id="landed">import cost calculator</Tool> adds up</li>
      </ul>
      <p>If you make things yourself, your own time belongs here too. Leaving it out hides the fact that you may be working for very little.</p>
      <h2>Find your break-even point</h2>
      <p>Rent, wages and software cost the same whether you sell one item or a thousand. These are fixed costs, and the profit on each sale has to pay for them before you earn anything.</p>
      <p>With {$(1500)} of fixed costs a month and {$(full.profit)} of profit on each item, you break even at {full.breakEven} sales. That is about {Math.ceil(full.breakEven! / 26)} a day if you open 26 days a month. If that sounds unlikely, something has to change now: the price, the cost or the rent.</p>
      <h2>What a discount really costs</h2>
      <p>Take 10% off the {$(20)} price and you charge {$(18)}. Your cost has not moved, so the profit falls from {$(full.profit)} to {$(sale.profit)}. A 10% discount has taken {percent((1 - sale.profit / full.profit) * 100, 0)} of your profit.</p>
      <p>To earn the same money, you now have to sell {percent((full.profit / sale.profit - 1) * 100, 0)} more items. Break-even goes from {full.breakEven} sales to {sale.breakEven}. A sale can still make sense, to clear old stock or win a customer who will come back, but it should be a choice and not a habit.</p>
      <h2>Then check the market</h2>
      <p>The sums give you the lowest price you can afford to charge. What people will pay is a separate question. Look at what similar sellers charge, and at what is different about yours.</p>
      <p>If the market price is below your floor, selling more will not save you. You lose a little on every sale, so more sales mean a bigger loss. Look for a cheaper supplier, a smaller pack, or a version that is worth more to the buyer.</p>
      <h2>Tax is not your money</h2>
      <p>If you add VAT, GST or sales tax, work out your margin on the price before tax. The tax part passes through your hands on its way to the tax office. Treating it as income makes every margin look better than it is.</p>
      <h2>Keep prices up to date</h2>
      <p>Suppliers raise prices quietly. Pick a date every few months, check the cost of your ten best sellers and work out the margins again. Small rises made on time are easier for customers to accept than one large rise made in a panic.</p>
    </>
  ),
};
