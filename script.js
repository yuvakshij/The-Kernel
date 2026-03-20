// Sample Data - Tech Articles
const techArticles = [
    {
        title: "AI and Machine Learning: Reshaping the Tech Industry",
        excerpt: "An overview of how artificial intelligence continues to transform various sectors and what it means for students entering the workforce.",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
        category: "tech",
        date: "Mar 10, 2026",
        readTime: "5 min read"
    },
    {
        title: "Web Development in 2026: Essential Skills for Students",
        excerpt: "Exploring the most in-demand web development technologies and frameworks that are shaping the industry today.",
        image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=600&h=400&fit=crop",
        category: "tech",
        date: "Mar 8, 2026",
        readTime: "7 min read"
    },
    {
        title: "Introduction to Cybersecurity for College Students",
        excerpt: "Understanding the fundamentals of cybersecurity and best practices to protect your digital presence.",
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&h=400&fit=crop",
        category: "tech",
        date: "Mar 5, 2026",
        readTime: "6 min read"
    }
];

// Sample Data - Club Articles
const clubArticles = [
    {
        title: "GDG Campus Club Announces Annual Hackathon",
        excerpt: "The GDG Campus Club invites all students to participate in the upcoming hackathon. Registration details inside.",
        image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&h=400&fit=crop",
        category: "club",
        date: "Mar 9, 2026",
        readTime: "3 min read"
    },
    {
        title: "Coding Club Workshop: Building Your First Web App",
        excerpt: "A hands-on workshop for beginners to learn the basics of web development. No prior experience required.",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop",
        category: "club",
        date: "Mar 7, 2026",
        readTime: "4 min read"
    },
    {
        title: "Tech Society Announces New Executive Team",
        excerpt: "Congratulations to the newly elected executive members. Read about their vision for the upcoming year.",
        image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=600&h=400&fit=crop",
        category: "club",
        date: "Mar 4, 2026",
        readTime: "2 min read"
    }
];

// Sample Data - Events
const events = [
    {
        title: "Introduction to AI and Machine Learning",
        date: "15",
        month: "Mar",
        description: "A comprehensive workshop on the fundamentals of AI and ML. Speaker: Dr. Sarah Chen",
        tag: "Workshop"
    },
    {
        title: "Hack The Future 2026",
        date: "22",
        month: "Mar",
        description: "24-hour hackathon with focus on sustainable technology solutions. Register your team now.",
        tag: "Hackathon"
    },
    {
        title: "Tech Talk: Careers in Cloud Computing",
        date: "28",
        month: "Mar",
        description: "Guest lecture by industry expert from leading cloud company about career opportunities.",
        tag: "Guest Talk"
    }
];

// Render Tech Articles
function renderTechArticles() {
    const container = document.getElementById('tech-articles');
    container.innerHTML = techArticles.map(article => `
        <article class="article-card">
            <img src="${article.image}" alt="${article.title}" class="article-image">
            <div class="article-content">
                <span class="article-category ${article.category}">${article.category === 'tech' ? 'Tech' : 'Club'}</span>
                <h3>${article.title}</h3>
                <p>${article.excerpt}</p>
                <div class="article-meta">
                    <span>${article.date}</span>
                    <span>${article.readTime}</span>
                </div>
            </div>
        </article>
    `).join('');
}

// Render Club Articles
function renderClubArticles() {
    const container = document.getElementById('club-articles');
    container.innerHTML = clubArticles.map(article => `
        <article class="article-card">
            <img src="${article.image}" alt="${article.title}" class="article-image">
            <div class="article-content">
                <span class="article-category ${article.category}">Club</span>
                <h3>${article.title}</h3>
                <p>${article.excerpt}</p>
                <div class="article-meta">
                    <span>${article.date}</span>
                    <span>${article.readTime}</span>
                </div>
            </div>
        </article>
    `).join('');
}

// Render Events
function renderEvents() {
    const container = document.getElementById('events-list');
    container.innerHTML = events.map(event => `
        <div class="event-card">
            <div class="event-date">
                <span class="day">${event.date}</span>
                <span class="month">${event.month}</span>
            </div>
            <div class="event-details">
                <h3>${event.title}</h3>
                <p>${event.description}</p>
                <span class="event-tag">${event.tag}</span>
            </div>
        </div>
    `).join('');
}

// Mobile Menu Toggle
function setupMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('show');
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('show');
        });
    });
}

// Newsletter Form
function setupNewsletter() {
    const form = document.getElementById('newsletterForm');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = form.querySelector('input').value;
        alert(`Thank you for subscribing with ${email}!`);
        form.reset();
    });
}

// Smooth Scroll
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderTechArticles();
    renderClubArticles();
    renderEvents();
    setupMenu();
    setupNewsletter();
    setupSmoothScroll();
});
