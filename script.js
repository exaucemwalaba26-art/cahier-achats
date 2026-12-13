
let operations = JSON.parse(localStorage.getItem('operations')) || [];
let panier = []; 

function ajout() {
    let n = document.getElementById('n').value;
    let p = parseFloat(document.getElementById('p').value);
    let q = parseInt(document.getElementById('q').value);
    let devise = document.getElementById('devise').value;
    
    if (!n || isNaN(p) || isNaN(q) || p <= 0) { alert('⚠️ Remplis correctement le produit et le prix !'); return; }
    
    panier.push({ n, p, q, totalLigne: p * q, devise });
    
    document.getElementById('n').value = '';
    document.getElementById('p').value = '';
    document.getElementById('q').value = '1';
    afficherPanier();
}

function afficherPanier() {
    let html = '<table style="width:100%; border-collapse: collapse; margin-top: 15px;"><tr style="background:#2c3e50; color:white;"><th>Produit</th><th>Prix</th><th>Qté</th><th>Total</th></tr>';
    let totalGeneral = 0;
    let deviseActuelle = document.getElementById('devise').value;
    let taux = parseFloat(document.getElementById('taux').value) || 0;

    panier.forEach(item => {
        totalGeneral += item.totalLigne;
        html += `<tr style="border-bottom: 1px solid #ccc; text-align:center;"><td>${item.n}</td><td>${item.p} ${item.devise}</td><td>${item.q}</td><td>${item.totalLigne} ${item.devise}</td></tr>`;
    });
    
    document.getElementById('liste').innerHTML = html + '</table>';
    
    let texteTotal = `${totalGeneral} ${deviseActuelle}`;
    if (taux > 0) {
        let conversion = deviseActuelle === 'FC' ? (totalGeneral / taux).toFixed(2) + ' $' : (totalGeneral * taux) + ' FC';
        texteTotal += ` <br><span style="font-size: 0.6em; color: gold;">(Env. ${conversion})</span>`;
    }
    document.getElementById('s').innerHTML = texteTotal;
}

function validerOperation() {
    if (panier.length === 0) { alert("Le panier est vide !"); return; }
    
    let taux = parseFloat(document.getElementById('taux').value) || 0;
    let deviseActuelle = document.getElementById('devise').value;
    let totalGeneral = 0;
    panier.forEach(item => { totalGeneral += item.totalLigne; });

    let dateActuelle = new Date().toLocaleString('fr-FR');
    
    // On sauvegarde l'opération complète
    operations.push({ 
        date: dateActuelle, 
        produits: panier, 
        total: totalGeneral, 
        devise: deviseActuelle,
        taux: taux
    });
    localStorage.setItem('operations', JSON.stringify(operations));
    
    panier = []; 
    afficherPanier();
    alert("Opération enregistrée avec succès !");
}

function viderPanier() {
    if(confirm("Vider le panier actuel ?")) {
        panier = [];
        afficherPanier();
    }
}
