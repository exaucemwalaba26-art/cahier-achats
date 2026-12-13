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
        
        // On met un fond blanc obligatoire pour le PDF
        html += `<div id="op-${i}" style="border: 2px solid #2c3e50; margin-bottom: 15px; padding: 15px; border-radius: 8px; background: #ffffff;">`;
        html += `<h3 style="background: #2c3e50; color: white; padding: 8px; margin-top: 0; border-radius: 4px; text-align: center;">Reçu d'achat : ${op.date}</h3>`;
        
        html += `<table style="width: 100%; border-collapse: collapse; margin-bottom: 10px;">`;
        html += `<tr style="background: #eee;"><th style="padding: 5px; text-align: left;">Produit</th><th style="padding: 5px; text-align: right;">Prix</th><th style="padding: 5px; text-align: center;">Qté</th><th style="padding: 5px; text-align: right;">Total</th></tr>`;
        
        op.produits.forEach(p => {
            html += `<tr style="border-bottom: 1px solid #ddd;">
                        <td style="padding: 8px;">${p.n}</td>
                        <td style="padding: 8px; text-align: right;">${p.p} ${p.devise}</td>
                        <td style="padding: 8px; text-align: center;">${p.q}</td>
                        <td style="padding: 8px; text-align: right; font-weight: bold;">${p.totalLigne} ${p.devise}</td>
                     </tr>`;
        });
        html += `</table>`;

        html += `<h3 style="color: green; text-align: right; margin: 5px 0;">TOTAL : ${op.total} ${op.devise}</h3>`;
        
        if (op.taux > 0) {
            let conversion = op.devise === 'FC' ? (op.total / op.taux).toFixed(2) + ' $' : (op.total * op.taux) + ' FC';
            html += `<p style="color: gray; font-style: italic; font-size: 0.8em; text-align: right; margin-top: 0;">(Env. ${conversion})</p>`;
        }

        // Bouton PDF individuel
        html += `<button onclick="telechargerUnPDF('op-${i}', 'Recu_${op.date.replace(/[/: ]/g, '-')}')" style="background: #e74c3c; color: white; padding: 8px; width: 100%; border-radius: 5px; border: none; margin-top: 15px; cursor: pointer; font-weight: bold;">📥 Télécharger ce reçu (PDF)</button>`;
        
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

// --- LOGIQUE DE TÉLÉCHARGEMENT EN PDF ---

function telechargerUnPDF(idElement, nomFichier) {
    let element = document.getElementById(idElement);
    
    let options = {
        margin:       10,
        filename:     nomFichier + '.pdf',
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2 },
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    // Générer le PDF
    html2pdf().set(options).from(element).save();
}

function telechargerTout() {
    let zone = document.getElementById('hist');
    if (zone.innerHTML.includes("Aucune opération")) { alert("Aucune donnée à télécharger."); return; }

    let options = {
        margin:       10,
        filename:     'Historique_Complet.pdf',
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2 },
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    html2pdf().set(options).from(zone).save();
}

// Lancer l'affichage
ah();
