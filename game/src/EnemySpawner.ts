import * as THREE from 'three';
import { EntityManager } from './EntityManager';
import { Player } from './Player';
import { Enemy } from './Enemy';
import { ExperienceToken } from './ExperienceToken';
import { VIEWPORT_WIDTH } from './Constants';

export class EnemySpawner {
  private entityManager: EntityManager;
  private player: Player;
  private pool: Enemy[] = [];
  
  private spawnTimer: number = 0;
  private spawnRate: number = 2.0; // Seconds between spawns
  private minSpawnRate: number = 0.5;
  private spawnRateDecrease: number = 0.05; // Speed up over time

  constructor(entityManager: EntityManager, player: Player) {
    this.entityManager = entityManager;
    this.player = player;
  }

  public update(delta: number) {
    this.spawnTimer -= delta;
    if (this.spawnTimer <= 0) {
      this.spawn();
      this.spawnTimer = this.spawnRate;
      this.spawnRate = Math.max(this.minSpawnRate, this.spawnRate - this.spawnRateDecrease);
    }
  }

  private spawn() {
    let enemy = this.pool.pop();
    if (!enemy) {
      enemy = new Enemy(this.player);
    }
    
    // Reset onDeath behavior to include token spawn AND pooling
    enemy.onDeath = () => {
        // Spawn Token
        // Copy position because enemy.reset might be called or position reused
        const token = new ExperienceToken(new THREE.Vector3().copy(enemy.position));
        this.entityManager.add(token);
        
        if (enemy) this.pool.push(enemy);
    };

    // Calculate spawn position just outside view
    const angle = Math.random() * Math.PI * 2;
    const distance = (VIEWPORT_WIDTH / 2) + 50; // viewport half width + buffer
    
    const spawnPos = new THREE.Vector3(
      this.player.position.x + Math.cos(angle) * distance,
      this.player.position.y + Math.sin(angle) * distance,
      0
    );

    enemy.reset(spawnPos);
    this.entityManager.add(enemy);
  }
}
