document.addEventListener('DOMContentLoaded', function() {
    // Sample job data
    const jobs = [
        {
            id: 1,
            title: "Frontend Developer",
            company: "TechCorp",
            location: "San Francisco, CA",
            type: "Full-time",
            salary: "$90,000 - $120,000",
            description: "We're looking for an experienced Frontend Developer to join our team. You'll be working with React, TypeScript, and modern CSS to build beautiful user interfaces.",
            posted: "2 days ago"
        },
        {
            id: 2,
            title: "UX Designer",
            company: "DesignHub",
            location: "Remote",
            type: "Remote",
            salary: "$80,000 - $100,000",
            description: "Join our design team to create amazing user experiences. You'll work closely with product managers and developers to bring designs to life.",
            posted: "1 week ago"
        },
        {
            id: 3,
            title: "Backend Engineer",
            company: "DataSystems",
            location: "New York, NY",
            type: "Full-time",
            salary: "$110,000 - $140,000",
            description: "Looking for a backend engineer with experience in Node.js, Python, and database design. You'll be building scalable APIs and services.",
            posted: "3 days ago"
        },
        {
            id: 4,
            title: "Marketing Specialist",
            company: "GrowthMarketing",
            location: "Chicago, IL",
            type: "Part-time",
            salary: "$50,000 - $65,000",
            description: "Help us grow our digital presence through innovative marketing campaigns. Experience with social media and content marketing required.",
            posted: "5 days ago"
        },
        {
            id: 5,
            title: "DevOps Engineer",
            company: "CloudSolutions",
            location: "Austin, TX",
            type: "Full-time",
            salary: "$100,000 - $130,000",
            description: "We need a DevOps engineer to help us build and maintain our cloud infrastructure. AWS, Kubernetes, and CI/CD experience required.",
            posted: "1 day ago"
        },
        {
            id: 6,
            title: "Product Manager",
            company: "InnovateTech",
            location: "Boston, MA",
            type: "Full-time",
            salary: "$95,000 - $125,000",
            description: "Lead product development from conception to launch. Work with cross-functional teams to deliver amazing products to our customers.",
            posted: "2 weeks ago"
        }
    ];

    // DOM Elements
    const jobListings = document.getElementById('jobListings');
    const applicationModal = document.getElementById('applicationModal');
    const closeModal = document.querySelector('.close-modal');
    const jobTitleModal = document.getElementById('jobTitleModal');
    const jobApplicationForm = document.getElementById('jobApplicationForm');
    const testimonialSlides = document.querySelectorAll('.testimonial');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');

    // Load job listings
    function loadJobListings() {
        jobListings.innerHTML = '';
        
        jobs.forEach(job => {
            const jobCard = document.createElement('div');
            jobCard.className = 'job-card';
            jobCard.innerHTML = `
                <span class="job-type ${job.type.toLowerCase().replace(' ', '-')}">${job.type}</span>
                <h3>${job.title}</h3>
                <p class="company">${job.company}</p>
                <p class="location"><i class="fas fa-map-marker-alt"></i> ${job.location}</p>
                <p class="salary"><i class="fas fa-dollar-sign"></i> ${job.salary}</p>
                <p class="job-description">${job.description}</p>
                <p class="posted">Posted: ${job.posted}</p>
                <button class="btn btn-primary apply-btn" data-job-id="${job.id}" data-job-title="${job.title}">Apply Now</button>
            `;
            jobListings.appendChild(jobCard);
        });

        // Add event listeners to apply buttons
        document.querySelectorAll('.apply-btn').forEach(button => {
            button.addEventListener('click', function() {
                const jobId = this.getAttribute('data-job-id');
                const jobTitle = this.getAttribute('data-job-title');
                openApplicationModal(jobId, jobTitle);
            });
        });
    }

    // Open application modal
    function openApplicationModal(jobId, title) {
        jobTitleModal.textContent = title;
        applicationModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    // Close application modal
    function closeApplicationModal() {
        applicationModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    // Testimonial slider
    let currentSlide = 0;

    function showSlide(n) {
        testimonialSlides.forEach(slide => {
            slide.classList.remove('active');
        });
        
        currentSlide = (n + testimonialSlides.length) % testimonialSlides.length;
        testimonialSlides[currentSlide].classList.add('active');
    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function prevSlide() {
        showSlide(currentSlide - 1);
    }

    // Event listeners
    closeModal.addEventListener('click', closeApplicationModal);
    window.addEventListener('click', function(event) {
        if (event.target === applicationModal) {
            closeApplicationModal();
        }
    });

    jobApplicationForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Form validation
        const fullName = document.getElementById('fullName').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const resume = document.getElementById('resume').value;
        
        if (!fullName || !email || !phone || !resume) {
            alert('Please fill in all required fields.');
            return;
        }
        
        if (!validateEmail(email)) {
            alert('Please enter a valid email address.');
            return;
        }
        
        if (!validatePhone(phone)) {
            alert('Please enter a valid phone number.');
            return;
        }
        
        // In a real application, you would send this data to a server
        alert('Application submitted successfully!');
        closeApplicationModal();
        this.reset();
    });

    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);

    // Auto-rotate testimonials
    setInterval(nextSlide, 5000);

    // Helper functions
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    function validatePhone(phone) {
        const re = /^[\d\s\-\(\)]{10,}$/;
        return re.test(phone);
    }

    // Initialize
    loadJobListings();
    showSlide(0);
});