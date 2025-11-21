export interface UpgradeOption {
  name: string;
  description: string;
  onSelect: () => void;
}

export class UIManager {
  private hudContainer: HTMLDivElement;
  private hpBar: HTMLDivElement;
  private xpBar: HTMLDivElement;
  private levelDisplay: HTMLDivElement;
  
  private modalContainer: HTMLDivElement;
  private gameOverContainer: HTMLDivElement;

  constructor() {
    this.createHUD();
    this.createModals();
  }

  private createHUD() {
    this.hudContainer = document.createElement('div');
    this.hudContainer.id = 'ui-hud';
    this.hudContainer.style.position = 'absolute';
    this.hudContainer.style.top = '10px';
    this.hudContainer.style.left = '10px';
    this.hudContainer.style.color = 'white';
    this.hudContainer.style.fontFamily = 'monospace';
    this.hudContainer.style.fontSize = '16px';
    this.hudContainer.style.pointerEvents = 'none';

    this.hpBar = document.createElement('div');
    this.hpBar.textContent = 'HP: 100/100';
    
    this.xpBar = document.createElement('div');
    this.xpBar.textContent = 'XP: 0/20';

    this.levelDisplay = document.createElement('div');
    this.levelDisplay.textContent = 'Level: 1';

    this.hudContainer.appendChild(this.hpBar);
    this.hudContainer.appendChild(this.xpBar);
    this.hudContainer.appendChild(this.levelDisplay);

    document.body.appendChild(this.hudContainer);
  }

  private createModals() {
    this.modalContainer = document.createElement('div');
    this.modalContainer.id = 'ui-modal';
    this.modalContainer.style.position = 'absolute';
    this.modalContainer.style.top = '50%';
    this.modalContainer.style.left = '50%';
    this.modalContainer.style.transform = 'translate(-50%, -50%)';
    this.modalContainer.style.backgroundColor = 'rgba(0, 0, 0, 0.9)';
    this.modalContainer.style.padding = '20px';
    this.modalContainer.style.border = '2px solid white';
    this.modalContainer.style.color = 'white';
    this.modalContainer.style.fontFamily = 'monospace';
    this.modalContainer.style.textAlign = 'center';
    this.modalContainer.style.display = 'none';
    this.modalContainer.style.flexDirection = 'column';
    this.modalContainer.style.gap = '10px';

    document.body.appendChild(this.modalContainer);
    
    this.gameOverContainer = document.createElement('div');
    this.gameOverContainer.style.position = 'absolute';
    this.gameOverContainer.style.top = '50%';
    this.gameOverContainer.style.left = '50%';
    this.gameOverContainer.style.transform = 'translate(-50%, -50%)';
    this.gameOverContainer.style.color = 'red';
    this.gameOverContainer.style.fontSize = '48px';
    this.gameOverContainer.style.fontWeight = 'bold';
    this.gameOverContainer.style.display = 'none';
    this.gameOverContainer.textContent = 'GAME OVER';
    document.body.appendChild(this.gameOverContainer);
  }

  public updateHUD(hp: number, maxHp: number, xp: number, xpNext: number, level: number) {
    this.hpBar.textContent = `HP: ${Math.ceil(hp)}/${maxHp}`;
    this.xpBar.textContent = `XP: ${xp}/${xpNext}`;
    this.levelDisplay.textContent = `Level: ${level}`;
  }

  public showLevelUp(options: UpgradeOption[]) {
    this.modalContainer.innerHTML = '<h2>LEVEL UP! Choose an upgrade:</h2>';
    this.modalContainer.style.display = 'flex';

    options.forEach(opt => {
      const btn = document.createElement('button');
      btn.textContent = `${opt.name}: ${opt.description}`;
      btn.style.padding = '10px';
      btn.style.cursor = 'pointer';
      btn.style.fontSize = '14px';
      btn.style.backgroundColor = '#444';
      btn.style.color = 'white';
      btn.style.border = '1px solid #888';

      btn.onclick = () => {
        opt.onSelect();
        this.hideModal();
      };

      this.modalContainer.appendChild(btn);
    });
  }

  public hideModal() {
    this.modalContainer.style.display = 'none';
  }

  public showGameOver() {
      this.gameOverContainer.style.display = 'block';
  }
}
