# StopWatch React Application

A beautiful and responsive stopwatch application built with React, featuring a sleek user interface with start, pause, and reset functionality.

## Features

- ⏱️ Accurate time tracking with one-second precision
- ⏯️ Start/Pause functionality
- 🔄 Reset capability
- 🎨 Beautiful UI with gradient buttons and glass-morphism effects
- 🎥 Animated background with video
- 📱 Fully responsive design

## Technologies Used

- React (v19)
- TailwindCSS
- React Icons
- Vite
- GitHub Actions (for deployment)

## Live Demo

Visit the live application at: https://prashant-kumar-321.github.io/stop.watch/

## Getting Started

### Prerequisites

- Node.js (LTS version)
- npm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Prashant-Kumar-321/stop.watch.git
   ```

2. Navigate to the project directory:
   ```bash
   cd stop-watch
   ```

3. Install dependencies:
   ```bash
   npm ci
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:5173`

### Building for Production

To create a production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## Project Structure

```
stop-watch/
├── src/
│   ├── components/
│   │   └── StopWatch.jsx    # Main stopwatch component
│   ├── App.jsx             # Root component
│   ├── main.jsx           # Entry point
│   └── index.css         # Global styles
├── public/               # Static assets
└── ...configuration files
```

## Features in Detail

- **Precise Timing**: Implements setInterval for accurate time tracking
- **State Management**: Uses React's useState and useRef hooks for state management
- **Responsive Design**: Fully responsive layout using TailwindCSS
- **Visual Feedback**: Beautiful UI with gradient effects and animations
- **Background Video**: Engaging background video for enhanced user experience

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the MIT License.

## Author

[Prashant Kumar Gupta](https://github.com/Prashant-Kumar-321)
