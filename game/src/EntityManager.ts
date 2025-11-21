import { Entity } from './Entity';
import * as THREE from 'three';

export class EntityManager {
  private entities: Entity[] = [];
  private scene: THREE.Scene;

  constructor(scene: THREE.Scene) {
    this.scene = scene;
  }

  public add(entity: Entity) {
    this.entities.push(entity);
    this.scene.add(entity.mesh);
  }

  public update(delta: number) {
    for (let i = this.entities.length - 1; i >= 0; i--) {
      const entity = this.entities[i];
      if (entity.isDead) {
        this.scene.remove(entity.mesh);
        this.entities.splice(i, 1);
        continue;
      }
      entity.update(delta);
    }
  }

  public getEntities(): Entity[] {
    return this.entities;
  }
}

