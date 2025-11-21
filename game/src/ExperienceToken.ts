import * as THREE from 'three';
import { Entity } from './Entity';
import { Player } from './Player';

export class ExperienceToken extends Entity {
  private value: number = 10;
  private magnetRange: number = 50;
  private speed: number = 80;
  
  constructor(position: THREE.Vector3) {
    super();
    this.position.copy(position);
    this.colliderRadius = 5;

    const geometry = new THREE.SphereGeometry(3, 8, 8);
    const material = new THREE.MeshBasicMaterial({ color: 0x00ffff }); // Cyan
    const mesh = new THREE.Mesh(geometry, material);
    this.mesh.add(mesh);
  }

  public update(delta: number, player?: Player): void {
    super.update(delta);
    
    // Simple Bobbing
    this.mesh.position.z = Math.sin(Date.now() * 0.005) * 2;

    if (player) {
      const distSq = this.position.distanceToSquared(player.position);
      if (distSq < this.magnetRange * this.magnetRange) {
        // Move towards player
        const direction = new THREE.Vector3()
          .subVectors(player.position, this.position)
          .normalize();
        
        this.position.add(direction.multiplyScalar(this.speed * delta));
      }
    }
  }
  
  public getValue(): number {
      return this.value;
  }
}

