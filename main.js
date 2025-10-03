import {
    GameManager
} from './core/GameManager.js';

window.addEventListener('DOMContentLoaded', async () => {
    const gameManager = GameManager.getInstance();
    await gameManager.initialize();
    console.log('Game initialized successfully!');
});

window.addEventListener('beforeunload', () => {
    GameManager.getInstance().dispose();
});