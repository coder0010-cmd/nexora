import type { ComponentReference } from '../types/silicon';

export const OFFICIAL_REFERENCES: Record<string, ComponentReference> = {
  adaWhitepaper: {
    title: 'NVIDIA Ada GPU Architecture Whitepaper (AD102)',
    source: 'NVIDIA Corporation',
    url: 'https://images.nvidia.com/aem-dam/Solutions/geforce/ada/nvidia-ada-gpu-architecture.pdf',
  },
  adaTuningGuide: {
    title: 'NVIDIA Ada GPU Architecture Tuning Guide (CC 8.9)',
    source: 'NVIDIA CUDA Documentation',
    url: 'https://docs.nvidia.com/cuda/ada-tuning-guide/index.html',
  },
  cudaGuide: {
    title: 'CUDA Programming Guide',
    source: 'NVIDIA Developer Documentation',
    url: 'https://docs.nvidia.com/cuda/cuda-programming-guide/index.html',
  },
  computeCaps: {
    title: 'CUDA Compute Capabilities Appendix (sm_89)',
    source: 'NVIDIA Developer Documentation',
    url: 'https://docs.nvidia.com/cuda/cuda-programming-guide/05-appendices/compute-capabilities.html',
  },
  adaProviz: {
    title: 'NVIDIA Ada Lovelace Professional GPU Architecture v1.1',
    source: 'NVIDIA Corporation',
    url: 'https://images.nvidia.com/aem-dam/en-zz/Solutions/technologies/NVIDIA-ADA-GPU-PROVIZ-Architecture-Whitepaper_1.1.pdf',
  },
};

export const ARCHITECTURE_PROFILE = {
  id: 'ada-ad102-edu',
  name: 'NVIDIA Ada Lovelace — AD102 (Educational Reference Profile)',
  computeCapability: '8.9 (sm_89)',
  processNode: 'TSMC 4N (NVIDIA Custom Process)',
  transistorsFullDie: '76.3 Billion (confirmed AD102 full die)',
  dieArea: '608.4 mm² (confirmed AD102 full die)',
  fullDieSummary: [
    { label: 'GPCs (Full AD102)', value: '12' },
    { label: 'TPCs (Full AD102)', value: '72 (6 / GPC)' },
    { label: 'SMs (Full AD102)', value: '144 (2 / TPC)' },
    { label: 'FP32 CUDA Cores / SM', value: '128 (4 sub-partitions)' },
    { label: 'Tensor Cores / SM', value: '4 (4th Gen)' },
    { label: 'RT Cores / SM', value: '1 (3rd Gen)' },
    { label: 'L1 / Shared per SM', value: '128 KB unified' },
    { label: 'L2 Cache (Full AD102)', value: '98,304 KB (96 MB)' },
    { label: 'Memory Interface', value: '384-bit (12 × 32-bit GDDR6X)' },
    { label: 'FP64 Cores / SM', value: '2 (1/64 FP32 rate)' },
  ],
  retailNote:
    'This lab depicts the full AD102 reference die (12 GPC / 72 TPC / 144 SM). Retail GeForce RTX 4090 enables 128 SMs (16,384 CUDA cores, 72 MB L2, 24 GB GDDR6X @ 21 Gbps, 1,008 GB/s, 450 W TGP). RTX 6000 Ada enables 142 SMs (18,176 CUDA cores, 96 MB L2). NVLink is absent on consumer AD102 GeForce GPUs.',
  disclaimer:
    'Architectural counts and specs come from official NVIDIA Ada documentation. Physical 3D die floorplan positions, gate schematics, and transistor cross-sections are scientifically grounded educational models—NOT proprietary mask layouts.',
};
