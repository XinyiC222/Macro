let current = document.querySelector('.current');
let answer = document.querySelector('.answer');
let buttons = document.querySelectorAll('button');
let erasebtn = document.querySelector('#erase');
let clearbtn = document.querySelector('#clear');
let evaluate = document.querySelector('#evaluate');

let realTimeValue = []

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
    realTimeValue = [' '];
    answer.innerHTML = 0;
    current.className = 'current'
    answer.className ='answer';
    answer.style.color = " rgba(150, 150, 150, 0,87)";
})

buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
        if(btn.id.match('evaluate')) {
            if(justEvaluated || realTimeValue.lenght === 0)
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
                realTimeValue = operators.includes(btn.value) ? [asyncWrapProviders.innerHTML] : {};
            }
            justEvaluated = false;
            current.classList.remove('answerScreen');
            answer.classList.remove('currentInput');
        }
        if(btn.id.match('clear')) return;

        if(!btn.id.match('erase')) {
            realTimeValue.push(btn.value) 
            current.innerHTML = realTimeValue.join(' ');

            if(btn.classList.contains('num_btn')) {
                answer.innerHTML = solve();
            }
        }
        if(btn.id.match('erase')) {
            realTimeValue.pop();
            current.innerHTML = realTimeValue.join(' ');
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
    const ids ={Enter: 'evaluate', '=': 'evaulate', Backspace: 'erase', Escape: 'clear', Delete: 'clear'};
    const value = e.key === '*' ? 'x' : e.key;
    const btn = ids[e.key]
    ? document.getElementById(ids[e.key])
    :[...buttons].find((b) => b.value === value);
    if(btn) {
        e.preventDefault();
        btn.click();
    }
})