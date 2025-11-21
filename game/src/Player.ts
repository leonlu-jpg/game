import * as THREE from 'three';
import { Entity } from './Entity';
import { InputManager } from './InputManager';

export enum PlayerState {
  IDLE,
  MOVING,
  ATTACKING
}

export class Player extends Entity {
  private input: InputManager;
  public speed: number = 50;
  private state: PlayerState = PlayerState.IDLE;
  private attackTimer: number = 0;
  private attackDuration: number = 0.3; // Seconds
  private facing: THREE.Vector2 = new THREE.Vector2(1, 0);

  // Stats
  public hp: number = 100;
  public maxHp: number = 100;
  public damage: number = 5;
  public xp: number = 0;
  public level: number = 1;
  public xpToNextLevel: number = 20;
  
  // Combat
  public hitEnemies: Set<string> = new Set(); // Track IDs of hit enemies per attack
  private invulnerabilityTimer: number = 0;
  private invulnerabilityDuration: number = 1.0;

  // Visuals
  private bodyMesh: THREE.Mesh;
  private attackMesh: THREE.Mesh;

  constructor(input: InputManager) {
    super();
    this.input = input;
    this.colliderRadius = 8;

    // Create simple visuals
    const geometry = new THREE.BoxGeometry(16, 16, 16);
    const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
    this.bodyMesh = new THREE.Mesh(geometry, material);
    this.mesh.add(this.bodyMesh);

    // Attack visual (hidden by default)
    const attackGeo = new THREE.BoxGeometry(24, 24, 1);
    const attackMat = new THREE.MeshBasicMaterial({ color: 0xff0000, wireframe: true });
    this.attackMesh = new THREE.Mesh(attackGeo, attackMat);
    this.attackMesh.visible = false;
    this.mesh.add(this.attackMesh);
  }

  public update(delta: number): void {
    super.update(delta);
    
    if (this.invulnerabilityTimer > 0) {
      this.invulnerabilityTimer -= delta;
      // Blink effect
      this.bodyMesh.visible = Math.floor(this.invulnerabilityTimer * 10) % 2 === 0;
    } else {
      this.bodyMesh.visible = true;
    }

    switch (this.state) {
      case PlayerState.IDLE:
      case PlayerState.MOVING:
        this.handleMovement(delta);
        this.handleAttackStart();
        break;
      case PlayerState.ATTACKING:
        this.handleAttackUpdate(delta);
        break;
    }
  }

  private handleMovement(delta: number) {
    const moveVec = this.input.getMoveVector();
    
    if (moveVec.lengthSq() > 0) {
      this.state = PlayerState.MOVING;
      this.facing.copy(moveVec);
      
      this.mesh.position.x += moveVec.x * this.speed * delta;
      this.mesh.position.y += moveVec.y * this.speed * delta;
    } else {
      this.state = PlayerState.IDLE;
    }
  }

  private handleAttackStart() {
    if (this.input.isAttackPressed()) {
      this.startAttack();
    }
  }

  private startAttack() {
    this.state = PlayerState.ATTACKING;
    this.attackTimer = this.attackDuration;
    this.hitEnemies.clear();
    
    // Show attack hit box
    this.attackMesh.visible = true;
    // Position attack box in front of player
    this.attackMesh.position.set(this.facing.x * 16, this.facing.y * 16, 0);
    this.attackMesh.rotation.z = Math.atan2(this.facing.y, this.facing.x);
  }

  private handleAttackUpdate(delta: number) {
    this.attackTimer -= delta;
    if (this.attackTimer <= 0) {
      this.state = PlayerState.IDLE;
      this.attackMesh.visible = false;
    }
  }
  
  public isAttacking(): boolean {
      return this.state === PlayerState.ATTACKING;
  }
  
  public getAttackHitbox(): THREE.Box3 {
      if (!this.isAttacking()) return new THREE.Box3();
      return new THREE.Box3().setFromObject(this.attackMesh);
  }

  public takeDamage(amount: number) {
    if (this.invulnerabilityTimer > 0) return;
    
    this.hp -= amount;
    this.invulnerabilityTimer = this.invulnerabilityDuration;
    
    if (this.hp <= 0) {
      // Game Over logic handled by Game class checking HP
    }
  }
  
  public addXp(amount: number): boolean {
      this.xp += amount;
      if (this.xp >= this.xpToNextLevel) {
          this.xp -= this.xpToNextLevel;
          this.level++;
          this.xpToNextLevel = Math.floor(this.xpToNextLevel * 1.5);
          this.hp = this.maxHp; // Heal on level up
          return true; // Level up occurred
      }
      return false;
  }
}
