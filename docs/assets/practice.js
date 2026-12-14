'use strict';

// Each miniature exercise is independent of the saved experiment underneath it.
(() => {
  const panel = document.querySelector('[data-practice]');
  if (!panel) return;
  const input = panel.querySelector('input');
  const value = panel.querySelector('output');
  const result = panel.querySelector('[data-outcome]');
  const visual = panel.querySelector('[data-visual]');
  const fixed = (x, n = 2) => Number(x.toFixed(n)).toString();
  const pct = x => fixed(100 * x, 1) + '%';
  const item = (label, state = '') => {
    const node = document.createElement('span');
    node.className = 'unit ' + state;
    node.textContent = label;
    visual.append(node);
  };
  const key = (label, data) => {
    const metric = document.createElement('div');
    const title = document.createElement('span');
    const number = document.createElement('strong');
    title.textContent = label;
    number.textContent = data;
    metric.append(title, number);
    visual.append(metric);
  };
  const exercises = {
    'A1-Q1'(k) {
      const neighbors = ['Cat', 'Dog', 'Dog', 'Cat', 'Cat'];
      neighbors.forEach((n, i) => item(n, i < k ? 'on' : 'faded'));
      const cats = neighbors.slice(0, k).filter(n => n === 'Cat').length;
      return (cats > k / 2 ? 'Cat' : 'Dog') + ' wins. The first ' + k +
        (k === 1 ? ' neighbor casts 1 vote.' : ' neighbors give ' + cats + ' to cat and ' + (k - cats) + ' to dog.');
    },
    'A1-Q2'(score) {
      const p = 1 / (1 + Math.exp(1 - score));
      key('Cat', pct(p)); key('Dog', pct(1 - p)); key('Loss', fixed(-Math.log(p), 4));
      return score === 1 ? 'Equal scores split the probability evenly.' :
        'Raising the true class score increases its probability. A higher probability gives a smaller loss.';
    },
    'A1-Q3'(w) {
      const h = Math.max(0, 2 * w);
      key('Input to ReLU', fixed(2 * w)); key('After ReLU', fixed(h)); key('Prediction', fixed(h * 1.5));
      return w > 0 ? 'In this range a change of 0.05 in the weight moves the prediction by 0.15.' :
        'The output is zero. Negative inputs are blocked. At exactly zero this demo uses a zero derivative.';
    },
    'A1-Q4'(i) {
      const seq = ['000111', '011100', '010101'][i - 1].split('');
      seq.forEach(n => item(n, n === '1' ? 'light' : 'ink'));
      const flips = seq.filter((n,j) => j > 0 && n !== seq[j-1]).length;
      return '3 dark, 3 light. The count stays fixed while adjacent pixels change brightness ' +
        flips + (flips === 1 ? ' time.' : ' times.');
    },
    'A1-Q5'(rate) {
      const next = rate * 3;
      const loss = (next - 3) ** 2 / 2;
      key('Starting loss', '4.5'); key('New weight', fixed(next)); key('New loss', fixed(loss, 5));
      return rate === 1 ? 'This step reaches the target exactly.' :
        rate < 1 ? 'The new weight is still short of 3.' :
        'This step overshoots. ' + (loss > 4.5 ? 'The error now exceeds the starting error.' :
         rate === 2 ? 'The size of the error stays the same.' : 'The error is still smaller than at the start.');
    },
    'A2-Q1'(x) {
      const avg = (2 + 4 + x) / 3;
      const sd = Math.sqrt([2,4,x].reduce((sum,v) => sum + (v - avg) ** 2, 0) / 3);
      key('Mean', fixed(avg)); key('Standard deviation', fixed(sd)); key('Normalized 4', fixed((4 - avg) / sd));
      return 'Subtract the group mean from 4 and divide by the standard deviation. During training the other samples can change this result.';
    },
    'A2-Q2'(p) {
      key('Surviving value', fixed(4 / p)); key('Dropped value', '0'); key('Expected value', '4');
      return 'A value survives ' + pct(p) + ' of the time on average. Its expected contribution is the survival probability times the surviving value.';
    },
    'A2-Q3'(i) {
      const row = [0,0,0,1,1,1,0,0];
      row.forEach((n,j) => item(n, j >= i - 1 && j <= i + 1 ? 'on' : 'faded'));
      const change = row[i + 1] - row[i - 1];
      return 'Response = ' + row[i+1] + ' − ' + row[i-1] + ' = ' + change + '. ' +
        (change === 0 ? 'The two ends match.' : change === 1 ? 'The right end is brighter.' : 'The left end is brighter.');
    },
    'A2-Q4'(step) {
      const names = ['Predict', 'Clear', 'Backward', 'Update'];
      names.forEach((name,i) => item(name, i === step - 1 ? 'on' : 'faded'));
      return [
        'The prediction is 2 and the loss is 4.5. The weight is still 2.',
        'Clear previous gradients before accumulating a new one. The weight stays at 2.',
        'Backward computes a gradient of −3. The weight remains 2.',
        'The optimizer changes the weight to 2 − 0.1 × (−3) = 2.3. The next loss is 3.645.'
      ][step-1];
    },
    'A2-Q5'(step) {
      const words = ['Start', 'A', 'player', 'serves', 'again', 'End'];
      words.slice(0, step).forEach(t => item(t, 'on'));
      item('?', 'light');
      return 'The target is “' + words[step] + '”. Each training target is one position ahead of the current input.';
    },
    'A3-Q1'(step) {
      const words = ['A','small','bird','flies','over','water'];
      words.forEach((w,i) => item(i < step ? w : '•••', i < step ? 'on' : 'faded'));
      return 'At “' + words[step-1] + '”, ' + step + ' of 6 positions are visible. ' +
        (step === 6 ? 'There are no later words left to hide.' : 'The model must predict the next word without seeing it.');
    },
    'A3-Q2'(s) {
      const scores = [s, 0.3, 0.1, -0.2].map(v => Math.exp(v / 0.2));
      const p = scores[0] / scores.reduce((a,b) => a + b);
      key('Match probability', pct(p)); key('Contrastive loss', fixed(-Math.log(p), 4));
      return s > 0.3 ? 'The matching view outranks the alternatives. A stronger match lowers the loss.' :
        'At least one alternative scores as highly as the matching view. Compare the probability at a similarity of 0.8.';
    },
    'A3-Q3'(p) {
      const signal = Math.sqrt(p);
      const noise = -0.5 * Math.sqrt(1 - p);
      key('Signal',fixed(signal,3)); key('Noise',fixed(noise,3)); key('Mixture',fixed(signal + noise,3));
      return 'The two scale factors are the square roots of the signal power and the remaining power. This example holds the noise draw fixed.';
    },
    'A3-Q4'(found) {
      key('Pixel accuracy',pct((90 + found) / 100)); key('Object IoU',pct(found / 10));
      return 'The model gets 90 background regions right plus ' + found + ' of the 10 object regions. Object overlap makes the misses easier to see.';
    }
  };
  function update() {
    const x = Number(input.value);
    value.textContent = fixed(x);
    visual.replaceChildren();
    result.textContent = exercises[panel.dataset.practice](x);
  }
  input.addEventListener('input',update);
  panel.querySelector('button').addEventListener('click',() => {
    input.value = input.defaultValue;
    update();
  });
  update();
})();
