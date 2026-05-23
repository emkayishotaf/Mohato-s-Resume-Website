/* ==========================================
   MOHATO MOFO PORTFOLIO INTERACTIVE SCRIPT
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
    initCanvasBackground();
    initHeaderScroll();
    initSkillsFilter();
    initProjectFlowcharts();
    initPidSimulator();
    initContactForm();
    initMobileQr();
});

/* ==========================================
   1. CANVAS AUTOMATION NETWORK BACKGROUND
   ========================================== */
function initCanvasBackground() {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;
    
    const particles = [];
    const maxParticles = Math.min(65, Math.floor((width * height) / 18000));
    
    // Resize handler
    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });
    
    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 0.35;
            this.vy = (Math.random() - 0.5) * 0.35;
            this.radius = Math.random() * 2 + 1;
        }
        
        update() {
            this.x += this.vx;
            this.y += this.vy;
            
            // Boundary checks
            if (this.x < 0 || this.x > width) this.vx *= -1;
            if (this.y < 0 || this.y > height) this.vy *= -1;
        }
        
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(0, 240, 255, 0.4)';
            ctx.fill();
        }
    }
    
    // Initialize particles
    for (let i = 0; i < maxParticles; i++) {
        particles.push(new Particle());
    }
    
    function animate() {
        ctx.clearRect(0, 0, width, height);
        
        // Draw connections
        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();
            
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < 150) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    
                    // Connected line glow strength based on proximity
                    const alpha = (1 - dist / 150) * 0.12;
                    ctx.strokeStyle = `rgba(0, 240, 255, ${alpha})`;
                    ctx.lineWidth = 0.8;
                    ctx.stroke();
                }
            }
        }
        
        requestAnimationFrame(animate);
    }
    
    animate();
}

/* ==========================================
   2. HEADER, ACTIVE LINK, & SCROLL PROGRESS
   ========================================== */
function initHeaderScroll() {
    const header = document.getElementById('header');
    const scrollProgress = document.getElementById('scroll-progress');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        
        // Scroll progress bar
        if (docHeight > 0) {
            const pct = (scrollTop / docHeight) * 100;
            scrollProgress.style.width = `${pct}%`;
        }
        
        // Header background add/remove
        if (scrollTop > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Active section link highlighter
        let currentSection = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.clientHeight;
            if (scrollTop >= sectionTop && scrollTop < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === currentSection) {
                link.classList.add('active');
            }
        });
    });
}

/* ==========================================
   3. SKILLS CATEGORY FILTER
   ========================================== */
function initSkillsFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const skillCards = document.querySelectorAll('.skill-card');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Toggle active class on buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filterValue = btn.getAttribute('data-filter');
            
            skillCards.forEach(card => {
                const cardCat = card.getAttribute('data-category');
                
                if (filterValue === 'all' || cardCat === filterValue) {
                    card.style.display = 'block';
                    // subtle fade-in transition
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(10px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 200);
                }
            });
        });
    });
}

/* ==========================================
   4. ACTIVE PROJECT FLOWCHART CYCLE ANIMATION
   ========================================== */
function initProjectFlowcharts() {
    // Project 1 Nodes
    const p1Nodes = [
        document.getElementById('node-1'),
        document.getElementById('node-2'),
        document.getElementById('node-3'),
        document.getElementById('node-4')
    ];
    
    // Project 2 Nodes
    const p2Nodes = [
        document.getElementById('cad-1'),
        document.getElementById('cad-2'),
        document.getElementById('cad-3'),
        document.getElementById('cad-4')
    ];
    
    let activeIdx1 = 0;
    let activeIdx2 = 0;
    
    setInterval(() => {
        // Cycle Project 1
        if (p1Nodes[0]) {
            p1Nodes[activeIdx1].classList.remove('active-node');
            activeIdx1 = (activeIdx1 + 1) % p1Nodes.length;
            p1Nodes[activeIdx1].classList.add('active-node');
        }
        
        // Cycle Project 2
        if (p2Nodes[0]) {
            p2Nodes[activeIdx2].classList.remove('active-node');
            activeIdx2 = (activeIdx2 + 1) % p2Nodes.length;
            p2Nodes[activeIdx2].classList.add('active-node');
        }
    }, 2500);
}

/* ==========================================
   5. REAL-TIME PID CONTROLLER SIMULATOR
   ========================================== */
