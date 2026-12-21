---
layout: page
title: QKerasV3
description: Quantization-aware training for Keras 3 on the JAX, PyTorch and TensorFlow backends.
img: assets/img/qkeras-logo.png
importance: 2
category: work
---

[QKerasV3](https://github.com/fastmachinelearning/qkerasV3) is a library for quantization-aware training (QAT) on [Keras 3](https://keras.io). It provides quantized drop-in replacements for Keras layers (`QDense`, `QConv2D`, `QLSTM`, ...) and a set of quantizers (fixed-point, binary, ternary, stochastic, power-of-two), so that a network can be trained at the low numerical precision it will later use on an FPGA or ASIC. Trained models can be converted to firmware with [hls4ml](https://github.com/fastmachinelearning/hls4ml).

QKerasV3 continues Google's [QKeras](https://github.com/google/qkeras), which only supports Keras 2 (`tf.keras`). It keeps the QKeras API and the `qkeras` import namespace, so existing models and scripts keep working. I maintain the project within the [Fast Machine Learning](https://fastmachinelearning.org/) community.

The current release is **v1.3.2** (December 2026). Recent changes:

- Native magnitude pruning for all backends (`qkeras.pruning`), replacing the dependency on `tensorflow-model-optimization`.
- Range analysis to choose fixed-point bit widths (`qkeras.range_analysis`).
- TensorFlow is no longer a hard dependency. Install the backend you want through the extras; JAX or PyTorch are recommended, since TensorFlow is in maintenance mode.
- Python 3.11 to 3.14 are supported and tested.

### Installation

```bash
pip install qkeras-v3[jax]      # or [torch], [tensorflow]
export KERAS_BACKEND=jax        # select the backend before importing
```

### Example

A small 6-bit network for the [hls4ml LHC jet-tagging dataset](https://openml.org/search?type=data&id=42468) (16 inputs, 5 classes):

```python
from keras.models import Sequential
from keras.layers import Activation, Input
from qkeras import QDense, QActivation, quantized_bits, quantized_relu

q = quantized_bits(6, 0, alpha=1)
model = Sequential([
    Input((16,)),
    QDense(64, kernel_quantizer=q, bias_quantizer=q), QActivation(quantized_relu(6)),
    QDense(32, kernel_quantizer=q, bias_quantizer=q), QActivation(quantized_relu(6)),
    QDense(5, kernel_quantizer=q, bias_quantizer=q), Activation("softmax"),
])
model.compile(optimizer="adam", loss="categorical_crossentropy", metrics=["accuracy"])
```

The trained model is converted to HLS with `hls4ml.converters.convert_from_keras_model`. With 6-bit weights and activations, the multiplications are small enough to be implemented in LUTs instead of DSP blocks.

### Links

- Code: [github.com/fastmachinelearning/qkerasV3](https://github.com/fastmachinelearning/qkerasV3)
- Documentation and tutorials: [qkerasv3.readthedocs.io](https://qkerasv3.readthedocs.io/)
- Package: [qkeras-v3 on PyPI](https://pypi.org/project/qkeras-v3/)
- Background: Coelho et al., *Automatic heterogeneous quantization of deep neural networks for low-latency inference on the edge for particle detectors*, [arXiv:2006.10159](https://arxiv.org/abs/2006.10159)
