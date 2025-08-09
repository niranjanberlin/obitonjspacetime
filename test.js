function addDays(date, days) {
    let result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
}

function formatDate(date) {
    let d = new Date(date);
    let month = '' + (d.getMonth() + 1);
    let day = '' + d.getDate();
    let year = d.getFullYear();

    if (month.length < 2) month = '0' + month;
    if (day.length < 2) day = '0' + day;

    return [year, month, day].join('-');
}

function calculateTestDates() {
    let startDateStr = document.getElementById('start-date').value;
    if (!startDateStr) {
        alert("Please enter a valid start date.");
        return;
    }

    let startDate = new Date(startDateStr);
    let testDates = [
        { name: "Initial Test (Day 1)", date: startDate },
        { name: "Day 2", date: addDays(startDate, 1) },
        { name: "Day 4", date: addDays(startDate, 3) },
        { name: "Day 7", date: addDays(startDate, 6) },
        { name: "Day 14", date: addDays(startDate, 13) },
        { name: "Day 28", date: addDays(startDate, 27) }
    ];

    let resultsDiv = document.getElementById('results');
    resultsDiv.innerHTML = "<h2>Calculated Test Dates:</h2>";

    testDates.forEach(test => {
        let dateStr = formatDate(test.date);
        resultsDiv.innerHTML += `<p>${test.name}: ${dateStr}</p>`;
    });
}
