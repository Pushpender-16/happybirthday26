import { Camera, Mesh, Plane, Program, Renderer, Texture, Transform } from 'ogl';
import { useEffect, useRef } from 'react';
import './CircularGallery.css';


//  { image: `api/p17.png`, text: 'Bridge' },
//       { image: `api/p3.png`, text: 'Desk Setup' },
//       { image: `api/p13.png`, text: 'Waterfall' },
//       { image: `api/p16.png`, text: 'Strawberries' },
//       { image: `api/p12.png`, text: 'Deep Diving' },
//       { image: `api/p5.png`, text: 'Train Track' },
//       { image: `api/p7.png`, text: 'Santorini' },
//       { image: `api/p14.png`, text: 'Blurry Lights' },
//       { image: `api/p9.png`, text: 'New York' },
//       { image: `api/p10.png`, text: 'Good Boy' },
//       { image: `api/p11.png`, text: 'Coastline' },
//       { image: `api/p15.png`, text: 'Palm Trees' }

function debounce(func, wait) {
  let timeout;
  return function (...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, args), wait);
  };
}

function lerp(p1, p2, t) {
  return p1 + (p2 - p1) * t;
}

function autoBind(instance) {
  const proto = Object.getPrototypeOf(instance);
  Object.getOwnPropertyNames(proto).forEach(key => {
    if (key !== 'constructor' && typeof instance[key] === 'function') {
      instance[key] = instance[key].bind(instance);
    }
  });
}

function createTextTexture(gl, text, font = 'bold 30px monospace', color = 'black') {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  context.font = font;
  const metrics = context.measureText(text);
  const textWidth = Math.ceil(metrics.width);
  const textHeight = Math.ceil(parseInt(font, 10) * 1.2);
  canvas.width = textWidth + 20;
  canvas.height = textHeight + 20;
  context.font = font;
  context.fillStyle = color;
  context.textBaseline = 'middle';
  context.textAlign = 'center';
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.fillText(text, canvas.width / 2, canvas.height / 2);
  const texture = new Texture(gl, { generateMipmaps: false });
  texture.image = canvas;
  return { texture, width: canvas.width, height: canvas.height };
}

