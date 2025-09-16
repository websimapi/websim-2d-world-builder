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
                <label>Character</label>
                <input type="text" id="prop-char" value="${tile.char}" maxlength="1">
            </div>
            <div class="prop-group">
                <label>Foreground Color</label>
                <input type="color" id="prop-fg" value="${tile.fg}">
            </div>
            <div class="prop-group">
                <label>Background Color</label>
                <input type="color" id="prop-bg" value="${tile.bg}">
            </div>
            <div class="prop-group">
                <label>Secret Message</label>
                <textarea id="prop-secret">${tile.secret || ''}</textarea>
            </div>
        `;

        this.addEventListeners();
    }

    addEventListeners() {
        document.getElementById('prop-char').addEventListener('input', (e) => this.handleUpdate(e));
        document.getElementById('prop-fg').addEventListener('input', (e) => this.handleUpdate(e));
        document.getElementById('prop-bg').addEventListener('input', (e) => this.handleUpdate(e));
        document.getElementById('prop-secret').addEventListener('input', (e) => this.handleUpdate(e));
    }

    handleUpdate() {
        if (!this.selectedTile) return;

        const updatedProps = {
            char: document.getElementById('prop-char').value || ' ',
            fg: document.getElementById('prop-fg').value,
            bg: document.getElementById('prop-bg').value,
            secret: document.getElementById('prop-secret').value
        };
        
        this.onUpdate(this.selectedTile, updatedProps);
    }
}

