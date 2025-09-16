
```javascript
export class PaletteController {
    constructor(container, initialTile) {
        this.container = container;
        this.tiles = [
            { char: '#', fg: '#ff0000', bg: '#000', secret_char: '#', secret_fg: '#00ffff' },
            { char: '.', fg: '#cc0000', bg: '#000', secret_char: ' ', secret_fg: '#00ffff' },
            { char: '~', fg: '#ff3333', bg: '#000', secret_char: '~', secret_fg: '#00cccc' },
            { char: 'T', fg: '#ff0000', bg: '#000', secret_char: 'T', secret_fg: '#00ff00' },
            { char: '@', fg: '#ffff00', bg: 'transparent', secret_char: 'P', secret_fg: '#00ffff' },
            { char: 'X', fg: '#ff0000', bg: 'transparent', secret_char: 'O', secret_fg: '#00ffff' },
        ];
        this.currentTile = initialTile || this.tiles[0];
        this.render();
    }

    render() {
        this.container.innerHTML = '';
        this.tiles.forEach(tile => {
            const el = document.createElement('div');
            el.className = 'palette-tile';
            el.textContent = tile.char;
            el.style.color = tile.fg;
            el.style.backgroundColor = tile.bg;

            if (JSON.stringify(tile) === JSON.stringify(this.currentTile)) {
                el.classList.add('selected');
            }

            el.addEventListener('click', () => {
                this.currentTile = tile;
                this.container.querySelector('.selected')?.classList.remove('selected');
                el.classList.add('selected');
            });
            this.container.appendChild(el);
        });
    }

    getCurrentTile() {
        return this.currentTile;
    }
}