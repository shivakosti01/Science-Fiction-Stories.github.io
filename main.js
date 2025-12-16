// Data from your screenshot
let stories = [
    { 
        id: 1, 
        title: "The Oelocic Time Travelers", 
        status: "New",
        author: "John Doe",
        date: "2024-03-15"
    },
    { 
        id: 2, 
        title: "The Oelocic Time Travelers", 
        status: "In Progress",
        author: "Jane Smith",
        date: "2024-03-14"
    },
    { 
        id: 3, 
        title: "The Oelocic Time Travelers", 
        status: "Completed",
        author: "Alex Johnson",
        date: "2024-03-10"
    },
    { 
        id: 4, 
        title: "The Oelocic Time Travelers", 
        status: "Completed",
        author: "Mike Wilson",
        date: "2024-03-08"
    },
    { 
        id: 5, 
        title: "The Oelocic Time Travelers", 
        status: "New",
        author: "Sarah Brown",
        date: "2024-03-20"
    },
    { 
        id: 6, 
        title: "The Oelocic Time Travelers", 
        status: "In Progress",
        author: "David Lee",
        date: "2024-03-18"
    },
    { 
        id: 7, 
        title: "The Oelocic Time Travelers", 
        status: "Completed",
        author: "Emily Davis",
        date: "2024-03-12"
    }
];

let currentFilter = 'all';
let currentPage = 1;
const storiesPerPage = 6;

// DOM Elements
const storiesContainer = document.getElementById('storiesContainer');
const statusCards = document.querySelectorAll('.status-card');
const clearAllBtn = document.getElementById('clearAllBtn');
const addStoryBtn = document.getElementById('addStoryBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const storyTitleInput = document.getElementById('storyTitle');
const storyStatusSelect = document.getElementById('storyStatus');
const modal = document.getElementById('statsModal');
const modalClose = document.querySelector('.modal-close');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    renderStories();
    updateStatistics();
    setupEventListeners();
});

// Render Stories
function renderStories() {
    // Filter stories
    let filteredStories = stories;
    if (currentFilter !== 'all') {
        filteredStories = stories.filter(story => 
            story.status.toLowerCase().replace(' ', '') === currentFilter
        );
    }
    
    // Calculate pagination
    const totalPages = Math.max(1, Math.ceil(filteredStories.length / storiesPerPage));
    
    // Calculate stories for current page
    const startIndex = (currentPage - 1) * storiesPerPage;
    const endIndex = startIndex + storiesPerPage;
    const pageStories = filteredStories.slice(startIndex, endIndex);
    
    // Clear container
    storiesContainer.innerHTML = '';
    
    if (pageStories.length === 0) {
        storiesContainer.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-book-open fa-3x"></i>
                <h3>No stories found</h3>
                <p>Try adding a new story or changing the filter</p>
            </div>
        `;
        return;
    }
    
    // Create story cards
    pageStories.forEach(story => {
        const storyCard = document.createElement('div');
        storyCard.className = `story-card ${story.status.toLowerCase().replace(' ', '')}`;
        
        // Status color class
        const statusClass = `status-${story.status.toLowerCase().replace(' ', '')}`;
        
        storyCard.innerHTML = `
            <div class="story-header">
                <div class="story-title">${story.title}</div>
                <div class="story-actions">
                    <div class="action-icon edit-btn" data-id="${story.id}">
                        <i class="fas fa-edit"></i>
                    </div>
                    <div class="action-icon delete-btn" data-id="${story.id}">
                        <i class="fas fa-trash"></i>
                    </div>
                </div>
            </div>
            <div class="story-meta">
                <span class="story-status ${statusClass}">${story.status}</span>
                <span class="story-author">
                    <i class="fas fa-user"></i> ${story.author}
                </span>
            </div>
            <div class="story-date">
                <i class="fas fa-calendar"></i> ${formatDate(story.date)}
            </div>
        `;
        
        storiesContainer.appendChild(storyCard);
    });
    
    // Update pagination
    updatePagination(totalPages);
}

// Update pagination
function updatePagination(totalPages) {
    const pageNumbers = document.querySelector('.page-numbers');
    pageNumbers.innerHTML = '';
    
    for (let i = 1; i <= Math.min(totalPages, 5); i++) {
        const pageNumber = document.createElement('span');
        pageNumber.className = `page-number ${i === currentPage ? 'active' : ''}`;
        pageNumber.textContent = i;
        pageNumber.addEventListener('click', () => {
            currentPage = i;
            renderStories();
        });
        pageNumbers.appendChild(pageNumber);
    }
    
    if (totalPages > 5) {
        const dots = document.createElement('span');
        dots.className = 'page-number';
        dots.textContent = '...';
        pageNumbers.appendChild(dots);
        
        const lastPage = document.createElement('span');
        lastPage.className = 'page-number';
        lastPage.textContent = totalPages;
        lastPage.addEventListener('click', () => {
            currentPage = totalPages;
            renderStories();
        });
        pageNumbers.appendChild(lastPage);
    }
    
    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages;
}

// Update statistics
function updateStatistics() {
    const newCount = stories.filter(s => s.status === 'New').length;
    const inProgressCount = stories.filter(s => s.status === 'In Progress').length;
    const completedCount = stories.filter(s => s.status === 'Completed').length;
    
    // Update status cards
    document.querySelector('[data-status="all"] .count').textContent = stories.length;
    document.querySelector('[data-status="new"] .count').textContent = newCount;
    document.querySelector('[data-status="progress"] .count').textContent = inProgressCount;
    document.querySelector('[data-status="completed"] .count').textContent = completedCount;
}

// Format date
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Add story
function addStory(title, status) {
    if (!title.trim()) {
        showAlert('Please enter a story title', 'error');
        return;
    }
    
    const newStory = {
        id: stories.length > 0 ? Math.max(...stories.map(s => s.id)) + 1 : 1,
        title: title.trim(),
        status: status,
        author: "John Doe",
        date: new Date().toISOString().split('T')[0]
    };
    
    stories.push(newStory);
    renderStories();
    updateStatistics();
    showAlert(`Story "${title}" added successfully!`, 'success');
    
    // Reset form
    storyTitleInput.value = "The Oelocic Time Travelers";
    storyStatusSelect.value = "New";
}

// Edit story
function editStory(id) {
    const story = stories.find(s => s.id === id);
    if (!story) return;
    
    const newTitle = prompt('Edit story title:', story.title);
    if (newTitle === null) return;
    
    const newStatus = prompt('Edit status (New, In Progress, Completed):', story.status);
    if (newStatus === null) return;
    
    if (newTitle && newStatus && ['New', 'In Progress', 'Completed'].includes(newStatus)) {
        story.title = newTitle;
        story.status = newStatus;
        renderStories();
        updateStatistics();
        showAlert('Story updated successfully!', 'success');
    }
}

// Delete story
function deleteStory(id) {
    if (!confirm('Are you sure you want to delete this story?')) return;
    
    const storyIndex = stories.findIndex(s => s.id === id);
    if (storyIndex !== -1) {
        stories.splice(storyIndex, 1);
        renderStories();
        updateStatistics();
        showAlert('Story deleted successfully!', 'warning');
    }
}

// Clear all stories
function clearAllStories() {
    if (!confirm('Are you sure you want to clear ALL stories? This action cannot be undone.')) return;
    
    stories = [];
    currentPage = 1;
    renderStories();
    updateStatistics();
    showAlert('All stories have been cleared!', 'error');
}

// Show alert
function showAlert(message, type) {
    // Remove existing alerts
    const existingAlert = document.querySelector('.alert');
    if (existingAlert) existingAlert.remove();
    
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
        <button class="alert-close">&times;</button>
    `;
    
    document.querySelector('.main-content').prepend(alert);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        if (alert.parentNode) alert.remove();
    }, 3000);
    
    // Close button
    alert.querySelector('.alert-close').addEventListener('click', () => {
        alert.remove();
    });
}

