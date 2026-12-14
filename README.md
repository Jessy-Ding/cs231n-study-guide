# CS231n Study Guide

**[Open the study site](https://yikangliu823.github.io/cs231n-study-guide/)** · [Lecture slides](https://yikangliu823.github.io/cs231n-study-guide/slides.html) · [Experiments](https://yikangliu823.github.io/cs231n-study-guide/experiments.html) · [Study map](https://yikangliu823.github.io/cs231n-study-guide/teaching/01_scenario_companion.html)

An independent study companion to [Stanford CS231n, Spring 2026](https://cs231n.stanford.edu/2026/). Explore computer vision in your browser, from the numbers in a photograph to the moving regions in a video. You can try all 14 interactive examples and view the saved experiment results without a GPU or a GitHub account.

## Start here

- **New to computer vision?** Start with [pixels, predictions and loss](https://yikangliu823.github.io/cs231n-study-guide/learn/foundations.html). You only need basic arithmetic.
- **Curious about backpropagation?** [Change two weights](https://yikangliu823.github.io/cs231n-study-guide/teaching/00_backpropagation.html#lab) and watch what happens to the loss. The optional [worked notebook](docs/teaching/00_backpropagation.ipynb) uses Python 3, NumPy and PyTorch on a CPU.
- **Following the lectures?** The [slide library](https://yikangliu823.github.io/cs231n-study-guide/slides.html) links to Stanford’s 17 lecture PDFs for lectures 1–16. Lecture 1 has two parts. For lectures 17 and 18, see the [course schedule](https://cs231n.stanford.edu/2026/schedule.html).
- **Studying together?** Choose one row below. Each person makes a prediction, one person moves the slider and another explains the result. Finish by finding something the experiment cannot establish. Share the lesson link. Notes and completion marks stay in each browser.

## Experiments

Each lesson has prerequisites, a lecture reference, an interactive example, a quiz and a saved result. The slide links use PDF page positions. To run the original assignment, download its starter files from Stanford and follow the handout. Some original notebooks require a GPU.

### Assignment 1 · Image classification

[Official handout](https://cs231n.github.io/assignments2026/assignment1/) · [Starter notebooks (ZIP)](https://cs231n.github.io/assignments/2026/assignment1.zip)

| Question | Lesson | Try it in your browser | Slides | Saved run |
| --- | --- | --- | --- | --- |
| [A1-Q1](https://cs231n.github.io/assignments2026/assignment1/#q1-k-nearest-neighbor-classifier) | [Nearest neighbors](https://yikangliu823.github.io/cs231n-study-guide/learn/nearest-neighbors.html) | [Who wins the vote?](https://yikangliu823.github.io/cs231n-study-guide/learn/nearest-neighbors.html#practice) | [L2 p. 30](https://cs231n.stanford.edu/slides/2026/lecture_2.pdf#page=30) | [28.2%](https://yikangliu823.github.io/cs231n-study-guide/learn/nearest-neighbors.html#evidence) |
| [A1-Q2](https://cs231n.github.io/assignments2026/assignment1/#q2-implement-a-softmax-classifier) | [Scores & Softmax](https://yikangliu823.github.io/cs231n-study-guide/learn/scores-and-softmax.html) | [How confident is the prediction?](https://yikangliu823.github.io/cs231n-study-guide/learn/scores-and-softmax.html#practice) | [L2 p. 76](https://cs231n.stanford.edu/slides/2026/lecture_2.pdf#page=76) | [38.5%](https://yikangliu823.github.io/cs231n-study-guide/learn/scores-and-softmax.html#evidence) |
| [A1-Q3](https://cs231n.github.io/assignments2026/assignment1/#q3-two-layer-neural-network) | [Two-layer network](https://yikangliu823.github.io/cs231n-study-guide/learn/two-layer-network.html) | [When does a signal disappear?](https://yikangliu823.github.io/cs231n-study-guide/learn/two-layer-network.html#practice) | [L4 p. 15](https://cs231n.stanford.edu/slides/2026/lecture_4.pdf#page=15) | [51.8%](https://yikangliu823.github.io/cs231n-study-guide/learn/two-layer-network.html#evidence) |
| [A1-Q4](https://cs231n.github.io/assignments2026/assignment1/#q4-higher-level-representations-image-features) | [Image features](https://yikangliu823.github.io/cs231n-study-guide/learn/image-features.html) | [What does a histogram forget?](https://yikangliu823.github.io/cs231n-study-guide/learn/image-features.html#practice) | [L5 p. 23](https://cs231n.stanford.edu/slides/2026/lecture_5.pdf#page=23) | [59.4%](https://yikangliu823.github.io/cs231n-study-guide/learn/image-features.html#evidence) |
| [A1-Q5](https://cs231n.github.io/assignments2026/assignment1/#q5-training-a-fully-connected-network) | [Deep networks & optimizers](https://yikangliu823.github.io/cs231n-study-guide/learn/deep-networks.html) | [How far should you step?](https://yikangliu823.github.io/cs231n-study-guide/learn/deep-networks.html#practice) | [L3 p. 48](https://cs231n.stanford.edu/slides/2026/lecture_3.pdf#page=48) | [56.2%](https://yikangliu823.github.io/cs231n-study-guide/learn/deep-networks.html#evidence) |

### Assignment 2 · Training and captioning

[Official handout](https://cs231n.github.io/assignments2026/assignment2/) · [Starter notebooks (ZIP)](https://cs231n.github.io/assignments/2026/assignment2.zip)

| Question | Lesson | Try it in your browser | Slides | Saved run |
| --- | --- | --- | --- | --- |
| [A2-Q1](https://cs231n.github.io/assignments2026/assignment2/#q1-batch-normalization) | [Normalization](https://yikangliu823.github.io/cs231n-study-guide/learn/normalization.html) | [Can one neighbor change a value?](https://yikangliu823.github.io/cs231n-study-guide/learn/normalization.html#practice) | [L6 p. 12](https://cs231n.stanford.edu/slides/2026/lecture_6.pdf#page=12) | [Full sweeps](https://yikangliu823.github.io/cs231n-study-guide/learn/normalization.html#evidence) |
| [A2-Q2](https://cs231n.github.io/assignments2026/assignment2/#q2-dropout) | [Dropout](https://yikangliu823.github.io/cs231n-study-guide/learn/dropout.html) | [Why amplify a surviving signal?](https://yikangliu823.github.io/cs231n-study-guide/learn/dropout.html#practice) | [L6 p. 16](https://cs231n.stanford.edu/slides/2026/lecture_6.pdf#page=16) | [35.7%](https://yikangliu823.github.io/cs231n-study-guide/learn/dropout.html#evidence) |
| [A2-Q3](https://cs231n.github.io/assignments2026/assignment2/#q3-convolutional-neural-networks) | [Convolution](https://yikangliu823.github.io/cs231n-study-guide/learn/convolution.html) | [Where is the edge?](https://yikangliu823.github.io/cs231n-study-guide/learn/convolution.html#practice) | [L5 p. 55](https://cs231n.stanford.edu/slides/2026/lecture_5.pdf#page=55) | [49.3%](https://yikangliu823.github.io/cs231n-study-guide/learn/convolution.html#evidence) |
| [A2-Q4](https://cs231n.github.io/assignments2026/assignment2/#q4-pytorch-on-cifar-10) | [PyTorch training](https://yikangliu823.github.io/cs231n-study-guide/learn/pytorch-training.html) | [When does the weight change?](https://yikangliu823.github.io/cs231n-study-guide/learn/pytorch-training.html#practice) | [L4 p. 9](https://cs231n.stanford.edu/slides/2026/lecture_4.pdf#page=9) | [82.58%](https://yikangliu823.github.io/cs231n-study-guide/learn/pytorch-training.html#evidence) |
| [A2-Q5](https://cs231n.github.io/assignments2026/assignment2/#q5-image-captioning-with-vanilla-rnns) | [Recurrent captioning](https://yikangliu823.github.io/cs231n-study-guide/learn/image-captioning.html) | [Which word comes next?](https://yikangliu823.github.io/cs231n-study-guide/learn/image-captioning.html#practice) | [L7 p. 86](https://cs231n.stanford.edu/slides/2026/lecture_7.pdf#page=86) | [0.01337](https://yikangliu823.github.io/cs231n-study-guide/learn/image-captioning.html#evidence) |

### Assignment 3 · Attention, generation and vision

[Official handout](https://cs231n.github.io/assignments2026/assignment3/) · [Starter notebooks (ZIP)](https://cs231n.github.io/assignments/2026/assignment3.zip)

| Question | Lesson | Try it in your browser | Slides | Saved run |
| --- | --- | --- | --- | --- |
| [A3-Q1](https://cs231n.github.io/assignments2026/assignment3/#q1-image-captioning-with-transformers) | [Attention & Transformers](https://yikangliu823.github.io/cs231n-study-guide/learn/attention.html) | [Which words can the model see?](https://yikangliu823.github.io/cs231n-study-guide/learn/attention.html#practice) | [L8 p. 99](https://cs231n.stanford.edu/slides/2026/lecture_8.pdf#page=99) | [47.01%](https://yikangliu823.github.io/cs231n-study-guide/learn/attention.html#evidence) |
| [A3-Q2](https://cs231n.github.io/assignments2026/assignment3/#q2-self-supervised-learning-for-image-classification) | [Self-supervised learning](https://yikangliu823.github.io/cs231n-study-guide/learn/self-supervision.html) | [Can a view find its partner?](https://yikangliu823.github.io/cs231n-study-guide/learn/self-supervision.html#practice) | [L12 p. 72](https://cs231n.stanford.edu/slides/2026/lecture_12.pdf#page=72) | [82.21%](https://yikangliu823.github.io/cs231n-study-guide/learn/self-supervision.html#evidence) |
| [A3-Q3](https://cs231n.github.io/assignments2026/assignment3/#q3-denoising-diffusion-probabilistic-models) | [Diffusion](https://yikangliu823.github.io/cs231n-study-guide/learn/diffusion.html) | [How much signal survives?](https://yikangliu823.github.io/cs231n-study-guide/learn/diffusion.html#practice) | [L14 p. 115](https://cs231n.stanford.edu/slides/2026/lecture_14.pdf#page=115) | [5 trajectories](https://yikangliu823.github.io/cs231n-study-guide/learn/diffusion.html#evidence) |
| [A3-Q4](https://cs231n.github.io/assignments2026/assignment3/#q4-clip-and-dino) | [CLIP & DINO](https://yikangliu823.github.io/cs231n-study-guide/learn/vision-and-language.html) | [Why can accuracy be misleading?](https://yikangliu823.github.io/cs231n-study-guide/learn/vision-and-language.html#practice) | [L16 p. 29](https://cs231n.stanford.edu/slides/2026/lecture_16.pdf#page=29) | [0.613](https://yikangliu823.github.io/cs231n-study-guide/learn/vision-and-language.html#evidence) |

## Interpreting the results

The runs used different data splits, training budgets and metrics. Some models used pretrained weights. Two diffusion checks and one SimCLR comparison exceeded their original tolerances. Read the [methods and limitations](https://yikangliu823.github.io/cs231n-study-guide/learn/sources.html#checks) before comparing scores. The [metrics](docs/data/results.json) and [numerical checks](docs/data/checks.json) are also available as JSON.

## Read offline or edit the guide

[Download the repository](https://github.com/yikangliu823/cs231n-study-guide/archive/refs/heads/main.zip), extract it and open **docs/index.html**. Slides and official assignment downloads require internet access.

The site uses plain HTML, CSS and JavaScript. GitHub Pages serves **docs/** on the main branch. To test changes with Python 3, run the following from the repository root and open [the local preview](http://127.0.0.1:8000/).

    python3 -m http.server 8000 --bind 127.0.0.1 --directory docs

If you find an error, [open an issue](https://github.com/yikangliu823/cs231n-study-guide/issues) with the lesson ID, what you tried and what you expected. Please keep assignment solutions and personal information out of public issues.

## Credits

This AI-assisted guide is an independent learning project. Stanford maintains the course, slide decks and starter notebooks. The public guide includes original teaching examples and selected outputs, with links to the course materials at their source. See [credits and sources](https://yikangliu823.github.io/cs231n-study-guide/learn/sources.html#checks) for data attribution. Enrolled students should review the [course collaboration and AI guidelines](https://cs231n.stanford.edu/2026/assignments.html) and complete their own work.
