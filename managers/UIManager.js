import {
    GameConfig
} from '../config/GameConfig.js';

export class UIManager {
    constructor() {
        this.elements = {
            score: document.getElementById('score'),
            speed: document.getElementById('speed'),
            speedBar: document.getElementById('speedBar'),
            speedBarFill: document.getElementById('speedBarFill'),
            boostBarFill: document.getElementById('boostBarFill'),
            distanceValue: document.getElementById('distanceValue'),
            topSpeedValue: document.getElementById('topSpeedValue'),
            driftValue: document.getElementById('driftValue'),
            notification: document.getElementById('notification'),
            timeIcon: document.getElementById('timeIcon'),
            timeText: document.getElementById('timeText'),
            minimapCanvas: document.getElementById('minimapCanvas')
        };

        this.minimapCtx = this.elements.minimapCanvas.getContext('2d');
        this.score = 0;
    }

    updateScore(score) {
        this.score = score;
        this.elements.score.textContent = `Score: ${Math.floor(score)}`;
    }

    addScore(amount) {
        this.score += amount;
        this.updateScore(this.score);
    }

    subtractScore(amount) {
        this.score = Math.max(0, this.score - amount);
        this.updateScore(this.score);
    }

    getScore() {
        return this.score;
    }

    updateSpeed(speedKmh, currentMaxSpeed) {
        this.elements.speed.innerHTML = `Speed: ${speedKmh.toFixed(0)} km/h<div id="speedBar"><div id="speedBarFill"></div></div>`;

        const speedBarFill = document.getElementById('speedBarFill');
        if (speedBarFill) {
            const percentage = (speedKmh / (currentMaxSpeed * 100)) * 100;
            speedBarFill.style.width = `${percentage}%`;
        }
    }

    updateBoostBar(boostEnergy, isBoosting) {
        this.elements.boostBarFill.style.width = `${boostEnergy}%`;

        if (isBoosting) {
            this.elements.boostBarFill.classList.add('boost-active');
        } else {
            this.elements.boostBarFill.classList.remove('boost-active');
        }
    }

    updateStats(distance, topSpeed, driftScore) {
        this.elements.distanceValue.textContent = `${Math.floor(distance)} m`;
        this.elements.topSpeedValue.textContent = Math.floor(topSpeed);
        this.elements.driftValue.textContent = Math.floor(driftScore);
    }

    showNotification(text) {
        this.elements.notification.textContent = text;
        this.elements.notification.style.display = 'block';

        setTimeout(() => {
            this.elements.notification.style.display = 'none';
        }, GameConfig.ui.notificationDuration);
    }

    updateTimeOfDay(icon, text) {
        this.elements.timeIcon.textContent = icon;
        this.elements.timeText.textContent = text;
    }

    updateMinimap(carPosition, carRotation, obstacles, collectibles) {
        const ctx = this.minimapCtx;
        const size = GameConfig.ui.minimapSize;
        const scale = GameConfig.ui.minimapScale;
        const centerX = size / 2;
        const centerY = size / 2;

        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        ctx.fillRect(0, 0, size, size);

        obstacles.forEach(obstacle => {
            const pos = obstacle.getPosition();
            if (!pos) return;

            const dx = (pos.x - carPosition.x) * scale;
            const dz = (pos.z - carPosition.z) * scale;
            const distance = Math.sqrt(dx * dx + dz * dz);

            if (distance < GameConfig.ui.minimapViewRadius) {
                ctx.fillStyle = '#ff4444';
                ctx.beginPath();
                ctx.arc(centerX + dx, centerY + dz, 2, 0, Math.PI * 2);
                ctx.fill();
            }
        });

        collectibles.forEach(collectible => {
            const pos = collectible.getPosition();
            if (!pos) return;

            const dx = (pos.x - carPosition.x) * scale;
            const dz = (pos.z - carPosition.z) * scale;
            const distance = Math.sqrt(dx * dx + dz * dz);

            if (distance < GameConfig.ui.minimapViewRadius) {
                ctx.fillStyle = '#ffff00';
                ctx.beginPath();
                ctx.arc(centerX + dx, centerY + dz, 3, 0, Math.PI * 2);
                ctx.fill();
            }
        });

        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(-carRotation);
        ctx.fillStyle = '#00ff00';
        ctx.fillRect(-3, -5, 6, 10);
        ctx.restore();
    }
}