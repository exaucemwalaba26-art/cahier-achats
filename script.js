let operations = JSON.parse(localStorage.getItem('operations')) || [];
let panier = []; 

function ajout() {
    // --- C'EST ICI LE TEST ---
    let n = document.getElementById('n');
    let p = document.getElementById('p');
    let q = document.getElementById('q');
    let devise = document.getElementById('devise'); // Vérifie bien que ton select a id="devise"

    if (!n || !p || !q || !devise) {
        alert("ERREUR : Un des champs n'a pas été trouvé dans le HTML (vérifie les id='n', 'p', 'q', 'devise')");
        return;
    }

    let nom = n.value;
    let prix = parseFloat(p.value);
    let qte = parseInt(q.value);
    let deviseChoisie = devise.value;

    if (!nom || isNaN(prix) || isNaN(qte) || prix <= 0) { 
        alert('Remplis bien le produit et le prix'); 
        return; 
    }
    
    let totalLigne = prix * qte;
    panier.push({ n: nom, p: prix, q: qte, totalLigne, devise: deviseChoisie });
    
    document.getElementById('n').value = '';
    document.getElementById('p').value = '';
    document.getElementById('q').value = '1';
    afficherPanier();
}

function afficherPanier() {
    let html = '<table><tr><th>Produit</th><th>Prix</th><th>Qté</th><th>Total</th></tr>';
    let totalGeneral = 0;
    let taux = parseFloat(document.getElementById('taux').value) || 0;
    let deviseActuelle = document.getElementById('devise').value;

    panier.forEach(item => {
        totalGeneral += item.totalLigne;
        html += `<tr><td>${item.n}</td><td>${item.p} ${item.devise}</td><td>${item.q}</td><td>${item.totalLigne} ${item.devise}</td></tr>`;
    });
    
    document.getElementById('liste').innerHTML = html + '</table>';
    
    let texteTotal = `TOTAL : ${totalGeneral} ${deviseActuelle}`;
    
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