// Setup event listeners
function setupEventListeners() {
    // Status cards filter
    statusCards.forEach(card => {
        card.addEventListener('click', function() {
            statusCards.forEach(c => c.classList.remove('active'));
            this.classList.add('active');
            currentFilter = this.dataset.status;
            currentPage = 1;
            renderStories();
        });
    });
    
    // Clear all button
    clearAllBtn.addEventListener('click', clearAllStories);
    
    // Add story button
    addStoryBtn.addEventListener('click', () => {
        const title = storyTitleInput.value;
        const status = storyStatusSelect.value;
        addStory(title, status);
    });
    
    // Enter key to add story
    storyTitleInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addStoryBtn.click();
    });
    
    // Pagination buttons
    prevBtn.addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            renderStories();
        }
    });
    
    nextBtn.addEventListener('click', () => {
        const filteredStories = currentFilter === 'all' 
            ? stories 
            : stories.filter(story => 
                story.status.toLowerCase().replace(' ', '') === currentFilter
            );
        
        const totalPages = Math.max(1, Math.ceil(filteredStories.length / storiesPerPage));
        
        if (currentPage < totalPages) {
            currentPage++;
            renderStories();
        }
    });
    
    // Modal
    document.querySelectorAll('.edit-btn, .delete-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const id = parseInt(this.dataset.id);
            if (this.classList.contains('edit-btn')) {
                editStory(id);
            } else {
                deleteStory(id);
            }
        });
    });
    
    // Stats button in navbar
    document.querySelector('.nav-user').addEventListener('click', () => {
        modal.style.display = 'flex';
    });
    
    // Close modal
    modalClose.addEventListener('click', () => {
        modal.style.display = 'none';
    });
    
    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
}

// Add CSS for alerts
const style = document.createElement('style');
style.textContent = `
    .alert {
        padding: 15px 20px;
        border-radius: 8px;
        margin-bottom: 20px;
        display: flex;
        align-items: center;
        gap: 12px;
        animation: slideDown 0.3s ease;
        border-left: 4px solid;
    }
    
    .alert-success {
        background: rgba(76, 201, 240, 0.1);
        border-color: #4cc9f0;
        color: #0a8ea8;
    }
    
    .alert-error {
        background: rgba(230, 57, 70, 0.1);
        border-color: #e63946;
        color: #c1121f;
    }
    
    .alert-warning {
        background: rgba(247, 37, 133, 0.1);
        border-color: #f72585;
        color: #b5179e;
    }
    
    .alert-close {
        margin-left: auto;
        background: none;
        border: none;
        font-size: 1.2rem;
        cursor: pointer;
        color: inherit;
    }
    
    .empty-state {
        text-align: center;
        padding: 60px 20px;
        color: #6c757d;
        grid-column: 1 / -1;
    }
    
    .empty-state i {
        margin-bottom: 15px;
        opacity: 0.5;
    }
    
    .empty-state h3 {
        margin-bottom: 10px;
        color: #495057;
    }
    
    @keyframes slideDown {
        from {
            transform: translateY(-20px);
            opacity: 0;
        }
        to {
            transform: translateY(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);