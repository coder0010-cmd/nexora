import { ArrowUpRight, Cpu, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from '../../context/useRouter';
import { useWorkspace } from '../../context/useWorkspace';
import { ARCHITECTURE_BUS_NODES } from '../../data';
import type { ArchitectureBusNode } from '../../types/content';
import { SectionHeader } from '../ui/SectionHeader';

const LEFT_PATHS = [
  'M 20 68 H 145 L 185 130 H 255',
  'M 20 155 H 255',
  'M 20 242 H 145 L 185 180 H 255',
];

const RIGHT_PATHS = [
  'M 540 68 H 415 L 375 130 H 305',
  'M 540 155 H 305',
  'M 540 242 H 415 L 375 180 H 305',
];

export function ArchitectureSchematic() {
  const { navigate, openAxiom } = useRouter();
  const { setFocusedEntity } = useWorkspace();
  const [activeNodeId, setActiveNodeId] = useState<string>(ARCHITECTURE_BUS_NODES[0].id);

  const leftNodes = ARCHITECTURE_BUS_NODES.filter((n) => n.sector === 'left');
  const rightNodes = ARCHITECTURE_BUS_NODES.filter((n) => n.sector === 'right');
  const activeNode =
    ARCHITECTURE_BUS_NODES.find((n) => n.id === activeNodeId) ?? ARCHITECTURE_BUS_NODES[0];

  const activateNode = (node: ArchitectureBusNode) => {
    setActiveNodeId(node.id);
    setFocusedEntity({
      kind: 'architecture-node',
      id: node.id,
      code: `${node.code} · ${node.specBadge}`,
      label: node.label,
      subtitle: 'Platform Topology Bus Node',
      summary: node.detail,
      tags: ['Architecture', node.specBadge, node.targetPath],
      route: node.targetPath,
    });
  };

  const renderNodeButton = (node: ArchitectureBusNode) => {
    const isActive = node.id === activeNode.id;
    return (
      <button
        key={node.id}
        type="button"
        onMouseEnter={() => activateNode(node)}
        onFocus={() => activateNode(node)}
        onClick={() => navigate(node.targetPath)}
        className={`group w-full rounded-2xl border p-4 text-left transition-all duration-300 ${
          isActive
            ? 'border-[#C5AA78]/55 bg-[#162542]/85 shadow-[0_14px_34px_-16px_rgba(197,170,120,0.28)]'
            : 'border-[#8fb8e8]/14 bg-[#0f1a30]/55 hover:border-[#8fb8e8]/35 hover:bg-[#0f1a30]'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#C5AA78]">
            {node.code}
          </span>
          <ArrowUpRight
            className={`h-3.5 w-3.5 transition-all ${
              isActive
                ? 'translate-x-0.5 -translate-y-0.5 text-[#C5AA78]'
                : 'text-[#94a5bd] group-hover:text-[#f1f5fb]'
            }`}
          />
        </div>
        <div className="mt-1.5 font-display text-sm font-semibold text-[#f1f5fb]">
          {node.label}
        </div>
        <div className="mt-0.5 text-xs text-[#94a5bd]">{node.subtitle}</div>
      </button>
    );
  };

  return (
    <section
      id="platform-topology"
      data-nx-section="platform-topology"
      data-nx-module="MOD_02 // CORE_BUS_TOPOLOGY"
      className="nx-section-bp relative py-16 sm:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="01 // PLATFORM TOPOLOGY"
          title="One cohesive architecture,"
          italicAccent="connected at the core."
          subtitle="Hover any architectural bus node to trace how NEXORA's lab modules interlock — or inspect any node directly inside AXIOM."
          actionLabel="Inspect in AXIOM"
          onAction={() => {
            activateNode(activeNode);
            openAxiom();
          }}
        />

        <div className="mt-12 rounded-[28px] border border-[#8fb8e8]/16 bg-[#0a1222]/80 p-5 sm:p-8 lg:p-10">
          {/* Desktop Schematic Grid */}
          <div className="grid items-center gap-6 lg:grid-cols-12">
            {/* Left Bus Nodes */}
            <div className="grid gap-3.5 sm:grid-cols-3 lg:col-span-3 lg:grid-cols-1">
              {leftNodes.map(renderNodeButton)}
            </div>

            {/* Central Silicon Bus SVG */}
            <div className="relative flex flex-col items-center justify-center lg:col-span-6">
              <svg
                viewBox="0 0 560 310"
                className="hidden h-auto w-full max-w-[540px] lg:block"
                aria-hidden="true"
              >
                {/* Left trace lanes */}
                {leftNodes.map((node, i) => {
                  const isActive = node.id === activeNode.id;
                  return (
                    <g key={node.id}>
                      <path
                        d={LEFT_PATHS[i]}
                        fill="none"
                        stroke={isActive ? '#C5AA78' : 'rgba(143,184,232,0.22)'}
                        strokeWidth={isActive ? 2 : 1.25}
                      />
                      {isActive && (
                        <path
                          d={LEFT_PATHS[i]}
                          fill="none"
                          stroke="#8fb8e8"
                          strokeWidth="2.2"
                          className="nx-trace-animate"
                        />
                      )}
                      <circle
                        cx="20"
                        cy={[68, 155, 242][i]}
                        r={isActive ? 4.5 : 3}
                        fill={isActive ? '#C5AA78' : '#2563eb'}
                      />
                    </g>
                  );
                })}

                {/* Right trace lanes */}
                {rightNodes.map((node, i) => {
                  const isActive = node.id === activeNode.id;
                  return (
                    <g key={node.id}>
                      <path
                        d={RIGHT_PATHS[i]}
                        fill="none"
                        stroke={isActive ? '#C5AA78' : 'rgba(143,184,232,0.22)'}
                        strokeWidth={isActive ? 2 : 1.25}
                      />
                      {isActive && (
                        <path
                          d={RIGHT_PATHS[i]}
                          fill="none"
                          stroke="#8fb8e8"
                          strokeWidth="2.2"
                          className="nx-trace-animate"
                        />
                      )}
                      <circle
                        cx="540"
                        cy={[68, 155, 242][i]}
                        r={isActive ? 4.5 : 3}
                        fill={isActive ? '#C5AA78' : '#2563eb'}
                      />
                    </g>
                  );
                })}

                {/* Central Silicon Package Frame */}
                <g transform="translate(220, 95)">
                  <rect
                    x="0"
                    y="0"
                    width="120"
                    height="120"
                    rx="20"
                    fill="#060b16"
                    stroke="rgba(143,184,232,0.25)"
                    strokeWidth="1.25"
                  />
                  <rect
                    x="14"
                    y="14"
                    width="92"
                    height="92"
                    rx="14"
                    fill="#0f1a30"
                    stroke="#C5AA78"
                    strokeOpacity="0.65"
                    strokeWidth="1.5"
                  />
                  <rect
                    x="32"
                    y="32"
                    width="56"
                    height="56"
                    rx="10"
                    fill="#060b16"
                    stroke="#2563eb"
                    strokeWidth="1.25"
                  />
                  {/* Gold pins */}
                  {[42, 54, 66, 78].map((pos) => (
                    <g key={pos} stroke="#C5AA78" strokeOpacity="0.7" strokeWidth="1.5">
                      <line x1={pos} y1="6" x2={pos} y2="14" />
                      <line x1={pos} y1="106" x2={pos} y2="114" />
                    </g>
                  ))}
                  <text
                    x="60"
                    y="57"
                    textAnchor="middle"
                    fill="#f1f5fb"
                    fontSize="11"
                    fontWeight="700"
                    letterSpacing="2.4"
                    fontFamily="Manrope, sans-serif"
                  >
                    NEXORA
                  </text>
                  <text
                    x="60"
                    y="73"
                    textAnchor="middle"
                    fill="#8fb8e8"
                    fontSize="8"
                    letterSpacing="1.4"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    CORE BUS
                  </text>
                </g>
              </svg>

              {/* Active Bus Node Inspection Card */}
              <div className="w-full rounded-2xl border border-[#C5AA78]/30 bg-[#060b16]/85 p-4 sm:p-5 lg:-mt-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#C5AA78]/35 bg-[#0f1a30]">
                      <Cpu className="h-4 w-4 text-[#C5AA78]" />
                    </div>
                    <div>
                      <div className="font-mono-tech text-[10px] tracking-[0.14em] text-[#C5AA78]">
                        {activeNode.code} · {activeNode.specBadge}
                      </div>
                      <div className="font-display text-sm font-semibold text-[#f1f5fb]">
                        {activeNode.label}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        activateNode(activeNode);
                        openAxiom();
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#C5AA78]/35 bg-[#0f1a30]/80 px-3 py-1.5 text-xs font-medium text-[#C5AA78] transition-colors hover:border-[#C5AA78] hover:text-[#f1f5fb]"
                    >
                      <Sparkles className="h-3 w-3" />
                      <span>Ask AXIOM</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate(activeNode.targetPath)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#8fb8e8]/22 bg-[#0f1a30] px-3.5 py-1.5 text-xs font-medium text-[#f1f5fb] transition-colors hover:border-[#C5AA78]/50"
                    >
                      <span>Open</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#C5AA78]" />
                    </button>
                  </div>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#94a5bd] sm:text-sm">
                  {activeNode.detail}
                </p>
              </div>
            </div>

            {/* Right Bus Nodes */}
            <div className="grid gap-3.5 sm:grid-cols-3 lg:col-span-3 lg:grid-cols-1">
              {rightNodes.map(renderNodeButton)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
