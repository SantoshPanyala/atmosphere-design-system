# Atomshpere Design System

[![Storybook](https://img.shields.io/badge/Storybook-Live%20Demo-ff4785?style=for-the-badge&logo=storybook)](https://your-storybook-url.com)

A bespoke design system built for **Helios Labs**, an AI-powered climate tech company. Atomshpere was created to solve the design-to-development bottleneck by providing a reusable, accessible, and consistent component library.

This repository contains all the source code for the components and is documented using Storybook.

## About The Project

The primary goal of this project is to accelerate product development at Helios Labs by establishing a single source of truth for UI components. By codifying the "Deep Nature & Data Glow" brand identity into a robust set of tools, we can ensure consistency and quality across all future products while allowing developers and designers to focus on innovation.

### Built With

* [React](https://reactjs.org/)
* [TypeScript](https://www.typescriptlang.org/)
* [Vite](https://vitejs.dev/)
* [Tailwind CSS](https://tailwindcss.com/)
* [Storybook](https://storybook.js.org/)
* [Radix UI](https://www.radix-ui.com/) (for accessible component primitives)
* [Class Variance Authority (CVA)](https://cva.style/)

---

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

* Node.js (v18 or later)
* npm
    ```sh
    npm install npm@latest -g
    ```

### Installation

1.  Clone the repo
    ```sh
    git clone [https://github.com/your-username/atmosphere-design-system.git](https://github.com/your-username/atmosphere-design-system.git)
    ```
2.  Navigate to the project directory
    ```sh
    cd atmosphere-design-system
    ```
3.  Install NPM packages
    ```sh
    npm install
    ```

### Available Scripts

* To run the local development server:
    ```sh
    npm run dev
    ```
* To run the Storybook component workshop:
    ```sh
    npm run storybook
    ```

---

## Project Status & Implemented Components

The project has a stable foundation and a core set of components have been built and documented.

### Foundation
* **Design Tokens:** A three-tiered token architecture (Primitives, Semantic, Component-Specific) has been implemented and connected to Tailwind CSS.
* **Development Environment:** The project is configured with Vite, TypeScript, and a stable Storybook v8 environment.

### Core Components
* **`Button`**
    * Built with CVA to support 9 variants (`primary`, `secondary`, `error`, etc.), 3 sizes, and multiple icon layouts.
    * Includes a `wireframe` variant for easy prototyping.

* **`Input`**
    * A flexible component that supports leading and trailing "slots" for rich content like icons and text addons.
    * Includes built-in styling for `error` and `disabled` states.

* **`Checkbox`**
    * Built on the accessible `@radix-ui/react-checkbox` primitive for robust keyboard navigation and screen reader support.
    * Supports `square` and `circle` variants, including a unique "circle-in-circle" checked style.

* **`DropdownMenu`**
    * An action-oriented menu molecule built with `@radix-ui/react-dropdown-menu`.
    * Comes pre-styled for menu items, labels, and separators, ready for application-level use.

---