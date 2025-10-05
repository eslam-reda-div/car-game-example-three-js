import {
    EventEmitter
} from '../utils/EventEmitter.js';

export class InputManager extends EventEmitter {
    static instance = null;

    static getInstance() {
        if (!InputManager.instance) {
            InputManager.instance = new InputManager();
        }
        return InputManager.instance;
    }

    constructor() {
        if (InputManager.instance) {
            return InputManager.instance;
        }

        super();

        this.keys = {
            ArrowUp: false,
            ArrowDown: false,
            ArrowLeft: false,
            ArrowRight: false,
            ' ': false,
            'c': false,
            'C': false,
            'l': false,
            'L': false
        };

        this.previousKeys = {
            ...this.keys
        };

        this.touchStates = {
            forward: false,
            backward: false,
            left: false,
            right: false,
            boost: false
        };

        this.isMobile = this.checkMobile();

        this.initialize();

        InputManager.instance = this;
    }

    initialize() {
        window.addEventListener('keydown', this.handleKeyDown.bind(this));
        window.addEventListener('keyup', this.handleKeyUp.bind(this));

        if (this.isMobile) {
            setTimeout(() => {
                this.initializeTouchControls();
            }, 100);
        }
    }

    checkMobile() {
        return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
            window.innerWidth <= 768;
    }

    initializeTouchControls() {
        const mobileControls = document.getElementById('mobileControls');
        if (!mobileControls) {
            console.warn('Mobile controls element not found');
            return;
        }

        console.log('Initializing mobile touch controls...');

        const buttons = mobileControls.querySelectorAll('.btn-control, .btn-action');

        console.log(`Found ${buttons.length} control buttons`);

        buttons.forEach(button => {
            const action = button.getAttribute('data-action');

            button.addEventListener('touchstart', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.handleTouchStart(action);
            }, {
                passive: false
            });

            button.addEventListener('touchend', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.handleTouchEnd(action);
            }, {
                passive: false
            });

            button.addEventListener('touchcancel', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.handleTouchEnd(action);
            }, {
                passive: false
            });

            button.addEventListener('mousedown', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.handleTouchStart(action);
            });

            button.addEventListener('mouseup', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.handleTouchEnd(action);
            });

            button.addEventListener('mouseleave', (e) => {
                this.handleTouchEnd(action);
            });
        });

        console.log('Mobile touch controls initialized successfully');
    }

    handleTouchStart(action) {
        console.log('Touch start:', action);

        const button = document.querySelector(`[data-action="${action}"]`);
        if (button) {
            button.classList.add('active');
        }

        switch (action) {
            case 'forward':
                this.touchStates.forward = true;
                this.keys.ArrowUp = true;
                this.emit('keypress', 'ArrowUp');
                break;
            case 'backward':
                this.touchStates.backward = true;
                this.keys.ArrowDown = true;
                this.emit('keypress', 'ArrowDown');
                break;
            case 'left':
                this.touchStates.left = true;
                this.keys.ArrowLeft = true;
                this.emit('keypress', 'ArrowLeft');
                break;
            case 'right':
                this.touchStates.right = true;
                this.keys.ArrowRight = true;
                this.emit('keypress', 'ArrowRight');
                break;
            case 'boost':
                this.touchStates.boost = true;
                this.keys[' '] = true;
                this.emit('boostStart');
                break;
            case 'camera':
                this.emit('cameraSwitch');
                break;
            case 'lights':
                this.emit('lightsToggle');
                break;
        }
    }

    handleTouchEnd(action) {
        console.log('Touch end:', action);

        const button = document.querySelector(`[data-action="${action}"]`);
        if (button) {
            button.classList.remove('active');
        }

        switch (action) {
            case 'forward':
                this.touchStates.forward = false;
                this.keys.ArrowUp = false;
                this.emit('keyrelease', 'ArrowUp');
                break;
            case 'backward':
                this.touchStates.backward = false;
                this.keys.ArrowDown = false;
                this.emit('keyrelease', 'ArrowDown');
                break;
            case 'left':
                this.touchStates.left = false;
                this.keys.ArrowLeft = false;
                this.emit('keyrelease', 'ArrowLeft');
                break;
            case 'right':
                this.touchStates.right = false;
                this.keys.ArrowRight = false;
                this.emit('keyrelease', 'ArrowRight');
                break;
            case 'boost':
                this.touchStates.boost = false;
                this.keys[' '] = false;
                this.emit('boostEnd');
                break;
        }
    }

    handleKeyDown(event) {
        if (this.keys.hasOwnProperty(event.key)) {
            event.preventDefault();

            if (!this.keys[event.key]) {
                this.emit('keypress', event.key);

                if (event.key === 'c' || event.key === 'C') {
                    this.emit('cameraSwitch');
                } else if (event.key === 'l' || event.key === 'L') {
                    this.emit('lightsToggle');
                } else if (event.key === ' ') {
                    this.emit('boostStart');
                }
            }

            this.keys[event.key] = true;
        }
    }

    handleKeyUp(event) {
        if (this.keys.hasOwnProperty(event.key)) {
            event.preventDefault();
            this.keys[event.key] = false;

            this.emit('keyrelease', event.key);

            if (event.key === ' ') {
                this.emit('boostEnd');
            }
        }
    }

    isKeyPressed(key) {
        return this.keys[key] || false;
    }

    hasMovementInput() {
        return this.keys.ArrowUp || this.keys.ArrowDown ||
            this.keys.ArrowLeft || this.keys.ArrowRight;
    }

    getInputState() {
        return {
            forward: this.keys.ArrowUp,
            backward: this.keys.ArrowDown,
            left: this.keys.ArrowLeft,
            right: this.keys.ArrowRight,
            boost: this.keys[' ']
        };
    }

    dispose() {
        window.removeEventListener('keydown', this.handleKeyDown);
        window.removeEventListener('keyup', this.handleKeyUp);

        const mobileControls = document.getElementById('mobileControls');
        if (mobileControls) {
            const buttons = mobileControls.querySelectorAll('.btn-control, .btn-action');
            buttons.forEach(button => {
                button.replaceWith(button.cloneNode(true));
            });
        }

        this.clearAll();
    }
}