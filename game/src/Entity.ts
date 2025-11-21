import * as THREE from 'three';

export class Entity {
  public mesh: THREE.Mesh | THREE.Group;
  public isDead: boolean = false;
  public colliderRadius: number = 5;

  constructor() {
    this.mesh = new THREE.Group(); // Default to a group
  }

  public get position(): THREE.Vector3 {
    return this.mesh.position;
  }

  public update(delta: number): void {
    // Override in subclasses
  }
}

