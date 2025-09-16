import { GridController } from './GridController.js';
import { PaletteController } from './PaletteController.js';
import { PropertiesController } from './PropertiesController.js';

class App {
    constructor() {
        this.initElements();
        this.initComponents();
        this.setupEventListeners();
        this.initialSetup();
    }

    initElements() {
        this.canvas = document.getElementById('grid-canvas');
        this.paletteContainer = document.getElementById('palette');
        this.propertiesEditor = document.getElementById('properties-editor');

        this.gridWidthInput = document.getElementById('grid-width');
        this.gridHeightInput = document.getElementById('grid-height');
        this.fontSizeInput = document.getElementById('font-size');
        this.resizeGridBtn = document.getElementById('resize-grid-btn');
        this.anaglyphModeCheckbox = document.getElementById('anaglyph-mode');
    }

    initComponents() {
        const initialTile = {
            char: '#',
            fg: '#ff0000',
            bg: '#000000',
            secret_char: '.',
            secret_fg: '#00ffff'
        };

        this.propertiesController = new PropertiesController(
            this.propertiesEditor,
            (tile, properties) => {
                this.gridController.updateTileData(tile.x, tile.y, properties);
            }
        );

        this.gridController = new GridController(
            this.canvas,
            parseInt(this.gridWidthInput.value),
            parseInt(this.gridHeightInput.value),
            (tile) => {
                this.propertiesController.displayProperties(tile);
            },
            () => this.paletteController.getCurrentTile()
        );

        this.paletteController = new PaletteController(
            this.paletteContainer,
            initialTile
        );
    }

    setupEventListeners() {
        this.resizeGridBtn.addEventListener('click', () => this.resizeGrid());
        this.fontSizeInput.addEventListener('input', (e) => {
            this.gridController.setFontSize(parseInt(e.target.value, 10));
        });
        this.anaglyphModeCheckbox.addEventListener('change', (e) => {
            this.gridController.setAnaglyphMode(e.target.checked);
        });
    }

    resizeGrid() {
        const width = parseInt(this.gridWidthInput.value, 10);
        const height = parseInt(this.gridHeightInput.value, 10);
        this.gridController.resize(width, height);
    }

    initialSetup() {
        this.gridController.setFontSize(parseInt(this.fontSizeInput.value, 10));
        this.gridController.drawGrid();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new App();
});