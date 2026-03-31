const tableBody = document.querySelector('.temp-content');
const dagar = ['Söndag', 'Måndag', 'Tisdag', 'Onsdag', 'Torsdag', 'Fredag', 'Lördag'];


dagar.forEach((dag, i) => {
    // Sinus-matte: 15 är medeltemp, 5 är hur mycket det svänger
    // i * 0.8 justerar hur snabbt kurvan svänger över veckan
    const temp = (15 + Math.sin(i * 0.2) * 5).toFixed(1);
    
    // Välj ikon baserat på temperatur
    let ikon = temp > 15 ? '☀️' : '☁️';

    // Skapa HTML-strängen för raden
    const rad = `
        <tr>
            <td>${dag}</td>
            <td>${temp}°C</td>
            <td>${ikon}</td>
        </tr>
    `;

    // Lägg till raden i tabellen
    tableBody.innerHTML += rad;

});
    // skapar dagens datum
    const idag = new Date(); 
    // skaffar dagens index, söndag = 0, måndag = 1.
    const dagindex = idag.getDay();

    
    const tempIdag = (15 + Math.sin(dagindex * 0.2) * 5).toFixed(1);
    let ikonIdag = tempIdag > 15 ? '☀️' : '☁️';
    const veckodag = dagar[dagindex];

    const box = document.getElementById('oversight-content')

    /*
        const head = `
            <th>${veckodag}</th>
        `;
    */
        const rad = `
        <th>${veckodag}</th>
        <tr>
            <td>${tempIdag}°C</td>
            <td>${ikonIdag}</td>
        </tr>`;
        //box.innerHTML += head;
        box.innerHTML += rad;

