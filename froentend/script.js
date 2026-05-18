const API = 'http://127.0.0.1:5000/data';

let barChart, pieChart;

function loadData(category = "") {

    let url = API;

    if (category) {
        url += `?category=${category}`;
    }

    fetch(url)
        .then(res => res.json())
        .then(data => {

            let total = 0;
            let labels = [];
            let values = [];
            let output = '';

            data.forEach(item => {
                total += item.amount;
                labels.push(item.category);
                values.push(item.amount);

                output += `
                    <div class="card">
                        ${item.category}<br>₹ ${item.amount}
                    </div>
                `;
            });

            document.getElementById('data').innerHTML = output;

            document.getElementById('total').innerText = total;

            let maxIndex = values.indexOf(Math.max(...values));
            document.getElementById('top').innerText = labels[maxIndex];

            document.getElementById('avg').innerText =
                (total / values.length).toFixed(2);

            renderCharts(labels, values);
        })
        .catch(err => {
            console.error("Fetch error:", err);
        });
}

function renderCharts(labels, values) {

    if (barChart) barChart.destroy();
    if (pieChart) pieChart.destroy();

    barChart = new Chart(document.getElementById('barChart'), {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Sales',
                data: values
            }]
        }
    });

    pieChart = new Chart(document.getElementById('pieChart'), {
        type: 'pie',
        data: {
            labels: labels,
            datasets: [{
                data: values
            }]
        }
    });
}

// FILTER EVENT
document.getElementById('filter').addEventListener('change', (e) => {
    loadData(e.target.value);
});

// INITIAL LOAD
loadData();