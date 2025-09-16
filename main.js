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
        this.anaEls = {
            left: document.getElementById('left-color'),
            right: document.getElementById('right-color'),
            offX: document.getElementById('offset-x'),
            offY: document.getElementById('offset-y'),
            blend: document.getElementById('blend-mode'),
            vis: document.getElementById('vis-mode'),
            bgMode: document.getElementById('bg-mode'),
            bgColor: document.getElementById('bg-color'),
            nScale: document.getElementById('noise-scale'),
            nSeed: document.getElementById('noise-seed'),
            regen: document.getElementById('regen-noise'),
        };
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

        const push = () => this.gridController.setAnaglyphSettings({
            left: this.anaEls.left.value, right: this.anaEls.right.value,
            offX: parseInt(this.anaEls.offX.value,10)||0, offY: parseInt(this.anaEls.offY.value,10)||0,
            blend: this.anaEls.blend.value, vis: this.anaEls.vis.value,
            bgMode: this.anaEls.bgMode.value, bgColor: this.anaEls.bgColor.value,
            noiseScale: Math.max(1, parseInt(this.anaEls.nScale.value,10)||2),
            seed: parseInt(this.anaEls.nSeed.value,10)||12345, regen: false
        });
        Object.values(this.anaEls).forEach(el => el && el.addEventListener && el.addEventListener('change', push));
        this.anaEls.regen.addEventListener('click', () => {
            const s = parseInt(this.anaEls.nSeed.value,10)||12345;
            this.anaEls.nSeed.value = (s+1);
            this.gridController.setAnaglyphSettings({ seed: s+1, regen: true });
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