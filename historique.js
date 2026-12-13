function ah() {
    let operations = JSON.parse(localStorage.getItem('operations')) || [];
    let zone = document.getElementById('hist');
    let html = '';

    if (operations.length === 0) {
        zone.innerHTML = '<p>Aucune opération enregistrée.</p>';
        return;
    }

    for (let i = operations.length - 1; i >= 0; i--) {
        let op = operations[i];
        html += `<div style="border: 2px solid #2c3e50; margin-bottom: 15px; padding: 10px; border-radius: 8px; background: #f9f9f9;">`;
        html += `<h4 style="background: #2c3e50; color: white; padding: 5px; margin-top: 0;">Opération du : ${op.date}</h4>`;
        
        op.produits.forEach(p => {
            html += `<p style="margin: 5px 0;">- ${p.n} : ${p.q} x ${p.p} ${p.devise} = ${p.totalLigne} ${p.devise}</p>`;
        });

        html += `<hr>`;
        html += `<p style="color: green; font-weight: bold; text-align: right;">TOTAL : ${op.total} ${op.devise}</p>`;
        
        // Affichage de la conversion
        if (op.taux > 0) {
            let conversion = op.devise === 'FC' ? (op.total / op.taux).toFixed(2) + ' $' : (op.total * op.taux) + ' FC';
            html += `<p style="color: gray; font-style: italic; font-size: 0.8em; text-align: right;">(Env. ${conversion})</p>`;
        }
        
        html += `</div>`;
    }

    zone.innerHTML = html;
}
