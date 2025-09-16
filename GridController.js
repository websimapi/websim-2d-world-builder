export class GridController {
    constructor(canvas, width, height, onTileSelect, getCurrentTile) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.onTileSelect = onTileSelect;
        this.getCurrentTile = getCurrentTile;

        this.isMouseDown = false;
        this.selectedTile = null;
        this.anaglyphMode = false;

        this.resize(width, height);
        this.setupEventListeners();
    }

    resize(width, height) {
        this.width = width;
        this.height = height;
        this.initializeGrid();
        this.updateCanvasSize();
        this.drawGrid();
    }

    setFontSize(size) {
        this.fontSize = size;
        this.updateCanvasSize();
        this.drawGrid();
    }
    
    setAnaglyphMode(enabled) {
        this.anaglyphMode = enabled;
        this.drawGrid();
    }

    updateCanvasSize() {
        this.canvas.width = this.width * this.fontSize;
        this.canvas.height = this.height * this.fontSize;
    }

    initializeGrid() {
        this.gridData = [];
        const defaultTile = { char: '.', fg: '#ff0000', bg: '#000', secret_char: ' ', secret_fg: '#00ffff' };
        for (let y = 0; y < this.height; y++) {
            const row = [];
            for (let x = 0; x < this.width; x++) {
                row.push({ ...defaultTile });
            }
            this.gridData.push(row);
        }
    }

    drawGrid() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.ctx.font = `bold ${this.fontSize}px 'Courier New', Courier, monospace`;
        this.ctx.textBaseline = 'middle';
        this.ctx.textAlign = 'center';

        for (let y = 0; y < this.height; y++) {
            for (let x = 0; x < this.width; x++) {
                const tile = this.gridData[y][x];
                // Draw background
                this.ctx.fillStyle = tile.bg;
                this.ctx.fillRect(x * this.fontSize, y * this.fontSize, this.fontSize, this.fontSize);
                
                if (this.anaglyphMode) {
                    // Anaglyph Mode: blend both characters
                    this.ctx.globalCompositeOperation = 'lighten';
                    
                    // Draw visible character
                    this.ctx.fillStyle = tile.fg;
                    this.ctx.fillText(tile.char, x * this.fontSize + this.fontSize / 2, y * this.fontSize + this.fontSize / 2);
                    
                    // Draw hidden character
                    if (tile.secret_char && tile.secret_char !== ' ') {
                        this.ctx.fillStyle = tile.secret_fg;
                        this.ctx.fillText(tile.secret_char, x * this.fontSize + this.fontSize / 2, y * this.fontSize + this.fontSize / 2);
                    }
                    this.ctx.globalCompositeOperation = 'source-over';

                } else {
                    // Normal Mode: draw only visible character
                    this.ctx.fillStyle = tile.fg;
                    this.ctx.fillText(tile.char, x * this.fontSize + this.fontSize / 2, y * this.fontSize + this.fontSize / 2);
                }
            }
        }

        if (this.selectedTile) {
            this.highlightTile(this.selectedTile.x, this.selectedTile.y);
        }
    }

    highlightTile(x, y) {
        this.ctx.strokeStyle = '#00aaff';
        this.ctx.lineWidth = 2;
        this.ctx.strokeRect(x * this.fontSize + 1, y * this.fontSize + 1, this.fontSize - 2, this.fontSize - 2);
    }

    updateTileData(x, y, properties) {
        if (!this.gridData[y] || !this.gridData[y][x]) return;
        Object.assign(this.gridData[y][x], properties);
        this.drawGrid();
    }

    handleCanvasEvent(e) {
        const rect = this.canvas.getBoundingClientRect();
        const x = Math.floor((e.clientX - rect.left) / this.fontSize);
        const y = Math.floor((e.clientY - rect.top) / this.fontSize);

        if (x < 0 || x >= this.width || y < 0 || y >= this.height) return null;

        return { x, y };
    }

    setupEventListeners() {
        this.canvas.addEventListener('mousedown', (e) => {
            this.isMouseDown = true;
            const tileCoords = this.handleCanvasEvent(e);
            if (!tileCoords) return;

            if (e.button === 0) { // Left-click to paint
                this.paintTile(tileCoords.x, tileCoords.y);
            } else if (e.button === 2) { // Right-click to select
                this.selectTile(tileCoords.x, tileCoords.y);
            }
        });

        this.canvas.addEventListener('contextmenu', e => e.preventDefault());

        this.canvas.addEventListener('mousemove', (e) => {
            if (this.isMouseDown && e.buttons === 1) {
                const tileCoords = this.handleCanvasEvent(e);
                if (tileCoords) this.paintTile(tileCoords.x, tileCoords.y);
            }
        });

        window.addEventListener('mouseup', () => {
            this.isMouseDown = false;
        });
    }

    paintTile(x, y) {
        const currentTile = this.getCurrentTile();
        this.gridData[y][x] = { ...currentTile }; 
        this.drawGrid();
    }

    selectTile(x, y) {
        this.selectedTile = { x, y };
        const tileData = { ...this.gridData[y][x], x, y };
        this.onTileSelect(tileData);
        this.drawGrid();
    }
}