function initPidSimulator() {
    const canvas = document.getElementById('pid-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    // PID input sliders
    const sliderP = document.getElementById('slider-p');
    const sliderI = document.getElementById('slider-i');
    const sliderD = document.getElementById('slider-d');
    
    // Slider values labels
    const valP = document.getElementById('val-kp');
    const valI = document.getElementById('val-ki');
    const valD = document.getElementById('val-kd');
    
    // Preset Buttons
    const btnUnstable = document.getElementById('preset-unstable');
    const btnSluggish = document.getElementById('preset-sluggish');
    const btnTuned = document.getElementById('preset-tuned');
    
    // Metrics display
    const statRise = document.getElementById('stat-rise');
    const statOvershoot = document.getElementById('stat-overshoot');
    const statState = document.getElementById('stat-state');
    
    let Kp = parseFloat(sliderP.value);
    let Ki = parseFloat(sliderI.value);
    let Kd = parseFloat(sliderD.value);
    
    // Quick Presets parameters
    const presets = {
        unstable: { p: 7.5, i: 3.5, d: 0.04 },
        sluggish: { p: 0.6, i: 0.05, d: 0.2 },
        tuned: { p: 3.0, i: 0.8, d: 0.28 }
    };
    
    // Set slider and updates plot
    function applyPreset(name) {
        const val = presets[name];
        sliderP.value = val.p;
        sliderI.value = val.i;
        sliderD.value = val.d;
        
        document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
        document.getElementById(`preset-${name}`).classList.add('active');
        
        updateParameters();
    }
    
    // Attach events to preset buttons
    if (btnUnstable) btnUnstable.addEventListener('click', () => applyPreset('unstable'));
    if (btnSluggish) btnSluggish.addEventListener('click', () => applyPreset('sluggish'));
    if (btnTuned) btnTuned.addEventListener('click', () => applyPreset('tuned'));
    
    // Attach slide events
    [sliderP, sliderI, sliderD].forEach(slider => {
        slider.addEventListener('input', () => {
            document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
            updateParameters();
        });
    });
    
    function updateParameters() {
        Kp = parseFloat(sliderP.value);
        Ki = parseFloat(sliderI.value);
        Kd = parseFloat(sliderD.value);
        
        valP.textContent = Kp.toFixed(1);
        valI.textContent = Ki.toFixed(2);
        valD.textContent = Kd.toFixed(2);
        
        runSimulationAndPlot();
    }
    
    function runSimulationAndPlot() {
        const width = canvas.width = canvas.parentElement.clientWidth;
        const height = canvas.height = canvas.parentElement.clientHeight;
        
        // --- SIMULATION PHYSICS ENGINE ---
        // A second-order thermal/position system representing a motor or a heated tank.
        const dt = 0.05; // 50ms time-step
        const totalSteps = 240; // 12 seconds total simulation
        const target = 100.0;
        
        let pv = 0.0; // Process Variable (current state)
        let velocity = 0.0; // system momentum
        let errorSum = 0.0;
        let lastError = 0.0;
        
        const spData = [];
        const pvData = [];
        const coData = []; // controller outputs (scaled to fit graph)
        
        let peakValue = 0.0;
        let t10 = -1;
        let t90 = -1;
        let isUnstable = false;
        
        for (let step = 0; step < totalSteps; step++) {
            const error = target - pv;
            errorSum += error * dt;
            
            // Anti-windup clamping for integral term
            errorSum = Math.max(-50, Math.min(50, errorSum));
            
            const derivative = (error - lastError) / dt;
            lastError = error;
            
            // Calculate PID control effort
            let co = (Kp * error) + (Ki * errorSum) + (Kd * derivative);
            
            // Saturate control output
            co = Math.max(-40, Math.min(140, co));
            
            // System Dynamics (Mass-Spring-Damper system model):
            // acceleration = Control Effort - Damping Friction - Internal Resistance
            const mass = 1.0;
            const systemDamping = 1.2;
            const stiffness = 0.2; // spring return element
            
            const accel = (co - (systemDamping * velocity) - (stiffness * pv)) / mass;
            velocity += accel * dt;
            pv += velocity * dt;
            
            // Record points
            spData.push(target);
            pvData.push(pv);
            coData.push(co);
            
            // Peak tracking
            if (pv > peakValue) {
                peakValue = pv;
            }
            
            // Rise time tracking (10% to 90% of setpoint)
            const timeElapsed = step * dt;
            if (pv >= 10 && t10 === -1) {
                t10 = timeElapsed;
            }
            if (pv >= 90 && t90 === -1) {
                t90 = timeElapsed;
            }
            
            // Check for instability/blown bounds
            if (pv > 220 || pv < -80 || isNaN(pv)) {
                isUnstable = true;
            }
        }
        
        // Calculate Metrics
        let overshootPercent = 0;
        if (peakValue > target) {
            overshootPercent = ((peakValue - target) / target) * 100;
        }
        
        let riseTimeText = "N/A";
        if (t10 !== -1 && t90 !== -1 && t90 > t10) {
            riseTimeText = `${(t90 - t10).toFixed(2)}s`;
        }
        
        // Determine status state based on oscillation dampening
        let stateText = "STABLE";
        let stateColor = "var(--accent-green)";
        
        const last10Values = pvData.slice(-20);
        let variance = 0;
        if (last10Values.length > 0) {
            const avg = last10Values.reduce((a, b) => a + b, 0) / last10Values.length;
            variance = last10Values.reduce((a, b) => a + Math.pow(b - avg, 2), 0) / last10Values.length;
        }
        
        if (isUnstable || variance > 12.0) {
            stateText = "UNSTABLE";
            stateColor = "var(--accent-amber)";
        } else if (pvData[totalSteps - 1] < 88) {
            stateText = "SLUGGISH";
            stateColor = "var(--accent-cyan)";
        }
        
        // Display metrics in HTML
        statRise.textContent = riseTimeText;
        statOvershoot.textContent = isUnstable ? "∞" : `${overshootPercent.toFixed(1)}%`;
        statState.textContent = stateText;
        statState.style.color = stateColor;
        
        // --- GRAPH CANVAS RENDERING ---
        ctx.clearRect(0, 0, width, height);
        
        // Graph bounding margins
        const padL = 50;
        const padR = 20;
        const padT = 30;
        const padB = 40;
        
        const plotW = width - padL - padR;
        const plotH = height - padT - padB;
        
        // Draw grid lines
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
        ctx.lineWidth = 1;
        
        // Vertical grid lines
        for (let i = 0; i <= 6; i++) {
            const gx = padL + (i / 6) * plotW;
            ctx.beginPath();
            ctx.moveTo(gx, padT);
            ctx.lineTo(gx, padT + plotH);
            ctx.stroke();
            
            // X-axis label (Time)
            ctx.fillStyle = 'var(--text-muted)';
            ctx.font = '9px var(--font-mono)';
            ctx.textAlign = 'center';
            ctx.fillText(`${(i * 2).toFixed(0)}s`, gx, padT + plotH + 18);
        }
        
        // Horizontal grid lines
        for (let i = 0; i <= 4; i++) {
            const gy = padT + (i / 4) * plotH;
            ctx.beginPath();
            ctx.moveTo(padL, gy);
            ctx.lineTo(padL + plotW, gy);
            ctx.stroke();
            
            // Y-axis label (Value %)
            const yVal = 200 - i * 50; // maps from -50 to 150 or 0 to 200
            ctx.fillStyle = 'var(--text-muted)';
            ctx.font = '9px var(--font-mono)';
            ctx.textAlign = 'right';
            ctx.fillText(`${yVal}%`, padL - 10, gy + 3);
        }
        
        // Scaling helper function: maps data value to canvas pixel coordinates
        // System ranges from -50 to 180 to show overshoots comfortably
        const minVal = -20;
        const maxVal = 180;
        
        function getCanvasY(val) {
            const pct = (val - minVal) / (maxVal - minVal);
            return padT + plotH * (1 - pct); // invert Y for canvas orientation
        }
        
        function getCanvasX(index) {
            return padL + (index / (totalSteps - 1)) * plotW;
        }
        
        // Plot Set Point line (SP) - Orange
        ctx.strokeStyle = 'rgba(255, 159, 28, 0.7)';
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(getCanvasX(0), getCanvasY(target));
        ctx.lineTo(getCanvasX(totalSteps - 1), getCanvasY(target));
        ctx.stroke();
        ctx.setLineDash([]); // clear dash
        
        if (isUnstable) {
            // Draw big unstable warning text on canvas
            ctx.fillStyle = 'rgba(255, 159, 28, 0.15)';
            ctx.fillRect(padL, padT, plotW, plotH);
            
            ctx.fillStyle = 'var(--accent-amber)';
            ctx.font = 'bold 16px var(--font-display)';
            ctx.textAlign = 'center';
            ctx.fillText('CRITICAL OSCILLATION DETECTED', padL + plotW / 2, padT + plotH / 2);
            return;
        }
        
        // Plot Controller Output (CO) - Purple/Pink
        ctx.strokeStyle = 'rgba(224, 64, 251, 0.25)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(getCanvasX(0), getCanvasY(coData[0]));
        for (let i = 1; i < totalSteps; i++) {
            ctx.lineTo(getCanvasX(i), getCanvasY(coData[i]));
        }
        ctx.stroke();
        
        // Plot Process Variable (PV) - Cyan (Solid, thick, glowing)
        ctx.strokeStyle = 'var(--accent-cyan)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(getCanvasX(0), getCanvasY(pvData[0]));
        for (let i = 1; i < totalSteps; i++) {
            ctx.lineTo(getCanvasX(i), getCanvasY(pvData[i]));
        }
        ctx.stroke();
        
        // Draw glow effect for PV
        ctx.strokeStyle = 'rgba(0, 240, 255, 0.25)';
        ctx.lineWidth = 8;
        ctx.stroke();
    }
    
    // Initial run on mount
    updateParameters();
    
    // Make plot responsive to layout shifts on window resize
    window.addEventListener('resize', runSimulationAndPlot);
}

/* ==========================================
   6. CONTACT FORM SUBMIT & CUSTOM TOAST
   ========================================== */
// CONFIGURATION: To receive messages silently directly to your email inbox:
// 1. Visit https://web3forms.com/ and enter your email to get a free Access Key.
// 2. Paste your Access Key string below (e.g. const WEB3FORMS_ACCESS_KEY = "abc-123-xyz";)
const WEB3FORMS_ACCESS_KEY = "YOUR_ACCESS_KEY_HERE"; 

function initContactForm() {
   const WEB3FORMS_ACCESS_KEY = "2d29ab90-fcb1-4910-801b-2d0cfc8acf6c";
    const form = document.getElementById('contact-form');
    if (!form) return;
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();
        
        // Check if user has configured the Web3Forms silent inbox key
        if (WEB3FORMS_ACCESS_KEY && WEB3FORMS_ACCESS_KEY !== "YOUR_ACCESS_KEY_HERE") {
            // Show loading status
            showToast("TRANSMISSION ACTIVE", "Establishing uplink to mail server...", "fa-solid fa-satellite-dish");
            
            try {
                const response = await fetch("https://api.web3forms.com/submit", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json"
                    },
                    body: JSON.stringify({
                        access_key: WEB3FORMS_ACCESS_KEY,
                        name: name,
                        email: email,
                        subject: `Portfolio Contact: ${subject}`,
                        message: message
                    })
                });
                
                const result = await response.json();
                
                if (response.status === 200 && result.success) {
                    showToast("MESSAGE TRANSMITTED", "Success! Your message was delivered directly to Mohato's inbox.", "fa-solid fa-circle-check");
                    form.reset();
                } else {
                    throw new Error("API reported failure");
                }
            } catch (err) {
                console.warn("Uplink failed, activating mailto fallback:", err);
                triggerMailtoFallback(name, email, subject, message, form);
            }
        } else {
            // No key configured, trigger default client fallback immediately
            triggerMailtoFallback(name, email, subject, message, form);
        }
    });
}

