// State variables
let isRunning = false;
let activeIndex = 0;
let interval = 500;
let colors = ['#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FF00FF', '#00FFFF', '#FFA500'];
let normalIntensity = 0.3;
let brightIntensity = 1.0;
let circleSize = 60;
let rows = 1;
let bubbleCounter = 0;
let bubbles = [];

// Timers
let animationTimer = null;
let bubbleTimer = null;

// Festive messages
const festiveMessages = [
    "🎄 Merry Christmas!",
    "✨ Happy Holidays!",
    "🎅 Ho Ho Ho!",
    "⛄ Winter Joy!",
    "🎁 Season's Greetings!",
    "❄️ Let it Snow!",
    "🌟 Magical Times!",
    "🎉 Celebrate!",
    "💫 Sparkle & Shine!",
    "🔔 Jingle Bells!",
    "🕯️ Peace & Light!",
    "⭐ Wish Upon a Star!"
];

// DOM Elements
const appContainer = document.getElementById('app');
const toggleBtn = document.getElementById('toggle-btn');
const playIcon = document.getElementById('play-icon');
const pauseIcon = document.getElementById('pause-icon');
const toggleText = document.getElementById('toggle-text');
const lightsDisplay = document.getElementById('lights-display');
const bubblesContainer = document.getElementById('bubbles-container');

// Control elements
const intervalSlider = document.getElementById('interval-slider');
const intervalValue = document.getElementById('interval-value');
const normalIntensitySlider = document.getElementById('normal-intensity');
const normalIntensityValue = document.getElementById('normal-intensity-value');
const brightIntensitySlider = document.getElementById('bright-intensity');
const brightIntensityValue = document.getElementById('bright-intensity-value');
const circleSizeSlider = document.getElementById('circle-size');
const circleSizeValue = document.getElementById('circle-size-value');
const rowsSlider = document.getElementById('rows-slider');
const rowsValue = document.getElementById('rows-value');
const colorPickersContainer = document.getElementById('color-pickers');

// Initialize
function init() {
    renderColorPickers();
    renderLights();
    setupEventListeners();
    updateBackground();
}

// Hex to RGB converter
function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
    } : { r: 0, g: 0, b: 0 };
}

// Update background gradient
function updateBackground() {
    const activeColor = colors[activeIndex];
    const rgb = hexToRgb(activeColor);
    const darkRgb = {
        r: Math.floor(rgb.r * 0.3),
        g: Math.floor(rgb.g * 0.3),
        b: Math.floor(rgb.b * 0.3)
    };
    
    const gradient = `linear-gradient(135deg, rgb(${darkRgb.r}, ${darkRgb.g}, ${darkRgb.b}), rgb(${Math.floor(rgb.r * 0.5)}, ${Math.floor(rgb.g * 0.5)}, ${Math.floor(rgb.b * 0.5)}), rgb(${darkRgb.r}, ${darkRgb.g}, ${darkRgb.b}))`;
    appContainer.style.background = gradient;
}

// Render color pickers
function renderColorPickers() {
    colorPickersContainer.innerHTML = '';
    colors.forEach((color, index) => {
        const pickerItem = document.createElement('div');
        pickerItem.className = 'color-picker-item';
        
        const input = document.createElement('input');
        input.type = 'color';
        input.value = color;
        input.className = 'color-input';
        input.addEventListener('change', (e) => {
            colors[index] = e.target.value;
            renderLights();
            updateBackground();
        });
        
        const label = document.createElement('span');
        label.className = 'color-label';
        label.textContent = `Light ${index + 1}`;
        
        pickerItem.appendChild(input);
        pickerItem.appendChild(label);
        colorPickersContainer.appendChild(pickerItem);
    });
}

// Render lights
function renderLights() {
    lightsDisplay.innerHTML = '';
    
    for (let rowIndex = 0; rowIndex < rows; rowIndex++) {
        const row = document.createElement('div');
        row.className = 'light-row';
        
        colors.forEach((color, index) => {
            const circle = document.createElement('div');
            circle.className = 'light-circle';
            const lightIndex = (index + rowIndex * 2) % 7;
            
            updateCircleStyle(circle, lightIndex);
            
            circle.addEventListener('click', () => {
                const tempInput = document.createElement('input');
                tempInput.type = 'color';
                tempInput.value = colors[lightIndex];
                tempInput.style.position = 'absolute';
                tempInput.style.opacity = '0';
                document.body.appendChild(tempInput);
                
                tempInput.addEventListener('change', (e) => {
                    colors[lightIndex] = e.target.value;
                    renderColorPickers();
                    renderLights();
                    updateBackground();
                    document.body.removeChild(tempInput);
                });
                
                tempInput.click();
            });
            
            circle.title = `Click to change color of Light ${lightIndex + 1}`;
            row.appendChild(circle);
        });
        
        lightsDisplay.appendChild(row);
    }
}

