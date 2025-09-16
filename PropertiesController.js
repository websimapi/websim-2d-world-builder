export class PropertiesController {
    constructor(container, onUpdate) {
        this.container = container;
        this.onUpdate = onUpdate;
        this.selectedTile = null;
    }

    displayProperties(tile) {
        this.selectedTile = tile;
        this.container.innerHTML = `
            <div class="prop-group">
                <label>Visible Character</label>
                <input type="text" id="prop-char" value="${tile.char}" maxlength="1">
            </div>
            <div class="prop-group">
                <label>Visible Color</label>
                <input type="color" id="prop-fg" value="${tile.fg}">
            </div>
             <div class="prop-group">
                <label>Hidden Character</label>
                <input type="text" id="prop-secret-char" value="${tile.secret_char || ''}" maxlength="1">
            </div>
            <div class="prop-group">
                <label>Hidden Color</label>
                <input type="color" id="prop-secret-fg" value="${tile.secret_fg || '#00ffff'}">
            </div>
            <div class="prop-group">
                <label>Background Color</label>
                <input type="color" id="prop-bg" value="${tile.bg}">
            </div>
        `;

        this.addEventListeners();
    }

    addEventListeners() {
        document.getElementById('prop-char').addEventListener('input', (e) => this.handleUpdate(e));
        document.getElementById('prop-fg').addEventListener('input', (e) => this.handleUpdate(e));
        document.getElementById('prop-secret-char').addEventListener('input', (e) => this.handleUpdate(e));
        document.getElementById('prop-secret-fg').addEventListener('input', (e) => this.handleUpdate(e));
        document.getElementById('prop-bg').addEventListener('input', (e) => this.handleUpdate(e));
    }

    handleUpdate() {
        if (!this.selectedTile) return;

        const updatedProps = {
            char: document.getElementById('prop-char').value || ' ',
            fg: document.getElementById('prop-fg').value,
            bg: document.getElementById('prop-bg').value,
            secret_char: document.getElementById('prop-secret-char').value,
            secret_fg: document.getElementById('prop-secret-fg').value
        };
        
        this.onUpdate(this.selectedTile, updatedProps);
    }
}