function triggerMailtoFallback(name, email, subject, message, formElement) {
    // Show glowing high-tech slide toast for mailto fallback
    showToast("UPLINK COMPLETED", "Opening local email client... Please click 'Send' to deliver.", "fa-solid fa-envelope-open-text");
    
    // Prefilled mailto link
    const mailtoLink = `mailto:kelvinmofo@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent("Sender Name: " + name + "\nSender Email: " + email + "\n\nMessage:\n" + message)}`;
    
    // Clear form values
    formElement.reset();
    
    // Redirect to local mail client after 1.2s
    setTimeout(() => {
        window.location.href = mailtoLink;
    }, 1200);
}

function showToast(title, message, iconClass = "fa-solid fa-bell") {
    const container = document.getElementById('toast-container');
    if (!container) return;
    
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
        <div class="toast-icon"><i class="${iconClass}"></i></div>
        <div class="toast-content">
            <h4>${title}</h4>
            <p>${message}</p>
        </div>
    `;
    
    container.appendChild(toast);
    
    // Trigger CSS slide-in
    setTimeout(() => {
        toast.classList.add('show');
    }, 50);
    
    // Remove after 4.5 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            toast.remove();
        }, 500);
    }, 4500);
}

/* ==========================================
   7. MOBILE QR CODE GENERATION
   ========================================== */
function initMobileQr() {
    let currentUrl = window.location.href;
    
    // If running on local standard loopbacks, swap to local WiFi IP for device scan access
    if (currentUrl.includes('localhost') || currentUrl.includes('127.0.0.1')) {
        currentUrl = 'http://192.168.1.7:8080/';
    }
    
    const qrImg = document.getElementById('qr-code-img');
    if (qrImg) {
        qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${encodeURIComponent(currentUrl)}`;
    }
}

