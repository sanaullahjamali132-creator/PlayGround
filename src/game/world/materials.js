import * as THREE from 'three';
import { makeSignTexture } from '../textures.js';

export const ROOF_COLORS = [0x8f4b36, 0x524a55, 0x6d4a3a, 0x3f5c6b, 0x9a5a3c, 0x4a5560];
export const AWNING_COLORS = [0xd94b3d, 0x1f8a8f, 0xe0a52f, 0x2e6aa8, 0x9c3f72, 0x3d8a52];
export const HOUSE_FACADES = ['stuccoA', 'stuccoB', 'stuccoC', 'stuccoD', 'stuccoA', 'stuccoB'];
export const SHOP_NAMES = [
  ['PAWN & LOAN', '#1c1a2e', '#ffd27a', '#ff5b3d'],
  ['HOTEL AZURE', '#0e2c45', '#f5f0dc', '#45b6c9'],
  ['TATTOO CO.', '#151515', '#ff5d8f', '#2ad1c2'],
  ['PIZZA SLICE', '#2c1410', '#ffe3a3', '#e8502f'],
  ['BOOKS & INK', '#14302a', '#f1e4c6', '#f0b23c'],
  ['ARCADE 84', '#1b1035', '#54f0e0', '#ff4fa3'],
  ['LAUNDROMAT', '#e9e1d0', '#14324a', '#2b8eb5'],
  ['NOODLE BAR', '#3a1a0e', '#ffe0a8', '#ff8c3a'],
  ['CITY CASINO', '#270f38', '#ffd76a', '#e0407e'],
  ['BAIL BONDS', '#102a1c', '#e8f0d8', '#ffbf3f'],
];

export function createWorldMaterials(tex) {
  const lam = (o) => new THREE.MeshLambertMaterial(o);
  const m = {
    prop: new THREE.MeshLambertMaterial({ vertexColors: true }),
    glow: new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }),
    grass: lam({ map: tex.grass }),
    asphalt: lam({ map: tex.asphalt }),
    concrete: lam({ map: tex.concrete }),
    sand: lam({ map: tex.sand }),
    roof: lam({ map: tex.roof }),
    field: lam({ map: tex.field }),
    wood: lam({ map: tex.wood }),
    water: new THREE.MeshPhongMaterial({ map: tex.water, shininess: 70, specular: new THREE.Color(0x7fb7c9) }),
  };
  for (const k of ['glass', 'office', 'brick', 'stuccoA', 'stuccoB', 'stuccoC', 'stuccoD', 'warehouse', 'civic']) {
    m[k] = lam({ map: tex.facades[k] });
  }
  return m;
}

// Signs are the only unbatched meshes: one plane per unique painted sign.
export class SignBoard {
  constructor(scene) {
    this.group = new THREE.Group();
    this.group.name = 'signs';
    scene.add(this.group);
    this.cache = new Map();
    this.count = 0;
  }
  texture(text, opts) {
    const key = text + '|' + JSON.stringify(opts || {});
    if (!this.cache.has(key)) this.cache.set(key, makeSignTexture(text, opts));
    return this.cache.get(key);
  }
  // ry: 0 faces +Z, Math.PI faces -Z, -Math.PI/2 faces -X, Math.PI/2 faces +X
  add({ text, x, y, z, w = 8, h = 2, ry = 0, bg = '#17181d', fg = '#ffefc7', accent = '#ffb03a', sub = '', border = true }) {
    const mat = new THREE.MeshBasicMaterial({ map: this.texture(text, { bg, fg, accent, sub, border }), toneMapped: false });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    mesh.position.set(x, y, z);
    mesh.rotation.y = ry;
    mesh.matrixAutoUpdate = false;
    mesh.updateMatrix();
    this.group.add(mesh);
    this.count++;
    return mesh;
  }
}
