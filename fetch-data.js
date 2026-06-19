document.addEventListener("DOMContentLoaded", function () {
    const remoteJSON = [
        "https://lacmta.github.io/data-safety/processed/arrests.json",
        "https://lacmta.github.io/data-safety/processed/crimes.json",
        "https://lacmta.github.io/data-safety/processed/fare.json",
        "https://lacmta.github.io/data-safety/processed/ridership.json"
    ];

    const fetchExternalData = () => {
        let fetchArray = []
        remoteJSON.forEach((elem) => {
            let f = fetch(elem);
            fetchArray.push(f);
        });
        return Promise.all(fetchArray).then(results => Promise.all(
            results.map(result => result.json())
        ))
    };

    fetchExternalData().then((response) => {
        const arrestsData = response[0];
        const crimesData = response[1];
        const fareData = response[2];
        const ridershipData = response[3];
        // console.log(response);

        

        // ---------------------------------------------------------------
        // 1. Define each "data source" the filter can switch between.
        //    Each one is a complete Chart.js `data` object (labels + datasets).
        // ---------------------------------------------------------------
        const dataSources = {
            northAmerica: {
                labels: ['Q1', 'Q2', 'Q3', 'Q4'],
                datasets: [
                    { label: 'Product A', data: [30, 40, 35, 50], backgroundColor: '#4e79a7' },
                    { label: 'Product B', data: [20, 25, 30, 28], backgroundColor: '#f28e2b' },
                    { label: 'Product C', data: [15, 20, 18, 22], backgroundColor: '#e15759' },
                ],
            },
            europe: {
                labels: ['Q1', 'Q2', 'Q3', 'Q4'],
                datasets: [
                    { label: 'Product A', data: [18, 22, 19, 26], backgroundColor: '#4e79a7' },
                    { label: 'Product B', data: [12, 14, 17, 15], backgroundColor: '#f28e2b' },
                    { label: 'Product C', data: [25, 28, 24, 30], backgroundColor: '#e15759' },
                ],
            },
            asia: {
                labels: ['Q1', 'Q2', 'Q3', 'Q4'],
                datasets: [
                    { label: 'Product A', data: [40, 38, 45, 52], backgroundColor: '#4e79a7' },
                    { label: 'Product B', data: [33, 35, 30, 40], backgroundColor: '#f28e2b' },
                    { label: 'Product C', data: [10, 12, 14, 11], backgroundColor: '#e15759' },
                ],
            },
        };

        // ---------------------------------------------------------------
        // 2. Create the chart once, using whichever source is the default.
        //    The `stacked: true` setting on both axes is what makes the
        //    bar segments stack instead of sitting side by side.
        // ---------------------------------------------------------------
        const ctx = document.getElementById('salesChart').getContext('2d');

        const salesChart = new Chart(ctx, {
            type: 'bar',
            data: dataSources.northAmerica, // initial/default data source
            options: {
                responsive: true,
                plugins: {
                    title: { display: true, text: 'Quarterly Sales by Product' },
                },
                scales: {
                    x: { stacked: true },
                    y: { stacked: true, beginAtZero: true },
                },
            },
        });

        // ---------------------------------------------------------------
        // 3. When the filter changes, swap chart.data for the matching
        //    source and call chart.update() to redraw — no need to
        //    rebuild the chart instance from scratch.
        // ---------------------------------------------------------------
        document.getElementById('regionFilter').addEventListener('change', (event) => {
            const selectedRegion = event.target.value;
            salesChart.data = dataSources[selectedRegion];
            salesChart.update();
        });

        let buttonsCrime = document.querySelectorAll('#crime button');
        buttonsCrime.forEach(elem => {
            elem.addEventListener('click', event => {
                const filter = event.target.getAttribute('data-filter');
                
            });
        });

    });
});