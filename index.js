const fs = require('fs');
const Papa = require('papaparse');

const filePaths = {
    "ridership": {
        "raw": "Ridership.csv",
        "processed": "ridership.json"
    },
    "crimes": {
        "raw": "Total_Crime_Monthly.csv",
        "processed": "crimes.json"
    },
    "fare": {
        "processed": "fare.json"
    },
    "arrests": {
        "raw": "Arrests_and_Demo_Monthly.csv",
        "processed": "arrests.json"
    }
};

/************************
 * Create data files for arrests
 ************************/
function processArrestsData() {
    try {
        const ArrestsFile = fs.createReadStream(`raw/${filePaths.arrests.raw}`);

        Papa.parse(ArrestsFile, {
            header: true,
            complete: function (results, file) {
                const ArrestsData = results.data.reduce((accumulator, currentValue) => {
                    const year = currentValue['year'];
                    const month = currentValue['month'];
                    const mode = currentValue['transport_type'];
                    const count = parseInt(currentValue['arrest_count'].replaceAll(',', ''));

                    if (!accumulator[year]) {
                        accumulator[year] = {};
                    }

                    if (!accumulator[year][month]) {
                        accumulator[year][month] = {};
                    }

                    if (!accumulator[year][month][mode]) {
                        accumulator[year][month][mode] = 0;
                    }

                    accumulator[year][month][mode] += count;

                    return accumulator;
                }, {});

                fs.writeFile(`processed/${filePaths.arrests.processed}`, JSON.stringify(ArrestsData), err => {
                    if (err) { console.error(err); } else {
                        console.log(`processed/${filePaths.arrests.processed} written successfully`);
                    }
                });
            }
        });
    } catch (error) {
        console.error(error);
    }
}


/************************
 * Create data files for total crimes and fare evasion ("trespassing")
 ************************/
function processCrimesData() {
    try {
        const CrimesFile = fs.createReadStream(`raw/${filePaths.crimes.raw}`);

        Papa.parse(CrimesFile, {
            header: true,
            complete: function (results, file) {
                const CrimeData = results.data.reduce((accumulator, currentValue) => {
                    const year = currentValue['year'];
                    const month = currentValue['month'];
                    const mode = currentValue['transport_type'];
                    const category = currentValue['ucr'];
                    const type = currentValue['crime_name'];
                    const count = parseInt(currentValue['crime_count'].replaceAll(',', ''));

                    // Crimes data

                    if (!accumulator['crimes']) {
                        accumulator['crimes'] = {};
                    }

                    if (!accumulator['crimes'][year]) {
                        accumulator['crimes'][year] = {};
                    }

                    if (!accumulator['crimes'][year][month]) {
                        accumulator['crimes'][year][month] = {};
                    }

                    if (!accumulator['crimes'][year][month][mode]) {
                        accumulator['crimes'][year][month][mode] = {};
                    }

                    if (!accumulator['crimes'][year][month][mode][category]) {
                        accumulator['crimes'][year][month][mode][category] = 0;
                    }

                    if (!accumulator['crimes'][year][month][mode]['total']) {
                        accumulator['crimes'][year][month][mode]['total'] = 0;
                    }

                    accumulator['crimes'][year][month][mode][category] += count;
                    accumulator['crimes'][year][month][mode]['total'] += count;

                    // fare evasion data

                    if (!accumulator['fare']) {
                        accumulator['fare'] = {};
                    }

                    if (!accumulator['fare'][year]) {
                        accumulator['fare'][year] = {};
                    }

                    if (!accumulator['fare'][year][month]) {
                        accumulator['fare'][year][month] = {};
                    }

                    if (!accumulator['fare'][year][month][mode]) {
                        accumulator['fare'][year][month][mode] = 0;
                    }

                    if (type == 'Trespassing') {
                        accumulator['fare'][year][month][mode] += count;
                    }

                    return accumulator;
                }, {});

                // Modify for chart.js format
                let crimeDataSource = {
                    'all': {},
                    'bus': {},
                    'rail': {}
                };





                fs.writeFile(`processed/${filePaths.crimes.processed}`, JSON.stringify(CrimeData.crimes), err => {
                    if (err) { console.error(err); } else {
                        console.log(`processed/${filePaths.crimes.processed} written successfully`);
                    }
                });

                fs.writeFile(`processed/${filePaths.fare.processed}`, JSON.stringify(CrimeData.fare), err => {
                    if (err) { console.error(err); } else {
                        console.log(`processed/${filePaths.fare.processed} written successfully`);
                    }
                });
            }
        });

    } catch (error) {
        console.error(error);
    }
}

/************************
 * Create data files for ridership
 ************************/
function processRidershipData() {
    try {
        const RidershipFile = fs.createReadStream(`raw/${filePaths.ridership.raw}`);

        Papa.parse(RidershipFile, {
            header: true,
            complete: function (results, file) {
                const RidershipData = results.data.reduce((accumulator, currentValue) => {
                    const year = currentValue['year'];
                    const month = currentValue['monthnumber'];
                    const mode = currentValue['mode'];
                    const count = parseInt(currentValue['riderstotal'].replaceAll(',', ''));

                    if (!accumulator[year]) {
                        accumulator[year] = {};
                    }

                    if (!accumulator[year][month]) {
                        accumulator[year][month] = {};
                    }

                    if (!accumulator[year][month][mode]) {
                        accumulator[year][month][mode] = 0;
                    }

                    accumulator[year][month][mode] += count;

                    return accumulator;
                }, {});

                fs.writeFile(`processed/${filePaths.ridership.processed}`, JSON.stringify(RidershipData), err => {
                    if (err) { console.error(err); } else {
                        console.log(`processed/${filePaths.ridership.processed} written successfully`);
                    }
                });
            }
        });
    } catch (error) {
        console.error(error);
    }
}

processRidershipData();
processCrimesData();
processArrestsData();