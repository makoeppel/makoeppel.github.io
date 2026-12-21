---
layout: page
title: qlearn
description: Quantization-aware scikit-learn models with bit-exact C, HLS and VHDL export and a hardware-aware AutoML search.
img: assets/img/qlearn-logo.svg
importance: 3
category: work
---

[qlearn](https://github.com/makoeppel/qlearn) brings classical machine learning to FPGAs and other edge devices. It takes a fitted scikit-learn model or `Pipeline`, lowers it to a small integer representation, quantizes it (optionally with quantization-aware fine-tuning) and generates **bit-exact** C99, Vitis/Vivado HLS C++ or plain VHDL. The integer emulator in Python is the reference, so the score you measure in Python is the score of the firmware.

Boosted decision trees and forests come from [conifer](https://github.com/thesps/conifer), neural networks from [HGQ2](https://github.com/calad0i/HGQ2) (via hls4ml) and [QKerasV3](/projects/qkerasv3/). On top of these, qlearn offers:

- `search`: an AutoML search over all model families, returning a Pareto front of score versus FPGA resources (LUTs, latency).
- `autoquantize`: a search over the per-layer bit widths and layer sizes of your own Keras network in QKerasV3 or HGQ2, the job AutoQKeras did for QKeras.
- `verify`: compiles or simulates the generated C or VHDL and compares it with the emulator.

```python
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.naive_bayes import GaussianNB
from qlearn import QModel, QConfig

qm = QModel(
    make_pipeline(StandardScaler(), GaussianNB()),
    QConfig(input_type="ap_fixed<12,4>", weight_bits=4, act_bits=10),
    qat=True,
).fit(X_train, y_train)

qm.score(X_test, y_test)           # bit-exact with the firmware
qm.export("vhdl", "fw/")           # or "hls", "c", "json"
qm.verify(X_test, ("c", "vhdl"))   # compare generated code with the emulator
```

The current release is **v0.1.1** (December 2026).

- Code: [github.com/makoeppel/qlearn](https://github.com/makoeppel/qlearn)
- Documentation: [qlearn-automl.readthedocs.io](https://qlearn-automl.readthedocs.io)
- Package: [qlearn on PyPI](https://pypi.org/project/qlearn/)
