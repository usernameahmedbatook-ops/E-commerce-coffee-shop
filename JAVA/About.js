// About Page JavaScript
document.addEventListener('DOMContentLoaded', function () {
    // Add animation to timeline items
    animateTimeline();

    // Add hover effects to team members
    setupTeamMembers();

    // Add counter animation to stats
    animateStats();
});

// Animate timeline items when they come into view
function animateTimeline() {
    const timelineItems = document.querySelectorAll('.timeline-item');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    timelineItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(item);
    });
}

// Setup team member interactions
function setupTeamMembers() {
    const teamMembers = document.querySelectorAll('.team-member');

    teamMembers.forEach(member => {
        member.addEventListener('mouseenter', function () {
            const socialLinks = this.querySelector('.member-social');
            if (socialLinks) {
                socialLinks.style.transform = 'translateY(0)';
            }
        });

        member.addEventListener('mouseleave', function () {
            const socialLinks = this.querySelector('.member-social');
            if (socialLinks) {
                socialLinks.style.transform = 'translateY(100%)';
            }
        });
    });
}

// Animate stats counters
function animateStats() {
    const statItems = document.querySelectorAll('.stat-item h3');

    statItems.forEach(stat => {
        const target = parseInt(stat.textContent);
        const suffix = stat.textContent.replace(/[0-9]/g, '');
        let current = 0;
        const increment = target / 50;

        const updateCounter = () => {
            if (current < target) {
                current += increment;
                if (current > target) current = target;
                stat.textContent = Math.floor(current) + suffix;
                setTimeout(updateCounter, 30);
            }
        };

        // Start animation when stat is in view
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        observer.observe(stat.parentElement);
    });
}