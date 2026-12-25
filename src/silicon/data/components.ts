import type { ComponentNode, SceneId } from '../types/silicon';
import { ARCH_COMPONENTS } from './componentsArch';
import { MICRO_COMPONENTS } from './componentsMicro';
import { PHYSICAL_COMPONENTS } from './componentsPhysical';

export const ALL_COMPONENTS: ComponentNode[] = [
  ...PHYSICAL_COMPONENTS,
  ...ARCH_COMPONENTS,
  ...MICRO_COMPONENTS,
];

export const COMPONENT_MAP = new Map<string, ComponentNode>(
  ALL_COMPONENTS.map((node) => [node.id, node]),
);

export function getComponent(id: string): ComponentNode | undefined {
  return COMPONENT_MAP.get(id);
}

export function getComponentsForScene(sceneId: SceneId): ComponentNode[] {
  return ALL_COMPONENTS.filter((c) => c.sceneId === sceneId);
}

export function getBreadcrumbs(componentId: string): ComponentNode[] {
  const trail: ComponentNode[] = [];
  let cursor = COMPONENT_MAP.get(componentId);
  let guard = 0;
  while (cursor && guard < 16) {
    trail.unshift(cursor);
    cursor = cursor.parentId ? COMPONENT_MAP.get(cursor.parentId) : undefined;
    guard++;
  }
  return trail;
}

export function getDefaultComponentForScene(sceneId: SceneId): string {
  switch (sceneId) {
    case 'gpu-card':
      return 'gpu-card';
    case 'gpu-die':
      return 'gpu-die';
    case 'gpc':
      return 'raster-engine';
    case 'tpc':
      return 'sm-0';
    case 'sm':
      return 'sm';
    case 'cuda-core':
      return 'cuda-core';
    case 'logic-gate':
      return 'cmos-inverter';
    case 'transistor':
      return 'nmos-transistor';
    case 'memory-cell':
      return 'sram-cell';
    case 'silicon-lattice':
      return 'silicon-lattice';
  }
}
