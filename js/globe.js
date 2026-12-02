// Interactive orthographic globe drawn on canvas with d3-geo.
(function () {
  const RAD = Math.PI / 180;

  class Globe {
    constructor(canvas, opts) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.items = opts.items;          // [{feature, code, bounds}]
      this.borders = opts.borders;      // MultiLineString mesh
      this.base = document.createElement("canvas");
      this.bctx = this.base.getContext("2d");
      this.projection = d3.geoOrthographic().clipAngle(90).precision(0.7);
      this.graticule = d3.geoGraticule10();
      this.rotation = [-15, -30, 0];
      this.zoom = 1;
      this.styleFor = () => null;       // code -> {fill, stroke} | null
      this.markers = [];                // [{ll:[lat,lng], color, code, pulse}]
      this.labels = [];                 // [{ll:[lat,lng], text, strong}]
      this.onClick = null;
      this.onHover = null;
      this.autoSpin = false;
      this.interactive = true;
      this.dirty = true;
      this._anim = null;
      this._pointers = new Map();
      this.readColors();
      this.resize();
      new ResizeObserver(() => this.resize()).observe(canvas.parentElement);
      window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => { this.readColors(); this.redraw(); });
      this._bind();
      this._last = performance.now();
      requestAnimationFrame((t) => this._frame(t));
    }

    readColors() {
      const cs = getComputedStyle(document.documentElement);
      const v = (n) => cs.getPropertyValue(n).trim();
      this.colors = {
        ocean1: v("--ocean-1"), ocean2: v("--ocean-2"), land: v("--land"), border: v("--land-border"),
        grat: v("--graticule"), rim: v("--rim"), label: v("--map-label"), halo: v("--map-halo"),
        marker: v("--accent"),
      };
    }

    resize() {
      const parent = this.canvas.parentElement;
      const w = parent.clientWidth, h = parent.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.w = w; this.h = h; this.dpr = dpr;
      for (const c of [this.canvas, this.base]) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); }
      this.canvas.style.width = w + "px"; this.canvas.style.height = h + "px";
      this.redraw();
    }

    baseScale() { return Math.min(this.w, this.h) / 2 * 0.88; }
    _applyProjection() {
      this.projection.translate([this.w / 2, this.h / 2]).scale(this.baseScale() * this.zoom).rotate(this.rotation);
    }
    redraw() { this.dirty = true; }
    center() { return [-this.rotation[0], -this.rotation[1]]; }

    // ---- animation ----
    flyTo(ll, zoom, duration = 1300) {
      const [lat, lng] = ll;
      const r0 = this.rotation.slice(), z0 = this.zoom;
      const target = [-lng, Math.max(-80, Math.min(80, -lat))];
      const dl = ((target[0] - r0[0]) % 360 + 540) % 360 - 180;
      const dist = d3.geoDistance(this.center(), [lng, lat]);
      const z1 = zoom == null ? z0 : zoom;
      const bump = Math.min(1, dist / Math.PI) * Math.max(0, Math.log(Math.max(z0, z1))) * 0.9 + Math.min(1, dist / Math.PI) * 0.25;
      const start = performance.now();
      this.autoSpin = false;
      this._anim = (now) => {
        const t = Math.min(1, (now - start) / duration), e = d3.easeCubicInOut(t);
        this.rotation = [r0[0] + dl * e, r0[1] + (target[1] - r0[1]) * e, 0];
        const lz = Math.log(z0) + (Math.log(z1) - Math.log(z0)) * e - bump * Math.sin(Math.PI * e);
        this.zoom = Math.max(0.85, Math.exp(lz));
        this.redraw();
        if (t >= 1) this._anim = null;
      };
    }

    setZoom(z) { this.zoom = Math.max(0.85, Math.min(40, z)); this.redraw(); }

    _frame(now) {
      const dt = Math.min(64, now - this._last); this._last = now;
      if (this._anim) this._anim(now);
      else if (this.autoSpin && !this._dragging) { this.rotation[0] += dt * 0.004; this.redraw(); }
      if (this.dirty) {
        this._drawBase(); this.dirty = false; this._overlay(now);
        if (this._hoverPt && !this._dragging && this.onHover) {
          const h = this.interactive ? this.hitTest(this._hoverPt[0], this._hoverPt[1]) : null;
          this.onHover(h && h.code ? h.code : null, this._hoverPt);
        }
      }
      else if (this.markers.some((m) => m.pulse)) this._overlay(now);
      requestAnimationFrame((t) => this._frame(t));
    }

    _drawBase() {
      if (!this.w) return;
      this._applyProjection();
      const ctx = this.bctx, c = this.colors, p = this.projection;
      const path = d3.geoPath(p, ctx);
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      ctx.clearRect(0, 0, this.w, this.h);
      const [cx, cy] = p.translate(), r = p.scale();

      // soft halo
      const halo = ctx.createRadialGradient(cx, cy, r * 0.95, cx, cy, r * 1.12);
      halo.addColorStop(0, c.rim); halo.addColorStop(1, "transparent");
      ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(cx, cy, r * 1.12, 0, 2 * Math.PI); ctx.fill();

      // ocean
      const g = ctx.createRadialGradient(cx - r * 0.35, cy - r * 0.4, r * 0.1, cx, cy, r);
      g.addColorStop(0, c.ocean1); g.addColorStop(1, c.ocean2);
      ctx.beginPath(); path({ type: "Sphere" }); ctx.fillStyle = g; ctx.fill();

      ctx.beginPath(); path(this.graticule); ctx.strokeStyle = c.grat; ctx.lineWidth = 0.5; ctx.stroke();

      // land grouped by fill colour
      const groups = new Map(), strokes = [];
      for (const it of this.items) {
        const s = this.styleFor(it.code) || null;
        const fill = (s && s.fill) || c.land;
        if (!groups.has(fill)) groups.set(fill, []);
        groups.get(fill).push(it.feature);
        if (s && s.stroke) strokes.push([it.feature, s.stroke]);
      }
      for (const [fill, feats] of groups) {
        ctx.beginPath(); for (const f of feats) path(f);
        ctx.fillStyle = fill; ctx.fill();
      }
      ctx.beginPath(); path(this.borders); ctx.strokeStyle = c.border; ctx.lineWidth = 0.6; ctx.stroke();
      for (const [f, col] of strokes) { ctx.beginPath(); path(f); ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.stroke(); }

      ctx.beginPath(); path({ type: "Sphere" }); ctx.strokeStyle = c.rim; ctx.lineWidth = 1; ctx.stroke();
    }

    _visible(lng, lat) { return d3.geoDistance(this.center(), [lng, lat]) < Math.PI / 2 - 0.05; }

    _overlay(now) {
      const ctx = this.ctx, c = this.colors;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      ctx.drawImage(this.base, 0, 0);
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      for (const m of this.markers) {
        const [lat, lng] = m.ll;
        if (!this._visible(lng, lat)) continue;
        const [x, y] = this.projection([lng, lat]);
        const col = m.color || c.marker;
        if (m.pulse) {
          const ph = (now % 1600) / 1600;
          ctx.beginPath(); ctx.arc(x, y, 6 + ph * 16, 0, 2 * Math.PI);
          ctx.strokeStyle = col; ctx.globalAlpha = 1 - ph; ctx.lineWidth = 2; ctx.stroke(); ctx.globalAlpha = 1;
        }
        const r = m.r || 5;
        ctx.beginPath();
        if (m.square) ctx.rect(x - r, y - r, r * 2, r * 2); else ctx.arc(x, y, r, 0, 2 * Math.PI);
        ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = m.ring || c.halo; ctx.stroke();
      }
      ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.lineJoin = "round";
      for (const l of this.labels) {
        const [lat, lng] = l.ll;
        if (!this._visible(lng, lat)) continue;
        const [x, y] = this.projection([lng, lat]);
        ctx.font = (l.strong ? "22px " : l.small ? "15px " : "16px ") + '"VT323", ui-monospace, monospace';
        const yy = y + (l.dy || 0);
        ctx.strokeStyle = c.halo; ctx.lineWidth = 4; ctx.strokeText(l.text, x, yy);
        ctx.fillStyle = l.color || c.label; ctx.fillText(l.text, x, yy);
      }
    }

    // ---- hit testing ----
    hitTest(x, y) {
      const p = this.projection;
      const [cx, cy] = p.translate();
      if (Math.hypot(x - cx, y - cy) > p.scale()) return null;
      for (const m of this.markers) {
        if (!m.code) continue;
        const [lat, lng] = m.ll;
        if (!this._visible(lng, lat)) continue;
        const [mx, my] = p([lng, lat]);
        if (Math.hypot(mx - x, my - y) < 12) return { code: m.code, ll: [lat, lng], marker: true };
      }
      const ll = p.invert([x, y]);
      if (!ll) return null;
      const [lng, lat] = ll;
      for (const it of this.items) {
        const [[x0, y0], [x1, y1]] = it.bounds;
        if (lat < y0 - 0.5 || lat > y1 + 0.5) continue;
        if (x0 <= x1 ? (lng < x0 - 0.5 || lng > x1 + 0.5) : (lng < x0 - 0.5 && lng > x1 + 0.5)) continue;
        if (d3.geoContains(it.feature, ll)) return { code: it.code, ll: [lat, lng] };
      }
      return { code: null, ll: [lat, lng] };
    }

    _bind() {
      const el = this.canvas;
      let start = null, r0 = null, moved = false, pinch0 = null;
      const pos = (e) => { const b = el.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
      el.addEventListener("pointerdown", (e) => {
        if (!this.interactive) return;
        el.setPointerCapture(e.pointerId);
        this._pointers.set(e.pointerId, pos(e));
        if (this._pointers.size === 2) {
          const [a, b] = [...this._pointers.values()];
          pinch0 = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), z: this.zoom };
        } else {
          start = pos(e); r0 = this.rotation.slice(); moved = false;
        }
        this._dragging = true; this._anim = null; this.autoSpin = false;
        if (this.onHover) this.onHover(null);
      });
      el.addEventListener("pointermove", (e) => {
        const pt = pos(e);
        if (this._pointers.has(e.pointerId)) {
          this._pointers.set(e.pointerId, pt);
          if (this._pointers.size === 2 && pinch0) {
            const [a, b] = [...this._pointers.values()];
            this.setZoom(pinch0.z * Math.hypot(a[0] - b[0], a[1] - b[1]) / pinch0.d); moved = true; return;
          }
          if (!start) return;
          const dx = pt[0] - start[0], dy = pt[1] - start[1];
          if (Math.hypot(dx, dy) > 4) moved = true;
          const k = 57.3 / this.projection.scale();
          this.rotation = [r0[0] + dx * k, Math.max(-89, Math.min(89, r0[1] - dy * k)), 0];
          this.redraw();
          if (this.onHover) this.onHover(null);
        } else if (this.onHover && this.interactive && e.pointerType !== "touch") {
          this._hoverPt = pt;
          const h = this.hitTest(pt[0], pt[1]);
          this.onHover(h && h.code ? h.code : null, pt);
        }
      });
      const end = (e) => {
        if (!this._pointers.has(e.pointerId)) return;
        this._pointers.delete(e.pointerId);
        if (this._pointers.size < 2) pinch0 = null;
        if (this._pointers.size === 0) {
          this._dragging = false;
          if (start && !moved && this.onClick) {
            const pt = pos(e); const h = this.hitTest(pt[0], pt[1]);
            if (h) this.onClick(h, pt);
          }
          start = null;
        }
      };
      el.addEventListener("pointerup", end);
      el.addEventListener("pointercancel", end);
      el.addEventListener("pointerleave", () => { this._hoverPt = null; if (this.onHover && !this._dragging) this.onHover(null); });
      el.addEventListener("wheel", (e) => {
        if (!this.interactive) return;
        e.preventDefault(); this._anim = null; this.autoSpin = false;
        if (this.onHover) this.onHover(null);
        this.setZoom(this.zoom * Math.exp(-e.deltaY * 0.0015));
      }, { passive: false });
    }
  }
  window.Globe = Globe;
})();
