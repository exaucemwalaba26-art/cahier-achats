<!-- Champ pour le taux de change -->
<div style="margin-bottom: 15px; text-align: center; background: #eee; padding: 10px; border-radius: 5px;">
    <label for="taux" style="font-weight: bold;">Taux du jour (1$ = ? FC) :</label>
    <input type="number" id="taux" value="2800" style="padding: 5px; width: 100px;">
</div>

<div class="input-group" style="display: flex; flex-wrap: wrap; gap: 10px; justify-content: center;">
    <input type="text" id="n" placeholder="Nom du produit" style="width: 100%;">
    <input type="number" id="p" placeholder="Prix" style="width: 45%;">
    
    <!-- Choix de la devise pour ce produit précis -->
    <select id="devise-produit" style="width: 45%; padding: 8px;">
        <option value="FC">FC</option>
        <option value="$">$</option>
    </select>
    
    <input type="number" id="q" placeholder="Qté" value="1" style="width: 100%;">
    <button onclick="ajout()" style="width: 100%;">Ajouter le produit</button>
</div>

<button onclick="validerOperation()" style="background: blue; color: white; padding: 10px; width: 100%; margin-top: 10px;">Enregistrer l'opération</button>
