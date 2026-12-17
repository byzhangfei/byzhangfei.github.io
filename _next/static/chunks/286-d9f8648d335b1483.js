"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[286],{4417: (module, exports, require) => {
  const React = require(2115);
  require.d(exports, { GT: () => ZoomBounds, WZ: () => ImageViewport });
  const MaxZoom = React.createContext(8);

  function ZoomBounds({maxScale, children}) {
    return React.createElement(MaxZoom.Provider, {value: maxScale || 8}, children);
  }

  function ImageViewport({children}) {
    const viewport = React.useRef(null);
    const layer = React.useRef(null);
    const limit = React.useContext(MaxZoom);
    React.useLayoutEffect(() => {
      const box = viewport.current;
      const surface = layer.current;
      const points = new Map();
      let width = 0, height = 0, zoom = 1, x = 0, y = 0;
      let tap = null, previousTap = null;
      const clamp = (value, bound) => Math.max(-bound, Math.min(bound, value));

      function paint() {
        x = clamp(x, Math.max(0, (width * zoom - box.clientWidth) / 2));
        y = clamp(y, Math.max(0, (height * zoom - box.clientHeight) / 2));
        surface.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0) scale(' + zoom + ')';
        box.style.cursor = zoom === 1 ? 'zoom-in' : points.size ? 'grabbing' : 'grab';
      }

      function fit() {
        const image = surface.querySelector('img');
        if (!image?.naturalWidth || !box.clientWidth || !box.clientHeight) return;
        const ratio = Math.min(box.clientWidth / image.naturalWidth, box.clientHeight / image.naturalHeight, 1);
        const nextWidth = image.naturalWidth * ratio;
        const nextHeight = image.naturalHeight * ratio;
        // Keep the same focal point when the full-resolution file replaces its preview.
        if (width && height) {
          x *= nextWidth / width;
          y *= nextHeight / height;
        }
        width = nextWidth;
        height = nextHeight;
        surface.style.width = width + 'px';
        surface.style.height = height + 'px';
        paint();
      }

      function locationOf(event) {
        const rect = box.getBoundingClientRect();
        return {x: event.clientX - rect.left - rect.width / 2, y: event.clientY - rect.top - rect.height / 2};
      }
      function gesture() {
        const [a,b] = points.values();
        if (!b) return {...a, distance: 1};
        return {x: (a.x+b.x)/2, y: (a.y+b.y)/2, distance: Math.max(1, Math.hypot(a.x-b.x, a.y-b.y))};
      }
      function change(value, from, to = from) {
        const next = Math.max(1, Math.min(limit, value));
        x = to.x - (from.x - x) * next / zoom;
        y = to.y - (from.y - y) * next / zoom;
        zoom = next;
        paint();
      }
      function down(event) {
        if (event.button !== 0 || points.size >= 2) return;
        const point = locationOf(event);
        points.set(event.pointerId, point);
        box.setPointerCapture(event.pointerId);
        tap = points.size === 1 ? {...point, time: event.timeStamp} : null;
        if (!tap) previousTap = null;
        paint();
      }
      function move(event) {
        if (!points.has(event.pointerId)) return;
        const before = gesture();
        const point = locationOf(event);
        if (tap && Math.hypot(point.x-tap.x, point.y-tap.y) > 6) tap = null;
        points.set(event.pointerId, point);
        const after = gesture();
        change(zoom * after.distance / before.distance, before, after);
      }
      function end(event) {
        if (!points.delete(event.pointerId)) return;
        if (event.type === 'pointerup' && tap && event.timeStamp-tap.time < 300) {
          if (previousTap && tap.time-previousTap.time < 330 &&
              Math.hypot(tap.x-previousTap.x, tap.y-previousTap.y) < 28) {
            change(zoom > 1 ? 1 : 2.5, tap);
            previousTap = null;
          } else previousTap = tap;
        } else previousTap = null;
        tap = null;
        paint();
      }
      function wheel(event) {
        event.preventDefault();
        const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? box.clientHeight : 1);
        change(zoom * Math.exp(-clamp(delta, 200) * (event.ctrlKey ? .01 : .002)), locationOf(event));
      }
      const observer = new ResizeObserver(fit);
      observer.observe(box);
      surface.addEventListener('load', fit, true);
      fit();
      const handlers = {pointerdown: down, pointermove: move, pointerup: end, pointercancel: end, lostpointercapture: end, wheel};
      for (const [type, handler] of Object.entries(handlers)) box.addEventListener(type, handler, {passive:false});
      return () => {
        observer.disconnect();
        surface.removeEventListener('load', fit, true);
        for (const [type, handler] of Object.entries(handlers)) box.removeEventListener(type, handler);
      };
    }, [limit]);
    return React.createElement('div', {ref: viewport, 'data-image-viewport': '', style: {
      position: 'absolute', inset: 0, overflow: 'hidden', touchAction: 'none', overscrollBehavior: 'contain',
      display: 'flex', alignItems: 'center', justifyContent: 'center', userSelect: 'none'
    }}, React.createElement('div', {ref:layer, style: {
      width:'100%', height:'100%', flex:'none', pointerEvents:'none', transformOrigin:'center'
    }}, children));
  }
},
4904:(n,t,e)=>{e.d(t,{A:()=>i});let i=(0,e(1847).A)("ZoomIn",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14",key:"1vmskp"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]])}}]);