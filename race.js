// A simulation of a real race: a waiter adds food to a bill while the cashier takes payment.
const runs = {
  off: {
    steps: [
      ['w', 'Reads the bill', 'Open, ₹100.'],
      ['c', 'Takes ₹100 in cash', 'Marks the bill as paid.'],
      ['w', 'Adds a ₹100 dish', 'Still believes the bill is open.'],
    ],
    cls: 'bad',
    title: 'The bill says ₹200 paid. The drawer holds ₹100.',
    text: 'Nobody made a mistake, and the day still won’t add up.',
  },
  on: {
    steps: [
      ['w', 'Reads the bill', 'Open, ₹100.'],
      ['c', 'Takes ₹100 in cash', 'Marks the bill as paid.'],
      ['w', 'Locks the bill, reads it again', 'It’s paid now, so the dish goes on a new bill.'],
    ],
    cls: 'good',
    title: 'First bill: ₹100 paid. New bill: ₹100 open.',
    text: 'The drawer matches the books, and the kitchen still gets the order.',
  },
};
const lock = document.getElementById('lock');
const list = document.getElementById('steps');
const out = document.getElementById('out');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let timers = [];

function draw() {
  timers.forEach(clearTimeout);
  timers = [];
  const run = runs[lock.checked ? 'on' : 'off'];
  list.replaceChildren(
    ...run.steps.map(([lane, title, text], i) => {
      const li = document.createElement('li');
      li.className = lane;
      li.style.gridRow = i + 2;
      const b = document.createElement('b');
      b.textContent = title;
      const span = document.createElement('span');
      span.textContent = text;
      li.append(b, span);
      return li;
    }),
  );
  out.className = 'out';
  out.innerHTML = '<strong>Same moment, two people, one bill.</strong>Press the button to see what the books say afterwards.';
}

function play() {
  draw();
  const run = runs[lock.checked ? 'on' : 'off'];
  [...list.children].forEach((li, i) => {
    timers.push(setTimeout(() => li.classList.add('on'), calm ? 0 : 250 + i * 950));
  });
  timers.push(
    setTimeout(() => {
      out.className = `out ${run.cls}`;
      const s = document.createElement('strong');
      s.textContent = run.title;
      out.replaceChildren(s, run.text);
    }, calm ? 0 : 250 + run.steps.length * 950),
  );
}

lock.addEventListener('change', play);
document.getElementById('play').addEventListener('click', play);
draw();
