// Multi-select dropdown functionality
const multiselectDisplay = document.getElementById('multiselectDisplay');
const multiselectOptions = document.getElementById('multiselectOptions');
const selectedItemsContainer = document.getElementById('selectedItems');
const dropdownArrow = document.getElementById('dropdownArrow');
const checkboxes = multiselectOptions.querySelectorAll('input[type="checkbox"]');

let selectedItems = [];

// Toggle dropdown
multiselectDisplay.addEventListener('click', function() {
    multiselectOptions.classList.toggle('show');
    dropdownArrow.classList.toggle('open');
});

// Close dropdown when clicking outside
document.addEventListener('click', function(event) {
    if (!event.target.closest('.multiselect-container')) {
        multiselectOptions.classList.remove('show');
        dropdownArrow.classList.remove('open');
    }
});

// Handle checkbox changes
checkboxes.forEach(checkbox => {
    checkbox.addEventListener('change', function() {
        if (this.checked) {
            if (!selectedItems.includes(this.value)) {
                selectedItems.push(this.value);
            }
        } else {
            selectedItems = selectedItems.filter(item => item !== this.value);
        }
        updateSelectedDisplay();
    });
});

// Update the display of selected items
function updateSelectedDisplay() {
    selectedItemsContainer.innerHTML = '';
    
    if (selectedItems.length === 0) {
        selectedItemsContainer.innerHTML = '<span class="placeholder-text">Select your interests...</span>';
    } else {
        selectedItems.forEach(item => {
            const selectedItem = document.createElement('div');
            selectedItem.className = 'selected-item';
            selectedItem.innerHTML = `
                ${item}
                <span class="remove-item" data-value="${item}">&times;</span>
            `;
            selectedItemsContainer.appendChild(selectedItem);
        });
        
        // Add click handlers for remove buttons
        selectedItemsContainer.querySelectorAll('.remove-item').forEach(removeBtn => {
            removeBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                const value = this.dataset.value;
                selectedItems = selectedItems.filter(item => item !== value);
                
                // Uncheck the corresponding checkbox
                const checkbox = Array.from(checkboxes).find(cb => cb.value === value);
                if (checkbox) {
                    checkbox.checked = false;
                }
                
                updateSelectedDisplay();
            });
        });
    }
}

// Function to reset the form completely
function resetForm() {
    const form = document.querySelector('.contact-form');
    
    // Reset all form inputs
    form.reset();
    
    // Reset the multi-select dropdown
    selectedItems = [];
    checkboxes.forEach(checkbox => {
        checkbox.checked = false;
    });
    updateSelectedDisplay();
    
    // Reset dropdown state
    multiselectOptions.classList.remove('show');
    dropdownArrow.classList.remove('open');
}

// Function to create and show popup message
function showSuccessPopup() {
    // Create popup overlay
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.5);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease-in-out;
    `;
    
    // Create popup content
    const popup = document.createElement('div');
    popup.style.cssText = `
        background: white;
        padding: 40px 30px;
        border-radius: 12px;
        text-align: center;
        max-width: 400px;
        width: 90%;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        transform: scale(0.8);
        animation: popupScale 0.3s ease-out forwards;
    `;
    
    popup.innerHTML = `
        <div style="color: #28a745; font-size: 48px; margin-bottom: 20px;">
            ✓
        </div>
        <h3 style="color: #333; font-size: 24px; margin-bottom: 15px; font-weight: 600;">
            Message Sent Successfully!
        </h3>
        <p style="color: #666; font-size: 16px; margin-bottom: 25px; line-height: 1.5;">
            Thank you for contacting DoBu Martial Arts. We'll get back to you within 24 hours.
        </p>
        <button id="closePopup" style="
            background-color: #ff0707;
            color: white;
            border: none;
            padding: 12px 25px;
            border-radius: 6px;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            transition: background-color 0.3s ease;
        ">
            Close
        </button>
    `;
    
    // Add CSS animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        @keyframes popupScale {
            from { 
                transform: scale(0.8);
                opacity: 0;
            }
            to { 
                transform: scale(1);
                opacity: 1;
            }
        }
        
        @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    
    // Append popup to overlay
    overlay.appendChild(popup);
    
    // Append overlay to body
    document.body.appendChild(overlay);
    
    // Add hover effect to close button
    const closeButton = popup.querySelector('#closePopup');
    closeButton.addEventListener('mouseenter', function() {
        this.style.backgroundColor = '#cc0606';
    });
    closeButton.addEventListener('mouseleave', function() {
        this.style.backgroundColor = '#ff0707';
    });
    
    // Close popup function
    function closePopup() {
        overlay.style.animation = 'fadeOut 0.3s ease-in-out';
        setTimeout(() => {
            document.body.removeChild(overlay);
            document.head.removeChild(style);
        }, 300);
    }
    
    // Close popup on button click
    closeButton.addEventListener('click', closePopup);
    
    // Close popup on overlay click (outside popup)
    overlay.addEventListener('click', function(e) {
        if (e.target === overlay) {
            closePopup();
        }
    });
    
    // Close popup on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closePopup();
        }
    });
    
    // Auto close after 5 seconds
    setTimeout(() => {
        if (document.body.contains(overlay)) {
            closePopup();
        }
    }, 5000);
}

// Handle form submission
document.querySelector('.contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Create a hidden input with selected interests
    let hiddenInput = document.querySelector('input[name="interests"]');
    if (!hiddenInput) {
        hiddenInput = document.createElement('input');
        hiddenInput.type = 'hidden';
        hiddenInput.name = 'interests';
        this.appendChild(hiddenInput);
    }
    hiddenInput.value = selectedItems.join(', ');
    
    // Here you would normally submit the form to your server
    console.log('Form data:', new FormData(this));
    console.log('Selected interests:', selectedItems);
    
    // Show success popup
    showSuccessPopup();
    
    // Reset the form after a short delay to allow for popup animation
    setTimeout(() => {
        resetForm();
    }, 300);
});