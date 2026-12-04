import * as THREE from 'three';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { GLTFLoader, type GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js';

export interface LoadedAssetRecord {
  path: string;
  gltf: GLTF | null;
  status: 'loading' | 'ready' | 'missing';
  error?: string;
}

class UniverseAssetManager {
  private loader: GLTFLoader | null = null;
  private dracoLoader: DRACOLoader | null = null;
  private cache = new Map<string, Promise<GLTF>>();
  private statusMap = new Map<string, LoadedAssetRecord>();

  private ensureLoader(): GLTFLoader {
    if (this.loader) return this.loader;
    const loader = new GLTFLoader();
    const draco = new DRACOLoader();
    draco.setDecoderPath('/draco/');
    loader.setDRACOLoader(draco);
    this.dracoLoader = draco;
    this.loader = loader;
    return loader;
  }

  public loadGLTF(path: string): Promise<GLTF> {
    const cached = this.cache.get(path);
    if (cached) return cached;

    const loader = this.ensureLoader();
    this.statusMap.set(path, { path, gltf: null, status: 'loading' });

    const promise = new Promise<GLTF>((resolve, reject) => {
      loader.load(
        path,
        (gltf) => {
          this.statusMap.set(path, { path, gltf, status: 'ready' });
          resolve(gltf);
        },
        undefined,
        (err) => {
          const message = err instanceof Error ? err.message : `Failed to load ${path}`;
          this.statusMap.set(path, { path, gltf: null, status: 'missing', error: message });
          reject(err);
        },
      );
    });

    this.cache.set(path, promise);
    return promise;
  }

  public prefetch(paths: string[]): void {
    for (const path of paths) {
      if (!this.cache.has(path)) {
        this.loadGLTF(path).catch(() => {
          // Recorded in statusMap; callers inspect status rather than crashing background prefetch.
        });
      }
    }
  }

  public getStatus(path: string): LoadedAssetRecord | undefined {
    return this.statusMap.get(path);
  }

  public dispose(): void {
    this.dracoLoader?.dispose();
    this.dracoLoader = null;
    this.loader = null;
    this.cache.clear();
    this.statusMap.clear();
  }
}

export const AssetManager = new UniverseAssetManager();

export function createNormalizedBounds(object: THREE.Object3D): THREE.Box3 {
  return new THREE.Box3().setFromObject(object);
}
