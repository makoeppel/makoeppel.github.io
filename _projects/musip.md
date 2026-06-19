---
layout: page
title: MuSiP
description: Next-generation Muon Spin Spectroscopy (μSR) with sub-millimeter spatial resolution using high-precision silicon pixel tracking.
img: assets/img/musip-logo.png
importance: 2
category: work
---

Muon Spin Rotation/Relaxation/Resonance (**&mu;SR**) is an exceptionally sensitive tool for probing local magnetic fields at an atomic scale inside matter. However, traditional &mu;SR instruments lack fine spatial resolution, projecting a wide beam that averages data over macroscopic sample areas. 

**MuSiP** breaks this barrier by pairing advanced **Silicon Pixel (Si) detectors** with high-throughput real-time digital electronics. By reconstructing individual decay positron tracks, MuSiP achieves unprecedented sub-millimeter lateral resolution, opening up the exploration of micro-structured materials, heterogeneous thin films, and localized variations in quantum matter.

---

### 🧬 System Architecture & Experimental Setup

The MuSiP framework relies on a multi-stage instrument configuration designed to operate seamlessly under high-intensity muon beams (such as those at PSI). The system is broadly divided into three main operational pillars:

1. **The Muon Tracker Subsystem:** Multiple high-granularity silicon pixel layers that pinpoint the exact injection vector and decay vertex of the incoming muons.
2. **Real-Time Edge Electronics:** Hardware pipelines utilizing ultra-low latency FPGA tracking triggers to filter nanosecond decay events out of dense beam background.
3. **The Micro-Focus Sample Environment:** Tailored cryostats and spectrometers designed to position small, heterogeneous quantum samples directly in line with the high-resolution pixel focus.

<div class="row justify-content-sm-center">
    <div class="col-sm-10 mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/musr-setup.png" title="MuSR Setup" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    (a) A photo of a quad hosting four Si-pixel chips. (b) The arrangement of four tracking layers using quads modules in the prototype spectrometer. (c) Comparison of the μSR signal measured by the Si-Pixel spectrometer vs. the GPS reference of a 6 mm diameter Al disc placed between two permanent magnets producing a transverse field of 6.3 mT at the centre.
</div>

---

### ⚡ Real-Time Tracking & Online Data Processing

Operating under high event rates requires extreme data reduction directly at the sensor boundary. Borrowing architecture paradigms from high-energy physics trigger complexes, MuSiP implements on-the-fly geometric track fitting.

<div class="row justify-content-sm-center">
    <div class="col-sm-10 mt-3 mt-md-0">
        {% include figure.liquid path="assets/img/electron-beam.png" title="Beam Mapping" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    Beam profile of the four layer Quad-Telescope in 3D. One chip in layer 3 was not working ;).
</div>

---

### 📚 Talks & Key Publications

The development, hardware verification, and material science capabilities of the MuSiP project have been detailed across several recent publications and international conference proceedings:

#### 🔬 Journal Articles
* **High-resolution timing for vertex-reconstructed muon-spin spectroscopy using plastic scintillators and MuTRiG** *ScienceDirect / NIM A.* [[Link to Article]](https://www.sciencedirect.com/science/article/pii/S0168900226003335)
* **New Frontiers in muon-spin spectroscopy using Si-pixel detectors** *ScienceDirect / NIM A.* [[Link to Article]](https://www.sciencedirect.com/science/article/pii/S0168900225004826)
* **Advanced muon-spin spectroscopy with high lateral resolution using Si-pixel detectors** *Physical Review Research.* [[Link to Article]](https://journals.aps.org/prresearch/pdf/10.1103/f4jb-39yn)

#### 📢 Selected Talks & Presentations
* **Advanced Muon Spectroscopy with Si-Pixel Detectors** Overview of next-generation low-energy muon beam tracking setups and cryostat integration. *Presented at the S&mu;S Users Meeting, PSI.* [[Slides PDF]](https://indico.psi.ch/event/18138/contributions/59708/attachments/32757/65989/Salman-SmuS-Jan2026.pdf)
* **Real-time DAQ System for Muon-Spin Spectroscop** Focus on firmware logic implementations, processing latency constraints, and data stream. [[Slides Slides]](https://indico.global/event/14708/contributions/146607/attachments/70585/137094/MuSR-RealTime.pdf)
* **New Frontiers in Muon-Spin Spectroscopy Using Si-Pixel Detectors** Evaluation of front-end ASIC electronics operating inside high magnetic fields and low-temperature experimental conditions. *Presented at the Vienna Conference on Instrumentation (VCI).* [[Slides PDF]](https://indico.cern.ch/event/1386009/contributions/6279097/attachments/3016811/5321273/MuSR-VCI.pdf)

---

*For inquiries regarding collaboration, hardware testing, or beamtime development schedules, please contact the project coordinators via the main repository handles.*