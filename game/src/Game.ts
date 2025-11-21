import * as THREE from 'three';
import { VIEWPORT_WIDTH, VIEWPORT_HEIGHT } from './Constants';
import { InputManager } from './InputManager';
import { EntityManager } from './EntityManager';
import { Player } from './Player';
import { EnemySpawner } from './EnemySpawner';
import { Enemy } from './Enemy';
import { ExperienceToken } from './ExperienceToken';
import { UIManager } from './UIManager';

export interface UpgradeOption {
  name: string;
  description: string;
  onSelect: () => void;
}

export class Game {
  private scene: THREE.Scene;
  private camera: THREE.OrthographicCamera;
  private renderer: THREE.WebGLRenderer;
  private lastTime: number = 0;

  private inputManager: InputManager;
  private entityManager: EntityManager;
  private player: Player;
  private enemySpawner: EnemySpawner;
  private uiManager: UIManager;

  private isPaused: boolean = false;
  private isGameOver: boolean = false;

  constructor() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x333333);

    // Orthographic camera for 2D pixel art look
    const aspect = window.innerWidth / window.innerHeight;
    const frustumSize = VIEWPORT_HEIGHT;
    
    this.camera = new THREE.OrthographicCamera(
      frustumSize * aspect / -2,
      frustumSize * aspect / 2,
      frustumSize / 2,
      frustumSize / -2,
      1,
      1000
    );
    
    this.camera.position.set(0, 0, 10);

    this.renderer = new THREE.WebGLRenderer({ antialias: false });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    document.body.appendChild(this.renderer.domElement);

    // Initialize Systems
    this.inputManager = new InputManager();
    this.entityManager = new EntityManager(this.scene);
    this.uiManager = new UIManager();

    // Initialize Player
    this.player = new Player(this.inputManager);
    this.entityManager.add(this.player);

    // Initialize Spawner
    this.enemySpawner = new EnemySpawner(this.entityManager, this.player);

    window.addEventListener('resize', this.onWindowResize.bind(this));
  }

  private onWindowResize() {
    const aspect = window.innerWidth / window.innerHeight;
    const frustumSize = VIEWPORT_HEIGHT;

    this.camera.left = -frustumSize * aspect / 2;
    this.camera.right = frustumSize * aspect / 2;
    this.camera.top = frustumSize / 2;
    this.camera.bottom = -frustumSize / 2;

    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  }

  public start() {
    this.lastTime = performance.now();
    this.animate(this.lastTime);
  }

  private animate(time: number) {
    requestAnimationFrame(this.animate.bind(this));

    const delta = (time - this.lastTime) / 1000;
    this.lastTime = time;

    if (!this.isPaused && !this.isGameOver) {
        this.update(delta);
    }
    this.render();
  }

  private update(delta: number) {
    // Update Entities
    this.entityManager.update(delta);
    this.enemySpawner.update(delta);
    
    // Token Magnet & Pickup Logic
    this.handleTokens(delta);

    this.checkCollisions();

    // Camera Follow
    this.camera.position.x = this.player.position.x;
    this.camera.position.y = this.player.position.y;
    this.camera.updateMatrixWorld();

    // UI Update
    this.uiManager.updateHUD(
        this.player.hp, 
        this.player.maxHp, 
        this.player.xp, 
        this.player.xpToNextLevel, 
        this.player.level
    );
    
    if (this.player.hp <= 0) {
        this.isGameOver = true;
        this.uiManager.showGameOver();
    }
  }

  private handleTokens(delta: number) {
      const entities = this.entityManager.getEntities();
      for (const entity of entities) {
          if (entity instanceof ExperienceToken) {
              entity.update(delta, this.player);
              
              // Check pickup
              const distSq = entity.position.distanceToSquared(this.player.position);
              if (distSq < 100) {
                  const levelUp = this.player.addXp(entity.getValue());
                  entity.isDead = true;
                  
                  if (levelUp) {
                      this.triggerLevelUp();
                  }
              }
          }
      }
  }

  private triggerLevelUp() {
      this.isPaused = true;
      const upgrades = this.generateUpgrades();
      this.uiManager.showLevelUp(upgrades);
  }

  private generateUpgrades(): UpgradeOption[] {
      const options: UpgradeOption[] = [
          {
              name: 'Strength Training',
              description: 'Increase Damage by 5',
              onSelect: () => {
                  this.player.damage += 5;
                  this.isPaused = false;
              }
          },
          {
              name: 'Cardio',
              description: 'Increase Speed by 10%',
              onSelect: () => {
                  this.player.speed *= 1.1; 
                  this.isPaused = false;
              }
          },
          {
              name: 'Vitality',
              description: 'Heal 50 HP and Increase Max HP by 20',
              onSelect: () => {
                  this.player.maxHp += 20;
                  this.player.hp = Math.min(this.player.hp + 50, this.player.maxHp);
                  this.isPaused = false;
              }
          }
      ];
      
      return options;
  }

  private checkCollisions() {
    const entities = this.entityManager.getEntities();
    const enemies = entities.filter(e => e instanceof Enemy) as Enemy[];
    
    const playerHitbox = this.player.getAttackHitbox();
    const isAttacking = this.player.isAttacking();

    for (const enemy of enemies) {
      if (enemy.isDead) continue;

      // 1. Check Player Attack -> Enemy
      if (isAttacking) {
        const enemyBox = new THREE.Box3().setFromObject(enemy.mesh);
        
        if (playerHitbox.intersectsBox(enemyBox) && !this.player.hitEnemies.has(enemy.mesh.uuid)) {
          enemy.takeDamage(this.player.damage);
          this.player.hitEnemies.add(enemy.mesh.uuid);
          // Knockback
          const knockback = new THREE.Vector3()
            .subVectors(enemy.position, this.player.position)
            .normalize()
            .multiplyScalar(10);
          enemy.position.add(knockback);
        }
      }

      // 2. Check Enemy Body -> Player
      const distSq = this.player.position.distanceToSquared(enemy.position);
      const radiusSum = this.player.colliderRadius + enemy.colliderRadius;
      
      if (distSq < radiusSum * radiusSum) {
        this.player.takeDamage(enemy.damage);
      }
    }
  }

  private render() {
    this.renderer.render(this.scene, this.camera);
  }
}
