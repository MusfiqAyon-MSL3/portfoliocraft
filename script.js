// ============================================
// PortfolioCraft - Main JavaScript File
// ============================================

document.addEventListener('DOMContentLoaded', function () {
    // ===== GLOBAL VARIABLES =====
    let selectedTemplate = 'minimal';
    let selectedColor = '#3a86ff';
    let portfolioData = {
        userName: 'John Doe',
        userTitle: 'Web Developer',
        userBio: 'Passionate developer with 5+ years of experience creating beautiful web applications.',
        userEmail: 'hello@example.com',
        userPhone: '+1 234 567 890',
        userLocation: 'New York, USA',
        githubUrl: 'https://github.com/johndoe',
        linkedinUrl: 'https://linkedin.com/in/johndoe',
        twitterUrl: 'https://twitter.com/johndoe',
        websiteUrl: 'https://johndoe.dev',
        userSkills: 'HTML, CSS, JavaScript, React, Node.js',
        primaryColor: '#3a86ff'
    };

    // ===== DOM ELEMENTS =====
    const elements = {
        // Form Elements
        portfolioForm: document.getElementById('portfolioForm'),
        userName: document.getElementById('userName'),
        userTitle: document.getElementById('userTitle'),
        userBio: document.getElementById('userBio'),
        userEmail: document.getElementById('userEmail'),
        userPhone: document.getElementById('userPhone'),
        userLocation: document.getElementById('userLocation'),
        githubUrl: document.getElementById('githubUrl'),
        linkedinUrl: document.getElementById('linkedinUrl'),
        twitterUrl: document.getElementById('twitterUrl'),
        websiteUrl: document.getElementById('websiteUrl'),
        userSkills: document.getElementById('userSkills'),
        primaryColor: document.getElementById('primaryColor'),
        customColor: document.getElementById('customColor'),

        // Template Elements
        selectedTemplateName: document.getElementById('selectedTemplateName'),
        changeTemplate: document.getElementById('changeTemplate'),
        templateCards: document.querySelectorAll('.template-card'),
        selectButtons: document.querySelectorAll('.btn-select'),

        // Preview Elements
        previewBtn: document.getElementById('previewBtn'),
        downloadBtn: document.getElementById('downloadBtn'),
        previewIframe: document.getElementById('previewIframe'),
        deviceFrame: document.getElementById('deviceFrame'),
        previewButtons: document.querySelectorAll('.preview-btn'),

        // Color Picker
        colorOptions: document.querySelectorAll('.color-option'),

        // Live Preview Placeholder
        livePreview: document.getElementById('livePreview')
    };

    // ===== INITIALIZATION =====
    function init() {
        // Set default form values
        setFormValues();

        // Set up event listeners
        setupEventListeners();

        // Select default template
        selectTemplate('minimal');

        // Generate initial preview
        generatePreview();
    }

    // ===== FORM HANDLING =====
    function setFormValues() {
        elements.userName.value = portfolioData.userName;
        elements.userTitle.value = portfolioData.userTitle;
        elements.userBio.value = portfolioData.userBio;
        elements.userEmail.value = portfolioData.userEmail;
        elements.userPhone.value = portfolioData.userPhone;
        elements.userLocation.value = portfolioData.userLocation;
        elements.githubUrl.value = portfolioData.githubUrl;
        elements.linkedinUrl.value = portfolioData.linkedinUrl;
        elements.twitterUrl.value = portfolioData.twitterUrl;
        elements.websiteUrl.value = portfolioData.websiteUrl;
        elements.userSkills.value = portfolioData.userSkills;
        elements.primaryColor.value = portfolioData.primaryColor;
        elements.customColor.value = portfolioData.primaryColor;
    }

    function getFormData() {
        return {
            userName: elements.userName.value.trim(),
            userTitle: elements.userTitle.value.trim(),
            userBio: elements.userBio.value.trim(),
            userEmail: elements.userEmail.value.trim(),
            userPhone: elements.userPhone.value.trim(),
            userLocation: elements.userLocation.value.trim(),
            githubUrl: elements.githubUrl.value.trim(),
            linkedinUrl: elements.linkedinUrl.value.trim(),
            twitterUrl: elements.twitterUrl.value.trim(),
            websiteUrl: elements.websiteUrl.value.trim(),
            userSkills: elements.userSkills.value.trim(),
            primaryColor: selectedColor
        };
    }

    // ===== TEMPLATE SELECTION =====
    function selectTemplate(templateName) {
        selectedTemplate = templateName;

        // Update UI
        elements.selectedTemplateName.textContent = capitalizeFirstLetter(templateName);

        // Update template cards
        elements.templateCards.forEach(card => {
            card.classList.remove('active');
            if (card.dataset.template === templateName) {
                card.classList.add('active');
            }
        });

        // Update select buttons
        elements.selectButtons.forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.template === templateName) {
                btn.classList.add('active');
                btn.innerHTML = '<i class="fas fa-check-circle"></i> Selected';
            } else {
                btn.innerHTML = '<i class="fas fa-check-circle"></i> Select Template';
            }
        });

        // Update preview
        generatePreview();
    }

    // ===== COLOR SELECTION =====
    function selectColor(color) {
        selectedColor = color;
        portfolioData.primaryColor = color;

        // Update color pickers
        elements.primaryColor.value = color;
        elements.customColor.value = color;

        // Update color options
        elements.colorOptions.forEach(option => {
            option.classList.remove('active');
            if (option.dataset.color === color) {
                option.classList.add('active');
            }
        });

        // Update CSS variables
        document.documentElement.style.setProperty('--primary-color', color);

        // Update preview
        generatePreview();
    }

    // ===== PREVIEW GENERATION =====
    async function generatePreview() {
        const data = getFormData();
        portfolioData = { ...portfolioData, ...data };

        try {
            // Load template HTML
            const response = await fetch(`assets/templates/${selectedTemplate}/template.html`);
            let html = await response.text();

            // Replace placeholders with actual data
            html = replacePlaceholders(html, data);

            // Create a temporary HTML file for preview
            const previewHtml = createPreviewHTML(html, data);

            // Update iframe
            const blob = new Blob([previewHtml], { type: 'text/html' });
            const url = URL.createObjectURL(blob);
            elements.previewIframe.src = url;

            // Update live preview in hero section
            updateHeroPreview(data);

        } catch (error) {
            console.error('Error generating preview:', error);
            showNotification('Error loading template. Please try again.', 'error');
        }
    }

    function replacePlaceholders(html, data) {
        let processedHtml = html;

        // Basic information
        processedHtml = processedHtml.replace(/\[\[USER_NAME\]\]/g, data.userName || 'Your Name');
        processedHtml = processedHtml.replace(/\[\[USER_TITLE\]\]/g, data.userTitle || 'Professional Title');
        processedHtml = processedHtml.replace(/\[\[USER_BIO\]\]/g, data.userBio || 'Your bio goes here...');
        processedHtml = processedHtml.replace(/\[\[USER_EMAIL\]\]/g, data.userEmail || 'email@example.com');
        processedHtml = processedHtml.replace(/\[\[USER_PHONE\]\]/g, data.userPhone || '+1 234 567 890');
        processedHtml = processedHtml.replace(/\[\[USER_LOCATION\]\]/g, data.userLocation || 'City, Country');

        // Social links
        processedHtml = processedHtml.replace(/\[\[GITHUB_URL\]\]/g, data.githubUrl || '#');
        processedHtml = processedHtml.replace(/\[\[LINKEDIN_URL\]\]/g, data.linkedinUrl || '#');
        processedHtml = processedHtml.replace(/\[\[TWITTER_URL\]\]/g, data.twitterUrl || '#');
        processedHtml = processedHtml.replace(/\[\[WEBSITE_URL\]\]/g, data.websiteUrl || '#');

        // Skills
        if (data.userSkills) {
            const skills = data.userSkills.split(',').map(skill =>
                `<span class="skill-tag">${skill.trim()}</span>`
            ).join('');
            processedHtml = processedHtml.replace(/\[\[USER_SKILLS\]\]/g, skills);
        }

        // Color
        processedHtml = processedHtml.replace(/\[\[PRIMARY_COLOR\]\]/g, data.primaryColor);

        // Current year
        processedHtml = processedHtml.replace(/\[\[CURRENT_YEAR\]\]/g, new Date().getFullYear());

        return processedHtml;
    }

    function createPreviewHTML(html, data) {
        return `<!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>${data.userName || 'Portfolio'} - Preview</title>
            <style>
                :root {
                    --primary-color: ${data.primaryColor};
                }
                ${getTemplateCSS()}
                
                /* Preview-specific styles */
                body {
                    font-family: 'Poppins', sans-serif;
                    margin: 0;
                    padding: 20px;
                    background: #f8f9fa;
                }
                
                .skill-tag {
                    display: inline-block;
                    padding: 6px 12px;
                    margin: 5px;
                    background: ${data.primaryColor}15;
                    color: ${data.primaryColor};
                    border-radius: 20px;
                    font-size: 0.9rem;
                    font-weight: 500;
                }
                
                .social-links a {
                    display: inline-block;
                    width: 40px;
                    height: 40px;
                    background: ${data.primaryColor};
                    color: white;
                    border-radius: 50%;
                    text-align: center;
                    line-height: 40px;
                    margin: 0 5px;
                    text-decoration: none;
                }
            </style>
            <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
            <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
        </head>
        <body>
            ${html}
            
            <script>
                // Add interactivity to preview
                document.addEventListener('DOMContentLoaded', function() {
                    // Smooth scrolling for anchor links
                    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                        anchor.addEventListener('click', function (e) {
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
                    
                    // Update copyright year
                    document.querySelectorAll('[data-year]').forEach(el => {
                        el.textContent = new Date().getFullYear();
                    });
                });
            <\/script>
        </body>
        </html>`;
    }

    function getTemplateCSS() {
        // This would load the actual template CSS
        // For now, return basic styles
        return `
            * {
                margin: 0;
                padding: 0;
                box-sizing: border-box;
            }
            
            body {
                font-family: 'Poppins', sans-serif;
                line-height: 1.6;
                color: #333;
            }
            
            .container {
                max-width: 1200px;
                margin: 0 auto;
                padding: 0 20px;
            }
            
            header {
                background: white;
                padding: 20px 0;
                box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            }
            
            nav {
                display: flex;
                justify-content: space-between;
                align-items: center;
            }
            
            .logo {
                font-size: 1.5rem;
                font-weight: 700;
                color: var(--primary-color);
            }
            
            .hero {
                padding: 100px 0;
                text-align: center;
                background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
            }
            
            .hero h1 {
                font-size: 3rem;
                margin-bottom: 20px;
            }
            
            .hero p {
                font-size: 1.2rem;
                max-width: 600px;
                margin: 0 auto 30px;
                color: #666;
            }
            
            .btn {
                display: inline-block;
                padding: 12px 30px;
                background: var(--primary-color);
                color: white;
                text-decoration: none;
                border-radius: 5px;
                font-weight: 600;
                transition: transform 0.3s ease;
            }
            
            .btn:hover {
                transform: translateY(-2px);
            }
            
            section {
                padding: 80px 0;
            }
            
            footer {
                background: #1a1a2e;
                color: white;
                padding: 40px 0;
                text-align: center;
            }
        `;
    }

    function updateHeroPreview(data) {
        const previewHTML = `
        <div class="preview-sample">
            <div class="preview-header" style="display: flex; justify-content: space-between; align-items: center; padding: 15px 20px; background: white; border-bottom: 1px solid #eee; border-radius: 10px 10px 0 0;">
                <div class="preview-logo" style="font-size: 1.2rem; font-weight: 700; color: ${data.primaryColor};">${data.userName || 'Portfolio'}</div>
                <div class="preview-nav" style="display: flex; gap: 20px;">
                    <a href="#" class="preview-nav-link" style="color: #666; text-decoration: none; transition: color 0.3s;">Home</a>
                    <a href="#" class="preview-nav-link" style="color: #666; text-decoration: none; transition: color 0.3s;">About</a>
                    <a href="#" class="preview-nav-link" style="color: #666; text-decoration: none; transition: color 0.3s;">Projects</a>
                    <a href="#" class="preview-nav-link" style="color: #666; text-decoration: none; transition: color 0.3s;">Contact</a>
                </div>
            </div>
            <div class="preview-hero" style="padding: 60px 20px; text-align: center; background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);">
                <h1 style="font-size: 2rem; margin-bottom: 10px; color: #333;">Hi, I'm <span style="color: ${data.primaryColor};">${data.userName || 'Your Name'}</span></h1>
                <h2 style="font-size: 1.2rem; margin-bottom: 15px; color: #666;">${data.userTitle || 'Professional Title'}</h2>
                <p style="color: #777; max-width: 500px; margin: 0 auto 20px;">${data.userBio.substring(0, 100)}${data.userBio.length > 100 ? '...' : ''}</p>
                <button style="background: ${data.primaryColor}; color: white; border: none; padding: 10px 25px; border-radius: 5px; cursor: pointer; font-weight: 600; transition: all 0.3s;">Get in Touch</button>
            </div>
            <div class="preview-skills" style="padding: 30px 20px; background: white; border-radius: 0 0 10px 10px;">
                <h3 style="margin-bottom: 15px; color: #333;">Skills</h3>
                <div style="display: flex; flex-wrap: wrap; gap: 10px; justify-content: center;">
                    ${data.userSkills ? data.userSkills.split(',').slice(0, 4).map(skill =>
            `<span style="padding: 6px 15px; background: ${data.primaryColor}15; color: ${data.primaryColor}; border-radius: 20px; font-size: 0.9rem; font-weight: 500;">${skill.trim()}</span>`
        ).join('') : '<span style="color: #999; font-style: italic;">Add your skills in the form</span>'}
                </div>
            </div>
        </div>
    `;

        elements.livePreview.innerHTML = previewHTML;

        // Add hover effects to preview links
        const previewLinks = elements.livePreview.querySelectorAll('.preview-nav-link');
        previewLinks.forEach(link => {
            link.addEventListener('mouseenter', () => {
                link.style.color = data.primaryColor;
            });
            link.addEventListener('mouseleave', () => {
                link.style.color = '#666';
            });
        });
    }

    // ===== DOWNLOAD FUNCTIONALITY =====
    async function downloadPortfolio() {
        const data = getFormData();

        try {
            showNotification('Creating your portfolio package...', 'info');

            // Create ZIP file
            const zip = new JSZip();

            // Add main HTML file
            const response = await fetch(`assets/templates/${selectedTemplate}/template.html`);
            let html = await response.text();
            html = replacePlaceholders(html, data);

            // Add CSS file
            let css = await getFullTemplateCSS();
            css = css.replace(/\[\[PRIMARY_COLOR\]\]/g, data.primaryColor);

            // Create folder structure in ZIP
            const portfolioFolder = zip.folder("portfolio-website");

            // Add files
            portfolioFolder.file("index.html", html);
            portfolioFolder.file("style.css", css);

            // Add assets folder structure
            const assetsFolder = portfolioFolder.folder("assets");
            assetsFolder.folder("css");
            assetsFolder.folder("js");
            assetsFolder.folder("images");

            // Add a README file
            const readmeContent = `# ${data.userName}'s Portfolio\n\nGenerated with PortfolioCraft\nDate: ${new Date().toLocaleDateString()}\n\nTo host this website:\n1. Upload all files to your hosting\n2. Customize content as needed\n3. Update links and images`;
            portfolioFolder.file("README.md", readmeContent);

            // Generate ZIP
            const content = await zip.generateAsync({ type: "blob" });

            // Download
            saveAs(content, `portfolio-${data.userName.toLowerCase().replace(/\s+/g, '-')}.zip`);

            showNotification('Portfolio downloaded successfully! 🎉', 'success');

            // Track download in analytics (optional)
            trackDownload(data);

        } catch (error) {
            console.error('Error downloading portfolio:', error);
            showNotification('Error downloading portfolio. Please try again.', 'error');
        }
    }

    async function getFullTemplateCSS() {
        try {
            const response = await fetch(`assets/templates/${selectedTemplate}/style.css`);
            return await response.text();
        } catch (error) {
            // Return default CSS if template CSS doesn't exist
            return `
                :root {
                    --primary-color: [[PRIMARY_COLOR]];
                    --text-color: #333;
                    --bg-color: #fff;
                }
                
                body {
                    font-family: 'Poppins', sans-serif;
                    line-height: 1.6;
                    color: var(--text-color);
                    background: var(--bg-color);
                }
                
                .container {
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 0 20px;
                }
                
                .btn {
                    display: inline-block;
                    padding: 10px 25px;
                    background: var(--primary-color);
                    color: white;
                    text-decoration: none;
                    border-radius: 5px;
                    transition: all 0.3s ease;
                }
                
                .btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 5px 15px rgba(0,0,0,0.1);
                }
            `;
        }
    }

    // ===== DEVICE PREVIEW =====
    function setDevicePreview(device) {
        // Remove all device classes
        elements.deviceFrame.classList.remove('desktop', 'tablet', 'mobile');

        // Add selected device class
        elements.deviceFrame.classList.add(device);

        // Update button states
        elements.previewButtons.forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.device === device) {
                btn.classList.add('active');
            }
        });
    }

    // ===== EVENT LISTENERS SETUP =====
    function setupEventListeners() {
        // Form submission
        elements.portfolioForm.addEventListener('submit', function (e) {
            e.preventDefault();
            downloadPortfolio();
        });

        // Update preview button
        elements.previewBtn.addEventListener('click', generatePreview);

        // Template selection
        elements.templateCards.forEach(card => {
            card.addEventListener('click', function () {
                selectTemplate(this.dataset.template);
            });
        });

        elements.selectButtons.forEach(btn => {
            btn.addEventListener('click', function (e) {
                e.stopPropagation();
                selectTemplate(this.dataset.template);
            });
        });

        elements.changeTemplate.addEventListener('click', function () {
            // Scroll to templates section
            document.querySelector('#templates').scrollIntoView({
                behavior: 'smooth'
            });
        });

        // Color selection
        elements.colorOptions.forEach(option => {
            option.addEventListener('click', function () {
                selectColor(this.dataset.color);
            });
        });

        elements.customColor.addEventListener('input', function () {
            selectColor(this.value);
        });

        // Device preview buttons
        elements.previewButtons.forEach(btn => {
            btn.addEventListener('click', function () {
                setDevicePreview(this.dataset.device);
            });
        });

        // Real-time form updates
        const formInputs = [
            'userName', 'userTitle', 'userBio', 'userEmail', 'userPhone',
            'userLocation', 'githubUrl', 'linkedinUrl', 'twitterUrl',
            'websiteUrl', 'userSkills'
        ];

        formInputs.forEach(inputId => {
            const input = document.getElementById(inputId);
            input.addEventListener('input', debounce(generatePreview, 500));
        });

        // Auto-save form data to localStorage
        elements.portfolioForm.addEventListener('input', debounce(function () {
            localStorage.setItem('portfolioCraftData', JSON.stringify(getFormData()));
        }, 1000));

        // Load saved data
        const savedData = localStorage.getItem('portfolioCraftData');
        if (savedData) {
            try {
                const data = JSON.parse(savedData);
                Object.keys(data).forEach(key => {
                    if (elements[key]) {
                        elements[key].value = data[key];
                    }
                });
                if (data.primaryColor) {
                    selectColor(data.primaryColor);
                }
            } catch (error) {
                console.error('Error loading saved data:', error);
            }
        }
    }

    // ===== UTILITY FUNCTIONS =====
    function capitalizeFirstLetter(string) {
        return string.charAt(0).toUpperCase() + string.slice(1);
    }

    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    function showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
                <span>${message}</span>
            </div>
            <button class="notification-close"><i class="fas fa-times"></i></button>
        `;

        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            display: flex;
            align-items: center;
            justify-content: space-between;
            min-width: 300px;
            max-width: 400px;
            z-index: 9999;
            animation: slideIn 0.3s ease;
        `;

        // Add close button functionality
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        });

        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.animation = 'slideOut 0.3s ease';
                setTimeout(() => notification.remove(), 300);
            }
        }, 5000);

        // Add to document
        document.body.appendChild(notification);

        // Add CSS animations
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
            .notification-content {
                display: flex;
                align-items: center;
                gap: 10px;
            }
            .notification-close {
                background: none;
                border: none;
                color: white;
                cursor: pointer;
                padding: 0;
                margin-left: 15px;
            }
        `;
        document.head.appendChild(style);
    }

    function trackDownload(data) {
        // You can add analytics tracking here
        console.log('Portfolio downloaded:', {
            template: selectedTemplate,
            user: data.userName,
            timestamp: new Date().toISOString()
        });

        // Example: Send to Google Analytics (if implemented)
        if (typeof gtag !== 'undefined') {
            gtag('event', 'portfolio_download', {
                template: selectedTemplate,
                user_name: data.userName
            });
        }
    }

    // ===== INITIALIZE =====
    init();

    // ===== ADDITIONAL FEATURES =====

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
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

    // Add animation on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe elements to animate
    document.querySelectorAll('.template-card, .feature-card, .step').forEach(el => {
        observer.observe(el);
    });

    // Add CSS for animations
    const animationStyle = document.createElement('style');
    animationStyle.textContent = `
        .template-card, .feature-card, .step {
            opacity: 0;
            transform: translateY(20px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .template-card.animate-in,
        .feature-card.animate-in,
        .step.animate-in {
            opacity: 1;
            transform: translateY(0);
        }
        
        @keyframes fadeIn {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(animationStyle);

    // Add keyboard shortcuts
    document.addEventListener('keydown', function (e) {
        // Ctrl/Cmd + P to update preview
        if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
            e.preventDefault();
            generatePreview();
            showNotification('Preview updated!', 'info');
        }

        // Ctrl/Cmd + D to download
        if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
            e.preventDefault();
            downloadPortfolio();
        }

        // Escape to clear form
        if (e.key === 'Escape') {
            if (confirm('Clear all form data?')) {
                localStorage.removeItem('portfolioCraftData');
                elements.portfolioForm.reset();
                setFormValues();
                generatePreview();
                showNotification('Form cleared!', 'info');
            }
        }
    });

    // Print keyboard shortcuts help
    console.log(`
    🎯 PortfolioCraft Keyboard Shortcuts:
    • Ctrl/Cmd + P → Update Preview
    • Ctrl/Cmd + D → Download Portfolio
    • Escape → Clear Form Data
    `);
});

// ===== SERVICE WORKER FOR OFFLINE SUPPORT (Optional) =====
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
        navigator.serviceWorker.register('/sw.js').then(
            function (registration) {
                console.log('ServiceWorker registration successful');
            },
            function (err) {
                console.log('ServiceWorker registration failed: ', err);
            }
        );
    });
}

// ===== PWA FEATURES (Optional) =====
// You can add PWA manifest and service worker files later