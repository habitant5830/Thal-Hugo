# thal-inspired

A minimal, responsive Hugo theme featuring customizable colour palettes, light and dark modes, and interactive site components.

## Features

- 12 colour palettes
- Light and dark appearance modes
- Persistent theme preferences
- Responsive navigation
- Analog clock on the homepage
- Homepage text rotation
- Client-side post search
- Project pages
- Code-copy buttons on posts
- CSS and JavaScript asset processing through Hugo Pipes

## Requirements

- Hugo Extended 0.131.0 or later

## Installation

Copy the theme into your Hugo site's `themes` directory, then add the following to your `hugo.toml`:

    theme = "thal-inspired"

## Development

Run the Hugo development server from the root of your site:

    hugo server

Build the production site:

    hugo --cleanDestinationDir --gc --minify

## Configuration

The theme uses Hugo's site configuration, content files, and menus. Configure the site title, base URL, navigation, and output formats in your project's `hugo.toml`.

## License

MIT
