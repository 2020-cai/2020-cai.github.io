/**
 * Academic Personal Website Configuration — Dr. Weibing Cai
 * ------------------------------------------------------------
 * 修改本文件即可更新整个网站的个人资料、研究方向、论文、专利、项目、新闻、报告和相册。
 * 数据来源：CV-Cai_Weibing_中文.docx + ORCID (0009-0004-9830-4033) + ResearchGate + Google Scholar
 */

window.SITE_DATA = {
  profile: {
    name: "Weibing Cai",
    siteTitle: "Weibing Cai — The University of Osaka | Computational Rock Mechanics",
    metaDescription:
      "Academic homepage of Dr. Weibing Cai, Specially Appointed Associate Professor (Lecturer) in Rock Mechanics at The University of Osaka. Research in FDEM rock fracturing, THMC multiphysics coupling, FDEM-LBM-IBM fluid-structure interaction, and MPI+GPU high-performance computing.",
    role: "Specially Appointed Associate Professor (Lecturer)",
    affiliation: "Rock Mechanics, The University of Osaka",
    institutionShort: "The University of Osaka",
    location: "Osaka, Japan",
    avatar: "assets/avatar.jpg",
    focusTags: [
      "Computational Rock Mechanics",
      "THMC & Deep Energy",
      "FDEM–LBM–IBM & HPC"
    ],
    email: "u757223i@icho2.osaka-u.ac.jp",
    secondaryEmail: "12031254@mail.sustech.edu.cn",
    links: [
      {
        label: "Google Scholar",
        url: "https://scholar.google.com/citations?user=6ywIHP8AAAAJ&hl=en",
        icon: "scholar"
      },
      {
        label: "ORCID",
        url: "https://orcid.org/0009-0004-9830-4033",
        icon: "orcid"
      },
      {
        label: "ResearchGate",
        url: "https://www.researchgate.net/profile/Weibing-Cai",
        icon: "researchgate"
      },
      {
        label: "GitHub",
        url: "https://github.com/2020-cai",
        icon: "github"
      }
    ],
    authorHighlightNames: ["Weibing Cai", "Wei-Bing Cai", "W. Cai", "蔡卫兵"]
  },

  hero: {
    image: "assets/home-hero.jpg",
    title: "Computational Rock Mechanics & Deep Energy",
    subtitle:
      "Multiphysics continuum–discontinuum modeling for subsurface energy exploitation and rock fracturing"
  },

  about: [
    "I am a <strong>Specially Appointed Associate Professor (Lecturer)</strong> in Rock Mechanics at <a href=\"https://www.osaka-u.ac.jp/en\" target=\"_blank\" rel=\"noopener noreferrer\">The University of Osaka</a>. Prior to this appointment, I conducted postdoctoral research at <a href=\"https://www.ntu.edu.sg/\" target=\"_blank\" rel=\"noopener noreferrer\">Nanyang Technological University (NTU)</a> and <a href=\"https://www.jhu.edu/\" target=\"_blank\" rel=\"noopener noreferrer\">Johns Hopkins University</a> / <a href=\"https://www.morgan.edu/\" target=\"_blank\" rel=\"noopener noreferrer\">Morgan State University</a>, after receiving my Ph.D. from the <a href=\"https://www.sustech.edu.cn/en/\" target=\"_blank\" rel=\"noopener noreferrer\">Southern University of Science and Technology (SUSTech)</a> in 2024.",
    "My research advances computational rock mechanics across <strong>finite–discrete element method (FDEM)</strong> formulations, coupled <strong>thermo–hydro–mechanical–chemical (THMC)</strong> modeling for deep subsurface energy, moment-tensor acoustic emission analysis, <strong>FDEM–LBM–IBM</strong> fluid–structure interaction, and heterogeneous <strong>MPI + GPU</strong> high-performance computing."
  ],

  researchVision:
    "My long-term research vision is to develop scalable, GPGPU-accelerated continuum–discontinuum multiphysics frameworks that bridge grain-scale brittle fracture mechanics with reservoir- and structure-scale engineering response. By advancing fundamental formulations in extrinsic cohesive fracture, unified contact mechanics, coupled THMC transport, and FDEM–LBM–IBM fluid–structure interaction, my work aims to deliver physics-based predictive simulations for enhanced geothermal systems, unconventional subsurface energy, underground engineering safety, and computational biomechanics.",

  researchThemes: [
    {
      id: "theme-1",
      number: "01",
      title: "FDEM Rock Fracturing & Unified Contact Algorithms",
      shortDesc:
        "Node-binding Extrinsic Cohesive Zone Models (ECZM), energy-conserving contact, and 2D/3D unified distance potential field algorithms.",
      detailDesc:
        "We formulate node-binding extrinsic cohesive zone models (ECZM) that eliminate artificial compliance and time-discontinuity issues in FDEM, paired with 2D energy-conserving contact models and 2D/3D unified distance potential field algorithms for robust, physically consistent multibody rock fracturing.",
      methods: ["FDEM", "Extrinsic CZM", "Node Binding Scheme", "2D/3D Contact Mechanics"],
      representativePubIds: ["pub-2026-2", "pub-2026-4", "pub-2025-2", "pub-2025-5", "pub-2024-2", "pub-2023-1"]
    },
    {
      id: "theme-2",
      number: "02",
      title: "Multiphysics (THMC) Coupling & Deep Energy Exploitation",
      shortDesc:
        "Fully coupled thermo–hydro–mechanical–chemical modeling of pore–fracture seepage, thermal cracking, and fault activation in EGS.",
      detailDesc:
        "We integrate continuous–discontinuous pore–fracture seepage and thermal-cracking heat transport into node-binding FDEM to simulate cold-fluid injection, thermal fracturing, and fault reactivation in deep geothermal reservoirs and unconventional shale formations.",
      figure: "assets/egs-thm-coupling.png",
      figureCaption:
        "Coupled thermo–hydro–mechanical (THM) and fracturing interactions in an enhanced geothermal system (EGS) reservoir, linking solid deformation/contact, hydraulic and thermal fracturing, pore–fracture seepage, and heat transfer.",
      methods: ["THMC Coupling", "Pore–Fracture Seepage", "Thermal Cracking", "Fault Activation"],
      representativePubIds: ["pub-2026-1", "pub-2025-3", "pub-2024-1", "pub-2026-ms2"]
    },
    {
      id: "theme-3",
      number: "03",
      title: "Acoustic Emission Simulation & Micro-Fracturing Mechanisms",
      shortDesc:
        "Moment-tensor-based AE modeling in brittle rocks and experimental–numerical analysis of 2D/3D flaw propagation and coalescence.",
      detailDesc:
        "By embedding seismic moment-tensor calculations into FDEM and combining laboratory testing with discrete modeling, we quantify micro-fracture focal mechanisms, acoustic emission energy release, and 3D crack coalescence under hydraulic pressure, shear, and dynamic impact.",
      methods: ["Moment Tensor AE", "3D Flaw Coalescence", "Hydro–Shear Loading", "Micro-Fracturing"],
      representativePubIds: ["pub-2023-2", "pub-2022-1", "pub-2022-2", "pub-2021-1", "pub-2020-2"]
    },
    {
      id: "theme-4",
      number: "04",
      title: "High-Precision Fluid–Structure Interaction (FDEM–LBM–IBM)",
      shortDesc:
        "Coupled FDEM–LBM–IBM frameworks for fracturing fluid–solid systems, wind farm LES/aeroelasticity, and endolaryngeal biomechanics.",
      detailDesc:
        "We develop high-resolution coupled FDEM–LBM–IBM frameworks to resolve moving fluid–solid boundaries involving active solid fracturing, alongside LES wind-farm aerodynamics, synthetic actuator disk turbine analysis, and biomechanical FSI modeling of vocal fold vibration and mobilization.",
      figure: "assets/fdem-lbm-ibm-framework.png",
      figureCaption:
        "Coupled FDEM–LBM–IBM computational framework for fluid–structure interaction involving active solid fracturing, integrating D2Q9 lattice Boltzmann flow, immersed boundary coupling, cohesive fracture mechanics, and potential-based contact.",
      methods: ["FDEM–LBM–IBM", "Fluid–Structure Interaction", "Wind Farm LES", "Biomechanics"],
      representativePubIds: ["pub-2026-5", "pub-2026-ms1", "pub-2025-1", "pub-2025-4", "pub-2025-6"]
    },
    {
      id: "theme-5",
      number: "05",
      title: "High-Performance & Heterogeneous Parallel Computing (MPI + GPU)",
      shortDesc:
        "GPGPU-accelerated and MPI-distributed solvers scaling multiphysics FDEM and THM fracturing simulations to engineering domains.",
      detailDesc:
        "To overcome the computational cost of 3D multiphysics continuum–discontinuum modeling, we architect heterogeneous MPI + GPU parallelization schemes that accelerate contact detection, matrix/fracture solvers, and thermal-hydraulic fracturing simulations for enhanced geothermal systems.",
      methods: ["GPGPU / CUDA", "MPI Parallelization", "Heterogeneous HPC", "Scalable Solvers"],
      representativePubIds: ["pub-2026-ms2", "pub-2025-3", "pub-2025-2"]
    }
  ],

  researchInterests: [
    "Finite–Discrete Element Method (FDEM)",
    "Extrinsic Cohesive Zone Model",
    "THMC Multiphysics Coupling",
    "Deep Geothermal Energy",
    "Acoustic Emission Modeling",
    "FDEM–LBM–IBM FSI",
    "MPI + GPU Computing",
    "Contact Mechanics"
  ],

  appointments: [
    {
      title: "Specially Appointed Associate Professor (Lecturer) in Rock Mechanics — The University of Osaka, Japan",
      year: "11/2026–Present"
    },
    {
      title: "Postdoctoral Research Fellow (Geotechnical Engineering, CEE) — Nanyang Technological University (NTU), Singapore",
      year: "03/2026–11/2026"
    },
    {
      title: "Postdoctoral Research Fellow / Visiting Scholar (Solid Mechanics & Biomechanics) — Johns Hopkins University / Morgan State University, USA",
      year: "07/2024–09/2025"
    }
  ],

  education: [
    {
      title: "Ph.D. in Rock Mechanics & Computational Mechanics — Southern University of Science and Technology (SUSTech), China",
      year: "09/2020–06/2024"
    },
    {
      title: "M.Eng. in Geotechnical Engineering (School of Qilu Transportation) — Shandong University, China",
      year: "09/2017–06/2020"
    },
    {
      title: "B.Eng. in Civil Engineering — Wuhan University of Science and Technology, China",
      year: "09/2013–06/2017"
    }
  ],

  service: [
    { title: "Young Editorial Board Member — GeoStorage", year: "Current" },
    { title: "Session Chair & Organizer — ASME IMECE 2024", year: "2024" },
    {
      title: "Independent Peer Reviewer for 20+ International Journals (IJRMMS, RMRE, TUST, COGE, JRMGE, JOH, EFM, etc.)",
      year: "Ongoing"
    }
  ],

  projects: [
    {
      agency: "U.S. Department of Energy (DOE)",
      title: "Academic Center for Reliability and Resilience of Offshore Wind (ARROW): Addressing Barriers in Today's and Tomorrow's OSW Power Deployment by Enhancing U.S. Workforce and Education",
      role: "Participant",
      period: "2024–2029"
    },
    {
      agency: "NASA",
      title: "Muscular Atrophy Effects of Long Duration Human Exploration Mission on Vocal Fold Adduction for Airway Protection",
      role: "Participant",
      period: "2023–2026"
    },
    {
      agency: "NSFC General Program",
      title: "Dynamic Evolution Mechanism of 3D Curved Fracture Networks in Tight-Cluster Fracturing of Deep Shale",
      role: "Participant",
      period: "2022–2025"
    },
    {
      agency: "NSFC General Program",
      title: "Hydraulic Fracturing Mechanism of Jointed Rock Masses and Geomechanical Response of Pre-existing Faults in Shale Gas Reservoirs",
      role: "Participant",
      period: "2019–2022"
    }
  ],

  patents: [
    {
      status: "Granted",
      region: "China",
      number: "ZL202210839079.1",
      date: "2023-04-11",
      inventors: "Ke Gao, Weibing Cai",
      title: "A continuous–discontinuous coupled two-dimensional solid fracture simulation method"
    },
    {
      status: "Granted",
      region: "China",
      number: "ZL202211109855.9",
      date: "2023-04-21",
      inventors: "Ke Gao, Weibing Cai",
      title: "Acoustic emission simulation and analysis method for rock fracturing based on finite–discrete element coupling"
    },
    {
      status: "Granted",
      region: "China",
      number: "ZL201711404665.9",
      date: "2023-07-28",
      inventors: "Song Yu, Bangxiang Li, Weibing Cai, Weishen Zhu, Yiguo Xue, Chao Wei",
      title: "A lateral biaxial loading test apparatus and method"
    },
    {
      status: "Granted",
      region: "China",
      number: "ZL201711446285.1",
      date: "2023-06-02",
      inventors: "Song Yu, Bangxiang Li, Weibing Cai, Chao Wei, Weishen Zhu, Yiguo Xue, Lei Yang, Yajuan Xie, Zhenxing Dong",
      title: "A variable-frequency hydraulic control loading system and method"
    },
    {
      status: "Substantive Examination",
      region: "China",
      number: "In Review",
      date: "Pending",
      inventors: "Ke Gao, Weibing Cai",
      title: "Method for constructing an energy-conserving two-dimensional numerical simulation contact model"
    },
    {
      status: "Pending",
      region: "USA",
      number: "US Patent Application",
      date: "Pending",
      inventors: "Ke Gao, Weibing Cai",
      title: "Continuous–discontinuous coupling two-dimensional solid fracture simulation method"
    }
  ],

  honors: [],

  researchPageIntro: {
    lead: "My research integrates computational rock mechanics, multiphysics THMC coupling, FDEM–LBM–IBM fluid–structure interaction, and MPI+GPU high-performance computing to tackle challenging fracture and energy engineering problems.",
    featuredImage: "assets/thm-model.png",
    isDiagram: true,
    featuredCaption:
      "Fully coupled Thermo–Hydro–Mechanical (THM) FDEM framework developed during Ph.D. research, integrating cohesive fracturing, unified potential-based contact, matrix pore seepage and solid heat conduction, and fracture seepage with fluid heat conduction and convection."
  },

  publications: [
    {
      id: "pub-2026-2",
      year: 2026,
      type: "Journal",
      firstOrCorr: true,
      title:
        "Extrinsic Cohesive Zone Model (ECZM): Implementation, Verification, and Comparison",
      authors: "Weibing Cai, Mingyang Wu†, Wei Wang, Yong Li",
      venue: "Rock Mechanics and Rock Engineering",
      volumeInfo: "Oct 2026 (JCR Q1, Top)",
      note: "First Author · Top",
      doiUrl: "https://doi.org/10.1007/s00603-026-05933-x",
      pdfUrl: "",
      codeUrl: "",
      abstract:
        "Presents a systematic implementation, verification, and comparison of extrinsic cohesive zone models (ECZM) to overcome artificial compliance and eliminate local stress oscillations during progressive continuum-to-discontinuum rock fracturing.",
      bibtex: `@article{cai2026eczm_verification,
  title   = {Extrinsic Cohesive Zone Model (ECZM): Implementation, Verification, and Comparison},
  author  = {Cai, Weibing and Wu, Mingyang and Wang, Wei and Li, Yong},
  journal = {Rock Mechanics and Rock Engineering},
  year    = {2026},
  doi     = {10.1007/s00603-026-05933-x}
}`
    },
    {
      id: "pub-2026-1",
      year: 2026,
      type: "Journal",
      firstOrCorr: true,
      title:
        "A 2D Fully Coupled, Thermo-hydro-mechanical Modeling for Fault Activation Using the Combined Finite–Discrete Element Method (FDEM)",
      authors: "Weibing Cai, Lei Yang†, Shuai Zhang, Wei Wang, Yong Li",
      venue: "Rock Mechanics and Rock Engineering",
      volumeInfo: "Oct 2026 (JCR Q1, Top)",
      note: "First Author · Top",
      doiUrl: "https://doi.org/10.1007/s00603-026-05369-3",
      pdfUrl: "",
      codeUrl: "",
      abstract:
        "Develops a fully coupled 2D thermo–hydro–mechanical (THM) FDEM framework combining finite-volume matrix/fracture seepage, solid–fluid heat conduction and convection, and solid fracturing/contact to investigate cold-fluid injection and fault activation during geothermal heat extraction.",
      bibtex: `@article{cai2026thm_fault_fdem,
  title   = {A 2D Fully Coupled, Thermo-hydro-mechanical Modeling for Fault Activation Using the Combined Finite--Discrete Element Method (FDEM)},
  author  = {Cai, Weibing and Yang, Lei and Zhang, Shuai and Wang, Wei and Li, Yong},
  journal = {Rock Mechanics and Rock Engineering},
  year    = {2026},
  doi     = {10.1007/s00603-026-05369-3}
}`
    },
    {
      id: "pub-2026-5",
      year: 2026,
      type: "Journal",
      firstOrCorr: true,
      title:
        "Comprehensive Numerical and Experimental Investigations on Endolaryngeal Mobilization",
      authors:
        "Weibing Cai, Azure Wilson, Guofeng He, E. Hary, I. Tkac, S. Misono, Lea Sayce, Zheng Li†",
      venue: "Laryngoscope Investigative Otolaryngology",
      volumeInfo: "2026 (JCR Q2)",
      note: "First Author",
      doiUrl: "https://doi.org/10.1002/lio2.70419",
      pdfUrl: "",
      codeUrl: "",
      abstract:
        "Combines computational biomechanics modeling and experimental investigations to quantify tissue mechanics and endolaryngeal mobilization behavior.",
      bibtex: `@article{cai2026endolaryngeal_mobilization,
  title   = {Comprehensive Numerical and Experimental Investigations on Endolaryngeal Mobilization},
  author  = {Cai, Weibing and Wilson, Azure and He, Guofeng and Hary, E. and Tkac, I. and Misono, S. and Sayce, Lea and Li, Zheng},
  journal = {Laryngoscope Investigative Otolaryngology},
  year    = {2026},
  doi     = {10.1002/lio2.70419}
}`
    },
    {
      id: "pub-2026-4",
      year: 2026,
      type: "Journal",
      firstOrCorr: true,
      title:
        "Node binding scheme based realization of extrinsic cohesive zone model (ECZM) to overcome the time discontinuity problem in 2D finite-discrete element method (FDEM)",
      authors: "Weibing Cai, Ke Gao†, Shugang Ai, Shuai Zhang, Lei Yang",
      venue: "Rock Mechanics Bulletin",
      volumeInfo: "Mar 2026, 100320 (JCR Q1, Top)",
      note: "First Author · Top",
      doiUrl: "https://doi.org/10.1016/j.rockmb.2026.100320",
      pdfUrl: "",
      codeUrl: "",
      abstract:
        "Addresses the time-discontinuity problem in 2D FDEM through a node-binding realization of the extrinsic cohesive zone model, improving numerical smoothness and fracture accuracy.",
      bibtex: `@article{cai2026node_binding_time_discontinuity,
  title   = {Node binding scheme based realization of extrinsic cohesive zone model (ECZM) to overcome the time discontinuity problem in 2D finite-discrete element method (FDEM)},
  author  = {Cai, Weibing and Gao, Ke and Ai, Shugang and Zhang, Shuai and Yang, Lei},
  journal = {Rock Mechanics Bulletin},
  pages   = {100320},
  year    = {2026},
  doi     = {10.1016/j.rockmb.2026.100320}
}`
    },
    {
      id: "pub-2026-6",
      year: 2026,
      type: "Journal",
      firstOrCorr: false,
      title:
        "A damage constitutive model of gas-bearing coal under pre-static loading and cyclic impact",
      authors:
        "Wei Wang, Hanpeng Wang†, Xinyuan Xie, Zicheng Wang, Weibing Cai, Yunhao Wu, Y. Zhou",
      venue: "Tunnelling and Underground Space Technology",
      volumeInfo: "2026, 171, 107421 (JCR Q1, Top)",
      note: "Top",
      doiUrl: "https://www.sciencedirect.com/science/article/pii/S0886779825010594",
      pdfUrl: "",
      codeUrl: "",
      abstract:
        "Formulates a damage constitutive model characterizing the mechanical response and progressive degradation of gas-bearing coal under combined pre-static stress and cyclic dynamic impact.",
      bibtex: `@article{wang2026gas_bearing_coal_tust,
  title   = {A damage constitutive model of gas-bearing coal under pre-static loading and cyclic impact},
  author  = {Wang, Wei and Wang, Hanpeng and Xie, Xinyuan and Wang, Zicheng and Cai, Weibing and Wu, Yunhao and Zhou, Y.},
  journal = {Tunnelling and Underground Space Technology},
  volume  = {171},
  pages   = {107421},
  year    = {2026}
}`
    },
    {
      id: "pub-2026-3",
      year: 2026,
      type: "Journal",
      firstOrCorr: false,
      title:
        "Damage and failure mechanism of pre-statically loaded rock under coupled impact disturbance and strain energy release",
      authors:
        "Wei Wang, Hanpeng Wang, Su Wang, Xinyuan Xie, Zicheng Wang, Jiahui Song, Weibing Cai, Yunhao Wu, Chuangen Zhu",
      venue: "Rock Mechanics Bulletin",
      volumeInfo: "Jun 2026, 100346 (JCR Q1, Top)",
      note: "",
      doiUrl: "https://doi.org/10.1016/j.rockmb.2026.100346",
      pdfUrl: "",
      codeUrl: "",
      abstract:
        "Investigates the damage evolution and dynamic failure mechanisms of pre-statically loaded rock subjected to coupled impact disturbance and strain energy release.",
      bibtex: `@article{wang2026damage_impact_rock,
  title   = {Damage and failure mechanism of pre-statically loaded rock under coupled impact disturbance and strain energy release},
  author  = {Wang, Wei and Wang, Hanpeng and Wang, Su and Xie, Xinyuan and Wang, Zicheng and Song, Jiahui and Cai, Weibing and Wu, Yunhao and Zhu, Chuangen},
  journal = {Rock Mechanics Bulletin},
  pages   = {100346},
  year    = {2026},
  doi     = {10.1016/j.rockmb.2026.100346}
}`
    },
    {
      id: "pub-2026-ms1",
      year: 2026,
      type: "Manuscript",
      firstOrCorr: true,
      title:
        "A coupled FDEM-LBM-IBM framework for simulating fluid-solid interactions involving solid fracturing",
      authors: "Weibing Cai, C. Yuan†, Ke Gao†, Shugang Ai, Shuai Zhang",
      venue: "Manuscript in Preparation (To be submitted)",
      volumeInfo: "2026",
      note: "First Author · Manuscript",
      doiUrl: "",
      pdfUrl: "",
      codeUrl: "",
      abstract:
        "Develops a tightly coupled FDEM–LBM–IBM computational framework capable of capturing two-way fluid–structure interactions simultaneously with dynamic brittle solid fracturing.",
      bibtex: `@misc{cai2026fdem_lbm_ibm,
  title  = {A coupled FDEM-LBM-IBM framework for simulating fluid-solid interactions involving solid fracturing},
  author = {Cai, Weibing and Yuan, C. and Gao, Ke and Ai, Shugang and Zhang, Shuai},
  year   = {2026},
  note   = {To be submitted}
}`
    },
    {
      id: "pub-2026-ms2",
      year: 2026,
      type: "Manuscript",
      firstOrCorr: true,
      title:
        "A GPGPU-accelerated, thermo-hydro-mechanical modeling for thermal fracturing induced by cold fluid injection for enhanced geothermal systems",
      authors: "Weibing Cai, Wei Wang†, Y. Luo, Shuai Zhang, Yong Li",
      venue: "Manuscript in Preparation (To be submitted)",
      volumeInfo: "2026",
      note: "First Author · Manuscript",
      doiUrl: "",
      pdfUrl: "",
      codeUrl: "",
      abstract:
        "Introduces a GPGPU-accelerated thermo–hydro–mechanical FDEM solver for large-scale simulation of thermal fracturing induced by cold fluid injection in enhanced geothermal systems (EGS).",
      bibtex: `@misc{cai2026gpgpu_thm_egs,
  title  = {A GPGPU-accelerated, thermo-hydro-mechanical modeling for thermal fracturing induced by cold fluid injection for enhanced geothermal systems},
  author = {Cai, Weibing and Wang, Wei and Luo, Y. and Zhang, Shuai and Li, Yong},
  year   = {2026},
  note   = {To be submitted}
}`
    },
    {
      id: "pub-2025-1",
      year: 2025,
      type: "Journal",
      firstOrCorr: false,
      title:
        "An airfoil-based synthetic actuator disk model for wind turbine aerodynamic and structural analysis",
      authors:
        "Muhammad Rubayat Bin Shahadat, Mohammad Hossein Doranehgard, Weibing Cai, Charles Meneveau, Benjamin Schafer, Zheng Li†",
      venue: "Renewable Energy",
      volumeInfo: "Dec 2025, 123780 (JCR Q1, Top)",
      note: "Top",
      doiUrl: "https://doi.org/10.1016/j.renene.2025.123780",
      pdfUrl: "",
      codeUrl: "",
      abstract:
        "Introduces an airfoil-specific refined synthetic actuator disk model (ADM) that captures transient aerodynamic blade loads and structural tip deflections on the NREL 5 MW reference turbine with ALM-comparable accuracy and ADM efficiency.",
      bibtex: `@article{shahadat2025synthetic_adm,
  title   = {An airfoil-based synthetic actuator disk model for wind turbine aerodynamic and structural analysis},
  author  = {Shahadat, Muhammad Rubayat Bin and Doranehgard, Mohammad Hossein and Cai, Weibing and Meneveau, Charles and Schafer, Benjamin and Li, Zheng},
  journal = {Renewable Energy},
  pages   = {123780},
  year    = {2025},
  doi     = {10.1016/j.renene.2025.123780}
}`
    },
    {
      id: "pub-2025-2",
      year: 2025,
      type: "Journal",
      firstOrCorr: true,
      title:
        "A 3D contact interaction algorithm using unified distance potential field for the combined finite-discrete element method (FDEM)",
      authors: "Weibing Cai†, Wei Wang†, Shuai Zhang, Yong Li",
      venue: "Engineering Analysis with Boundary Elements",
      volumeInfo: "Oct 2025, 106336 (JCR Q1)",
      note: "First & Corr. Author",
      doiUrl: "https://doi.org/10.1016/j.enganabound.2025.106336",
      pdfUrl: "",
      codeUrl: "",
      abstract:
        "Extends the unified distance potential field contact formulation to 3D FDEM, providing accurate and robust three-dimensional contact interaction modeling for discontinuous geomaterials.",
      bibtex: `@article{cai2025contact_3d_fdem,
  title   = {A 3D contact interaction algorithm using unified distance potential field for the combined finite-discrete element method (FDEM)},
  author  = {Cai, Weibing and Wang, Wei and Zhang, Shuai and Li, Yong},
  journal = {Engineering Analysis with Boundary Elements},
  pages   = {106336},
  year    = {2025},
  doi     = {10.1016/j.enganabound.2025.106336}
}`
    },
    {
      id: "pub-2025-3",
      year: 2025,
      type: "Journal",
      firstOrCorr: true,
      title:
        "A 2D continuous-discontinuous heat transport model considering thermal cracking for the combined finite-discrete element method (FDEM) using node binding scheme",
      authors: "Weibing Cai, Ke Gao†, Shugang Ai, Shuai Zhang, Yu Feng",
      venue: "Engineering Fracture Mechanics",
      volumeInfo: "Sep 2025, 326, 111365 (JCR Q1, Top)",
      note: "First Author · Top",
      doiUrl: "https://doi.org/10.1016/j.engfracmech.2025.111365",
      pdfUrl: "",
      codeUrl: "",
      abstract:
        "Proposes a node-binding continuous–discontinuous heat transport model with finite-strain thermal stress decomposition in FDEM, accelerating heat conduction computation by ~110× without requiring an extra cohesive heat-exchange parameter.",
      bibtex: `@article{cai2025heat_transport_fdem,
  title   = {A 2D continuous-discontinuous heat transport model considering thermal cracking for the combined finite-discrete element method (FDEM) using node binding scheme},
  author  = {Cai, Weibing and Gao, Ke and Ai, Shugang and Zhang, Shuai and Feng, Yu},
  journal = {Engineering Fracture Mechanics},
  volume  = {326},
  pages   = {111365},
  year    = {2025},
  doi     = {10.1016/j.engfracmech.2025.111365}
}`
    },
    {
      id: "pub-2025-4",
      year: 2025,
      type: "Journal",
      firstOrCorr: false,
      title:
        "Fluid–structure interaction simulations to investigate the asymmetrical pattern and energy transfer during vocal fold vibrations",
      authors:
        "Guofeng He, Qilin Liu, Weibing Cai, Azure Wilson, Mohammad Hossein Doranehgard, Lea Sayce, Haoxiang Luo, Zheng Li†",
      venue: "Physics of Fluids",
      volumeInfo: "Sep 2025, 37(9), 091921 (JCR Q1)",
      note: "",
      doiUrl: "https://doi.org/10.1063/5.0282547",
      pdfUrl: "",
      codeUrl: "",
      abstract:
        "Uses coupled fluid–structure interaction simulations to analyze asymmetric stiffness and unilateral vocal fold paralysis, identifying frequency lock-in, quasi-periodic-to-chaotic transitions, and fluid-to-structure energy transfer efficiency.",
      bibtex: `@article{he2025vocal_fold_fsi,
  title   = {Fluid--structure interaction simulations to investigate the asymmetrical pattern and energy transfer during vocal fold vibrations},
  author  = {He, Guofeng and Liu, Qilin and Cai, Weibing and Wilson, Azure and Doranehgard, Mohammad Hossein and Sayce, Lea and Luo, Haoxiang and Li, Zheng},
  journal = {Physics of Fluids},
  volume  = {37},
  number  = {9},
  pages   = {091921},
  year    = {2025},
  doi     = {10.1063/5.0282547}
}`
    },
    {
      id: "pub-2025-5",
      year: 2025,
      type: "Journal",
      firstOrCorr: true,
      title:
        "A 2D Unified Distance Potential Field-Based Contact Interaction Algorithm for Combined Finite-Discrete Element Method (FDEM)",
      authors: "Weibing Cai, Ke Gao†, Shu-Gang Ai, Yan Qiao",
      venue: "Rock Mechanics and Rock Engineering",
      volumeInfo: "Jun 2025, 6869–6892 (JCR Q1, Top)",
      note: "First Author · Top",
      doiUrl: "https://doi.org/10.1007/s00603-025-04395-x",
      pdfUrl: "",
      codeUrl: "",
      abstract:
        "Formulates a unified distance potential field contact interaction algorithm for 2D FDEM that removes element-type restrictions and improves contact force consistency.",
      bibtex: `@article{cai2025contact_2d_fdem,
  title   = {A 2D Unified Distance Potential Field-Based Contact Interaction Algorithm for Combined Finite-Discrete Element Method (FDEM)},
  author  = {Cai, Weibing and Gao, Ke and Ai, Shu-Gang and Qiao, Yan},
  journal = {Rock Mechanics and Rock Engineering},
  pages   = {6869--6892},
  year    = {2025},
  doi     = {10.1007/s00603-025-04395-x}
}`
    },
    {
      id: "pub-2025-6",
      year: 2025,
      type: "Journal",
      firstOrCorr: false,
      title:
        "Large eddy simulation of wind farm performance in horizontally and vertically staggered layouts",
      authors:
        "Muhammad Rubayat Bin Shahadat, Mohammad Hossein Doranehgard, Weibing Cai, Zheng Li†",
      venue: "Energy",
      volumeInfo: "May 2025, 135569 (JCR Q1, Top)",
      note: "Top",
      doiUrl: "https://doi.org/10.1016/j.energy.2025.135569",
      pdfUrl: "",
      codeUrl: "",
      abstract:
        "Performs large eddy simulations to quantify wake interactions and overall power performance of horizontally and vertically staggered wind farm layouts.",
      bibtex: `@article{shahadat2025wind_farm_les,
  title   = {Large eddy simulation of wind farm performance in horizontally and vertically staggered layouts},
  author  = {Shahadat, Muhammad Rubayat Bin and Doranehgard, Mohammad Hossein and Cai, Weibing and Li, Zheng},
  journal = {Energy},
  pages   = {135569},
  year    = {2025},
  doi     = {10.1016/j.energy.2025.135569}
}`
    },
    {
      id: "pub-2024-1",
      year: 2024,
      type: "Journal",
      firstOrCorr: true,
      title:
        "A 2D continuous-discontinuous unified pore-fracture seepage model for hydro-mechanical coupling in the combined finite-discrete element method (FDEM) using node binding scheme",
      authors: "Weibing Cai, Ke Gao†, Yan Qiao, Shu-Gang Ai, Yu Feng",
      venue: "Computers and Geotechnics",
      volumeInfo: "Sep 2024, 106517 (JCR Q1, Top)",
      note: "First Author · Top",
      doiUrl: "https://doi.org/10.1016/j.compgeo.2024.106517",
      pdfUrl: "",
      codeUrl: "",
      abstract:
        "Establishes a unified pore–fracture seepage model for 2D hydro-mechanical FDEM coupling using the node-binding scheme to simulate coupled fluid flow and hydraulic fracturing.",
      bibtex: `@article{cai2024hm_seepage_fdem,
  title   = {A 2D continuous-discontinuous unified pore-fracture seepage model for hydro-mechanical coupling in the combined finite-discrete element method (FDEM) using node binding scheme},
  author  = {Cai, Weibing and Gao, Ke and Qiao, Yan and Ai, Shu-Gang and Feng, Yu},
  journal = {Computers and Geotechnics},
  pages   = {106517},
  year    = {2024},
  doi     = {10.1016/j.compgeo.2024.106517}
}`
    },
    {
      id: "pub-2024-2",
      year: 2024,
      type: "Journal",
      firstOrCorr: true,
      title:
        "A 2D energy-conserving contact model for the combined finite-discrete element method (FDEM)",
      authors: "Weibing Cai, Ke Gao†, Shugang Ai, Sheng Zhi",
      venue: "Computers and Geotechnics",
      volumeInfo: "Feb 2024, 105972 (JCR Q1, Top)",
      note: "First Author · Top",
      doiUrl: "https://doi.org/10.1016/j.compgeo.2023.105972",
      pdfUrl: "",
      codeUrl: "",
      abstract:
        "Introduces an energy-conserving 2D contact formulation for FDEM that eliminates spurious contact energy generation/dissipation during multibody interactions.",
      bibtex: `@article{cai2024energy_conserving_contact,
  title   = {A 2D energy-conserving contact model for the combined finite-discrete element method (FDEM)},
  author  = {Cai, Weibing and Gao, Ke and Ai, Shugang and Zhi, Sheng},
  journal = {Computers and Geotechnics},
  pages   = {105972},
  year    = {2024},
  doi     = {10.1016/j.compgeo.2023.105972}
}`
    },
    {
      id: "pub-2023-conf",
      year: 2023,
      type: "Conference",
      firstOrCorr: false,
      title:
        "A Continuum-Oriented Finite-Discrete Element Method (cFDEM) for Rock Fracturing Simulation",
      authors: "Ke Gao, Weibing Cai, Shugang Ai",
      venue: "15th ISRM Congress",
      volumeInfo: "Oct 2023, ISRM-15CONGRESS-2023-271",
      note: "Conference",
      doiUrl:
        "https://onepetro.org/isrmcongress/proceedings/CONGRESS23/CONGRESS23/ISRM-15CONGRESS-2023-271/540037",
      pdfUrl: "",
      codeUrl: "",
      abstract:
        "Presents the continuum-oriented finite–discrete element method (cFDEM) framework for simulating brittle rock fracturing processes.",
      bibtex: `@inproceedings{gao2023cfdem_isrm,
  title     = {A Continuum-Oriented Finite-Discrete Element Method (cFDEM) for Rock Fracturing Simulation},
  author    = {Gao, Ke and Cai, Weibing and Ai, Shugang},
  booktitle = {15th ISRM Congress},
  year      = {2023},
  pages     = {ISRM-15CONGRESS-2023-271}
}`
    },
    {
      id: "pub-2023-1",
      year: 2023,
      type: "Journal",
      firstOrCorr: true,
      title:
        "Implementation of extrinsic cohesive zone model (ECZM) in 2D finite-discrete element method (FDEM) using node binding scheme",
      authors: "Weibing Cai, Ke Gao†, Shugang Ai, Min Wang, Y.T. Feng",
      venue: "Computers and Geotechnics",
      volumeInfo: "Jul 2023, 105470 (JCR Q1, Top)",
      note: "First Author · Top",
      doiUrl: "https://doi.org/10.1016/j.compgeo.2023.105470",
      pdfUrl: "",
      codeUrl: "",
      abstract:
        "Introduces the node-binding scheme to implement an extrinsic cohesive zone model (ECZM) in 2D FDEM without complex topological remeshing, resolving artificial compliance inherent to intrinsic cohesive elements.",
      bibtex: `@article{cai2023eczm_node_binding,
  title   = {Implementation of extrinsic cohesive zone model (ECZM) in 2D finite-discrete element method (FDEM) using node binding scheme},
  author  = {Cai, Weibing and Gao, Ke and Ai, Shugang and Wang, Min and Feng, Y. T.},
  journal = {Computers and Geotechnics},
  pages   = {105470},
  year    = {2023},
  doi     = {10.1016/j.compgeo.2023.105470}
}`
    },
    {
      id: "pub-2023-2",
      year: 2023,
      type: "Journal",
      firstOrCorr: true,
      title:
        "Moment Tensor-Based Approach for Acoustic Emission Simulation in Brittle Rocks Using Combined Finite-Discrete Element Method (FDEM)",
      authors: "Weibing Cai, Ke Gao†, Shan Wu, Wei Long",
      venue: "Rock Mechanics and Rock Engineering",
      volumeInfo: "Jun 2023, 3903–3925 (JCR Q1, Top)",
      note: "First Author · Top",
      doiUrl: "https://doi.org/10.1007/s00603-023-03261-y",
      pdfUrl: "",
      codeUrl: "",
      abstract:
        "Develops a seismic moment-tensor framework within FDEM to quantify acoustic emission magnitudes, focal mechanisms, and fracture modes in brittle rocks.",
      bibtex: `@article{cai2023moment_tensor_ae,
  title   = {Moment Tensor-Based Approach for Acoustic Emission Simulation in Brittle Rocks Using Combined Finite-Discrete Element Method (FDEM)},
  author  = {Cai, Weibing and Gao, Ke and Wu, Shan and Long, Wei},
  journal = {Rock Mechanics and Rock Engineering},
  pages   = {3903--3925},
  year    = {2023},
  doi     = {10.1007/s00603-023-03261-y}
}`
    },
    {
      id: "pub-2022-1",
      year: 2022,
      type: "Journal",
      firstOrCorr: true,
      title:
        "Crack propagation mechanism of rock-like specimens containing non-parallel flaws subjected to internal hydraulic pressure and shear loading",
      authors: "Weibing Cai, Yong Li†, Kai Wang",
      venue: "Theoretical and Applied Fracture Mechanics",
      volumeInfo: "Jun 2022, 103350 (JCR Q1, Top)",
      note: "First Author · Top",
      doiUrl: "https://doi.org/10.1016/j.tafmec.2022.103350",
      pdfUrl: "",
      codeUrl: "",
      abstract:
        "Examines crack initiation, propagation, and coalescence mechanisms in rock-like specimens with non-parallel flaws under combined internal hydraulic pressure and shear loading.",
      bibtex: `@article{cai2022non_parallel_flaws,
  title   = {Crack propagation mechanism of rock-like specimens containing non-parallel flaws subjected to internal hydraulic pressure and shear loading},
  author  = {Cai, Weibing and Li, Yong and Wang, Kai},
  journal = {Theoretical and Applied Fracture Mechanics},
  pages   = {103350},
  year    = {2022},
  doi     = {10.1016/j.tafmec.2022.103350}
}`
    },
    {
      id: "pub-2022-2",
      year: 2022,
      type: "Journal",
      firstOrCorr: true,
      title:
        "Crack propagation mechanism in rock-like specimens containing intermittent flaws under shear loading",
      authors: "Weibing Cai, Yong Li†, Ke Gao†, Kai Wang",
      venue: "Theoretical and Applied Fracture Mechanics",
      volumeInfo: "Feb 2022, 103187 (JCR Q1, Top)",
      note: "First Author · Top",
      doiUrl: "https://doi.org/10.1016/j.tafmec.2021.103187",
      pdfUrl: "",
      codeUrl: "",
      abstract:
        "Investigates failure patterns and crack coalescence pathways in rock-like specimens containing intermittent flaws under direct shear loading.",
      bibtex: `@article{cai2022intermittent_flaws_shear,
  title   = {Crack propagation mechanism in rock-like specimens containing intermittent flaws under shear loading},
  author  = {Cai, Weibing and Li, Yong and Gao, Ke and Wang, Kai},
  journal = {Theoretical and Applied Fracture Mechanics},
  pages   = {103187},
  year    = {2022},
  doi     = {10.1016/j.tafmec.2021.103187}
}`
    },
    {
      id: "pub-2022-3",
      year: 2022,
      type: "Journal",
      firstOrCorr: false,
      title:
        "Experimental and numerical investigations on crack propagation characteristics of rock-like specimens with preexisting flaws subjected to combined actions of internal hydraulic pressure and shear force",
      authors:
        "Weiqiu Kong, Yong Li, Lichao Nie, Zhenxing Dong, Weibing Cai, Zhiheng Wang, Kai Wang",
      venue: "Archive of Applied Mechanics",
      volumeInfo: "Jan 2022",
      note: "",
      doiUrl: "https://doi.org/10.1007/s00419-021-02052-7",
      pdfUrl: "",
      codeUrl: "",
      abstract:
        "Combines laboratory testing and numerical simulations to characterize crack propagation under simultaneous internal water pressure and shear loading.",
      bibtex: `@article{kong2022hydraulic_shear_flaws,
  title   = {Experimental and numerical investigations on crack propagation characteristics of rock-like specimens with preexisting flaws subjected to combined actions of internal hydraulic pressure and shear force},
  author  = {Kong, Weiqiu and Li, Yong and Nie, Lichao and Dong, Zhenxing and Cai, Weibing and Wang, Zhiheng and Wang, Kai},
  journal = {Archive of Applied Mechanics},
  year    = {2022},
  doi     = {10.1007/s00419-021-02052-7}
}`
    },
    {
      id: "pub-2021-1",
      year: 2021,
      type: "Journal",
      firstOrCorr: true,
      title:
        "Crack propagation process and acoustic emission characteristics of rock-like specimens with double parallel flaws under uniaxial compression",
      authors:
        "Zhiheng Wang, Yong Li†, Weibing Cai†, Weishen Zhu, Weiqiu Kong, Feng Dai, Chen Wang, Kai Wang",
      venue: "Theoretical and Applied Fracture Mechanics",
      volumeInfo: "Aug 2021, 102983 (JCR Q1, Top)",
      note: "Corr. Author · Top",
      doiUrl: "https://doi.org/10.1016/j.tafmec.2021.102983",
      pdfUrl: "",
      codeUrl: "",
      abstract:
        "Analyzes progressive crack propagation and associated acoustic emission signatures in rock-like specimens containing double parallel flaws under uniaxial compression.",
      bibtex: `@article{wang2021double_parallel_flaws,
  title   = {Crack propagation process and acoustic emission characteristics of rock-like specimens with double parallel flaws under uniaxial compression},
  author  = {Wang, Zhiheng and Li, Yong and Cai, Weibing and Zhu, Weishen and Kong, Weiqiu and Dai, Feng and Wang, Chen and Wang, Kai},
  journal = {Theoretical and Applied Fracture Mechanics},
  pages   = {102983},
  year    = {2021},
  doi     = {10.1016/j.tafmec.2021.102983}
}`
    },
    {
      id: "pub-2020-1",
      year: 2020,
      type: "Journal",
      firstOrCorr: false,
      title:
        "The crack coalescence mode and physical field evolutionary characteristics of a brittle material containing two 3-D parallel embedded flaws",
      authors:
        "Bang-Xiang Li, Song Yu†, Wei-Shen Zhu, Lei Yang, Wei-Bing Cai, Yi-Guo Xue, Yong Li",
      venue: "Theoretical and Applied Fracture Mechanics",
      volumeInfo: "Dec 2020, 102836 (JCR Q1, Top)",
      note: "Top",
      doiUrl: "https://doi.org/10.1016/j.tafmec.2020.102836",
      pdfUrl: "",
      codeUrl: "",
      abstract:
        "Investigates 3D crack coalescence modes and stress/displacement field evolution around two parallel embedded 3D flaws in brittle solids.",
      bibtex: `@article{li2020coalescence_3d_flaws,
  title   = {The crack coalescence mode and physical field evolutionary characteristics of a brittle material containing two 3-D parallel embedded flaws},
  author  = {Li, Bang-Xiang and Yu, Song and Zhu, Wei-Shen and Yang, Lei and Cai, Wei-Bing and Xue, Yi-Guo and Li, Yong},
  journal = {Theoretical and Applied Fracture Mechanics},
  pages   = {102836},
  year    = {2020},
  doi     = {10.1016/j.tafmec.2020.102836}
}`
    },
    {
      id: "pub-2020-2",
      year: 2020,
      type: "Journal",
      firstOrCorr: false,
      title:
        "The Microscopic Mechanism of Crack Evolution in Brittle Material Containing 3-D Embedded Flaw",
      authors:
        "Bangxiang Li, Song Yu†, Weishen Zhu, Weibing Cai, Lei Yang, Yiguo Xue, Yong Li†",
      venue: "Rock Mechanics and Rock Engineering",
      volumeInfo: "Nov 2020, 5239–5255 (JCR Q1, Top)",
      note: "Top",
      doiUrl: "https://doi.org/10.1007/s00603-020-02214-z",
      pdfUrl: "",
      codeUrl: "",
      abstract:
        "Explores the microscopic mechanisms governing 3D crack initiation and growth from internal embedded flaws in brittle rock-like materials.",
      bibtex: `@article{li2020microscopic_3d_flaw,
  title   = {The Microscopic Mechanism of Crack Evolution in Brittle Material Containing 3-D Embedded Flaw},
  author  = {Li, Bangxiang and Yu, Song and Zhu, Weishen and Cai, Weibing and Yang, Lei and Xue, Yiguo and Li, Yong},
  journal = {Rock Mechanics and Rock Engineering},
  pages   = {5239--5255},
  year    = {2020},
  doi     = {10.1007/s00603-020-02214-z}
}`
    },
    {
      id: "pub-2020-3",
      year: 2020,
      type: "Journal",
      firstOrCorr: true,
      title:
        "Stability monitoring of surrounding rock mass on a forked tunnel using both strain gauges and FBG sensors",
      authors: "Yong Li, Hanpeng Wang†, Weibing Cai†, Shucai Li, Qiangyong Zhang",
      venue: "Measurement",
      volumeInfo: "Mar 2020, 107449 (JCR Q1)",
      note: "Corr. Author",
      doiUrl: "https://doi.org/10.1016/j.measurement.2019.107449",
      pdfUrl: "",
      codeUrl: "",
      abstract:
        "Combines electrical strain gauges and fiber Bragg grating (FBG) sensors in geomechanical model testing to monitor surrounding rock stability of a forked tunnel.",
      bibtex: `@article{li2020forked_tunnel_fbg,
  title   = {Stability monitoring of surrounding rock mass on a forked tunnel using both strain gauges and FBG sensors},
  author  = {Li, Yong and Wang, Hanpeng and Cai, Weibing and Li, Shucai and Zhang, Qiangyong},
  journal = {Measurement},
  pages   = {107449},
  year    = {2020},
  doi     = {10.1016/j.measurement.2019.107449}
}`
    },
    {
      id: "pub-2020-ei",
      year: 2020,
      type: "Journal",
      firstOrCorr: false,
      title:
        "Experimental and PFC Analysis on Crack Propagation and Evolution Mechanisms under Hydro-Mechanical Coupling (in Chinese)",
      authors: "Yong Li, Weibing Cai, Weishen Zhu, et al.",
      venue: "Advanced Engineering Sciences (工程科学与技术)",
      volumeInfo: "2020 (EI)",
      note: "EI",
      doiUrl: "https://journal.scu.edu.cn/info/1099/6470.htm",
      pdfUrl: "",
      codeUrl: "",
      abstract:
        "Experimental and particle flow code (PFC) numerical investigation of crack propagation and evolution mechanisms under hydro-mechanical coupling.",
      bibtex: `@article{li2020hydro_pfc_cn,
  title   = {Experimental and PFC Analysis on Crack Propagation and Evolution Mechanisms under Hydro-Mechanical Coupling},
  author  = {Li, Yong and Cai, Weibing and Zhu, Weishen},
  journal = {Advanced Engineering Sciences},
  year    = {2020}
}`
    },
    {
      id: "pub-2019-1",
      year: 2019,
      type: "Journal",
      firstOrCorr: false,
      title:
        "Experimental and DEM Analysis on Secondary Crack Types of Rock-Like Material Containing Multiple Flaws Under Uniaxial Compression",
      authors:
        "Yong Li, Weibing Cai, Xiaojing Li, Weishen Zhu, Qiangyong Zhang, Shugang Wang",
      venue: "Applied Sciences",
      volumeInfo: "Apr 2019, 9(9), 1749",
      note: "",
      doiUrl: "https://doi.org/10.3390/app9091749",
      pdfUrl: "",
      codeUrl: "",
      abstract:
        "Combines uniaxial compression experiments and discrete element modeling (DEM) to classify secondary crack types and coalescence mechanisms in multi-flawed rock-like materials.",
      bibtex: `@article{li2019secondary_cracks_dem,
  title   = {Experimental and DEM Analysis on Secondary Crack Types of Rock-Like Material Containing Multiple Flaws Under Uniaxial Compression},
  author  = {Li, Yong and Cai, Weibing and Li, Xiaojing and Zhu, Weishen and Zhang, Qiangyong and Wang, Shugang},
  journal = {Applied Sciences},
  volume  = {9},
  number  = {9},
  pages   = {1749},
  year    = {2019},
  doi     = {10.3390/app9091749}
}`
    },
    {
      id: "pub-2019-ei",
      year: 2019,
      type: "Journal",
      firstOrCorr: false,
      title:
        "PFC Analysis on Evolution Mechanisms of Parallel Double Flaws under Uniaxial Compression (in Chinese)",
      authors: "Yong Li, Weibing Cai, Weishen Zhu, et al.",
      venue: "Journal of Central South University (Science and Technology)",
      volumeInfo: "2019 (EI)",
      note: "EI",
      doiUrl: "https://d.wanfangdata.com.cn/periodical/zngydxxb201912013",
      pdfUrl: "",
      codeUrl: "",
      abstract:
        "Particle flow code (PFC) numerical study on crack initiation and evolution mechanisms of rock-like specimens with parallel double flaws under uniaxial compression.",
      bibtex: `@article{li2019parallel_double_flaws_csu,
  title   = {PFC Analysis on Evolution Mechanisms of Parallel Double Flaws under Uniaxial Compression},
  author  = {Li, Yong and Cai, Weibing and Zhu, Weishen},
  journal = {Journal of Central South University (Science and Technology)},
  year    = {2019}
}`
    }
  ],

  news: [
    {
      date: "2026-11",
      category: "Milestone",
      text: "Joined <strong>The University of Osaka</strong>, Japan as a <strong>Specially Appointed Associate Professor (Lecturer) in Rock Mechanics</strong>."
    },
    {
      date: "2026-10",
      category: "Paper",
      text: "Published two first-author papers in <strong>Rock Mechanics and Rock Engineering</strong> (2D fully coupled THM fault activation in FDEM, and ECZM implementation & verification) and a first-author paper in <strong>Laryngoscope Investigative Otolaryngology</strong>."
    },
    {
      date: "2026-03",
      category: "Milestone",
      text: "Joined <strong>Nanyang Technological University (NTU)</strong>, Singapore as a Postdoctoral Research Fellow, and published a first-author paper in <strong>Rock Mechanics Bulletin</strong>."
    },
    {
      date: "2025-10",
      category: "Paper",
      text: "First & corresponding-author paper on a <strong>3D unified distance potential field contact algorithm for FDEM</strong> published in <strong>Engineering Analysis with Boundary Elements</strong>."
    },
    {
      date: "2025-09",
      category: "Paper",
      text: "Published our 2D continuous–discontinuous thermal-cracking heat transport FDEM model in <strong>Engineering Fracture Mechanics</strong>, and FSI vocal fold study in <strong>Physics of Fluids</strong>."
    },
    {
      date: "2024-11",
      category: "Service",
      text: "Served as <strong>Session Chair and Organizer</strong> at the ASME International Mechanical Engineering Congress & Exposition (<strong>IMECE 2024</strong>)."
    },
    {
      date: "2024-07",
      category: "Milestone",
      text: "Started postdoctoral research at <strong>Johns Hopkins University / Morgan State University</strong> (Solid Mechanics & Biomechanics), participating in U.S. DOE and NASA research programs."
    },
    {
      date: "2024-06",
      category: "Milestone",
      text: "Earned Ph.D. in Rock Mechanics and Computational Mechanics from <strong>Southern University of Science and Technology (SUSTech)</strong>."
    }
  ],

  gallery: [
    {
      src: "assets/egs-thm-coupling.png",
      category: "Diagram",
      isDiagram: true,
      title: "Enhanced Geothermal System (EGS) & THM–Fracture Coupling",
      date: "2024–2026",
      caption:
        "Schematic of an enhanced geothermal system (EGS) reservoir and the coupled mechanical, thermal, hydraulic, and fracture fields governing solid deformation, hydraulic/thermal fracturing, pore–fracture seepage, and heat transfer."
    },
    {
      src: "assets/fdem-lbm-ibm-framework.png",
      category: "Diagram",
      isDiagram: true,
      title: "Coupled FDEM–LBM–IBM Framework for Fracturing FSI",
      date: "2025–2026",
      caption:
        "Schematic of the coupled FDEM–LBM–IBM fluid–structure interaction framework, integrating D2Q9 lattice Boltzmann fluid flow, immersed boundary (IBM) Eulerian–Lagrangian coupling, cohesive zone fracturing, and potential-based contact mechanics."
    },
    {
      src: "assets/sim-tm-thermal-shock-disc.gif",
      category: "Thermo-Mechanical",
      isDiagram: true,
      title: "TM Simulation: Thermal Shock Radial Cracking",
      date: "Simulation",
      caption:
        "Thermo–mechanical FDEM simulation of radial thermal cracking in a high-temperature circular rock disc subjected to boundary quenching (temperature 68.2–236 °C)."
    },
    {
      src: "assets/sim-tm-borehole-heating.gif",
      category: "Thermo-Mechanical",
      isDiagram: true,
      title: "TM Simulation: Borehole Heating Thermal Fracturing",
      date: "Simulation",
      caption:
        "Thermo–mechanical FDEM simulation of thermally induced radial crack initiation and propagation in a thick-walled hollow rock cylinder under internal borehole heating (temperature 20–145 °C)."
    },
    {
      src: "assets/sim-tm-1d-conduction.gif",
      category: "Thermo-Mechanical",
      isDiagram: true,
      title: "TM Benchmark: 1D Solid Heat Conduction",
      date: "Benchmark",
      caption:
        "One-dimensional transient solid heat conduction verification benchmark in the node-binding FDEM thermal solver (solid temperature 0–100 °C)."
    },
    {
      src: "assets/sim-hm-multicluster-fracturing.gif",
      category: "Hydraulic-Mechanical",
      isDiagram: true,
      title: "HM Simulation: Multi-Cluster Hydraulic Fracturing",
      date: "Simulation",
      caption:
        "Hydro–mechanical FDEM simulation of four-cluster hydraulic fracturing capturing fluid pressure evolution (0–22 MPa) and outward fracture deflection driven by inter-fracture stress shadowing."
    },
    {
      src: "assets/sim-hm-parallel-fractures.gif",
      category: "Hydraulic-Mechanical",
      isDiagram: true,
      title: "HM Simulation: Parallel Twin Hydraulic Fractures",
      date: "Simulation",
      caption:
        "Coupled pore–fracture seepage simulation of two parallel hydraulic fractures propagating simultaneously and diverging due to mechanical stress interaction (fluid pressure 0–1.2 MPa)."
    },
    {
      src: "assets/sim-hm-opposite-fractures.gif",
      category: "Hydraulic-Mechanical",
      isDiagram: true,
      title: "HM Simulation: Staggered Opposing Hydraulic Fractures",
      date: "Simulation",
      caption:
        "Hydro–mechanical FDEM modeling of two offset opposing hydraulic fractures advancing toward each other with curved tip interaction and matrix leak-off (fluid pressure 0–0.94 MPa)."
    },
    {
      src: "assets/sim-hm-single-fracture.gif",
      category: "Hydraulic-Mechanical",
      isDiagram: true,
      title: "HM Simulation: Single Hydraulic Fracture Initiation",
      date: "Simulation",
      caption:
        "Coupled hydro–mechanical simulation of single hydraulic fracture initiation, pressurized opening, and propagation from a central injection flaw (fluid pressure 0–43 MPa)."
    },
    {
      src: "assets/sim-th-fracture-network-egs.gif",
      category: "Thermo-Hydraulic",
      isDiagram: true,
      title: "TH Simulation: Multi-Branch Fracture Network Heat Extraction",
      date: "Simulation",
      caption:
        "Thermo–hydraulic simulation of cold-fluid circulation and thermal drawdown across a multi-branch fracture network in a hot geothermal rock reservoir (solid temperature 20–200 °C)."
    },
    {
      src: "assets/sim-th-single-fracture-cooling.gif",
      category: "Thermo-Hydraulic",
      isDiagram: true,
      title: "TH Simulation: Cold-Fluid Cooling Around a Fracture",
      date: "Simulation",
      caption:
        "Coupled fracture-fluid convection and rock-matrix heat conduction illustrating progressive cooling around a single fluid-conducting fracture (solid temperature 63.2–82.5 °C)."
    },
    {
      src: "assets/sim-th-1d-convection.gif",
      category: "Thermo-Hydraulic",
      isDiagram: true,
      title: "TH Benchmark: 1D Fracture Fluid Heat Convection",
      date: "Benchmark",
      caption:
        "One-dimensional fracture heat advection–conduction benchmark verifying convective fluid thermal transport along a discrete fracture (fluid temperature 0–100 °C)."
    },
    {
      src: "assets/thm-model.png",
      category: "Diagram",
      isDiagram: true,
      title: "Fully Coupled THM–FDEM Framework (Ph.D. Research)",
      date: "2024–2026",
      caption:
        "Schematic of the continuous–discontinuous Thermo–Hydro–Mechanical (THM) model in FDEM, coupling cohesive fracturing, potential-based contact, matrix pore seepage/heat conduction, and fracture seepage/heat convection."
    },
    {
      src: "assets/thm-coupling-overview.png",
      category: "Diagram",
      isDiagram: true,
      title: "Coupled TM, HM & TH Formulations and Benchmarks",
      date: "2024–2026",
      caption:
        "Governing equations and benchmark simulations for Thermo-mechanical (TM), Hydraulic-mechanical (HM), and Thermo-hydraulic (TH) coupling with pore–fracture seepage, heat conduction, and fluid convection."
    }
  ]
};
