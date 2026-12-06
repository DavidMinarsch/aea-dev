# aea-dev
A repo for aea.dev site

## Requirements

This is a [Hugo](https://gohugo.io) site. You need:

- **Hugo extended** (the theme compiles SCSS, so the standard edition is not enough): `brew install hugo`
- **Dart Sass** — modern Hugo dropped the built-in libsass transpiler, so the `sass` binary must be on your `PATH`: `brew install dart-sass`
- The theme is a git submodule, so after cloning run:

``` bash
git submodule update --init --recursive
```

> Note: `themes/hugo-whisper-theme` is an upstream theme that is no longer maintained. Template fixes it needs for current Hugo (e.g. `hugo.IsServer`) are kept as overrides in this repo's own `layouts/` directory. The vendored Bootstrap in the theme still emits Dart Sass deprecation warnings on build; these are harmless for now but mean the theme should eventually be replaced or forked.

## Development:

``` bash
hugo server -D
```

The gif is produced using these tools:

- https://github.com/asciinema/asciinema
- https://github.com/asciinema/asciicast2gif

For diagrams use:

- https://gist.github.com/rodneyrehm/40e7946c0cff68a31cea

Colours:

- 1E2449
- 6ABCD4
- 00A3CE
- 167FBC
- 2C5996

## Build

``` bash
HUGO_ENV="production" hugo --gc --minify
```

## Deployment:

``` bash
chmod +x deploy.sh
./deploy.sh
```


## List of dev tools:

- https://devhints.io (cheatsheets)
- https://carbon.now.sh (create images of code)
- https://jsonlint.com (as it says)
- https://www.diffchecker.com (compare two files)

