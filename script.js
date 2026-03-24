const tableBody = document.querySelector('.temp-content');
const dagar = ['Måndag', 'Tisdag', 'Onsdag', 'Torsdag', 'Fredag', 'Lördag', 'Söndag'];

dagar.forEach((dag, i) => {
    // Sinus-matte: 15 är medeltemp, 5 är hur mycket det svänger
    // i * 0.8 justerar hur snabbt kurvan svänger över veckan
    const temp = (15 + Math.sin(i * 0.8) * 5).toFixed(1);
    
    // Välj ikon baserat på temperatur
    let ikon = temp > 15 ? '☀️' : '☁️';

    // Skapa HTML-strängen för raden
    const row = `
        <tr>
            <td>${dag}</td>
            <td>${temp}°C</td>
            <td>${ikon}</td>
        </tr>
    `;

    // Lägg till raden i tabellen
    tableBody.innerHTML += row;
});