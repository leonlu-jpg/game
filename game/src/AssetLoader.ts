import * as THREE from 'three';

export class AssetLoader {
  private textureLoader: THREE.TextureLoader;

  constructor() {
    this.textureLoader = new THREE.TextureLoader();
  }

  public loadTexture(path: string): THREE.Texture {
    const texture = this.textureLoader.load(path);
    // Pixel art settings
    texture.magFilter = THREE.NearestFilter;
    texture.minFilter = THREE.NearestFilter;
    return texture;
  }
  
  public createPixelColorTexture(color: number, width: number, height: number): THREE.Texture {
     // Fallback for when we don't have assets yet.
     // Create a canvas
     const canvas = document.createElement('canvas');
     canvas.width = width;
     canvas.height = height;
     const context = canvas.getContext('2d');
     if (context) {
       context.fillStyle = '#' + color.toString(16).padStart(6, '0');
       context.fillRect(0, 0, width, height);
     }
     const texture = new THREE.CanvasTexture(canvas);
     texture.magFilter = THREE.NearestFilter;
     texture.minFilter = THREE.NearestFilter;
     return texture;
  }
}

