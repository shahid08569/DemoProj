# DemoProj

An Ionic Angular mobile & web application built with **Ionic 8**, **Angular 18**, and **Capacitor 6**.

## Tech Stack

- **Framework:** [Ionic Angular](https://ionicframework.com/) (`@ionic/angular` ^8.0.0)
- **Frontend:** [Angular](https://angular.dev/) (^18.0.0) with standalone routing (`app.routes.ts`)
- **Native Runtime:** [Capacitor](https://capacitorjs.com/) (v6.2.0)
- **Icons:** [Ionicons](https://ionic.io/ionicons) (^7.2.1)

## Project Structure

```text
DemoProj/
├── src/
│   ├── app/
│   │   ├── explore-container/   # Reusable explore container component
│   │   ├── tab1/                # Tab 1 page
│   │   ├── tab2/                # Tab 2 page
│   │   ├── tab3/                # Tab 3 page
│   │   ├── tabs/                # Tabs layout & routing
│   │   ├── app.component.*      # Root component
│   │   └── app.routes.ts        # Application routes
│   ├── assets/                  # Static assets & icons
│   ├── environments/            # Environment configs
│   └── theme/                   # Ionic theme variables
├── angular.json
├── capacitor.config.ts
├── ionic.config.json
└── package.json
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- npm

### Installation

```bash
npm install
```

### Available Scripts

- **Start development server:**
  ```bash
  npm start
  ```
- **Build for production:**
  ```bash
  npm run build
  ```
- **Run unit tests:**
  ```bash
  npm test
  ```
- **Lint code:**
  ```bash
  npm run lint
  ```
