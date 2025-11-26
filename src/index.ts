// Import styles
import './styles/main.css';
import './styles/theme.scss';
import './styles/components.less';

// Import components
import { ExampleComponent } from './components/example';
import { formatMessage, calculateSum } from './utils/helpers';

// Main application class
class Application {
  private rootElement: HTMLElement | null;

  constructor() {
    this.rootElement = document.getElementById('app');
    this.init();
  }

  private init(): void {
    if (!this.rootElement) {
      console.error('Root element not found!');
      return;
    }

    this.render();
    this.attachEventListeners();
  }

  private render(): void {
    if (!this.rootElement) {
      return;
    }

    // Create example component
    const exampleComponent = new ExampleComponent('Welcome to Webpack Config!');
    
    // Render the application
    this.rootElement.innerHTML = `
      <div class="container">
        <header class="header">
          <h1 class="title">Advanced Webpack Configuration</h1>
          <p class="subtitle">TypeScript + Babel + ESLint + CSS Preprocessors</p>
        </header>

        <main class="main-content">
          ${exampleComponent.render()}

          <section class="features">
            <h2>Features Included:</h2>
            <ul class="feature-list">
              <li class="feature-item">✅ DevServer with Hot Module Replacement</li>
              <li class="feature-item">✅ TypeScript compilation</li>
              <li class="feature-item">✅ Babel transpilation</li>
              <li class="feature-item">✅ ESLint code checking</li>
              <li class="feature-item">✅ CSS, SCSS, and LESS support</li>
              <li class="feature-item">✅ Webpack Bundle Analyzer</li>
            </ul>
          </section>

          <section class="demo">
            <h3>Quick Demo:</h3>
            <div class="demo-box">
              <p>${formatMessage('Hello from TypeScript!')}</p>
              <p>Sum of 10 + 20 + 30 = ${calculateSum(10, 20, 30)}</p>
            </div>
          </section>
        </main>

        <footer class="footer">
          <p>Built with ❤️ using Webpack</p>
        </footer>
      </div>
    `;
  }

  private attachEventListeners(): void {
    // Add interactive functionality
    const featureItems = document.querySelectorAll('.feature-item');
    
    featureItems.forEach((item) => {
      item.addEventListener('click', () => {
        item.classList.toggle('active');
      });
    });
  }
}

// Initialize application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  new Application();
});

// Enable Hot Module Replacement for development
if (module.hot) {
  module.hot.accept();
}
