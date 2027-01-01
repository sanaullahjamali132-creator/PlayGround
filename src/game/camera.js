// Third-person chase camera with mouse/touch orbit, auto-follow, zoom and
// collision so the boom never pokes through buildings.
import * as THREE from 'three';
import { clamp, damp, dampAngle } from './utils.js';

export class CameraRig {
  constructor(camera) {
    this.camera = camera;
    this.yaw = Math.PI;
    this.pitch = 0.26;
    this.zoom = 6.2;
    this.curDist = 6.2;
    this.manualT = 0;
    this.shake = 0;
    this.orbit = 0;
    this.target = new THREE.Vector3();
    this.look = new THREE.Vector3();
    this.fovKick = 0;
  }

  resetBehind(heading) {
    this.yaw = heading + Math.PI;
    this.manualT = 0;
  }

  snap(x, y, z) {
    const cp = Math.cos(this.pitch);
    this.camera.position.set(x + Math.sin(this.yaw) * cp * this.curDist, y + 1.6 + Math.sin(this.pitch) * this.curDist, z + Math.cos(this.yaw) * cp * this.curDist);
    this.camera.lookAt(x, y + 1.5, z);
  }

  // Slow cinematic orbit used by the main menu (shows off Downtown & the bay).
  menu(dt) {
    this.orbit += dt * 0.055;
    const cx = 70, cz = 20, r = 265;
    const x = cx + Math.sin(this.orbit) * r;
    const z = cz + Math.cos(this.orbit) * r;
    const y = 62 + Math.sin(this.orbit * 1.6) * 16;
    const k = 1 - Math.exp(-1.4 * dt);
    this.camera.position.x += (x - this.camera.position.x) * k;
    this.camera.position.z += (z - this.camera.position.z) * k;
    this.camera.position.y += (y - this.camera.position.y) * k;
    this.look.set(55, 24, -8);
    this.camera.lookAt(this.look);
  }

  addShake(a) { this.shake = Math.min(1.4, Math.max(this.shake, a)); }

  update(dt, o, lookDX, lookDY, zoomDelta) {
    const sens = o.sens ?? 1;
    if (lookDX || lookDY) {
      this.yaw -= lookDX * 0.0045 * sens;
      this.pitch = clamp(this.pitch + lookDY * 0.0032 * sens * (o.invertY ? -1 : 1), -0.32, 0.98);
      this.manualT = 1.7;
    }
    if (zoomDelta && !o.inVehicle) this.zoom = clamp(this.zoom + zoomDelta * 0.85, 3.4, 11.5);
    this.manualT = Math.max(0, this.manualT - dt);
    const behind = o.heading + Math.PI;
    const baseDist = o.inVehicle ? 8.6 + Math.min(2.4, Math.abs(o.speed) * 0.06) : this.zoom;
    if (o.inVehicle) {
      if (Math.abs(o.speed) > 1.6) this.yaw = dampAngle(this.yaw, behind, 2.3, dt);
      else if (this.manualT <= 0) this.yaw = dampAngle(this.yaw, behind, 1.2, dt);
    } else if (this.manualT <= 0 && o.follow) {
      this.yaw = dampAngle(this.yaw, behind, 1.0, dt);
    }
    const ty = o.y + (o.inVehicle ? 1.9 : 1.55);
    const dx = Math.sin(this.yaw), dz = Math.cos(this.yaw);
    let maxD = baseDist;
    if (o.colliders) {
      const hitD = o.colliders.rayBoxes(o.x, o.z, dx, dz, baseDist + 0.6);
      maxD = Math.min(baseDist, Math.max(1.35, hitD - 0.4));
    }
    this.curDist = damp(this.curDist, maxD, maxD < this.curDist ? 20 : 5, dt);
    const cp = Math.cos(this.pitch), sp = Math.sin(this.pitch);
    let cx = o.x + dx * cp * this.curDist;
    let cz = o.z + dz * cp * this.curDist;
    let cy = ty + sp * this.curDist + 0.4;
    const gy = o.groundAt ? o.groundAt(cx, cz) : 0;
    if (cy < gy + 0.6) cy = gy + 0.6;
    if (this.shake > 0.002) {
      const s = this.shake;
      cx += (Math.random() - 0.5) * s; cy += (Math.random() - 0.5) * s; cz += (Math.random() - 0.5) * s;
      this.shake = damp(this.shake, 0, 8, dt);
    }
    this.camera.position.set(cx, cy, cz);
    this.look.set(o.x, ty + 0.1, o.z);
    this.camera.lookAt(this.look);

    // subtle speed FOV kick for vehicles
    const targetFov = 62 + (o.inVehicle ? clamp(Math.abs(o.speed) / 36, 0, 1) * 10 : 0);
    this.fovKick = damp(this.fovKick, targetFov, 3, dt);
    if (Math.abs(this.camera.fov - this.fovKick) > 0.05) { this.camera.fov = this.fovKick; this.camera.updateProjectionMatrix(); }
  }

  // XZ direction the camera is looking toward.
  getForward() { return { x: -Math.sin(this.yaw), z: -Math.cos(this.yaw) }; }
}
