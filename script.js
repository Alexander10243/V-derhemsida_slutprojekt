// Allmänna variabler
const dagar = ['Söndag', 'Måndag', 'Tisdag', 'Onsdag', 'Torsdag', 'Fredag', 'Lördag'];
// skapar dagens datum
const idag = new Date(); 
// skaffar dagens index, söndag = 0, måndag = 1 osv.
const dagindex = idag.getDay();
const veckodag = dagar[dagindex];

// Kör logiken för respektive sida användaren befinner sig på.
if (window.location.pathname.includes("index.html")) {
    IndexSidalogik();
}
if (window.location.pathname.includes("tabell.html")) {
    TabellSidaLogik();
}
if (window.location.pathname.includes("diagram.html")) {
    DiagramSidaLogik();
}


function IndexSidalogik() {
    const tableBody = document.querySelector('.temp-content');
    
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

        // Lägger till rad-innehållet i tabellen
        tableBody.innerHTML += rad;

});


    // Sinusmatten för den specifika dagen, t.ex. fredag.
    const tempIdag = (15 + Math.sin(dagindex * 0.2) * 5).toFixed(1);
    let ikonIdag = tempIdag > 15 ? '☀️' : '☁️';


// Innehållet i översikts rutan.
    const box = document.getElementById('oversight-content');

        const rad = `
        <tr>
            <td><strong>${veckodag}</strong></td>
            <td>${tempIdag}°C</td>
            <td>${ikonIdag}</td>
        </tr>`;
  
        box.innerHTML += rad;
}



        function TabellSidaLogik() {

        const tableHead1 = document.getElementById('table-head-content-day1');
        const tableHead2 = document.getElementById('table-head-content-day2');
        const tableBody1 = document.getElementById('table-body-content-day1');
        const tableBody2 = document.getElementById('table-body-content-day2');

        // Säkerhet för morgondagen, lördag = 6 morgondagen/söndag != 7, söndag = 0. Finns ingen plats 7 i arrayen dagar.
        const morgondagen = dagar[(dagindex + 1) % 7];
        
        // Array som innehåller alla klockslag från 00 till 23.
        const klockslag = Array.from({ length: 24 }, (_, i) => i.toString().padStart(2, '0'));

        // Table head content
        const TableHeadContent1 = `
            <th>${veckodag}</th>
            `;
        // injicerar till HTML:en
        tableHead1.innerHTML += TableHeadContent1;

        klockslag.forEach((klocka, i) => {
            
        const temp = (15 + Math.sin((i - 9) * (2 * Math.PI / 24)) * 5).toFixed(1);
        let ikon = temp > 15 ? '☀️' : '☁️';
            //Tabell innehållet på "Tabell"-sidan
        const TableBodyContent1 = `
            <tr>
                <td>${klocka}</td>
                <td>${temp}°C</td>
                <td>${ikon}</td>
            </tr>

        `;
            // injicerar till HTML:en
            tableBody1.innerHTML += TableBodyContent1;
        });

        const TableHeadContent2 = `
            <th>${morgondagen}</th>
            `;

        tableHead2.innerHTML += TableHeadContent2;

        // Skapar en nu sinuskurva, som är baserat på ett dygn.
        klockslag.forEach((klocka, i) => {

        const temp = (15 + Math.sin((i - 9) * (2 * Math.PI / 24)) * 4.6).toFixed(1);
        let ikon = temp > 13.8 ? '☀️' : '☁️';

        const TableBodyContent2 = `
            <tr>
                <td>${klocka}</td>
                <td>${temp}°C</td>
                <td>${ikon}</td>
            </tr>
        `;

            tableBody2.innerHTML += TableBodyContent2;
        });

        }


        
function DiagramSidaLogik() {

const temperaturer = [];
const ctx = document.getElementById('diagram').getContext('2d');

  dagar.forEach((dag, i) => {
    // Sinus-matte: 15 är medeltemp, 5 är hur mycket det svänger
    // i * 0.8 justerar hur snabbt kurvan svänger över veckan
    const temp = (15 + Math.sin(i * 0.2) * 5).toFixed(1);
    // Lägger inna alla temp värden i tabellen temperatur.
    temperaturer.push(temp);

  });

        new Chart(ctx, {
            // Bestämmer diagramtyp.
            type: 'line', 
            // Definerar data och utseendet på linjen.
            data: {
                //Ettiketerna längs X-axeln.
                labels: dagar,
                datasets: [{
                    // Namnet som visas i legenden.
                    label: 'Temperatur under veckan',
                    // Siffervärderna
                    data: temperaturer,
                    // Gör linjen mjuk och fin.
                    tension: 0.4,
                    // färgen på legenden.
                    backgroundColor: [
                        'rgba(255, 99, 132, 0.6)'
                    ], 
                    // Linjens färg, med 80% opacitet.
                    borderColor: 'rgba(0, 0, 0, 0.8)',
                    borderWidth: 4
                }]
            },
            options: {
                // Gör så att diagrammet anpassar sin storlek efter containern.
                responsive: true,
                plugins: {
                    legend: {
                        labels: {
                            // // Justerar texten på legenden
                            font: {
                                size: 30,
                                weight: 'bold'
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        ticks: {
                            // Justerar texten på diagrammets Y-axel
                            font: {
                                size: 25
                            }
                        }
                    },
                    x: {
                        ticks: {
                            // Justerar texten på diagrammets X-axel
                            font: {
                                size: 25
                            }
                        }
                    }
                }
            }
        });
}


        
      


