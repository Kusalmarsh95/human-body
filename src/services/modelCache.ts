import { Capacitor } from '@capacitor/core';
import { Directory, Filesystem } from '@capacitor/filesystem';
import * as THREE from 'three';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';

const DB_NAME = 'AnatomyARModelCache';
const STORE_NAME = 'glb_models';
const DB_VERSION = 1;

function openModelDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  const chunkSize = 0x8000;
  let binary = '';
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

function base64ToBlob(base64: string, mimeType = 'model/gltf-binary'): Blob {
  const binary = atob(base64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: mimeType });
}

export async function saveGlbToCache(key: string, buffer: ArrayBuffer): Promise<void> {
  const safeKey = key.replace(/[^a-zA-Z0-9_-]/g, '_');

  if (Capacitor.isNativePlatform()) {
    try {
      const base64Data = arrayBufferToBase64(buffer);
      await Filesystem.writeFile({
        path: `models/${safeKey}.glb`,
        data: base64Data,
        directory: Directory.Data,
        recursive: true,
      });
      return;
    } catch {
      // Fallback to IndexedDB if Filesystem write fails
    }
  }

  const db = await openModelDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(buffer, safeKey);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function loadGlbFromCache(key: string): Promise<string | null> {
  const safeKey = key.replace(/[^a-zA-Z0-9_-]/g, '_');

  if (Capacitor.isNativePlatform()) {
    try {
      const result = await Filesystem.readFile({
        path: `models/${safeKey}.glb`,
        directory: Directory.Data,
      });
      if (typeof result.data === 'string') {
        const blob = base64ToBlob(result.data);
        return URL.createObjectURL(blob);
      }
      if (result.data instanceof Blob) {
        return URL.createObjectURL(result.data);
      }
    } catch {
      // Not cached in Filesystem yet
    }
  }

  try {
    const db = await openModelDb();
    const buffer = await new Promise<ArrayBuffer | undefined>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(safeKey);
      req.onsuccess = () => resolve(req.result as ArrayBuffer | undefined);
      req.onerror = () => reject(req.error);
    });
    if (buffer) {
      return URL.createObjectURL(new Blob([buffer], { type: 'model/gltf-binary' }));
    }
  } catch {
    // IndexedDB unavailable
  }
  return null;
}

export async function fetchAndCacheGlb(key: string, url: string): Promise<string> {
  const cached = await loadGlbFromCache(key);
  if (cached) return cached;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch GLB (${response.status}): ${url}`);
  }
  const buffer = await response.arrayBuffer();
  await saveGlbToCache(key, buffer);
  return URL.createObjectURL(new Blob([buffer], { type: 'model/gltf-binary' }));
}

export async function clearGlbFromCache(key: string): Promise<void> {
  const safeKey = key.replace(/[^a-zA-Z0-9_-]/g, '_');
  if (Capacitor.isNativePlatform()) {
    try {
      await Filesystem.deleteFile({
        path: `models/${safeKey}.glb`,
        directory: Directory.Data,
      });
    } catch {
      // Ignore missing file
    }
  }
  try {
    const db = await openModelDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(safeKey);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Ignore
  }
}

/**
 * Exports a Three.js Object3D (e.g., procedural organ or full-body group) to a binary GLB Blob URL
 * so <model-viewer> can launch Android Scene Viewer / WebXR / iOS Quick Look without external assets.
 */
export function exportObject3DToGlbUrl(object3D: THREE.Object3D): Promise<string> {
  return new Promise((resolve, reject) => {
    const exporter = new GLTFExporter();
    exporter.parse(
      object3D,
      (result) => {
        if (result instanceof ArrayBuffer) {
          const blob = new Blob([result], { type: 'model/gltf-binary' });
          resolve(URL.createObjectURL(blob));
        } else {
          const json = JSON.stringify(result);
          const blob = new Blob([json], { type: 'model/gltf+json' });
          resolve(URL.createObjectURL(blob));
        }
      },
      (error) => reject(error),
      { binary: true }
    );
  });
}
