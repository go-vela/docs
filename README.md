# Website

This website is built using [Docusaurus](https://docusaurus.io/), a modern static website generator.

### Installation

```
$ nvm use
$ pnpm install
```

Plugin documentation is downloaded from public GitHub repositories during local development and builds. No GitHub token is required.

### Local Development

```
$ pnpm run start
```

This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

### Build

```
$ pnpm run build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

### Deployment

The site is built and deployed to GitHub Pages using GitHub Actions.
