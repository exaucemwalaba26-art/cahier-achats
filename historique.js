function ah() {
    let h = JSON.parse(localStorage.getItem('h')) || [];
    let zone = document.getElementById('hist');
    let deviseActuelle = localStorage.getItem('maDevise') || 'FC';
    if (h.length === 0) {
        zone.innerHTML = '<p class="message-vide"> Aucun achat</p>';
        return;
    }
    let html = '';
    let total = 0;
    for (let i = h.length - 1; i >= 0; i--) {
        let e = h[i];
        total += e.t;
        html += `<div class="historique-item">
            <div><span>${e.n}</span> <span style="color:gray;
                                     margin-left:10px;">

         ${e.q} x ${e.p}</span></div>
         <div><span style="color:green;
                            font-weight:bold;">
                            
        ${e.t}</span> <span style="color:gray;
                                  font-size:0.9em;">
         ${e.d}</span></div>
        </div>`;
    }
    html += `<div style="background:darkblue;
                         color:gold;
                         padding:15px;
                         border-radius:8px;
                         text-align:center;
                         font-size:1.5em;
                         margin-top:20px;"> 
                         TOTAL GLOBAL : ${total}</div>`;
    zone.innerHTML = html;
}

function vh() {
    if (confirm('Supprimer tout l\'historique ?')) {
        localStorage.removeItem('h');
        ah();
    }
}

ah();
