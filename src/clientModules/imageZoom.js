import mediumZoom from 'medium-zoom';
import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';

// Markdown docs images only. Navbar logo and catalog card icons must stay unzoomed.
const OPTIONS = {
  background: 'var(--docs-zoom-overlay)',
  margin: 16,
  scrollOffset: 40,
};

let zoom;

function collectImages() {
  return Array.from(document.querySelectorAll('.theme-doc-markdown img')).filter(
    (img) => img instanceof Element && !img.closest('.catalog-card, .navbar, .footer'),
  );
}

function attach() {
  if (!ExecutionEnvironment.canUseDOM) {
    return;
  }
  zoom?.detach();
  const images = collectImages();
  if (!images.length) {
    zoom = undefined;
    return;
  }
  zoom = mediumZoom(images, OPTIONS);
}

function onKeydown(event) {
  if (event.key === 'Escape') {
    zoom?.close();
  }
}

if (ExecutionEnvironment.canUseDOM) {
  document.addEventListener('keydown', onKeydown);
}

export function onRouteDidUpdate({ location, previousLocation }) {
  if (previousLocation && previousLocation.pathname === location.pathname) {
    return;
  }
  attach();
}
