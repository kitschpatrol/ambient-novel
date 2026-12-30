# Ambient Novel

<!-- badges -->

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/license/mit)
[![CI](https://github.com/kitschpatrol/ambient-novel/actions/workflows/ci.yml/badge.svg)](https://github.com/kitschpatrol/ambient-novel/actions/workflows/ci.yml)

<!-- /badges -->

## Overview

The Ambient Novel is an experimental interface for nonlinear long-form narrated text. It was developed for Scott Wayne Indiana's book _The Valentine Mob_. The interface allows for simultaneous playback, scrubbing, and interleaving of multiple narrated audio tracks.

The project is live at [thevalentinemob.com](https://thevalentinemob.com).

> [!NOTE]
> This source code is released as a curiosity, and its quality reflects that of a quick personal side project subject to a number of hasty iterations.
>
> The most interesting parts from a technical standpoint are probably in the content pipeline, which generates the metadata responsible for aligning the audio book with the presentation of the text. It creates inferences from a recorded reading of the book, with some extra logic to negotiate any variations between the exact (known) text of the book and the narrator's (sometimes divergent) utterances to yield the original book text with word-level audio alignment timing data.

## Basic architecture

Everything starts with a [JSON file representing the book's contents](https://github.com/kitschpatrol/ambient-novel/blob/main/data/book.json), paragraph by paragraph.

During a one-time content generation step, this JSON file goes through a number of transformations, where it's combined with audio files and ambient music tracks to yield a [revised JSON file](https://github.com/kitschpatrol/ambient-novel/blob/main/src/lib/data/book.json) with per-word timing data embedded in a `<span>` element's `data` attributes wrapping each word of the book. (The span elements are ugly, but this is a fast way to provide timing data to the front-end instead of maintaining a cleaner but higher-overhead JSON abstraction — though in hindsight the transformation from timing data to markup could have happened in a Svelte server function instead of the content generation script.)

Behind the scenes, the content generation step uses [whisperx](https://github.com/m-bain/whisperx), with some additional logic employing [Levenshtein distance](https://en.wikipedia.org/wiki/Levenshtein_distance) measurements to ensure parity between the text transcribed from the audio and the text of the book itself.

During early development of the project, before recordings of the audio book narration were available, a text-to-speech engine was used to generate spoken audio — that plumbing remains in the repository

At runtime, the book text, timing data, and the associated audio files are loaded by the front-end, which is a [SvelteKit](https://kit.svelte.dev) app implementing a number of [custom Svelte components](https://github.com/kitschpatrol/ambient-novel/tree/main/src/lib/components). The heart of this is the [track](https://github.com/kitschpatrol/ambient-novel/blob/main/src/lib/components/Track.svelte) component which keeps the scrolling text of each chapter in sync with the audio, and allows live scrubbing through the audio and text simultaneously.

The site is statically generated, and does not depend on any server-side logic at runtime.

To improve performance, and to enable offline listening, audio files are preloaded and cached by a service worker abstracted by [workbox](https://developer.chrome.com/docs/workbox). (Browsers, especially mobile Safari, purge even modestly-sized audio files from the browser's cache _very_ aggressively, so managing caching manually was the only way to achieve remotely acceptable performance.)

The site's visual design is derived from the cover art of [_The Valentine Mob_](https://39forkspublishing.square.site/product/the-valentine-mob/97) book. Aesthetic specificity notwithstanding, the ambient novel "system" could theoretically be used to make the text of any book interactive, so long as it's provided in the [appropriate format](https://github.com/kitschpatrol/ambient-novel/blob/main/src/lib/schemas/book-source-schema.ts).

## Development notes

### Updating the content

> [!IMPORTANT]
> Some audio content assets required for complete content generation are external to this repository.

Certain data and assets are generated from the source data in `/data` and output to `/static`, `/data-generated` and `/src/lib/data`.

It takes about half an hour to generate everything from scratch.

The content generator does a number of things depending on the config object in `/data/book.json`.

- Generates voice audio files to narrate each chapter if no recordings are provided.
- Compresses the voice audio to a number of formats.
- Transcribes the voice files using a speech-to-text to a transcript with line-level timings
- Aligns the transcription output to the text of the book, preserving the line-level timings
- Runs a word-level timing inference on the modified transcript against the original voice over file
- Compresses the ambient music to a number of formats.
- Information gathered in the above steps is merged with data from `/data/book.json` to yield the final `/src/lib/data`

Dependencies for the content generation process (ffmpeg, whisperx, coqui TTS) are installed via the conda/brew steps in [Transcript alignment and text to speech](#transcript-alignment-and-text-to-speech) below.

To update the generated data, run:

```bash
pnpm run generate-data
```

Note that this will overwrite existing data.

Note special cards with embedded html (1-indexed):

- 1: Has a color span
- 19: Has a list
- 54: Has a color span
- 83: Has a color span

### Transcript alignment and text to speech

This is sketchy, and not well automated on account of its rare invocation.

Runs on an M1.

To set up the environment:

```bash
# install brew if you haven't already
# install ffmpeg with fddk-aac
# whisperx doesn't care about specific encoder implementations, but safari does
# and we also use ffmpeg in the data generation step
# ffprobe is installed along with ffmpeg
brew tap homebrew-ffmpeg/ffmpeg
brew install homebrew-ffmpeg/ffmpeg/ffmpeg --with-fdk-aac
brew install miniconda
conda init zsh

# restart terminal

# install whisperx
conda create --name whisperx python=3.10
conda activate whisperx
pip install argparse torch torchaudio torchvision
pip install git+https://github.com/m-bain/whisperx.git

# overwrite previously installed torch with nightly build for mps / m1 support
pip install --pre --force-reinstall torch torchaudio torchvision --index-url https://download.pytorch.org/whl/nightly/cpu

# pip will complain about mismatched dependencies, but ignore this
conda deactivate

# install tts
# https://github.com/coqui-ai/TTS/discussions/2177
conda create --name coqui python=3.9
conda activate coqui
git clone https://github.com/coqui-ai/TTS.git
brew install mecab
brew install espeak
conda install numpy scipy scikit-learn Cython
pip install -e .
make install
conda deactivate
```

### Reference links

#### Scrolling

- <https://github.com/darkroomengineering/lenis>
- <https://github.com/Adoratorio/hades>

#### Tailwind

- <https://stackoverflow.com/a/76984634/2437832>

#### Svelte PWA

- <https://stackoverflow.com/questions/76007716/how-do-i-use-workbox-range-requests-plugin-with-vite-pwa>
- <https://github.com/userquin/sveltesociety.dev/tree/pwa>
- <https://www.sarcevic.dev/offline-first-installable-pwa-sveltekit-workbox-precaching>
- <https://github.com/daffinm/audio-cache-test>
- Tried `@vite-pwa/sveltekit`, but too many issues getting correct behavior around range requests.

## Deployment

The app is deployed to a Cloudflare Worker manually via the `release` command. The site was migrated from Scott's DreamHost server in February 2026.

`pnpm build` writes the static site to `./build`, and `cf deploy ./build` uploads it with the settings in [`cloudflare.config.ts`](./cloudflare.config.ts). After building, run `pnpm exec cf deploy ./build --dry-run` to check the deployment without uploading anything.

Note: The deployment server _must_ support HTTP 206 range requests to successfully set `currentTime` on audio elements on chrome.

### Known issues

- `@sveltejs/kit` 2.23+ emits build warnings about `untrack`, `fork`, and `settled` not being exported by Svelte 4. These are harmless — SvelteKit uses optional chaining to fall back gracefully at runtime. The warnings will go away after migrating to Svelte 5.
- There are some issues with flick scrolling of chapter text on mobile Safari, where there are no touch up events during inertial scroll animations.

## Acknowledgments

- [Scott Wayne Indiana](https://39forks.com/)\
  _author, narrator, interaction designer_
- [Alex McCarl](https://casinowitch.bandcamp.com)\
  _original ambient tracks_
- Mike Budd\
  _audio recording and mixing_

## License

The website's code and the book's text are shared under different licenses:

### Website

The Ambient Novel website project is licensed under the [MIT License](https://opensource.org/license/mit/). See [`license.txt`](./license.txt).

### Book

The text of The Valentine Mob book (e.g. [`/data/book.json`](./data/book.json) and its derivatives throughout the project) is ©39forks Publishing USA 2023 All Rights Reserved. See [`/data/license.txt`](./data/license.txt).
