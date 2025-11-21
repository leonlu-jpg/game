import * as THREE from 'three';

export class InputManager {
  private keys: { [key: string]: boolean } = {};
  private moveVector: THREE.Vector2 = new THREE.Vector2();
  
  // Key mappings
  private readonly KEYS = {
    UP: ['KeyW', 'ArrowUp'],
    DOWN: ['KeyS', 'ArrowDown'],
    LEFT: ['KeyA', 'ArrowLeft'],
    RIGHT: ['KeyD', 'ArrowRight'],
    ATTACK: ['Space', 'KeyJ'],
    SECONDARY: ['KeyK']
  };

  constructor() {
    window.addEventListener('keydown', this.onKeyDown.bind(this));
    window.addEventListener('keyup', this.onKeyUp.bind(this));
  }

  private onKeyDown(event: KeyboardEvent) {
    this.keys[event.code] = true;
  }

  private onKeyUp(event: KeyboardEvent) {
    this.keys[event.code] = false;
  }

  public getMoveVector(): THREE.Vector2 {
    this.moveVector.set(0, 0);

    if (this.isKeyPressed(this.KEYS.UP)) this.moveVector.y += 1;
    if (this.isKeyPressed(this.KEYS.DOWN)) this.moveVector.y -= 1;
    if (this.isKeyPressed(this.KEYS.LEFT)) this.moveVector.x -= 1;
    if (this.isKeyPressed(this.KEYS.RIGHT)) this.moveVector.x += 1;

    if (this.moveVector.length() > 0) {
      this.moveVector.normalize();
    }

    return this.moveVector;
  }

  public isAttackPressed(): boolean {
    return this.isKeyPressed(this.KEYS.ATTACK);
  }

  public isSecondaryPressed(): boolean {
    return this.isKeyPressed(this.KEYS.SECONDARY);
  }

  private isKeyPressed(codes: string[]): boolean {
    return codes.some(code => this.keys[code]);
  }
}

