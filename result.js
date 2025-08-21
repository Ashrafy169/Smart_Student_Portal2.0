document.addEventListener('DOMContentLoaded', function() {
    // Semester selector functionality
    const semesterSelect = document.getElementById('semester-select');
    
    semesterSelect.addEventListener('change', function() {
        // In a real app, this would fetch results for the selected semester
        alert(`Loading results for ${this.options[this.selectedIndex].text}`);
    });
    
    // Notification dropdown (reuse from dashboard.js)
    const notification = document.querySelector('.notification');
    if (notification) {
        const dropdown = document.createElement('div');
        dropdown.className = 'notification-dropdown';
        dropdown.innerHTML = `
            <div class="dropdown-header">
                <h4>Notifications</h4>
                <span class="mark-read">Mark all as read</span>
            </div>
            <div class="dropdown-list">
                <div class="notification-item">
                    <div class="notification-icon">
                        <i class="fas fa-award"></i>
                    </div>
                    <div class="notification-content">
                        <p>New grade posted for CS-101</p>
                        <span class="notification-time">1 day ago</span>
                    </div>
                </div>
            </div>
            <div class="dropdown-footer">
                <a href="#">View all notifications</a>
            </div>
        `;
        
        notification.appendChild(dropdown);
        
        notification.addEventListener('click', function(e) {
            e.stopPropagation();
            dropdown.classList.toggle('show');
        });
        
        document.addEventListener('click', function() {
            dropdown.classList.remove('show');
        });
    }
    
    // Print functionality
    document.addEventListener('keydown', function(e) {
        if (e.ctrlKey && e.key === 'p') {
            e.preventDefault();
            alert('Printing results...');
            // window.print(); // Uncomment in production
        }
    });
});