import { toSvg, toPng, toJpeg } from 'html-to-image';

async function saveFile(blob: Blob, suggestedName: string, mimeType: string, extension: string) {
  if ('showSaveFilePicker' in window) {
    try {
      const handle = await (window as any).showSaveFilePicker({
        suggestedName,
        types: [{
          description: 'Diagram Export',
          accept: { [mimeType]: [extension] },
        }],
      });
      const writable = await handle.createWritable();
      await writable.write(blob);
      await writable.close();
      return;
    } catch (err: any) {
      if (err.name === 'AbortError') return;
      console.warn('showSaveFilePicker failed, falling back to traditional download', err);
    }
  }

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.download = suggestedName;
  link.href = url;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Capture and download the current React Flow canvas as a static SVG vector graphic.
 */
export async function downloadSvg(title: string): Promise<string | null> {
  const element = document.querySelector('.react-flow') as HTMLElement;
  if (!element) return null;

  try {
    const dataUrl = await toSvg(element, {
      filter: (node) => {
        // Exclude interactive overlays and controls from the export
        if (
          node.classList?.contains('react-flow__minimap') ||
          node.classList?.contains('react-flow__controls') ||
          node.classList?.contains('react-flow__attribution') ||
          node.classList?.contains('zoom-controls-overlay') ||
          node.id === 'sidebar'
        ) {
          return false;
        }
        return true;
      },
      backgroundColor: '#131313',
    });

    const response = await fetch(dataUrl);
    const blob = await response.blob();
    const suggestedName = `${title.toLowerCase().replace(/\s+/g, '_')}_diagram.svg`;
    await saveFile(blob, suggestedName, 'image/svg+xml', '.svg');
    return null;
  } catch (error) {
    console.error('Error exporting diagram to SVG:', error);
    return null;
  }
}

/**
 * Capture and download the current React Flow canvas as a static PNG raster image.
 */
export async function downloadPng(title: string): Promise<string | null> {
  const element = document.querySelector('.react-flow') as HTMLElement;
  if (!element) return null;

  try {
    const dataUrl = await toPng(element, {
      filter: (node) => {
        if (
          node.classList?.contains('react-flow__minimap') ||
          node.classList?.contains('react-flow__controls') ||
          node.classList?.contains('react-flow__attribution') ||
          node.classList?.contains('zoom-controls-overlay') ||
          node.id === 'sidebar'
        ) {
          return false;
        }
        return true;
      },
      backgroundColor: '#131313',
    });

    const response = await fetch(dataUrl);
    const blob = await response.blob();
    const suggestedName = `${title.toLowerCase().replace(/\s+/g, '_')}_diagram.png`;
    await saveFile(blob, suggestedName, 'image/png', '.png');
    return null;
  } catch (error) {
    console.error('Error exporting diagram to PNG:', error);
    return null;
  }
}

/**
 * Capture and download the current React Flow canvas as a static JPEG raster image.
 */
export async function downloadJpeg(title: string): Promise<string | null> {
  const element = document.querySelector('.react-flow') as HTMLElement;
  if (!element) return null;

  try {
    const dataUrl = await toJpeg(element, {
      filter: (node) => {
        if (
          node.classList?.contains('react-flow__minimap') ||
          node.classList?.contains('react-flow__controls') ||
          node.classList?.contains('react-flow__attribution') ||
          node.classList?.contains('zoom-controls-overlay') ||
          node.id === 'sidebar'
        ) {
          return false;
        }
        return true;
      },
      quality: 0.95,
      backgroundColor: '#131313',
    });

    const response = await fetch(dataUrl);
    const blob = await response.blob();
    const suggestedName = `${title.toLowerCase().replace(/\s+/g, '_')}_diagram.jpg`;
    await saveFile(blob, suggestedName, 'image/jpeg', '.jpg');
    return null;
  } catch (error) {
    console.error('Error exporting diagram to JPEG:', error);
    return null;
  }
}

/**
 * Capture the canvas, wrap it in an offline zoom/pan driver, and download as HTML.
 */
export async function downloadHtml(title: string): Promise<void> {
  const element = document.querySelector('.react-flow') as HTMLElement;
  if (!element) return;

  try {
    const dataUrl = await toSvg(element, {
      filter: (node) => {
        if (
          node.classList?.contains('react-flow__minimap') ||
          node.classList?.contains('react-flow__controls') ||
          node.classList?.contains('react-flow__attribution') ||
          node.classList?.contains('zoom-controls-overlay') ||
          node.id === 'sidebar'
        ) {
          return false;
        }
        return true;
      },
      backgroundColor: '#131313',
    });

    // Fetch the raw SVG content from the base64 dataUrl
    const response = await fetch(dataUrl);
    let svgString = await response.text();

    // Scale to fill viewport
    svgString = svgString.replace(/width="[^"]*"/, 'width="100%"');
    svgString = svgString.replace(/height="[^"]*"/, 'height="100%"');

    const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Interactive Diagram - ${title}</title>
  <style>
    body {
      margin: 0;
      padding: 0;
      width: 100vw;
      height: 100vh;
      background-color: #131313;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
      color: #e3e2e6;
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }
    
    header {
      background-color: rgba(28, 27, 27, 0.8);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid rgba(255, 255, 255, 0.06);
      padding: 16px 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      z-index: 10;
    }

    h1 {
      margin: 0;
      font-size: 20px;
      font-weight: 500;
    }

    .instructions {
      font-size: 13px;
      color: rgba(227, 226, 230, 0.6);
    }

    .canvas-container {
      flex: 1;
      position: relative;
      cursor: grab;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .canvas-container:active {
      cursor: grabbing;
    }

    #svg-wrapper {
      transform-origin: 0 0;
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    svg {
      user-select: none;
    }

    /* Floating control bar */
    .controls {
      position: absolute;
      bottom: 24px;
      right: 24px;
      background-color: rgba(28, 27, 27, 0.8);
      backdrop-filter: blur(12px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 9999px;
      padding: 4px;
      display: flex;
      gap: 4px;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
      z-index: 10;
    }

    .btn {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      border: none;
      background: transparent;
      color: #e3e2e6;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background-color 0.2s;
    }

    .btn:hover {
      background-color: rgba(255, 255, 255, 0.08);
    }

    .btn svg {
      fill: currentColor;
      width: 20px;
      height: 20px;
    }
  </style>
</head>
<body>
  <header>
    <h1>${title}</h1>
    <div class="instructions">Drag to Pan &bull; Scroll to Zoom &bull; Double Click to Reset</div>
  </header>

  <div class="canvas-container" id="canvas">
    <div id="svg-wrapper">
      ${svgString}
    </div>

    <div class="controls">
      <button class="btn" id="zoom-in" title="Zoom In">
        <svg viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>
      </button>
      <button class="btn" id="zoom-out" title="Zoom Out">
        <svg viewBox="0 0 24 24"><path d="M19 13H5v-2h14v2z"/></svg>
      </button>
      <button class="btn" id="zoom-reset" title="Reset Viewport">
        <svg viewBox="0 0 24 24"><path d="M10 18h4v-2h-4v2zM3 6v2h18V6H3zm3 7h12v-2H6v2z"/></svg>
      </button>
    </div>
  </div>

  <script>
    const canvas = document.getElementById('canvas');
    const wrapper = document.getElementById('svg-wrapper');
    const svg = wrapper.querySelector('svg');

    let zoom = 1;
    let panX = 0;
    let panY = 0;
    let isDragging = false;
    let startX = 0;
    let startY = 0;

    function updateTransform() {
      wrapper.style.transform = \`translate(\${panX}px, \${panY}px) scale(\${zoom})\`;
    }

    canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      
      const zoomFactor = 1.1;
      const rect = wrapper.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      
      const oldZoom = zoom;
      if (e.deltaY < 0) {
        zoom = Math.min(zoom * zoomFactor, 3);
      } else {
        zoom = Math.max(zoom / zoomFactor, 0.3);
      }

      const scaleChange = zoom - oldZoom;
      panX -= (mouseX / oldZoom) * scaleChange;
      panY -= (mouseY / oldZoom) * scaleChange;

      updateTransform();
    }, { passive: false });

    canvas.addEventListener('mousedown', (e) => {
      if (e.target.closest('.controls')) return;
      isDragging = true;
      startX = e.clientX - panX;
      startY = e.clientY - panY;
    });

    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      panX = e.clientX - startX;
      panY = e.clientY - startY;
      updateTransform();
    });

    window.addEventListener('mouseup', () => {
      isDragging = false;
    });

    canvas.addEventListener('dblclick', (e) => {
      if (e.target.closest('.controls')) return;
      resetViewport();
    });

    function resetViewport() {
      zoom = 1;
      panX = 0;
      panY = 0;
      updateTransform();
    }

    document.getElementById('zoom-in').addEventListener('click', () => {
      zoom = Math.min(zoom * 1.2, 3);
      updateTransform();
    });

    document.getElementById('zoom-out').addEventListener('click', () => {
      zoom = Math.max(zoom / 1.2, 0.3);
      updateTransform();
    });

    document.getElementById('zoom-reset').addEventListener('click', resetViewport);

    resetViewport();
  </script>
</body>
</html>`;

    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const suggestedName = `${title.toLowerCase().replace(/\s+/g, '_')}_interactive.html`;
    await saveFile(blob, suggestedName, 'text/html', '.html');
  } catch (error) {
    console.error('Error exporting diagram to HTML:', error);
  }
}

/**
 * Capture and download the current React Flow canvas state as an editable JSON project file.
 */
export async function downloadProjectJson(title: string, state: any): Promise<void> {
  try {
    const jsonString = JSON.stringify(state, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json;charset=utf-8' });
    const suggestedName = `${title.toLowerCase().replace(/\s+/g, '_')}_project.json`;
    await saveFile(blob, suggestedName, 'application/json', '.json');
  } catch (error) {
    console.error('Error exporting diagram project to JSON:', error);
  }
}
