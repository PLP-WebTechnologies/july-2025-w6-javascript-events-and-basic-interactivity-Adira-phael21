// Part 1: JavaScript Event Handling and Interactive Elements

// Wait for DOM content to be fully loaded before executing scripts
document.addEventListener('DOMContentLoaded', function() {
    // Theme toggle functionality
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    
    // Add click event listener to theme toggle button
    themeToggle.addEventListener('click', function() {
        // Toggle dark mode class on body
        body.classList.toggle('dark-mode');
        // Update button text based on current theme
        if (body.classList.contains('dark-mode')) {
            themeToggle.textContent = 'Switch to Light Mode';
        } else {
            themeToggle.textContent = 'Switch to Dark Mode';
        }
    });

    // Counter functionality
    let count = 0;
    const countDisplay = document.getElementById('count');
    const incrementBtn = document.getElementById('increment');
    const decrementBtn = document.getElementById('decrement');
    const resetBtn = document.getElementById('reset');

    // Function to update counter display
    function updateCount() {
        countDisplay.textContent = count;
    }

    // Increment button event listener
    incrementBtn.addEventListener('click', function() {
        count++;
        updateCount();
    });

    // Decrement button event listener (prevents negative values)
    decrementBtn.addEventListener('click', function() {
        if (count > 0) count--;
        updateCount();
    });

    // Reset button event listener
    resetBtn.addEventListener('click', function() {
        count = 0;
        updateCount();
    });

    // FAQ accordion functionality
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    // Add click event to each FAQ question
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const answer = this.nextElementSibling;
            const isOpen = answer.classList.contains('show');
            
            // Close all answers
            document.querySelectorAll('.faq-answer').forEach(ans => {
                ans.classList.remove('show');
            });
            
            // Reset all expand/collapse icons
            document.querySelectorAll('.faq-question span').forEach(span => {
                span.textContent = '+';
            });
            
            // Open clicked answer if it was closed
            if (!isOpen) {
                answer.classList.add('show');
                this.querySelector('span').textContent = '-';
            }
        });
    });

    // Tabbed interface functionality
    const tabButtons = document.querySelectorAll('.tab-btn');
    
    // Add click event to each tab button
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Remove active class from all buttons and content
            tabButtons.forEach(btn => btn.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });
            
            // Add active class to clicked button and corresponding content
            this.classList.add('active');
            document.getElementById(tabId).classList.add('active');
        });
    });

    // Mouse events demo
    const colorBox = document.getElementById('colorBox');
    const eventStatus = document.getElementById('event-status');
    
    // Mouseover event - when mouse enters the box
    colorBox.addEventListener('mouseover', function() {
        this.style.backgroundColor = '#e74c3c';
        eventStatus.textContent = 'Mouse is over the box';
    });
    
    // Mouseout event - when mouse leaves the box
    colorBox.addEventListener('mouseout', function() {
        this.style.backgroundColor = '#4a6fa5';
        eventStatus.textContent = 'Mouse left the box';
    });
    
    // Mousedown event - when mouse button is pressed on the box
    colorBox.addEventListener('mousedown', function() {
        this.style.backgroundColor = '#2ecc71';
        this.textContent = 'Mouse button down!';
        eventStatus.textContent = 'Mouse button pressed on the box';
    });
    
    // Mouseup event - when mouse button is released on the box
    colorBox.addEventListener('mouseup', function() {
        this.style.backgroundColor = '#e74c3c';
        this.textContent = 'Mouse button up!';
        eventStatus.textContent = 'Mouse button released on the box';
    });
    
    // Click event - when box is clicked
    colorBox.addEventListener('click', function() {
        this.style.backgroundColor = '#9b59b6';
        this.textContent = 'Clicked!';
        eventStatus.textContent = 'Box was clicked';
    });
    
    // Double click event - when box is double clicked
    colorBox.addEventListener('dblclick', function() {
        this.style.backgroundColor = '#f39c12';
        this.textContent = 'Double Clicked!';
        eventStatus.textContent = 'Box was double clicked';
    });

    // Form validation
    const form = document.getElementById('validation-form');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const passwordError = document.getElementById('password-error');
    const successMessage = document.getElementById('form-success');

    // Real-time validation as user types
    nameInput.addEventListener('input', function() {
        validateName();
    });

    emailInput.addEventListener('input', function() {
        validateEmail();
    });

    passwordInput.addEventListener('input', function() {
        validatePassword();
    });

    // Name validation function
    function validateName() {
        const nameValue = nameInput.value.trim();
        // Regex: letters and spaces only, at least 2 characters
        const nameRegex = /^[A-Za-z\s]{2,}$/;
        
        if (!nameRegex.test(nameValue)) {
            nameError.style.display = 'block';
            return false;
        } else {
            nameError.style.display = 'none';
            return true;
        }
    }

    // Email validation function
    function validateEmail() {
        const emailValue = emailInput.value.trim();
        // Standard email regex pattern
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!emailRegex.test(emailValue)) {
            emailError.style.display = 'block';
            return false;
        } else {
            emailError.style.display = 'none';
            return true;
        }
    }

    // Password validation function
    function validatePassword() {
        const passwordValue = passwordInput.value;
        // At least 8 chars, 1 number, 1 special char
        const passwordRegex = /^(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{8,}$/;
        
        if (!passwordRegex.test(passwordValue)) {
            passwordError.style.display = 'block';
            return false;
        } else {
            passwordError.style.display = 'none';
            return true;
        }
    }

    // Form submission handler
    form.addEventListener('submit', function(e) {
        // Prevent default form submission
        e.preventDefault();
        
        // Validate all fields
        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isPasswordValid = validatePassword();
        
        // If all validations pass
        if (isNameValid && isEmailValid && isPasswordValid) {
            successMessage.style.display = 'block';
            
            // Reset form after 2 seconds
            setTimeout(function() {
                form.reset();
                successMessage.style.display = 'none';
            }, 2000);
        }
    });
});