class Title {
  constructor({ gl, plane, renderer, text, textColor = '#545050', font = '30px sans-serif' }) {
    autoBind(this);
    this.gl = gl;
    this.plane = plane;
    this.renderer = renderer;
    this.text = text;
    this.textColor = textColor;
    this.font = font;
    this.createMesh();
  }
  createMesh() {
    const { texture, width, height } = createTextTexture(this.gl, this.text, this.font, this.textColor);
    const geometry = new Plane(this.gl);
    const program = new Program(this.gl, {
      vertex: `
        attribute vec3 position;
        attribute vec2 uv;
        uniform mat4 modelViewMatrix;
        uniform mat4 projectionMatrix;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragment: `
        precision highp float;
        uniform sampler2D tMap;
        varying vec2 vUv;
        void main() {
          vec4 color = texture2D(tMap, vUv);
          if (color.a < 0.1) discard;
          gl_FragColor = color;
        }
      `,
      uniforms: { tMap: { value: texture } },
      transparent: true
    });
    this.mesh = new Mesh(this.gl, { geometry, program });
    const aspect = width / height;
    const textHeight = this.plane.scale.y * 0.15;
    const textWidth = textHeight * aspect;
    this.mesh.scale.set(textWidth, textHeight, 1);
    this.mesh.position.y = -this.plane.scale.y * 0.5 - textHeight * 0.5 - 0.05;
    this.mesh.setParent(this.plane);
  }
}

class Media {
  constructor({
    geometry,
    gl,
    image,
    index,
    length,
    renderer,
    scene,
    screen,
    text,
    viewport,
    bend,
    textColor,
    borderRadius = 0,
    font
  }) {
    this.extra = 0;
    this.geometry = geometry;
    this.gl = gl;
    this.image = image;
    this.index = index;
    this.length = length;
    this.renderer = renderer;
    this.scene = scene;
    this.screen = screen;
    this.text = text;
    this.viewport = viewport;
    this.bend = bend;
    this.textColor = textColor;
    this.borderRadius = borderRadius;
    this.font = font;
    this.createShader();
    this.createMesh();
    this.createTitle();
    this.onResize();
  }
  createShader() {
    const texture = new Texture(this.gl, {
      generateMipmaps: true
    });
    this.program = new Program(this.gl, {
      depthTest: false,
      depthWrite: false,
      vertex: `
        precision highp float;
        attribute vec3 position;
        attribute vec2 uv;
        uniform mat4 modelViewMatrix;
        uniform mat4 projectionMatrix;
        uniform float uTime;
        uniform float uSpeed;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          vec3 p = position;
          p.z = (sin(p.x * 4.0 + uTime) * 1.5 + cos(p.y * 2.0 + uTime) * 1.5) * (0.1 + uSpeed * 0.5);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,
      fragment: `
        precision highp float;
        uniform vec2 uImageSizes;
        uniform vec2 uPlaneSizes;
        uniform sampler2D tMap;
        uniform float uBorderRadius;
        varying vec2 vUv;
        
        float roundedBoxSDF(vec2 p, vec2 b, float r) {
          vec2 d = abs(p) - b;
          return length(max(d, vec2(0.0))) + min(max(d.x, d.y), 0.0) - r;
        }
        
        void main() {
          vec2 ratio = vec2(
            min((uPlaneSizes.x / uPlaneSizes.y) / (uImageSizes.x / uImageSizes.y), 1.0),
            min((uPlaneSizes.y / uPlaneSizes.x) / (uImageSizes.y / uImageSizes.x), 1.0)
          );
          vec2 uv = vec2(
            vUv.x * ratio.x + (1.0 - ratio.x) * 0.5,
            vUv.y * ratio.y + (1.0 - ratio.y) * 0.5
          );
          vec4 color = texture2D(tMap, uv);
          
          float d = roundedBoxSDF(vUv - 0.5, vec2(0.5 - uBorderRadius), uBorderRadius);
          
          // Smooth antialiasing for edges
          float edgeSmooth = 0.002;
          float alpha = 1.0 - smoothstep(-edgeSmooth, edgeSmooth, d);
          
          gl_FragColor = vec4(color.rgb, alpha);
        }
      `,
      uniforms: {
        tMap: { value: texture },
        uPlaneSizes: { value: [0, 0] },
        uImageSizes: { value: [0, 0] },
        uSpeed: { value: 0 },
        uTime: { value: 100 * Math.random() },
        uBorderRadius: { value: this.borderRadius }
      },
      transparent: true
    });
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = this.image;
    img.onload = () => {
      texture.image = img;
      this.program.uniforms.uImageSizes.value = [img.naturalWidth, img.naturalHeight];
    };
  }
  createMesh() {
    this.plane = new Mesh(this.gl, {
      geometry: this.geometry,
      program: this.program
    });
    this.plane.setParent(this.scene);
  }
  createTitle() {
    this.title = new Title({
      gl: this.gl,
      plane: this.plane,
      renderer: this.renderer,
      text: this.text,
      textColor: this.textColor,
      fontFamily: this.font
    });
  }
  update(scroll, direction) {
    this.plane.position.x = this.x - scroll.current - this.extra;

    const x = this.plane.position.x;
    const H = this.viewport.width / 2;

    if (this.bend === 0) {
      this.plane.position.y = 0;
      this.plane.rotation.z = 0;
    } else {
      const B_abs = Math.abs(this.bend);
      const R = (H * H + B_abs * B_abs) / (2 * B_abs);
      const effectiveX = Math.min(Math.abs(x), H);

      const arc = R - Math.sqrt(R * R - effectiveX * effectiveX);
      if (this.bend > 0) {
        this.plane.position.y = -arc;
        this.plane.rotation.z = -Math.sign(x) * Math.asin(effectiveX / R);
      } else {
        this.plane.position.y = arc;
        this.plane.rotation.z = Math.sign(x) * Math.asin(effectiveX / R);
      }
    }

    this.speed = scroll.current - scroll.last;
    this.program.uniforms.uTime.value += 0.04;
    this.program.uniforms.uSpeed.value = this.speed;

    const planeOffset = this.plane.scale.x / 2;
    const viewportOffset = this.viewport.width / 2;
    this.isBefore = this.plane.position.x + planeOffset < -viewportOffset;
    this.isAfter = this.plane.position.x - planeOffset > viewportOffset;
    if (direction === 'right' && this.isBefore) {
      this.extra -= this.widthTotal;
      this.isBefore = this.isAfter = false;
    }
    if (direction === 'left' && this.isAfter) {
      this.extra += this.widthTotal;
      this.isBefore = this.isAfter = false;
    }
  }
  onResize({ screen, viewport } = {}) {
    if (screen) this.screen = screen;
    if (viewport) {
      this.viewport = viewport;
      if (this.plane.program.uniforms.uViewportSizes) {
        this.plane.program.uniforms.uViewportSizes.value = [this.viewport.width, this.viewport.height];
      }
    }
    this.scale = this.screen.height / 1500;
    this.plane.scale.y = (this.viewport.height * (900 * this.scale)) / this.screen.height;
    this.plane.scale.x = (this.viewport.width * (700 * this.scale)) / this.screen.width;
    this.plane.program.uniforms.uPlaneSizes.value = [this.plane.scale.x, this.plane.scale.y];
    this.padding = 2;
    this.width = this.plane.scale.x + this.padding;
    this.widthTotal = this.width * this.length;
    this.x = this.width * this.index;
  }
}

