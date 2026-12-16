# Thal

A personal website built with [Hugo](https://gohugo.io/) and a custom theme, `thal-inspired`.

## Features

- Custom Hugo theme
- 12 colour palettes
- Light and dark modes
- Persistent theme preferences
- Responsive navigation
- Search powered by a generated JSON index
- Hugo Pipes for asset bundling, minification, and fingerprinting
- Static content and project pages

## Requirements

- [Hugo Extended](https://gohugo.io/installation/) 0.131.0 or later

## Getting Started

Clone the repository:

    git clone https://github.com/habitant5830/Thal-Hugo.git
    cd Thal-Hugo

Start the development server:

    hugo server

Open the local URL displayed by Hugo.

## Project Structure

    .
    ├── content/
    ├── static/
    ├── themes/
    │   └── thal-inspired/
    ├── hugo.toml
    ├── README.md
    └── .gitignore

## Theme

The site uses the locally maintained `thal-inspired` theme, located in `themes/thal-inspired/`.

## Building

Generate the production site:

    hugo --cleanDestinationDir --gc --minify

The generated website is written to `public/`.
