

    
let operations = JSON.parse(localStorage.getItem('operations')) || [];
let panier = []; 

function ajout() {
    let n = document.getElementById('n').value;
    let p = parseFloat(document.getElementById('p').value);
    let q = parseInt(document.getElementById('q').value);
    
    // On prend la devise choisie en haut du formulaire
    let deviseChoisie = document.getElementById('devise').value;

    if (!n || isNaN(p) || p <= 0) { alert('Remplis bien le produit et le prix'); return; }
    
    let totalLigne = p * q;
    panier.push({ n, p, q, totalLigne, devise: deviseChoisie });
    
    document.getElementById('n').value = '';
    document.getElementById('p').value = '';
    document.getElementById('q').value = '1';
    afficherPanier();
}

function afficherPanier() {
    let html = '<table><tr><th>Produit</th><th>Prix</th><th>Qté</th><th>Total</th></tr>';
    let totalGeneral = 0;
    let deviseActuelle = document.getElementById('devise').value;
    let taux = parseFloat(document.getElementById('taux').value) || 0;

    panier.forEach(item => {
        totalGeneral += item.totalLigne;
        html += `<tr><td>${item.n}</td><td>${item.p} ${item.devise}</td><td>${item.q}</td><td>${item.totalLigne} ${item.devise}</td></tr>`;
    });
    
    document.getElementById('liste').innerHTML = html + '</table>';
    
    // Affichage du total selon la devise
    let texteTotal = `TOTAL : ${totalGeneral} ${deviseActuelle}`;
    
    // Si l'utilisateur a mis un taux, on affiche la conversion
    if (taux > 0) {
        if (deviseActuelle === 'FC') {
            texteTotal += `<br><span style="font-size: 0.7em; color: gold;">(Env. ${(totalGeneral / taux).toFixed(2)} $)</span>`;
        } else {
            texteTotal += `<br><span style="font-size: 0.7em; color: gold;">(Env. ${(totalGeneral * taux)} FC)</span>`;
        }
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
