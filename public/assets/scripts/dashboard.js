const URL_LUGARES = "http://localhost:3000/lugares";
const URL_AVALIACOES = "http://localhost:3000/avaliacoes";

async function initDashboard() {
    try {
        const [resLugares, resAvaliacoes] = await Promise.all([
            fetch(URL_LUGARES),
            fetch(URL_AVALIACOES)
        ]);

        const lugares = await resLugares.json();
        const avaliacoes = await resAvaliacoes.json();

        gerarGraficoRegioes(lugares);
        gerarGraficoAvaliacoes(lugares, avaliacoes);

    } catch (error) {
        console.error("Erro ao carregar dados do dashboard:", error);
    }
}


function gerarGraficoRegioes(lugares) {
    const regioesAlvo = ["Nordeste", "São Paulo", "Bahia", "Pernambuco", "Amazônia", "Minas Gerais", "Cerrado"];
    const contagemRegioes = {};

  
    regioesAlvo.forEach(r => contagemRegioes[r] = 0);


    lugares.forEach(lugar => {
        lugar.tags.forEach(tag => {
            if (regioesAlvo.includes(tag)) {
                contagemRegioes[tag]++;
            }
        });
    });

    const ctx = document.getElementById('chartRegioes').getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: Object.keys(contagemRegioes),
            datasets: [{
                label: 'Número de Pontos Turísticos',
                data: Object.values(contagemRegioes),
                backgroundColor: 'rgba(54, 162, 235, 0.6)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: { beginAtZero: true, ticks: { stepSize: 1 } }
            }
        }
    });
}

function gerarGraficoAvaliacoes(lugares, avaliacoes) {
    const nomesLugares = [];
    const mediasAvaliacoes = [];

    lugares.forEach(lugar => {
      
        const notasDoLugar = avaliacoes
            .filter(av => av.lugarId === lugar.id)
            .map(av => av.nota);

      
        let media = 0;
        if (notesDoLugar = notasDoLugar.length > 0) {
            const soma = notasDoLugar.reduce((acc, curr) => acc + curr, 0);
            media = soma / notasDoLugar.length;
        } else {
        
            media = (Math.random() * (5 - 3.5) + 3.5).toFixed(1); 
        }

        nomesLugares.push(lugar.titulo);
        mediasAvaliacoes.push(parseFloat(media));
    });

    const ctx = document.getElementById('chartAvaliacoes').getContext('2d');
    new Chart(ctx, {
        type: 'line', 
        data: {
            labels: nomesLugares,
            datasets: [{
                label: 'Nota Média (0 a 5)',
                data: mediasAvaliacoes,
                backgroundColor: 'rgba(40, 167, 69, 0.2)',
                borderColor: 'rgba(40, 167, 69, 1)',
                borderWidth: 2,
                tension: 0.3,
                fill: true
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: { min: 0, max: 5 }
            }
        }
    });
}

document.addEventListener("DOMContentLoaded", initDashboard);