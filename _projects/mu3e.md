---
layout: page
title: Mu3e
description: Searching for the lepton-flavour-violating decay μ⁺ → e⁺e⁺e⁻ at the Paul Scherrer Institute.
img: assets/img/mu3e.png
importance: 1
category: work
related_publications: true
---

The [Mu3e experiment](https://www.psi.ch/en/mu3e) at the Paul Scherrer Institute searches for the decay $$\mu^+ \rightarrow e^+ e^+ e^-$$. In the Standard Model this decay is suppressed to an unobservable level (branching ratio below $$10^{-54}$$), so any observation would be a clear sign of new physics. Phase I aims for a single-event sensitivity of $$2 \times 10^{-15}$$, using up to $$10^8$$ muons stopped per second, ultra-thin HV-MAPS pixel sensors (MuPix), scintillating fibres and scintillating tiles for timing, and a triggerless readout that streams the full detector data to a GPU filter farm.

<div class="row justify-content-sm-center">
    <div class="col-sm-6 mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/mu3e.png" title="Mu3e" class="img-fluid rounded z-depth-1" %}
    </div>
</div>

### My contributions

- **Data acquisition.** During my PhD at Mainz I developed large parts of the FPGA-based, triggerless data acquisition system, from the front-end boards and switching boards to the filter farm, and ran it in the Mu3e integration runs {% cite 10126097 koeppel2022nufact koeppel2024phd %}.
- **Scintillating fibre detector.** At ETH Zurich I am responsible for the scintillating fibre (SciFi) detector, which provides precise timing for the reconstructed tracks.
- **Detector design.** Contributions to the technical design of the phase I experiment and to the characterisation of the MuPix sensors {% cite arndt2021mu3e augustin2019mupix8 %}.
