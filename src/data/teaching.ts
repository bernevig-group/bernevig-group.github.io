// Weekly course packets in public/teaching/, named <code>-weekNN.pdf, with the whole course as <code>-all-weeks.zip.
// Each week lists its two lecture titles and the packet's page count.

export interface Course {
  code: string; // file prefix
  number: string;
  title: string;
  text: string;
  zipMB: number;
  weeks: { lectures: [string, string]; pages: number }[];
}

export const courses: Course[] = [
  {
    code: "phy505",
    number: "Physics 505",
    title: "Quantum Mechanics",
    text:
      "Twenty-six lectures that run from wavefunctions and Hilbert space through angular momentum, the hydrogen atom, perturbation theory, the Berry phase, light-matter coupling and scattering, and end with Bloch's theorem in periodic potentials.",
    zipMB: 9.7,
    weeks: [
      { lectures: ["Wavefunctions, Probability, and Schrödinger Evolution", "One-Dimensional Spectra, Matching, and Bound States"], pages: 61 },
      { lectures: ["Hilbert Space, Operators, and Measurement", "Quantum Dynamics and Pictures of Motion"], pages: 37 },
      { lectures: ["The Harmonic Oscillator and Ladder Algebra", "Oscillator Dynamics, Coherent and Squeezed States"], pages: 70 },
      { lectures: ["Stationary Perturbation Theory", "Variational, Virial, and Scaling Methods"], pages: 60 },
      { lectures: ["Composite Systems, Density Matrices, and Entanglement", "Spin One-Half, Bloch Dynamics, and Qubit Protocols"], pages: 53 },
      { lectures: ["Rotations, Orbital Angular Momentum, and Discrete Symmetries", "Adding Angular Momenta, Identical Particles, and Spin Models"], pages: 73 },
      { lectures: ["Central Potentials and the Hydrogen Atom", "Atomic Structure and Fixed-Nuclei Molecular Applications"], pages: 69 },
      { lectures: ["Time-Dependent Perturbation Theory", "Continuum Transitions and Fermi's Golden Rule"], pages: 74 },
      { lectures: ["Wave Packets, Boosts, and Sudden Changes", "Adiabatic Evolution, Berry Phase, and Born–Oppenheimer Separation"], pages: 63 },
      { lectures: ["Charged Particles, Gauge Invariance, and Magnetic Quantization", "Atom–Light Coupling, Rabi Physics, and Quantized Radiation"], pages: 55 },
      { lectures: ["WKB and Semiclassical Motion", "One-Dimensional Scattering and Resonances"], pages: 45 },
      { lectures: ["Three-Dimensional Scattering and Partial Waves", "Green Functions, Lippmann–Schwinger, and the Born Approximation"], pages: 63 },
      { lectures: ["Translation Symmetry, Bloch Theorem, and Band Curvature", "Optical Lattices, Periodic Scattering, and Course Synthesis"], pages: 47 },
    ],
  },
  {
    code: "phy511",
    number: "Physics 511",
    title: "Statistical Mechanics",
    text:
      "Twenty-six lectures that run from probability and entropy through thermodynamic potentials, the three ensembles, quantum gases, radiation and phonons, interacting gases and polymers, and end with the Ising model, Landau theory and critical scaling.",
    zipMB: 8.5,
    weeks: [
      { lectures: ["Probability, Multiplicity, and Entropy", "Thermodynamic Laws and Elementary Material Models"], pages: 51 },
      { lectures: ["Thermodynamic Potentials, Generalized Work, and Response Relations", "Reversibility, Heat Engines, Refrigeration, and Maximum Work"], pages: 52 },
      { lectures: ["Chemical Potential and Phase Coexistence", "Real Gases and Critical Points"], pages: 56 },
      { lectures: ["The Microcanonical Ensemble and Density of States", "The Canonical Ensemble, Free Energy, and Fluctuations"], pages: 49 },
      { lectures: ["Classical and Molecular Partition Functions", "The Grand Canonical Ensemble and Occupation Sums"], pages: 41 },
      { lectures: ["Chemical Reactions and Molecular Binding", "Mixtures, Defects, and Residual Entropy"], pages: 59 },
      { lectures: ["Kinetic Theory and Molecular Flux", "Local Equilibrium and Transport"], pages: 54 },
      { lectures: ["Identical Particles and Occupation Space", "Ideal Bose Gas and Condensation"], pages: 48 },
      { lectures: ["Degenerate Fermi Gas and the Sommerfeld Expansion", "Applications of the Fermi Gas"], pages: 51 },
      { lectures: ["Photon Gas and Radiation Thermodynamics", "Phonons, Spin Waves, and Collective Modes"], pages: 49 },
      { lectures: ["Configuration Integrals and the Virial Expansion", "Adsorption, Exchange Virial Corrections, and Nonideal Cycles"], pages: 45 },
      { lectures: ["Random Walks and Ideal Polymers", "Excluded Volume and Cooperative Binding"], pages: 39 },
      { lectures: ["Ising, Mean Field, and Landau Theory", "Correlations, Interfaces, and Critical Scaling"], pages: 53 },
    ],
  },
];
