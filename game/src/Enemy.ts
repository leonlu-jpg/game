import * as THREE from 'three';
import { Entity } from './Entity';
import { Player } from './Player';

export class Enemy extends Entity {
  private target: Player;
  private speed: number = 20;
  public hp: number = 10;
  public damage: number = 10;
  public onDeath?: () => void;

  constructor(target: Player) {
    super();
    this.target = target;
    this.colliderRadius = 8;

    // Visuals
    const geometry = new THREE.BoxGeometry(14, 14, 14);
    const material = new THREE.MeshBasicMaterial({ color: 0xff00ff });
    const mesh = new THREE.Mesh(geometry, material);
    this.mesh.add(mesh);
  }

  public update(delta: number): void {
    super.update(delta);

    if (this.target) {
      const direction = new THREE.Vector3()
        .subVectors(this.target.position, this.position)
        .normalize();
      
      this.position.add(direction.multiplyScalar(this.speed * delta));
    }
  }

  public takeDamage(amount: number) {
    this.hp -= amount;
    if (this.hp <= 0) {
      this.die();
    }
  }

  public die() {
    if (this.isDead) return;
    this.isDead = true;
    if (this.onDeath) this.onDeath();
  }
  
  public reset(position: THREE.Vector3) {
      this.isDead = false;
      this.hp = 10;
      this.position.copy(position);
      this.mesh.visible = true;
  }
}
