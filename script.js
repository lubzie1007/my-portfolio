const GITHUB_USERNAME = 'lubzie1007'; 

// 1. ADD LIVE LINKS HERE
const liveDemos = {
    'AI-Chatbot-Prototype': 'https://careerpathvercel.vercel.app/',
    'leafscan-ai': 'https://cropdoctorai.vercel.app/',
    'nexusai-landing': 'https://nexusai-landing-liart.vercel.app/',
    'sentiment-project': 'https://sentiment-project-l0vy.onrender.com/',
};

// 2. LIST REPOS YOU WANT TO HIDE
const ignoredRepos = [
    'nexusai-backend', 
    'GraduatePortalCput',
    'Gym-Management-System-Frontend',
    'Gym-Management-System-Backend',
    'my-portfolio',
];

// 3. ADD YOUR REPORT LINK HERE
const reportUrl = 'https://github.com/lubzie1007/sa-university-data-analysis/raw/refs/heads/main/SouthAfricanPublicUniversities-DataAnalysis2009-2016-10-Slides.pptx%20%20-%20AutoRecovered.pptx'; 

// 4. CUSTOM DESCRIPTIONS (Write professional summaries here!)
const customDescriptions = {
    'AI-Chatbot-Prototype': 'An AI-powered career guidance chatbot built with Python and React. Uses natural language processing to help students discover career paths.',
    'leafscan-ai': 'A machine learning web application that identifies plant diseases from leaf images using a TensorFlow CNN model and deploys via Vercel.',
    'nexusai-landing': 'A modern, responsive landing page for an AI SaaS platform. Built with HTML/CSS and deployed to Vercel.',
    'sentiment-project': 'A live sentiment analysis tool powered by Hugging Face RoBERTa and Flask. Allows users to analyze text instantly or upload CSV files.',
    'sa-university-data-analysis': 'An end-to-end data analytics project analyzing 8 years of South African higher education data using SQL and Power BI.'
};

async function fetchGitHubProjects() {
    const container = document.getElementById('github-projects');

    try {
        const response = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`);
        if (!response.ok) throw new Error('Failed to fetch GitHub data');
        
        let repos = await response.json();

        // Filter out forks and ignored repos
        repos = repos.filter(repo => !repo.fork && !ignoredRepos.includes(repo.name));

        // Grab the 5 most recent repos
        const allProjects = repos.slice(0, 5);

        container.innerHTML = '';

        if (allProjects.length === 0) {
            container.innerHTML = '<p>No public repositories found.</p>';
            return;
        }

        allProjects.forEach(repo => {
            const card = document.createElement('div');
            card.className = 'project-card';

            const lang = repo.language || 'Code';
            
            // Find live URL
            let liveUrl = liveDemos[repo.name]; 
            if (!liveUrl) {
                const cleanRepoName = repo.name.toLowerCase().replace(/[- ]/g, '');
                const matchedKey = Object.keys(liveDemos).find(key => 
                    key.toLowerCase().replace(/[- ]/g, '') === cleanRepoName
                );
                if (matchedKey) liveUrl = liveDemos[matchedKey];
            }

            // --- SCREENSHOT LOGIC ---
            const fallbackImg = 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600&auto=format&fit=crop'; 
            let screenshotUrl;

            const isDataProject = repo.name.toLowerCase().includes('university') || repo.name.toLowerCase().includes('analysis');

            if (isDataProject) {
                screenshotUrl = `https://raw.githubusercontent.com/${GITHUB_USERNAME}/${repo.name}/main/preview.png`;
            } else if (liveUrl) {
                screenshotUrl = `https://api.microlink.io/?url=${encodeURIComponent(liveUrl)}&screenshot=true&meta=false&embed=screenshot.url`;
            } else {
                screenshotUrl = fallbackImg;
            }

            // Custom Icon for Data Project
            const titleIcon = isDataProject 
                ? '<i class="fas fa-chart-pie" style="color: #F2C811;"></i>' 
                : '<i class="fab fa-github" style="color: #111827;"></i>';

            // Buttons logic
            let buttonsHtml = `
                <a href="${repo.html_url}" target="_blank" class="project-btn">
                    View Project <i class="fas fa-arrow-up-right-from-square"></i>
                </a>
            `;

            if (isDataProject) {
                const isPdf = reportUrl.toLowerCase().endsWith('.pdf');
                const reportIcon = isPdf ? 'fa-file-pdf' : 'fa-file-powerpoint';
                const reportText = isPdf ? 'View Report' : 'View Presentation';

                buttonsHtml += `
                    <a href="${reportUrl}" target="_blank" class="project-btn outline-btn">
                        ${reportText} <i class="fas ${reportIcon}"></i>
                    </a>
                `;
            } else if (liveUrl) {
                buttonsHtml += `
                    <a href="${liveUrl}" target="_blank" class="project-btn outline-btn">
                        Live Demo
                    </a>
                `;
            }

            // Use custom description if it exists, otherwise use GitHub description
            const finalDescription = customDescriptions[repo.name] || repo.description || 'No description provided for this repository.';

            card.innerHTML = `
                <div class="project-image-container">
                    <img src="${screenshotUrl}" alt="${repo.name} preview" class="project-image" onerror="this.src='${fallbackImg}';">
                </div>

                <div class="project-tags">
                    <span class="tag-pill tag-blue">${lang}</span>
                </div>

                <h3>
                    ${titleIcon} 
                    ${repo.name.replace(/-/g, ' ')}
                </h3>

                <p>${finalDescription}</p>

                <div class="project-buttons">
                    ${buttonsHtml}
                </div>
            `;

            container.appendChild(card);
        });

    } catch (error) {
        console.error('Error:', error);
        container.innerHTML = `
            <div class="loading-spinner" style="color: red;">
                <i class="fas fa-exclamation-triangle"></i> 
                Error loading projects. Please check your GitHub username.
            </div>
        `;
    }
}

document.addEventListener('DOMContentLoaded', fetchGitHubProjects);