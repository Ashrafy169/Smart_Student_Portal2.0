document.addEventListener('DOMContentLoaded', function() {
    // Week navigation
    const prevWeekBtn = document.getElementById('prevWeek');
    const nextWeekBtn = document.getElementById('nextWeek');
    const currentWeekEl = document.getElementById('currentWeek');
    
    let currentWeek = 5;
    const weeks = [
        "Week 1: Sep 18-24",
        "Week 2: Sep 25-Oct 1",
        "Week 3: Oct 2-8",
        "Week 4: Oct 9-15",
        "Week 5: Oct 16-22",
        "Week 6: Oct 23-29",
        "Week 7: Oct 30-Nov 5"
    ];
    
    function updateWeekDisplay() {
        currentWeekEl.textContent = weeks[currentWeek - 1];
    }
    
    prevWeekBtn.addEventListener('click', function() {
        if (currentWeek > 1) {
            currentWeek--;
            updateWeekDisplay();
            // In a real app, you would load the new week's schedule here
        }
    });
    
    nextWeekBtn.addEventListener('click', function() {
        if (currentWeek < weeks.length) {
            currentWeek++;
            updateWeekDisplay();
            // In a real app, you would load the new week's schedule here
        }
    });
    
    // View toggle
    const viewBtns = document.querySelectorAll('.view-btn');
    const listView = document.querySelector('.list-view');
    const calendarView = document.querySelector('.calendar-view');
    
    viewBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            viewBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            if (this.dataset.view === 'list') {
                listView.classList.add('active-view');
                calendarView.classList.remove('active-view');
            } else {
                listView.classList.remove('active-view');
                calendarView.classList.add('active-view');
            }
        });
    });
    
    // Print button
    const printBtn = document.querySelector('.print-btn');
    if (printBtn) {
        printBtn.addEventListener('click', function() {
            window.print();
        });
    }
    
    // Initialize with current week
    updateWeekDisplay();
    
    // In a real app, you would load the schedule data here
    // For example:
    // fetch('/api/schedule')
    //   .then(response => response.json())
    //   .then(data => renderSchedule(data));
    
    // Sample function to render schedule data
    function renderSchedule(data) {
        // This would populate the schedule list with actual data
        console.log('Rendering schedule:', data);
    }
    
    // Sample calendar generation (simplified)
    function generateCalendar() {
        // In a real app, this would generate the calendar grid
        console.log('Generating calendar view');
    }
    
    // Generate calendar when calendar view is shown
    document.querySelector('.view-btn[data-view="calendar"]').addEventListener('click', generateCalendar);
    
    // Highlight current day in schedule
    const today = new Date().getDay();
    const dayHeaders = document.querySelectorAll('.day-header');
    if (today >= 1 && today <= 5) { // Monday to Friday
        dayHeaders[today - 1].style.borderBottomColor = '#28a745';
        dayHeaders[today - 1].querySelector('h4').style.color = '#28a745';
    }
});