// Update circle style
function updateCircleStyle(circle, index) {
    const isActive = index === activeIndex;
    const opacity = isActive ? brightIntensity : normalIntensity;
    
    circle.style.width = `${circleSize}px`;
    circle.style.height = `${circleSize}px`;
    circle.style.backgroundColor = colors[index];
    circle.style.opacity = opacity;
    circle.style.boxShadow = isActive ? `0 0 20px ${colors[index]}` : 'none';
}

// Update all circles
function updateAllCircles() {
    const circles = document.querySelectorAll('.light-circle');
    circles.forEach((circle, idx) => {
        const rowIndex = Math.floor(idx / 7);
        const index = idx % 7;
        const lightIndex = (index + rowIndex * 2) % 7;
        updateCircleStyle(circle, lightIndex);
    });
}

// Toggle animation
function toggleAnimation() {
    isRunning = !isRunning;
    
    if (isRunning) {
        playIcon.classList.add('hidden');
        pauseIcon.classList.remove('hidden');
        toggleText.textContent = 'Stop Display';
        startAnimation();
    } else {
        playIcon.classList.remove('hidden');
        pauseIcon.classList.add('hidden');
        toggleText.textContent = 'Start Display';
        stopAnimation();
    }
}

// Start animation
function startAnimation() {
    animationTimer = setInterval(() => {
        activeIndex = (activeIndex + 1) % 7;
        updateAllCircles();
        updateBackground();
    }, interval);
    
    bubbleTimer = setInterval(() => {
        createBubble();
    }, 1500);
}

// Stop animation
function stopAnimation() {
    if (animationTimer) {
        clearInterval(animationTimer);
        animationTimer = null;
    }
    if (bubbleTimer) {
        clearInterval(bubbleTimer);
        bubbleTimer = null;
    }
}

// Create celebration bubble
function createBubble() {
    const corners = [
        { x: 0, y: 0, name: 'top-left', className: 'bubble-tl' },
        { x: 100, y: 0, name: 'top-right', className: 'bubble-tr' },
        { x: 0, y: 100, name: 'bottom-left', className: 'bubble-bl' },
        { x: 100, y: 100, name: 'bottom-right', className: 'bubble-br' }
    ];
    
    const corner = corners[Math.floor(Math.random() * corners.length)];
    const message = festiveMessages[Math.floor(Math.random() * festiveMessages.length)];
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    const bubble = document.createElement('div');
    bubble.className = `celebration-bubble ${corner.className}`;
    bubble.textContent = message;
    bubble.style.backgroundColor = color;
    bubble.style.boxShadow = `0 0 20px ${color}`;
    
    // Position based on corner
    if (corner.name === 'top-left') {
        bubble.style.left = `${corner.x}%`;
        bubble.style.top = `${corner.y}%`;
    } else if (corner.name === 'top-right') {
        bubble.style.right = `${100 - corner.x}%`;
        bubble.style.top = `${corner.y}%`;
    } else if (corner.name === 'bottom-left') {
        bubble.style.left = `${corner.x}%`;
        bubble.style.bottom = `${100 - corner.y}%`;
    } else if (corner.name === 'bottom-right') {
        bubble.style.right = `${100 - corner.x}%`;
        bubble.style.bottom = `${100 - corner.y}%`;
    }
    
    bubblesContainer.appendChild(bubble);
    
    // Remove bubble after animation
    setTimeout(() => {
        if (bubble.parentNode) {
            bubble.parentNode.removeChild(bubble);
        }
    }, 8000);
}

// Setup event listeners
function setupEventListeners() {
    toggleBtn.addEventListener('click', toggleAnimation);
    
    intervalSlider.addEventListener('input', (e) => {
        interval = parseInt(e.target.value);
        intervalValue.textContent = interval;
        
        if (isRunning) {
            stopAnimation();
            startAnimation();
        }
    });
    
    normalIntensitySlider.addEventListener('input', (e) => {
        normalIntensity = parseInt(e.target.value) / 100;
        normalIntensityValue.textContent = e.target.value;
        updateAllCircles();
    });
    
    brightIntensitySlider.addEventListener('input', (e) => {
        brightIntensity = parseInt(e.target.value) / 100;
        brightIntensityValue.textContent = e.target.value;
        updateAllCircles();
    });
    
    circleSizeSlider.addEventListener('input', (e) => {
        circleSize = parseInt(e.target.value);
        circleSizeValue.textContent = circleSize;
        renderLights();
    });
    
    rowsSlider.addEventListener('input', (e) => {
        rows = parseInt(e.target.value);
        rowsValue.textContent = rows;
        renderLights();
    });
}

// Clean up old bubbles periodically
setInterval(() => {
    const allBubbles = bubblesContainer.querySelectorAll('.celebration-bubble');
    allBubbles.forEach(bubble => {
        const computedStyle = window.getComputedStyle(bubble);
        if (parseFloat(computedStyle.opacity) === 0) {
            if (bubble.parentNode) {
                bubble.parentNode.removeChild(bubble);
            }
        }
    });
}, 2000);

// Initialize app
init();