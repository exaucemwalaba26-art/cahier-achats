function ah() {
    let operations = JSON.parse(localStorage.getItem('operations')) || [];
    let zone = document.getElementById('hist');
    let html = '';

    if (operations.length === 0) {
        zone.innerHTML = '<p style="text-align:center;">Aucune opération enregistrée pour le moment.</p>';
        return;
    }

    for (let i = operations.length - 1; i >= 0; i--) {
        let op = operations[i];
        html += `<div style="border: 2px solid #2c3e50; margin-bottom: 15px; padding: 10px; border-radius: 8px; background: #f9f9f9;">`;
        html += `<h4 style="background: #2c3e50; color: white; padding: 8px; margin-top: 0; border-radius: 4px;">Opération du : ${op.date}</h4>`;
        
        op.produits.forEach(p => {
            html += `<p style="margin: 5px 0; border-bottom: 1px dashed #ddd;">- ${p.n} : ${p.q} x ${p.p} ${p.devise} = <b>${p.totalLigne} ${p.devise}</b></p>`;
        });

        html += `<hr>`;
        html += `<p style="color: green; font-weight: bold; text-align: right;">TOTAL : ${op.total} ${op.devise}</p>`;
        
        if (op.taux > 0) {
            let conversion = op.devise === 'FC' ? (op.total / op.taux).toFixed(2) + ' $' : (op.total * op.taux) + ' FC';
            html += `<p style="color: gray; font-style: italic; font-size: 0.8em; text-align: right;">(Env. ${conversion})</p>`;
        }

        // Bouton Télécharger
        html += `<button onclick="telechargerUneOperation(${i})" style="background: #2c3e50; color: white; padding: 8px; width: 100%; border-radius: 5px; border: none; margin-top: 10px; cursor: pointer;">📥 Télécharger cette opération (Excel)</button>`;
        
        html += `</div>`;
    }

    zone.innerHTML = html;
}

function vh() {
    if (confirm('⚠️ Supprimer tout l\'historique ? Cette action est irréversible.')) {
        localStorage.removeItem('operations');
        ah();
    }
}

// --- TÉLÉCHARGEMENT EXCEL (CSV) ---
function telechargerUneOperation(index) {
    let operations = JSON.parse(localStorage.getItem('operations')) || [];
    let op = operations[index];
    
    let csv = "Produit,Prix,Quantite,Total,Devise\n";
    op.produits.forEach(p => {
        csv += `"${p.n}",${p.p},${p.q},${p.totalLigne},${p.devise}\n`;
    });
    csv += `\nTOTAL GENERAL,,,${op.total},${op.devise}\n`;
    
    let nomFichier = `Operation_${op.date.replace(/[/: ]/g, '-')}.csv`;
    lancerTelechargement(csv, nomFichier);
}

function telechargerTout() {
    let operations = JSON.parse(localStorage.getItem('operations')) || [];
    if (operations.length === 0) { alert("Aucune donnée à télécharger."); return; }

    let csv = "Date,Produit,Prix,Quantite,Total,Devise\n";
    operations.forEach(op => {
        op.produits.forEach(p => {
            csv += `"${op.date}","${p.n}",${p.p},${p.q},${p.totalLigne},${p.devise}\n`;
        });
    });
    
    lancerTelechargement(csv, `Historique_Complet.csv`);
}

function lancerTelechargement(contenu, nomFichier) {
    let blob = new Blob([contenu], { type: 'text/csv;charset=utf-8;' });
    let lien = document.createElement("a");
    let url = URL.createObjectURL(blob);
    lien.setAttribute("href", url);
    lien.setAttribute("download", nomFichier);
    document.body.appendChild(lien);
    lien.click();
    document.body.removeChild(lien);
}

// Lancer l'affichage au chargement
ah();
