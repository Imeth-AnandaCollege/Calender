const prevMonthButton = document.getElementById('prev-month');
const nextMonthButton = document.getElementById('next-month');
const monthName = document.getElementById('month-name');
const calendarBody = document.getElementById('calendar-body');

let currentDate = new Date();  // Current date (today's date)
let displayedDate = new Date(currentDate);  // Date displayed in the calendar

// Function to render the calendar
function renderCalendar(date) {
    const month = date.getMonth();
    const year = date.getFullYear();

    // Set the month name
    monthName.textContent = `${date.toLocaleString('default', { month: 'long' })} ${year}`;

    // Get the first day of the month and the number of days
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const lastDayOfMonth = new Date(year, month + 1, 0).getDate();

    // Clear previous days
    calendarBody.innerHTML = '';

    // Add empty cells before the first day of the month (aligning to the correct weekday)
    for (let i = 0; i < firstDayOfMonth; i++) {
        const emptyCell = document.createElement('div');
        emptyCell.classList.add('date', 'inactive');
        calendarBody.appendChild(emptyCell);
    }

    // Add the days of the month
    for (let day = 1; day <= lastDayOfMonth; day++) {
        const dayCell = document.createElement('div');
        dayCell.classList.add('date');

        // Highlight today's date only if it's in the current month
        if (day === currentDate.getDate() && month === currentDate.getMonth() && year === currentDate.getFullYear()) {
            dayCell.classList.add('today');
        }

        dayCell.textContent = day;
        calendarBody.appendChild(dayCell);
    }

    // If the month does not fill the entire grid, add empty cells to the end of the month
    const totalCells = firstDayOfMonth + lastDayOfMonth;
    const emptyCellsAtEnd = (7 - (totalCells % 7)) % 7;
    for (let i = 0; i < emptyCellsAtEnd; i++) {
        const emptyCell = document.createElement('div');
        emptyCell.classList.add('date', 'inactive');
        calendarBody.appendChild(emptyCell);
    }
}

// Event listeners for navigating months
prevMonthButton.addEventListener('click', () => {
    displayedDate.setMonth(displayedDate.getMonth() - 1);
    renderCalendar(displayedDate);
});

nextMonthButton.addEventListener('click', () => {
    displayedDate.setMonth(displayedDate.getMonth() + 1);
    renderCalendar(displayedDate);
});

// Initial render of the current month
renderCalendar(displayedDate);
