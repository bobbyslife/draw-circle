class PerfectCircleGame {
    constructor() {
        this.canvas = document.getElementById('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.scoreElement = document.getElementById('score');
        this.resetBtn = document.getElementById('reset');
        
        this.isDrawing = false;
        this.points = [];
        this.centerX = this.canvas.width / 2;
        this.centerY = this.canvas.height / 2;
        
        this.setupEventListeners();
        this.setupCanvas();
    }
    
    setupCanvas() {
        this.ctx.lineCap = 'round';
        this.ctx.lineJoin = 'round';
        this.ctx.lineWidth = 2;
        this.ctx.strokeStyle = '#00ffff';
        this.ctx.shadowColor = '#00ffff';
        this.ctx.shadowBlur = 5;
    }
    
    setupEventListeners() {
        this.canvas.addEventListener('mousedown', this.startDrawing.bind(this));
        this.canvas.addEventListener('mousemove', this.draw.bind(this));
        this.canvas.addEventListener('mouseup', this.stopDrawing.bind(this));
        this.canvas.addEventListener('mouseleave', this.stopDrawing.bind(this));
        
        this.canvas.addEventListener('touchstart', this.handleTouch.bind(this));
        this.canvas.addEventListener('touchmove', this.handleTouch.bind(this));
        this.canvas.addEventListener('touchend', this.stopDrawing.bind(this));
        
        this.resetBtn.addEventListener('click', this.reset.bind(this));
    }
    
    getMousePos(e) {
        const rect = this.canvas.getBoundingClientRect();
        const scaleX = this.canvas.width / rect.width;
        const scaleY = this.canvas.height / rect.height;
        
        return {
            x: (e.clientX - rect.left) * scaleX,
            y: (e.clientY - rect.top) * scaleY
        };
    }
    
    getTouchPos(e) {
        const rect = this.canvas.getBoundingClientRect();
        const scaleX = this.canvas.width / rect.width;
        const scaleY = this.canvas.height / rect.height;
        
        return {
            x: (e.touches[0].clientX - rect.left) * scaleX,
            y: (e.touches[0].clientY - rect.top) * scaleY
        };
    }
    
    startDrawing(e) {
        this.isDrawing = true;
        this.points = [];
        const pos = this.getMousePos(e);
        this.points.push(pos);
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.ctx.beginPath();
        this.ctx.moveTo(pos.x, pos.y);
        
        // Add glitch effect to game area
        const gameArea = document.querySelector('.game-area');
        gameArea.classList.add('glitch-effect');
        setTimeout(() => gameArea.classList.remove('glitch-effect'), 300);
    }
    
    draw(e) {
        if (!this.isDrawing) return;
        
        const pos = this.getMousePos(e);
        this.points.push(pos);
        
        this.ctx.lineTo(pos.x, pos.y);
        this.ctx.stroke();
    }
    
    stopDrawing() {
        if (!this.isDrawing) return;
        this.isDrawing = false;
        
        if (this.points.length > 10) {
            this.calculateScore();
        }
    }
    
    handleTouch(e) {
        e.preventDefault();
        
        if (e.type === 'touchstart') {
            this.isDrawing = true;
            this.points = [];
            const pos = this.getTouchPos(e);
            this.points.push(pos);
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
            this.ctx.beginPath();
            this.ctx.moveTo(pos.x, pos.y);
        } else if (e.type === 'touchmove' && this.isDrawing) {
            const pos = this.getTouchPos(e);
            this.points.push(pos);
            this.ctx.lineTo(pos.x, pos.y);
            this.ctx.stroke();
        }
    }
    
    calculateBestFitCircle() {
        if (this.points.length < 3) return null;
        
        let centerX = 0, centerY = 0;
        for (let point of this.points) {
            centerX += point.x;
            centerY += point.y;
        }
        centerX /= this.points.length;
        centerY /= this.points.length;
        
        let totalRadius = 0;
        for (let point of this.points) {
            const distance = Math.sqrt(
                Math.pow(point.x - centerX, 2) + Math.pow(point.y - centerY, 2)
            );
            totalRadius += distance;
        }
        const averageRadius = totalRadius / this.points.length;
        
        return { centerX, centerY, radius: averageRadius };
    }
    
    calculateScore() {
        const circle = this.calculateBestFitCircle();
        if (!circle) return;
        
        let totalDeviation = 0;
        for (let point of this.points) {
            const actualDistance = Math.sqrt(
                Math.pow(point.x - circle.centerX, 2) + Math.pow(point.y - circle.centerY, 2)
            );
            const deviation = Math.abs(actualDistance - circle.radius);
            totalDeviation += deviation;
        }
        
        const averageDeviation = totalDeviation / this.points.length;
        const maxPossibleDeviation = circle.radius;
        const accuracy = Math.max(0, (1 - (averageDeviation / maxPossibleDeviation)) * 100);
        
        this.displayScore(accuracy);
        this.addVisualFeedback(accuracy);
    }
    
    displayScore(accuracy) {
        const roundedScore = Math.round(accuracy * 10) / 10;
        
        // Dramatic score reveal animation
        this.scoreElement.style.opacity = '0';
        this.scoreElement.style.transform = 'scale(0.5)';
        
        setTimeout(() => {
            this.scoreElement.textContent = `${roundedScore}%`;
            this.scoreElement.style.transition = 'all 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
            this.scoreElement.style.opacity = '1';
            this.scoreElement.style.transform = 'scale(1)';
            
            this.scoreElement.className = 'score';
            if (roundedScore >= 95) {
                this.scoreElement.classList.add('perfect');
                this.createPerfectScoreEffect();
            } else if (roundedScore >= 85) {
                this.scoreElement.classList.add('excellent');
            } else if (roundedScore >= 70) {
                this.scoreElement.classList.add('good');
            } else {
                this.scoreElement.classList.add('poor');
                this.createErrorEffect();
            }
        }, 200);
    }
    
    addVisualFeedback(accuracy) {
        const circle = this.calculateBestFitCircle();
        if (circle) {
            // Draw ideal circle with cyberpunk styling
            this.ctx.save();
            this.ctx.globalAlpha = 0.6;
            this.ctx.strokeStyle = '#ff00ff';
            this.ctx.lineWidth = 2;
            this.ctx.setLineDash([10, 5]);
            this.ctx.shadowColor = '#ff00ff';
            this.ctx.shadowBlur = 10;
            this.ctx.beginPath();
            this.ctx.arc(circle.centerX, circle.centerY, circle.radius, 0, 2 * Math.PI);
            this.ctx.stroke();
            this.ctx.restore();
            
            // Animate the reference circle
            this.animateReferenceCircle(circle);
        }
        
        if (accuracy >= 95) {
            this.createCyberpunkSparkles();
        }
    }
    
    createCyberpunkSparkles() {
        const particles = [];
        for (let i = 0; i < 30; i++) {
            particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 4,
                vy: (Math.random() - 0.5) * 4,
                size: Math.random() * 2 + 1,
                life: 60,
                maxLife: 60,
                color: Math.random() > 0.5 ? '#00ffff' : '#ff00ff'
            });
        }
        
        const animateParticles = () => {
            this.ctx.save();
            
            for (let i = particles.length - 1; i >= 0; i--) {
                const particle = particles[i];
                
                // Update position
                particle.x += particle.vx;
                particle.y += particle.vy;
                particle.life--;
                
                // Draw particle with glow
                const alpha = particle.life / particle.maxLife;
                this.ctx.globalAlpha = alpha;
                this.ctx.fillStyle = particle.color;
                this.ctx.shadowColor = particle.color;
                this.ctx.shadowBlur = 15;
                
                this.ctx.beginPath();
                this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
                this.ctx.fill();
                
                if (particle.life <= 0) {
                    particles.splice(i, 1);
                }
            }
            
            this.ctx.restore();
            
            if (particles.length > 0) {
                requestAnimationFrame(animateParticles);
            }
        };
        
        animateParticles();
    }
    
    createPerfectScoreEffect() {
        // Screen flash effect
        const flash = document.createElement('div');
        flash.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            background: radial-gradient(circle, rgba(255, 215, 0, 0.3) 0%, transparent 70%);
            pointer-events: none;
            z-index: 9999;
            animation: flashEffect 1s ease-out;
        `;
        
        const style = document.createElement('style');
        style.textContent = `
            @keyframes flashEffect {
                0% { opacity: 0; }
                50% { opacity: 1; }
                100% { opacity: 0; }
            }
        `;
        document.head.appendChild(style);
        document.body.appendChild(flash);
        
        setTimeout(() => {
            document.body.removeChild(flash);
            document.head.removeChild(style);
        }, 1000);
    }
    
    createErrorEffect() {
        // Screen shake effect
        const gameArea = document.querySelector('.game-area');
        gameArea.style.animation = 'shake 0.5s ease-in-out';
        
        setTimeout(() => {
            gameArea.style.animation = '';
        }, 500);
        
        // Add shake animation if not exists
        if (!document.querySelector('#shakeAnimation')) {
            const style = document.createElement('style');
            style.id = 'shakeAnimation';
            style.textContent = `
                @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    25% { transform: translateX(-5px); }
                    75% { transform: translateX(5px); }
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    animateReferenceCircle(circle) {
        let rotation = 0;
        const animate = () => {
            this.ctx.save();
            this.ctx.translate(circle.centerX, circle.centerY);
            this.ctx.rotate(rotation);
            this.ctx.translate(-circle.centerX, -circle.centerY);
            
            this.ctx.globalAlpha = 0.4;
            this.ctx.strokeStyle = '#00ff00';
            this.ctx.lineWidth = 1;
            this.ctx.setLineDash([5, 10]);
            this.ctx.shadowColor = '#00ff00';
            this.ctx.shadowBlur = 5;
            
            this.ctx.beginPath();
            this.ctx.arc(circle.centerX, circle.centerY, circle.radius + 10, 0, 2 * Math.PI);
            this.ctx.stroke();
            
            this.ctx.restore();
            
            rotation += 0.02;
            
            if (rotation < Math.PI * 2) {
                requestAnimationFrame(animate);
            }
        };
        
        setTimeout(animate, 500);
    }
    
    reset() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.points = [];
        this.isDrawing = false;
        
        // Animated reset
        this.scoreElement.style.transition = 'all 0.3s ease-out';
        this.scoreElement.style.opacity = '0';
        this.scoreElement.style.transform = 'scale(0.8)';
        
        setTimeout(() => {
            this.scoreElement.textContent = 'DRAW A CIRCLE TO SEE YOUR SCORE';
            this.scoreElement.className = 'score';
            this.scoreElement.style.opacity = '1';
            this.scoreElement.style.transform = 'scale(1)';
        }, 150);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new PerfectCircleGame();
});