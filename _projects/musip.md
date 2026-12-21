---
layout: page
title: MuSiP
description: Muon-spin spectroscopy (μSR) with sub-millimetre lateral resolution using silicon pixel detectors.
img: assets/img/musip-logo.png
importance: 2
category: work
related_publications: true
---

Muon-spin rotation, relaxation and resonance (μSR) measures local magnetic fields inside materials. Conventional μSR spectrometers record only the decay positron with large scintillation counters, so the signal is averaged over the whole beam spot and samples have to be large.

In MuSiP we track both the incoming muon and the outgoing decay positron with thin silicon pixel detectors (MuPix, developed for Mu3e) and reconstruct the decay vertex of every muon. This gives a lateral resolution below one millimetre, so that several small samples, or different regions of one sample, can be measured at the same time. The data are read out continuously with a triggerless DAQ derived from the Mu3e readout chain.

<div class="row justify-content-sm-center">
    <div class="col-sm-10 mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/musr-setup.png" title="MuSiP setup" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    (a) A quad module with four Si-pixel chips. (b) Four tracking layers of quad modules in the prototype spectrometer. (c) μSR signal of a 6 mm Al disc in a 6.3 mT transverse field, measured with the Si-pixel spectrometer and with the GPS reference instrument.
</div>

My work focuses on the readout and the real-time data processing: the firmware and DAQ that collect the pixel hits, and the online reconstruction of muon and positron tracks. Recent work adds plastic scintillators read out with the MuTRiG ASIC for precise timing.

<div class="row justify-content-sm-center">
    <div class="col-sm-8 mt-3 mt-md-0">
        {% include figure.liquid path="assets/img/electron-beam.png" title="Beam profile" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    Beam profile measured with the four-layer quad telescope.
</div>

The results are published in {% cite mandok2026musr augustin2025frontiers briggl2026timing %}; see the references below.

### Talks

- *Real-time DAQ System for Muon-Spin Spectroscopy*, 25th IEEE Real Time Conference, 2026 ([slides](https://indico.global/event/14708/contributions/146607/attachments/70585/137094/MuSR-RealTime.pdf))
- *Advanced Muon Spectroscopy with Si-Pixel Detectors*, SμS Users Meeting, PSI, 2026 ([slides](https://indico.psi.ch/event/18138/contributions/59708/attachments/32757/65989/Salman-SmuS-Jan2026.pdf))
- *New Frontiers in Muon-Spin Spectroscopy Using Si-Pixel Detectors*, Vienna Conference on Instrumentation, 2025 ([slides](https://indico.cern.ch/event/1386009/contributions/6279097/attachments/3016811/5321273/MuSR-VCI.pdf))
