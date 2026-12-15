let current = document.querySelector('.current');
let answer = document.querySelector('.answer');
let buttons = document.querySelectorAll('.keypad-btns button'); // only the calculator keys
let clearbtn = document.querySelector('#clear');
let historyEl = document.querySelector('#history');
let themeBtn = document.querySelector('#theme');

let realTimeValue = []
let justEvaluated = false;
const operators = ['+', '-', 'x', '/', '%'];

function solve() {
    try {
        let result = eval(
            realTimeValue.join('')
            .replace(/x/g, '*')
            .replace(/%(?=[\d.])/g, '/100*') // 50%5 -> 50/100*5
            .replace(/%/g, '/100')           // 50%  -> 50/100
        );
        return typeof result == 'number' ? Number(result.toPrecision(12)) : result;
    } catch {
        return answer.innerHTML;
    }
}


//history
function addToHistory(expression, result) {
    let entry = document.createElement('div');
    entry.textContent = expression + ' = ' + result;
    historyEl.appendChild(entry);
    while (historyEl.children.length > 3) historyEl.removeChild(historyEl.firstChild);
}

clearbtn.addEventListener("click", () => {
    realTimeValue = [];
    justEvaluated = false;
    current.innerHTML = '';
    answer.innerHTML = 0;
    current.className = 'current'
    answer.className ='answer';
})

buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
        if(btn.id.match('clear')) return;

        if(btn.id.match('evaluate')) {
            if(justEvaluated || realTimeValue.length === 0)
                return;
            let result = solve();
            if(typeof result == "undefined") result = 0;
            addToHistory(realTimeValue.join(''), result);
            answer.innerHTML = result;
            current.classList.add('answerScreen');
            answer.classList.add('currentInput');
            justEvaluated = true;
            return;
        }

        if(justEvaluated) {
            if(!btn.id.match('erase')) {
                realTimeValue = operators.includes(btn.value) ? [answer.innerHTML] : [];
            }
            justEvaluated = false;
            current.classList.remove('answerScreen');
            answer.classList.remove('currentInput');
        }

        if(!btn.id.match('erase')) {
            realTimeValue.push(btn.value)
            current.innerHTML = realTimeValue.join('');

            if(btn.classList.contains('num_btn')) {
                answer.innerHTML = solve();
            }
        }
        if(btn.id.match('erase')) {
            realTimeValue.pop();
            current.innerHTML = realTimeValue.join('');
            answer.innerHTML = solve();
        }

        if (typeof solve() == 'undefined') {
            answer.innerHTML = 0;
        }

        current.scrollLeft = current.scrollWidth;
    })
})

document.addEventListener('keydown', (e) => {
    if(e.ctrlKey || e.metaKey) return;
    const ids ={Enter: 'evaluate', '=': 'evaluate', Backspace: 'erase', Escape: 'clear', Delete: 'clear'};
    const value = (e.key === '*' || e.key === 'X') ? 'x' : e.key;
    const btn = ids[e.key]
    ? document.getElementById(ids[e.key])
    :[...buttons].find((b) => b.value === value && b.value !== '');
    if(btn) {
        e.preventDefault();
        btn.click();
    }
});

//color modes
if(localStorage.getItem('theme') === 'light') {
    document.body.classList.add('light');
}
themeBtn.addEventListener('click', () => {
    let isLight = document.body.classList.toggle('light');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
    themeBtn.blur();
})
