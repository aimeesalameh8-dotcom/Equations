let a, b, c, d, solution;

function generateEquation() {
    // Génère des coefficients pour s'assurer que la solution est entière
    // ax + b = cx + d => (a-c)x = d-b
    a = Math.floor(Math.random() * 10) + 1;
    c = Math.floor(Math.random() * 10) - 10;
    solution = Math.floor(Math.random() * 20) - 10;
    b = Math.floor(Math.random() * 20) - 10;
    d = (a - c) * solution + b;

    const display = document.getElementById('equation-display');
    display.innerText = `${a}x ${b >= 0 ? '+' : ''} ${b} = ${c}x ${d >= 0 ? '+' : ''} ${d}`;

    // Reset de l'interface
    document.querySelectorAll('input').forEach(i => i.value = '');
    document.querySelectorAll('.mt-2').forEach(f => f.innerText = '');
    document.getElementById('step-2').classList.add('hidden');
    document.getElementById('step-3').classList.add('hidden');
}

function checkStep1() {
    const val = parseInt(document.getElementById('val-1').value);
    const fb = document.getElementById('fb-1');
    if (val === (a - c)) {
        fb.innerHTML = "✔ Bravo ! Les x sont regroupés.";
        fb.className = "mt-2 correct";
        document.getElementById('step-2').classList.remove('hidden');
    } else {
        fb.innerHTML = `✘ Aide : Calcule ${a} - (${c})`;
        fb.className = "mt-2 incorrect";
    }
}

function checkStep2() {
    const val = parseInt(document.getElementById('val-2').value);
    const fb = document.getElementById('fb-2');
    if (val === (d - b)) {
        fb.innerHTML = "✔ Parfait ! Les nombres sont isolés.";
        fb.className = "mt-2 correct";
        document.getElementById('step-3').classList.remove('hidden');
    } else {
        fb.innerHTML = `✘ Aide : Calcule ${d} - (${b})`;
        fb.className = "mt-2 incorrect";
    }
}

function checkStep3() {
    const val = parseFloat(document.getElementById('val-3').value);
    const fb = document.getElementById('fb-3');
    if (Math.abs(val - solution) < 0.01) {
        fb.innerHTML = "🎉 Excellent ! Équation résolue avec succès.";
        fb.className = "mt-2 correct";
    } else {
        fb.innerHTML = "✘ Regarde bien le résultat de la division.";
        fb.className = "mt-2 incorrect";
    }
}

// Lancement au chargement
window.onload = generateEquation;