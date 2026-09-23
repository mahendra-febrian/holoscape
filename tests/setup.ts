/**
 * Vitest setup file for Phaser 4 testing
 * Provides canvas mocks and browser environment simulation
 */

// Mock HTMLCanvasElement and WebGL context for Phaser
class MockCanvasRenderingContext2D {
  canvas: HTMLCanvasElement;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
  }

  // Add basic 2D context methods that Phaser might call
  clearRect() {}
  fillRect() {}
  beginPath() {}
  closePath() {}
  moveTo() {}
  lineTo() {}
  stroke() {}
  fill() {}
  save() {}
  restore() {}
  translate() {}
  rotate() {}
  scale() {}
  transform() {}
  setTransform() {}
  createLinearGradient() {
    return { addColorStop: () => {} };
  }
  createRadialGradient() {
    return { addColorStop: () => {} };
  }
  createPattern() {
    return {};
  }
  drawImage() {}
  getImageData() {
    return { data: new Uint8ClampedArray(0), width: 0, height: 0 };
  }
  putImageData() {}
  createImageData() {
    return { data: new Uint8ClampedArray(0), width: 0, height: 0 };
  }
}

class MockWebGLRenderingContext {
  canvas: HTMLCanvasElement;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
  }

  // Add basic WebGL context methods
  getParameter() {
    return 1;
  }
  enable() {}
  disable() {}
  clearColor() {}
  clear() {}
  createShader() {
    return {};
  }
  createProgram() {
    return {};
  }
  attachShader() {}
  linkProgram() {}
  useProgram() {}
  getUniformLocation() {
    return {};
  }
  getAttribLocation() {
    return 0;
  }
  uniform1f() {}
  uniform2f() {}
  uniform3f() {}
  uniform4f() {}
  uniform1i() {}
  uniform2i() {}
  uniform3i() {}
  uniform4i() {}
  uniformMatrix2fv() {}
  uniformMatrix3fv() {}
  uniformMatrix4fv() {}
  vertexAttribPointer() {}
  enableVertexAttribArray() {}
  disableVertexAttribArray() {}
  bindBuffer() {}
  createBuffer() {
    return {};
  }
  bufferData() {}
  drawArrays() {}
  drawElements() {}
  activeTexture() {}
  bindTexture() {}
  createTexture() {
    return {};
  }
  texImage2D() {}
  texParameteri() {}
  viewport() {}
  scissor() {}
}

// Override HTMLCanvasElement getContext to return our mocks
const originalGetContext = HTMLCanvasElement.prototype.getContext;
HTMLCanvasElement.prototype.getContext = function (
  contextType: string,
  attributes?: any,
) {
  if (contextType === "2d") {
    return new MockCanvasRenderingContext2D(this);
  } else if (contextType === "webgl" || contextType === "webgl2") {
    return new MockWebGLRenderingContext(this);
  }
  return originalGetContext.call(this, contextType, attributes);
};

// Mock Image to trigger onload immediately
const originalImage = global.Image;
class MockImage extends originalImage {
  constructor() {
    super();
    // Simulate image loading
    setTimeout(() => {
      if (this.onload) {
        this.onload(new Event("load"));
      }
    }, 0);
  }
}

global.Image = MockImage as any;

// Mock self and screen
if (typeof global.self === "undefined") {
  global.self = global as any;
}

if (typeof global.screen === "undefined") {
  global.screen = {
    width: 1024,
    height: 768,
    availWidth: 1024,
    availHeight: 768,
  } as any;
}

// Mock window.focus
if (typeof window !== "undefined" && !window.focus) {
  window.focus = () => {};
}

// Mock requestAnimationFrame and cancelAnimationFrame
let rafId = 0;
const rafCallbacks = new Map<number, FrameRequestCallback>();

global.requestAnimationFrame = (callback: FrameRequestCallback) => {
  const id = ++rafId;
  rafCallbacks.set(id, callback);
  return id;
};

global.cancelAnimationFrame = (id: number) => {
  rafCallbacks.delete(id);
};

// Mock performance.now
if (typeof performance === "undefined") {
  global.performance = {
    now: () => Date.now(),
  } as Performance;
}

console.log("Vitest setup complete - Phaser 4 test environment ready");
