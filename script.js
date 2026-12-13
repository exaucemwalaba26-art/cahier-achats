
let a = JSON.parse(localStorage.getItem('a')) || [];
let deviseActuelle = localStorage.getItem('maDevise') || 'FC';

function ajout() {
    let n = document.getElementById('n').value;
    let p = parseFloat(document.getElementById('p').value);
    let q = parseInt(document.getElementById('q').value);
    
    if (n === '' || isNaN(p) || isNaN(q) || p <= 0 || q <= 0) {
        alert('⚠️ Remplis tout !');
        return;
    }
    
    let t = p * q;
    let d = new Date().toLocaleString('fr-FR', {
        day: '2-digit', month: '2-digit', year: 'numeric',
        hour: '2-digit', minute: '2-digit', second: '2-digit'
    });
    
    a.push({ n, p, q, t, d });
    localStorage.setItem('a', JSON.stringify(a));
    
    let h = JSON.parse(localStorage.getItem('h')) || [];
    h.push({ n, p, q, t, d });
    localStorage.setItem('h', JSON.stringify(h));
    
    document.getElementById('n').value = '';
    document.getElementById('p').value = '';
    document.getElementById('q').value = '1';
    
    f();
}

function f() {
    let total = 0;
    let html = '<table><tr><th>N°</th><th>Nom</th><th>Prix</th><th>Qté</th><th>Total</th></tr>';
    
    if (a.length === 0) {
        document.getElementById('liste').innerHTML = '<p class="message-vide">Aucun article</p>';
        document.getElementById('s').innerHTML = '0 ' + deviseActuelle;
        return;
    }
    
    for (let i = 0; i < a.length; i++) {
        total += a[i].t;
        html += `<tr><td>${i + 1}</td><td>${a[i].n}</td><td>${a[i].p} ${deviseActuelle}</td><td>${a[i].q}</td><td>${a[i].t} ${deviseActuelle}</td></tr>`;
    }
    
    html += '</table>';
    document.getElementById('liste').innerHTML = html;
    document.getElementById('s').innerHTML = total + " " + deviseActuelle;
}

function v() {
    if (a.length > 0 && confirm('Supprimer tous les articles ?')) {
        a = [];
        localStorage.removeItem('a');
        f();
    } else if (a.length === 0) {
        alert('Déjà vide !');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const selectDevise = document.getElementById('devise');
    if (selectDevise) {
        selectDevise.value = deviseActuelle;
        
        selectDevise.addEventListener('change', function() {
            deviseActuelle = this.value;
            localStorage.setItem('maDevise', deviseActuelle);
            f();
        });
    }
});

f();
