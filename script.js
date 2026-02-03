const cities = [
    { name: 'Sydney', timeZone: 'Australia/Sydney' },    
    { name: 'Nasdaq', timeZone: 'America/New_York' },
    { name: 'Chicago', timeZone: 'America/Chicago' },
    { name: 'London', timeZone: 'Europe/London' },
    // { name: 'Paris', timeZone: 'Europe/Paris' },
    // { name: 'Dubai', timeZone: 'Asia/Dubai' },
    // { name: 'Singapore', timeZone: 'Asia/Singapore' },
    { name: 'Hong Kong', timeZone: 'Asia/Hong_Kong' },
    // { name: 'Tokyo', timeZone: 'Asia/Tokyo' },
];

function updateCurrentTime() {
    const currentTimeDiv = document.getElementById('current-time');
    const now = new Date();
    currentTimeDiv.textContent = `Your Current Time: ${now.toLocaleTimeString('en-US', { hour12: false })}`;
}

function displayClocks() {
    const clocksDiv = document.getElementById('clocks');
    clocksDiv.innerHTML = '';
    cities.forEach(city => {
        const cityDiv = document.createElement('div');
        cityDiv.className = 'clock';

        const cityName = document.createElement('div');
        cityName.className = 'city';
        cityName.textContent = city.name;

        const time = document.createElement('div');
        time.className = 'time';

        const date = document.createElement('div');
        date.className = 'date';

        cityDiv.appendChild(cityName);
        cityDiv.appendChild(time);
        cityDiv.appendChild(date);
        clocksDiv.appendChild(cityDiv);

        updateCityTime(city, time, date);
    });
}

function updateCityTime(city, timeDiv, dateDiv) {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { timeZone: city.timeZone, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
    const dateString = now.toLocaleDateString('en-US', { timeZone: city.timeZone, weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

    timeDiv.textContent = timeString;
    dateDiv.textContent = dateString;

    if (city.name === 'Nasdaq') {
        const cityTime = new Date(now.toLocaleString('en-US', { timeZone: city.timeZone }));
        const hours = cityTime.getHours();
        const minutes = cityTime.getMinutes();
        const clockDiv = timeDiv.parentElement;

        if ((hours > 9 || (hours === 9 && minutes >= 30)) && hours < 16) {
            clockDiv.style.backgroundColor = 'lightgreen';
        } else {
            clockDiv.style.backgroundColor = 'lightgrey';
        }
    }
}

function generateTimeTable() {
    const tableDiv = document.getElementById('time-table');
    tableDiv.innerHTML = ''; // Clear previous table
    const table = document.createElement('table');
    const thead = document.createElement('thead');
    const tbody = document.createElement('tbody');

    // Header Row
    const headerRow = document.createElement('tr');
    const cityHeader = document.createElement('th');
    cityHeader.textContent = 'City';
    headerRow.appendChild(cityHeader);

    const timeSlots = [];
    for (let i = 0; i < 48; i++) {
        const date = new Date();
        date.setHours(Math.floor(i / 2), (i % 2) * 30, 0, 0);
        const timeString = date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
        timeSlots.push(timeString);
        const timeHeader = document.createElement('th');
        timeHeader.textContent = timeString;
        headerRow.appendChild(timeHeader);
    }
    thead.appendChild(headerRow);

    // Body Rows
    cities.forEach(city => {
        const row = document.createElement('tr');
        const cityNameCell = document.createElement('td');
        cityNameCell.textContent = city.name;
        row.appendChild(cityNameCell);

        for (let i = 0; i < 48; i++) {
            const cityTimeCell = document.createElement('td');
            const date = new Date();
            date.setHours(Math.floor(i / 2), (i % 2) * 30, 0, 0);
            
            const cityTime = new Date(date.toLocaleString('en-US', { timeZone: city.timeZone }));
            cityTimeCell.textContent = cityTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });

            // Highlight Nasdaq trading hours
            const nasdaqTime = new Date(date.toLocaleString('en-US', { timeZone: 'America/New_York' }));
            const hours = nasdaqTime.getHours();
            const minutes = nasdaqTime.getMinutes();
            if ((hours > 9 || (hours === 9 && minutes >= 30)) && hours < 16) {
                cityTimeCell.style.backgroundColor = 'lightgreen';
            }
            
            row.appendChild(cityTimeCell);
        }
        tbody.appendChild(row);
    });

    table.appendChild(thead);
    table.appendChild(tbody);
    tableDiv.appendChild(table);
}

let lastHighlightedColumn = -1;

function updateColumnHighlight() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const currentSlot = hours * 2 + Math.floor(minutes / 30);

    if (currentSlot !== lastHighlightedColumn) {
        const table = document.querySelector('#time-table table');
        if (!table) return;

        // Remove highlight from the last column
        if (lastHighlightedColumn !== -1) {
            const lastTh = table.querySelector(`thead tr th:nth-child(${lastHighlightedColumn + 2})`);
            if (lastTh) lastTh.style.backgroundColor = '';

            const lastTds = table.querySelectorAll(`tbody tr td:nth-child(${lastHighlightedColumn + 2})`);
            lastTds.forEach((td, index) => {
                // Check if this cell should be green for Nasdaq hours
                const nasdaqTime = new Date();
                nasdaqTime.setHours(Math.floor(lastHighlightedColumn / 2), (lastHighlightedColumn % 2) * 30, 0, 0);
                const nasdaqDate = new Date(nasdaqTime.toLocaleString('en-US', { timeZone: 'America/New_York' }));
                const nasdaqHours = nasdaqDate.getHours();
                const nasdaqMinutes = nasdaqDate.getMinutes();

                if ((nasdaqHours > 9 || (nasdaqHours === 9 && nasdaqMinutes >= 30)) && nasdaqHours < 16) {
                    td.style.backgroundColor = 'lightgreen';
                } else {
                    td.style.backgroundColor = '';
                }
            });
        }

        // Add highlight to the current column
        const currentTh = table.querySelector(`thead tr th:nth-child(${currentSlot + 2})`);
        if (currentTh) currentTh.style.backgroundColor = 'Aqua';

        const currentTds = table.querySelectorAll(`tbody tr td:nth-child(${currentSlot + 2})`);
        currentTds.forEach(td => {
            if (td.style.backgroundColor !== 'lightgreen') {
                td.style.backgroundColor = 'Aqua';
            }
        });

        lastHighlightedColumn = currentSlot;
    }
}


updateCurrentTime();
displayClocks();
generateTimeTable();
updateColumnHighlight();

setInterval(() => {
    updateCurrentTime();
    const clocks = document.querySelectorAll('.clock');
    clocks.forEach((clock, index) => {
        const timeDiv = clock.querySelector('.time');
        const dateDiv = clock.querySelector('.date');
        updateCityTime(cities[index], timeDiv, dateDiv);
    });
    updateColumnHighlight();
}, 1000);