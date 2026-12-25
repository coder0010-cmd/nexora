import type * as THREE from 'three';
import type { ExplodeState } from '../../types/silicon';

export interface LabelAnchor {
  id: string;
  componentId: string;
  text: string;
  position: THREE.Vector3;
  explodeGroup?: keyof ExplodeState;
}

export interface DynamicSceneState {
  explode: ExplodeState;
  cutaway: boolean;
  xray: boolean;
  selectedId: string;
  isolated: boolean;
  hiddenIds: Set<string>;
  gateVoltage: number;
  cmosInputA: number;
  cmosInputB: number;
  cmosGateType: 'NOT' | 'NAND';
  dramCharge: number;
}

export interface BuiltScene {
  group: THREE.Group;
  defaultCameraPos: THREE.Vector3;
  defaultTarget: THREE.Vector3;
  minDistance: number;
  maxDistance: number;
  labelAnchors: LabelAnchor[];
  selectableMeshes: THREE.Object3D[];
  applyState: (state: DynamicSceneState) => void;
  animate: (dt: number, elapsed: number, state: DynamicSceneState) => void;
  dispose: () => void;
}

export function tagComponent(obj: THREE.Object3D, componentId: string, explodeGroup?: keyof ExplodeState) {
  obj.userData.componentId = componentId;
  if (explodeGroup) obj.userData.explodeGroup = explodeGroup;
  obj.traverse((child) => {
    child.userData.componentId = componentId;
    if (explodeGroup) child.userData.explodeGroup = explodeGroup;
  });
}

export function registerDisposables(
  geoms: THREE.BufferGeometry[],
  mats: THREE.Material[],
  texs: THREE.Texture[] = [],
) {
  return () => {
    geoms.forEach((g) => g.dispose());
    mats.forEach((m) => m.dispose());
    texs.forEach((t) => t.dispose());
  };
}
