function ah() {
    let operations = JSON.parse(localStorage.getItem('operations')) || [];
    let zone = document.getElementById('hist');
    let html = '';

    if (operations.length === 0) {
        zone.innerHTML = '<p>Aucune opération enregistrée pour le moment.</p>';
        return;
    }

    for (let i = operations.length - 1; i >= 0; i--) {
        let op = operations[i];
        html += `<div style="border: 2px solid #2c3e50; margin-bottom: 15px; padding: 10px; border-radius: 8px; background: #f9f9f9;">`;
        html += `<h4 style="background: #2c3e50; color: white; padding: 5px; margin-top: 0;">Opération du : ${op.date}</h4>`;
        
        op.produits.forEach(p => {
            html += `<p style="margin: 5px 0;">- ${p.n} : ${p.q} x ${p.p} ${p.devise} = ${p.totalLigne} ${p.devise}</p>`;
        });

        html += `<hr><p style="color: green; font-weight: bold; text-align: right;">TOTAL (converti) : ${op.totalFC} FC</p>`;
        html += `</div>`;
    }

    zone.innerHTML = html;
}

function vh() {
    if (confirm('Supprimer tout l\'historique ?')) {
        localStorage.removeItem('operations');
        ah();
    }
}
ah();
