let operations = JSON.parse(localStorage.getItem('operations')) || [];
let panier = []; 

function ajout() {
    let n = document.getElementById('n').value;
    let p = parseFloat(document.getElementById('p').value);
    let q = parseInt(document.getElementById('q').value);
    let devise = document.getElementById('devise-produit').value;
    
    if (!n || isNaN(p) || p <= 0) { alert('Remplis bien le produit et le prix'); return; }
    
    // On calcule le total de la ligne selon sa devise
    let totalLigne = p * q;
    
    panier.push({ n, p, q, totalLigne, devise });
    
    document.getElementById('n').value = '';
    document.getElementById('p').value = '';
    document.getElementById('q').value = '1';
    afficherPanier();
}

function afficherPanier() {
    let html = '<table><tr><th>Produit</th><th>Prix</th><th>Qté</th><th>Total</th></tr>';
    let totalFC = 0;
    let taux = parseFloat(document.getElementById('taux').value) || 2800;

    panier.forEach(item => {
        // Conversion automatique pour le total général en FC
        let montantEnFC = item.devise === '$' ? item.totalLigne * taux : item.totalLigne;
        totalFC += montantEnFC;
        
        html += `<tr><td>${item.n}</td><td>${item.p} ${item.devise}</td><td>${item.q}</td><td>${item.totalLigne} ${item.devise}</td></tr>`;
    });
    
    document.getElementById('liste').innerHTML = html + '</table>';
    document.getElementById('s').innerHTML = totalFC + " FC"; // Total global converti en FC
}

function validerOperation() {
    if (panier.length === 0) { alert("Panier vide"); return; }
    
    let taux = parseFloat(document.getElementById('taux').value) || 2800;
    let totalFC = 0;
    
    panier.forEach(item => {
        let montantEnFC = item.devise === '$' ? item.totalLigne * taux : item.totalLigne;
        totalFC += montantEnFC;
    });

    let dateActuelle = new Date().toLocaleString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute:'2-digit' });
    
    // On sauvegarde TOUTE l'opération (le lot) d'un coup
    operations.push({ date: dateActuelle, produits: panier, totalFC: totalFC, tauxUtilise: taux });
    localStorage.setItem('operations', JSON.stringify(operations));
    
    panier = []; 
    afficherPanier();
    alert("Opération enregistrée avec succès !");
}
