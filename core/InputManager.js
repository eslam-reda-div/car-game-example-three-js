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
        this.initialize();

        InputManager.instance = this;
    }

    initialize() {
        window.addEventListener('keydown', this.handleKeyDown.bind(this));
        window.addEventListener('keyup', this.handleKeyUp.bind(this));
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
        this.clearAll();
    }
}