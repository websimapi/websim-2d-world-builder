export class PaletteController {
    constructor(container, initialTile) {
        this.container = container;
        this.tiles = [
            { char: '#', fg: '#33ff33', bg: '#222' },
            { char: '.', fg: '#aaa', bg: '#111' },
            { char: '~', fg: '#3333ff', bg: '#111155' },
            { char: 'T', fg: '#009900', bg: '#004400' },
            { char: '@', fg: '#ffff00', bg: 'transparent' },
            { char: 'X', fg: '#ff0000', bg: 'transparent' },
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
            
            if (tile.char === this.currentTile.char && tile.fg === this.currentTile.fg && tile.bg === this.currentTile.bg) {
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