import { examNeeded, gpaTarget } from '@/lib/calc';
import { percent } from '@/lib/format';
import { Figures, Tool, type Guide } from './parts';

const need = (done: number) => gpaTarget({ current: 2.8, done, left: 120 - done, target: 3.2 });
const exam = examNeeded({ current: 72, weight: 40, target: 75 });

export const guide: Guide = {
  slug: 'how-to-raise-your-gpa',
  title: 'How to raise your GPA: start with the arithmetic',
  short: 'See what is still possible, then put your effort where it counts.',
  description: 'How a GPA moves, what grades you need to reach your target, and where to put your study time. Includes worked figures for the 4.0 scale.',
  published: '2026-12-31',
  tools: ['target', 'cgpa', 'exam', 'weighted'],
  Body: () => (
    <>
      <p>“Study harder” is not a plan. Before you change anything, find out what grades would get you where you want to go, and whether that is still possible. It takes five minutes, and it tells you which courses deserve your evenings.</p>
      <h2>How the average moves</h2>
      <p>Each course gives you grade points: the value of the grade multiplied by the credits. Your GPA is all the points divided by all the credits. Early on, a few good courses move it a lot. Later, each new course is a small part of a large total, so the average gets heavy and slow to shift.</p>
      <p>Take a student with a 2.8 who wants to finish on 3.2, in a degree of 120 credits:</p>
      <Figures head={['Credits done', 'Credits left', 'Average needed from here', 'Best possible finish']} rows={[30, 60, 90].map((done) => { const g = need(done); return [done, 120 - done, g.needed > 4 ? 'Out of reach' : g.needed.toFixed(2), g.best(4).toFixed(2)]; })} />
      <p>After 30 credits, the target needs a little better than a B+ average. Halfway through, it takes mostly A- grades or better. With 30 credits left, even straight A grades would not be enough. Same student, same target, very different answers.</p>
      <p>Put your own numbers into the <Tool id="target">GPA target planner</Tool>. If the target is out of reach, lower it until you find the best result still open to you, and aim for that. It is a much better use of your time than chasing a number that cannot happen.</p>
      <h2>Follow the credits</h2>
      <p>Moving from a B to an A adds one point for each credit. In a 4-credit course that is four points, and in a 1-credit course it is one. If both would take the same effort, the bigger course wins every time.</p>
      <p>The hardest step is not always from B to A, either. Turning a likely fail into a pass often takes less work than polishing an A-, and in most schools a fail adds credits with no points at all. List your courses, write down the grade you expect in each, and ask where ten more hours would change a letter.</p>
      <h2>Do the same inside each course</h2>
      <p>Look at what each piece of work counts for. If your mark so far is 72% and a final exam worth 40% is still to come, finishing on 75% needs {percent(exam.needed)} in the exam. Finding that out in week six gives you time to act. The <Tool id="exam">final exam calculator</Tool> works it out, and the <Tool id="weighted">weighted grade calculator</Tool> gives you the mark so far.</p>
      <p>Small pieces of work are often the cheapest marks on offer. Handing in every weekly task on time can be worth as much as a big jump in the exam, with far less risk.</p>
      <h2>Study in a way that sticks</h2>
      <ul>
        <li><b>Test yourself</b> instead of rereading. Close the book and write down what you remember. It feels harder because it is working.</li>
        <li><b>Spread it out.</b> Four sessions of an hour across two weeks beat one of four hours the night before.</li>
        <li><b>Use past papers</b>, with a clock. Mark them honestly and spend the next session on what you got wrong.</li>
        <li><b>Explain it</b> to someone else. The point where you get stuck is the point you do not understand yet.</li>
        <li><b>Sleep.</b> A tired brain loses more than the extra hour gains.</li>
      </ul>
      <h2>Ask for help early</h2>
      <p>Go to office hours in the first weeks, with a specific question. Ask what separates a top answer from an average one in that course. If something outside class is getting in the way, such as illness, money or trouble at home, tell your adviser before the deadline. Schools can often do a lot beforehand and very little afterwards.</p>
      <h2>Know the rules at your school</h2>
      <p>Some rules can move an average faster than a term of hard work, so read them once:</p>
      <ul>
        <li><b>Retakes.</b> In some schools the new grade replaces the old one. In others, both count.</li>
        <li><b>Dropping a course.</b> There is usually a date before which it leaves no mark. After that, it may count as a fail.</li>
        <li><b>Pass or fail options.</b> These can protect your average in a risky course, but may not count towards your major.</li>
        <li><b>Rounding.</b> Do not assume 3.19 becomes 3.2.</li>
      </ul>
      <h2>A plan for this week</h2>
      <ol>
        <li>Work out where you stand with the <Tool id="cgpa">GPA calculator</Tool>.</li>
        <li>Find the average you need from here.</li>
        <li>Pick the two courses where extra effort would change the most points.</li>
        <li>Put three fixed study sessions for them in your calendar.</li>
        <li>Check the numbers again after the next set of marks.</li>
      </ol>
      <p>And keep it in proportion. A GPA matters for some courses and some first jobs, and less as time goes on. If yours cannot reach the number you hoped for, good projects, work experience and people who will speak well of you still open doors.</p>
    </>
  ),
};