class App {
  constructor(
    container,
    {
      items,
      bend,
      textColor = '#ffffff',
      borderRadius = 0,
      font = 'bold 30px Figtree',
      scrollSpeed = 2,
      scrollEase = 0.05
    } = {}
  ) {
    document.documentElement.classList.remove('no-js');
    this.container = container;
    this.scrollSpeed = scrollSpeed;
    this.scroll = { ease: scrollEase, current: 0, target: 0, last: 0 };
    this.onCheckDebounce = debounce(this.onCheck, 200);
    this.createRenderer();
    this.createCamera();
    this.createScene();
    this.onResize();
    this.createGeometry();
    this.createMedias(items, bend, textColor, borderRadius, font);
    this.update();
    this.addEventListeners();
  }
  createRenderer() {
    this.renderer = new Renderer({
      alpha: true,
      antialias: true,
      dpr: Math.min(window.devicePixelRatio || 1, 2)
    });
    this.gl = this.renderer.gl;
    this.gl.clearColor(0, 0, 0, 0);
    this.container.appendChild(this.gl.canvas);
  }
  createCamera() {
    this.camera = new Camera(this.gl);
    this.camera.fov = 45;
    this.camera.position.z = 20;
  }
  createScene() {
    this.scene = new Transform();
  }
  createGeometry() {
    this.planeGeometry = new Plane(this.gl, {
      heightSegments: 50,
      widthSegments: 100
    });
  }
  createMedias(items, bend = 1, textColor, borderRadius, font) {
    const defaultItems = [
      { image: `https://i.ytimg.com/vi/AtiwDQYSEBY/sddefault.jpg`, text: 'Bridge' },
      { image: `https://th.bing.com/th/id/OIP.vi9eliGRisnt1-4c9NioVQHaNK?w=183&h=326&c=7&pcl=292827&r=0&o=7&dpr=2&pid=1.7&rm=3`, text: 'Desk Setup' },
      { image: `https://static1.srcdn.com/wordpress/wp-content/uploads/2023/02/chris-hemsworth-as-thor-the-strongest-avenger-in-the-mcu.jpg`, text: 'Waterfall' },
      { image: `https://wallpapers.com/images/featured/thor-background-rogwodqip00jntn9.jpg`, text: 'Strawberries' },
      { image: `https://i.ytimg.com/vi/F0wyCaE_neU/oar2.jpg?sqp=-oaymwEkCJUDENAFSFqQAgHyq4qpAxMIARUAAAAAJQAAyEI9AICiQ3gB&rs=AOn4CLCCGZs5jujOuEnCYDO26n8IZ5SrWg`, text: 'Deep Diving' },
      { image: `https://th.bing.com/th/id/OIP.T0lG_ShVUdMFsBUse94vIgHaHa?w=220&h=220&c=7&pcl=292827&r=0&o=7&dpr=2&pid=1.7&rm=3`, text: 'Train Track' },
      { image: `https://th.bing.com/th/id/OIP.O4Lq2jDzi77fFHEjRMo8GwHaEo?w=185&h=115&c=7&pcl=292827&r=0&o=7&dpr=2&pid=1.7&rm=3`, text: 'Santorini' },
      { image: `data:image/webp;base64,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`, text: 'Blurry Lights' },
      { image: `https://th.bing.com/th/id/OIF.f3IUqZp6bLHnQhaOXjjggQ?w=251&h=175&c=7&pcl=292827&r=0&o=7&dpr=1.3&pid=1.7&rm=3`, text: 'New York' },
      { image: `https://th.bing.com/th/id/OIP.ucqjHuCrcb1cQeSFQLk6ygHaKn?w=150&h=215&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3`, text: 'Good Boy' },
      { image: `https://th.bing.com/th/id/OIP._nm6IhuEcGorBwcVpYS9wQHaED?w=301&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3`, text: 'Coastline' },
      { image: `https://th.bing.com/th/id/OIP.Kksn5VvVmbGkYniIBy85-gAAAA?w=183&h=137&c=7&pcl=292827&r=0&o=7&dpr=2&pid=1.7&rm=3`, text: 'Palm Trees' }
    ];
    const galleryItems = items && items.length ? items : defaultItems;
    this.mediasImages = galleryItems.concat(galleryItems);
    this.medias = this.mediasImages.map((data, index) => {
      return new Media({
        geometry: this.planeGeometry,
        gl: this.gl,
        image: data.image,
        index,
        length: this.mediasImages.length,
        renderer: this.renderer,
        scene: this.scene,
        screen: this.screen,
        text: data.text,
        viewport: this.viewport,
        bend,
        textColor,
        borderRadius,
        font
      });
    });
  }
  onTouchDown(e) {
    this.isDown = true;
    this.scroll.position = this.scroll.current;
    this.start = e.touches ? e.touches[0].clientX : e.clientX;
  }
  onTouchMove(e) {
    if (!this.isDown) return;
    const x = e.touches ? e.touches[0].clientX : e.clientX;
    const distance = (this.start - x) * (this.scrollSpeed * 0.025);
    this.scroll.target = this.scroll.position + distance;
  }
  onTouchUp() {
    this.isDown = false;
    this.onCheck();
  }
  onWheel(e) {
    const delta = e.deltaY || e.wheelDelta || e.detail;
    this.scroll.target += (delta > 0 ? this.scrollSpeed : -this.scrollSpeed) * 0.2;
    this.onCheckDebounce();
  }
  onCheck() {
    if (!this.medias || !this.medias[0]) return;
    const width = this.medias[0].width;
    const itemIndex = Math.round(Math.abs(this.scroll.target) / width);
    const item = width * itemIndex;
    this.scroll.target = this.scroll.target < 0 ? -item : item;
  }
  onResize() {
    this.screen = {
      width: this.container.clientWidth,
      height: this.container.clientHeight
    };
    this.renderer.setSize(this.screen.width, this.screen.height);
    this.camera.perspective({
      aspect: this.screen.width / this.screen.height
    });
    const fov = (this.camera.fov * Math.PI) / 180;
    const height = 2 * Math.tan(fov / 2) * this.camera.position.z;
    const width = height * this.camera.aspect;
    this.viewport = { width, height };
    if (this.medias) {
      this.medias.forEach(media => media.onResize({ screen: this.screen, viewport: this.viewport }));
    }
  }
  update() {
    this.scroll.current = lerp(this.scroll.current, this.scroll.target, this.scroll.ease);
    const direction = this.scroll.current > this.scroll.last ? 'right' : 'left';
    if (this.medias) {
      this.medias.forEach(media => media.update(this.scroll, direction));
    }
    this.renderer.render({ scene: this.scene, camera: this.camera });
    this.scroll.last = this.scroll.current;
    this.raf = window.requestAnimationFrame(this.update.bind(this));
  }
  addEventListeners() {
    this.boundOnResize = this.onResize.bind(this);
    this.boundOnWheel = this.onWheel.bind(this);
    this.boundOnTouchDown = this.onTouchDown.bind(this);
    this.boundOnTouchMove = this.onTouchMove.bind(this);
    this.boundOnTouchUp = this.onTouchUp.bind(this);
    window.addEventListener('resize', this.boundOnResize);
    window.addEventListener('mousewheel', this.boundOnWheel);
    window.addEventListener('wheel', this.boundOnWheel);
    window.addEventListener('mousedown', this.boundOnTouchDown);
    window.addEventListener('mousemove', this.boundOnTouchMove);
    window.addEventListener('mouseup', this.boundOnTouchUp);
    window.addEventListener('touchstart', this.boundOnTouchDown);
    window.addEventListener('touchmove', this.boundOnTouchMove);
    window.addEventListener('touchend', this.boundOnTouchUp);
  }
  destroy() {
    window.cancelAnimationFrame(this.raf);
    window.removeEventListener('resize', this.boundOnResize);
    window.removeEventListener('mousewheel', this.boundOnWheel);
    window.removeEventListener('wheel', this.boundOnWheel);
    window.removeEventListener('mousedown', this.boundOnTouchDown);
    window.removeEventListener('mousemove', this.boundOnTouchMove);
    window.removeEventListener('mouseup', this.boundOnTouchUp);
    window.removeEventListener('touchstart', this.boundOnTouchDown);
    window.removeEventListener('touchmove', this.boundOnTouchMove);
    window.removeEventListener('touchend', this.boundOnTouchUp);
    if (this.renderer && this.renderer.gl && this.renderer.gl.canvas.parentNode) {
      this.renderer.gl.canvas.parentNode.removeChild(this.renderer.gl.canvas);
    }
  }
}

export default function CircularGallery({
  items,
  bend = 3,
  textColor = '#ffffff',
  borderRadius = 0.05,
  font = 'bold 30px Figtree',
  scrollSpeed = 2,
  scrollEase = 0.05
}) {
  const containerRef = useRef(null);
  useEffect(() => {
    const app = new App(containerRef.current, { items, bend, textColor, borderRadius, font, scrollSpeed, scrollEase });
    return () => {
      app.destroy();
    };
  }, [items, bend, textColor, borderRadius, font, scrollSpeed, scrollEase]);
  return <div className="circular-gallery" ref={containerRef} />;
}
