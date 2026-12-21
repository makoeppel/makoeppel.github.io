---
layout: page
title: QONNX
description: Arbitrary-precision quantized neural networks in ONNX.
img: assets/img/qonnx-comparison.png
importance: 3
category: work
---

[QONNX](https://github.com/fastmachinelearning/qonnx) (Quantized ONNX) adds a small set of custom operators (`IntQuant`, `FloatQuant`, `BipolarQuant` and `Trunc`) to ONNX so that it can represent arbitrary-precision integer and minifloat quantization: binary, ternary, 3-bit, 6-bit or any other bit width. This makes ONNX usable as a common exchange format between quantization-aware training tools such as Brevitas and QKeras and FPGA compilers such as [FINN](https://github.com/Xilinx/finn) and [hls4ml](https://github.com/fastmachinelearning/hls4ml). The package also provides utilities to execute, clean up and transform these graphs.

<div class="row justify-content-sm-center">
    <div class="col-sm-10 mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/qonnx-comparison.png" title="QONNX compared with other ONNX quantization formats" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    QONNX compared with the quantization formats of standard ONNX (figure from the QONNX repository).
</div>

I contribute to QONNX as part of the Fast Machine Learning community, for example to the graph transformations and the Python version support, and gave a QONNX talk and tutorial at the SMARTHEP Edge Machine Learning School in 2024. QONNX reached version **1.0.0**.

- Code: [github.com/fastmachinelearning/qonnx](https://github.com/fastmachinelearning/qonnx)
- Documentation: [qonnx.readthedocs.io](https://qonnx.readthedocs.io/)
- Paper: Pappalardo et al., *QONNX: Representing Arbitrary-Precision Quantized Neural Networks*, [arXiv:2206.07527](https://arxiv.org/abs/2206.07527)
