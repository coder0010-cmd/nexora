import type { TechArticle } from '../types/content';
import { MEDIA_ASSETS } from './media';

export const TECH_ARTICLES: TechArticle[] = [
  {
    id: 'art-silicon-photonics',
    slug: 'when-copper-hits-its-thermal-ceiling',
    issueNumber: 'DISPATCH 01',
    title: 'When Copper Hits Its Thermal Ceiling:',
    italicAccent: 'Optical Interconnects Inside AI Silicon',
    excerpt:
      'Why moving data across millimeters of metal now costs more energy than multiplying floating-point matrices — and how co-packaged silicon photonics reshapes compute fabrics.',
    category: 'Semiconductor & Chips',
    publishedAt: 'December 2026',
    readTime: '7 min read',
    authorLabel: 'NEXORA Silicon Desk',
    featured: true,
    coverImage: MEDIA_ASSETS.heroChip,
    tags: ['Co-Packaged Optics', 'Interconnect Physics', 'AI Accelerators'],
    keyTakeaways: [
      'Data movement energy across long PCB and package traces increasingly dominates arithmetic energy.',
      'Co-packaged optical engines bring modulated laser waveguides right up to the compute interposer edge.',
      'Software compilers will need topology-aware routing to exploit optical bandwidth without stalling.',
    ],
    sections: [
      {
        heading: 'The Quiet Tyranny of Wire Capacitance',
        body: [
          'For decades, semiconductor narratives revolved around transistor density and clock speed. Yet inside modern AI clusters, raw multiply-accumulate operations have become extraordinarily cheap relative to moving weights and activations from memory banks or neighboring chips.',
          'Copper traces face steep resistive and capacitive losses at multi-gigabit signaling frequencies. Every centimeter traveled requires amplification, serialization, and thermal headroom that steals power budget directly away from compute logic.',
        ],
        pullQuote:
          'Modern intelligence hardware is constrained less by how fast a gate switches than by how cleanly a bit crosses the room.',
      },
      {
        heading: 'Bringing Photons Onto the Substrate',
        body: [
          'Co-packaged silicon photonics replaces peripheral copper serdes links with compact optical modulators seated beside the compute die on a shared interposer. Multiple wavelengths traverse a single microscopic waveguide simultaneously, decoupling distance from resistive heat loss.',
          'The remaining challenge shifts from physics alone into packaging yield, thermal isolation of laser sources, and system software designed around disaggregated optical memory pools.',
        ],
      },
    ],
  },
  {
    id: 'art-reasoning-efficiency',
    slug: 'beyond-parameter-scale-inference-time-compute',
    issueNumber: 'DISPATCH 02',
    title: 'Beyond Parameter Scale:',
    italicAccent: 'The Quiet Shift to Deliberate Inference',
    excerpt:
      'How structured verification loops, compact specialist models, and test-time compute allocation are redefining intelligence efficiency on workstation hardware.',
    category: 'Artificial Intelligence',
    publishedAt: 'December 2026',
    readTime: '6 min read',
    authorLabel: 'NEXORA Intelligence Desk',
    featured: true,
    coverImage: MEDIA_ASSETS.photonicStream,
    tags: ['Test-Time Compute', 'Compact Models', 'Verification'],
    keyTakeaways: [
      'Adaptive compute allocation during inference lets smaller weights solve deeper multi-step reasoning tasks.',
      'Deterministic verifiers and formal checks replace blind sampling loops.',
      'Local edge silicon becomes practical for high-value technical synthesis when models trade breadth for precision.',
    ],
    sections: [
      {
        heading: 'From Monolithic Recall to Guided Search',
        body: [
          'Early scaling focused almost exclusively on baking ever larger reservoirs of knowledge into static training parameters. While effective for broad fluency, uniform single-pass generation wastes compute equally on trivial tokens and subtle algorithmic bottlenecks.',
          'Test-time deliberation introduces adaptive branching, verifier feedback, and targeted backtracking—mirroring how an engineer double-checks constraints rather than guessing an answer in one breath.',
        ],
        pullQuote:
          'Intelligence scales not only with the size of the model weights, but with the discipline of its verification loop.',
      },
      {
        heading: 'Implications for Independent Builders',
        body: [
          'When compact, domain-tuned models paired with clean verification tooling rival massive generalists on structured tasks, independent labs gain leverage to build private, auditable intelligence systems tailored to real engineering workflows.',
        ],
      },
    ],
  },
  {
    id: 'art-chiplet-architecture',
    slug: 'disaggregated-chiplets-and-sram-locality',
    issueNumber: 'DISPATCH 03',
    title: 'Disaggregated Chiplets and the',
    italicAccent: 'Return of Memory Locality',
    excerpt:
      'Exploring 2.5D and 3D stacked architectures that reunite dense on-die SRAM caches with specialized neural arithmetic tiles.',
    category: 'Computer Architecture',
    publishedAt: 'November 2026',
    readTime: '8 min read',
    authorLabel: 'NEXORA Architecture Desk',
    featured: true,
    coverImage: MEDIA_ASSETS.dieArchitecture,
    tags: ['Chiplets', 'UCIe', 'Memory Hierarchy'],
    keyTakeaways: [
      'Monolithic reticle limits make heterogeneous chiplet assembly an economic and physical necessity.',
      'Vertical SRAM stacking cuts data travel distances from millimeters to micrometers.',
      'Compiler tiling strategies directly govern chiplet utilization efficiency.',
    ],
    sections: [
      {
        heading: 'Breaking the Reticle Ceiling',
        body: [
          'Lithography steppers constrain the maximum area of a single silicon die. Splitting an architecture into modular compute, cache, and I/O chiplets lets each function ride the optimal process node without paying leading-edge defect penalties for analog interfaces.',
          'Paired with vertical 3D bonding, cache tiles sit directly atop or beside matrix pipelines—turning memory bandwidth from a distant straw into a wide vertical elevator.',
        ],
      },
    ],
  },
  {
    id: 'art-cryogenic-quantum',
    slug: 'cryogenic-control-planes-for-fault-tolerant-qubits',
    issueNumber: 'DISPATCH 04',
    title: 'Cryogenic Control Planes Inside',
    italicAccent: 'Fault-Tolerant Quantum Systems',
    excerpt:
      'Why scaling quantum processors depends just as heavily on classical CMOS cryo-controllers and optical readout lines as qubit coherence itself.',
    category: 'Quantum Computing',
    publishedAt: 'November 2026',
    readTime: '6 min read',
    authorLabel: 'NEXORA Quantum Desk',
    featured: true,
    coverImage: MEDIA_ASSETS.quantumResonator,
    tags: ['Cryo-CMOS', 'Error Correction', 'Quantum Control'],
    keyTakeaways: [
      'Coaxial wiring bottlenecks at millikelvin stages limit raw qubit scalability.',
      'Cryogenic CMOS multiplexers and microwave-to-optical transducers thin the thermal cable burden.',
      'Real-time syndrome decoding is fundamentally a ultra-low-latency classical computing problem.',
    ],
    sections: [
      {
        heading: 'The Classical Bottleneck Inside Quantum Fridges',
        body: [
          'Every physical qubit traditionally demands dedicated coaxial microwave control lines descending from room-temperature racks down to millikelvin dilution stages. Past a few thousand qubits, passive heat leakage and mechanical density overwhelm the cryostat.',
          'Solving this requires co-designing low-power cryogenic silicon controllers and high-speed classical FPGA/ASIC decoders capable of resolving error syndromes faster than decoherence spreads.',
        ],
        pullQuote:
          'Fault-tolerant quantum computing is inseparable from ultra-fast classical silicon orchestration.',
      },
    ],
  },
  {
    id: 'art-embodied-actuators',
    slug: 'deterministic-reflexes-under-learned-robot-policies',
    issueNumber: 'DISPATCH 05',
    title: 'Deterministic Reflexes Under',
    italicAccent: 'Learned Robotic Policies',
    excerpt:
      'How modern robotic hardware pairs slow semantic vision-language planners with microsecond optical-encoder safety and torque loops.',
    category: 'Robotics',
    publishedAt: 'October 2026',
    readTime: '5 min read',
    authorLabel: 'NEXORA Robotics Desk',
    featured: false,
    coverImage: MEDIA_ASSETS.actuatorCore,
    tags: ['Actuators', 'Control Theory', 'Embodied AI'],
    keyTakeaways: [
      'High-frequency physical compliance cannot rely solely on high-latency neural forward passes.',
      'Optical joint encoders provide crisp, noise-resilient feedback near high-current motors.',
      'Hierarchical control cleanly bridges semantic intent with physical safety boundaries.',
    ],
    sections: [
      {
        heading: 'Two Clocks Inside Every Capable Machine',
        body: [
          'Physical environments punish milliseconds of hesitation. Rather than forcing a large multimodal policy to output raw motor currents at kilohertz rates, resilient machines isolate fast impedance control in deterministic microcontrollers while reserving neural models for spatial intent and task adaptation.',
        ],
      },
    ],
  },
  {
    id: 'art-optical-prisms',
    slug: 'analog-photonic-acceleration-and-reversible-computing',
    issueNumber: 'DISPATCH 06',
    title: 'Diffraction, Reversible Logic,',
    italicAccent: 'and Post-CMOS Computing Horizons',
    excerpt:
      'Looking past conventional binary switching toward optical interference lattices, thermodynamic computing, and ultra-low-dissipation substrates.',
    category: 'Future Technologies',
    publishedAt: 'October 2026',
    readTime: '7 min read',
    authorLabel: 'NEXORA Horizons Desk',
    featured: false,
    coverImage: MEDIA_ASSETS.tensorOptics,
    tags: ['Analog Compute', 'Thermodynamics', 'Post-CMOS'],
    keyTakeaways: [
      'Irreversible bit erasure enforces fundamental thermodynamic heat floors.',
      'Free-space and integrated optical lattices perform linear transforms passively as waves propagate.',
      'Future accelerators will blend digital control precision with specialized analog physics cores.',
    ],
    sections: [
      {
        heading: 'Letting Physics Perform the Math',
        body: [
          'Digital transistors simulate continuous mathematics through billions of discrete voltage transitions. Emerging physical substrates invert that relationship—using optical diffraction, magnetic phase alignment, or adiabatic charge recovery so natural dynamics evaluate equations directly.',
        ],
      },
    ],
  },
];
