<script setup lang="ts">
import type { Map as LeafletMap, Marker, CircleMarker, Polyline, LatLng, LatLngTuple, Point } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import placeData from '~/data/places.json';
import routeData from '~/data/routes.json';
import sightData from '~/data/sights.json';

defineOptions({
  name: 'AreaMap',
});

type Sight = { id?: string; name: string; lat: number; lng: number };
type WikiLang = 'nl' | 'en' | 'fr';
type SightInfo = {
  image?: string;
  credit: { author?: string; license: string; licenseUrl?: string; page: string };
  wiki: Partial<Record<WikiLang, string>>;
};
type Route = { line: string; sights: Sight[] };

const props = defineProps<{ selected: string | null }>();
const emit = defineEmits<{ select: [key: string | null] }>();

const { t, te, locale } = useI18n();

const house = placeData.house;
const places = placeData.places;
const routes = routeData as unknown as Record<string, Route>;
const sightInfo = sightData as unknown as Record<string, SightInfo>;
const wikiLangs: Record<string, WikiLang> = { nl: 'nl', 'en-gb': 'en', fr: 'fr' };

const wheelActive = ref(false);
const showHint = ref(false);

const name = (key: string) => t(`page.area.info-card.${key}.header`);

// Routes are stored as Google-style encoded polylines with 5 decimals.
const decode = (str: string): LatLngTuple[] => {
  const points: LatLngTuple[] = [];
  let index = 0;
  let lat = 0;
  let lng = 0;
  const next = () => {
    let result = 0;
    let shift = 0;
    let byte: number;
    do {
      byte = str.charCodeAt(index++) - 63;
      result |= (byte & 0x1f) << shift;
      shift += 5;
    } while (byte >= 0x20);
    return result & 1 ? ~(result >> 1) : result >> 1;
  };
  while (index < str.length) {
    lat += next();
    lng += next();
    points.push([lat / 1e5, lng / 1e5]);
  }
  return points;
};

const container = ref<HTMLElement>();
let L: typeof import('leaflet');
let map: LeafletMap | undefined;
let houseMarker: Marker | undefined;
let dots: Record<string, CircleMarker> = {};
let lines: Record<string, Polyline> = {};
let sightMarkers: Marker[] = [];
let resizeObserver: ResizeObserver | undefined;
let cleanup: (() => void)[] = [];

const labelText = (key: string) => (key === 'house' ? t('page.area.map.house') : name(key));

const drawRoutes = () => {
  for (const place of places) {
    lines[place.key] = L.polyline(decode(routes[place.key]!.line), {
      color: '#2f4766',
      weight: 4,
      opacity: 0.65,
      lineJoin: 'round',
    });
  }
};

// Without a selection only the markers show; with one, just that route, thin and a little
// translucent so the roads and road names underneath stay readable.
const styleLayers = () => {
  for (const place of places) {
    const active = props.selected === place.key;
    const line = lines[place.key]!;
    if (active) line.addTo(map!);
    else line.remove();
    dots[place.key]?.setStyle({ fillColor: active ? '#b5922f' : '#2f4766', radius: active ? 10 : 8 });
    dots[place.key]?.bringToFront();
  }
};

const node = <K extends keyof HTMLElementTagNameMap>(tag: K, className: string, text?: string) => {
  const el = document.createElement(tag);
  el.className = className;
  if (text) el.textContent = text;
  return el;
};

// Popup content for a sight: photo, description and Wikipedia link, as far as curated data exists
// (app/data/sights.json plus the texts under page.area.sights). Without any it is just the name.
const sightPopup = (sight: Sight) => {
  const info = sight.id ? sightInfo[sight.id] : undefined;
  const text = sight.id && te(`page.area.sights.${sight.id}`) ? t(`page.area.sights.${sight.id}`) : '';
  const root = node('div', 'area-sight');
  const body = node('div', 'area-sight-body');
  body.append(node('strong', 'area-sight-name', sight.name));
  if (text) body.append(node('p', 'area-sight-text', text));
  root.append(body);
  if (!info) return root;

  // The visitor's language when that article exists, else French (the place's own), else English.
  const want = wikiLangs[locale.value] ?? 'fr';
  const lang = info.wiki[want] ? want : info.wiki.fr ? 'fr' : info.wiki.en ? 'en' : undefined;
  if (lang) {
    const link = node('a', 'area-sight-more', t(lang === want ? 'page.area.map.read-more' : 'page.area.map.read-more-lang', { lang: lang.toUpperCase() }));
    link.href = info.wiki[lang]!;
    link.target = '_blank';
    link.rel = 'noopener';
    const arrow = node('span', '', ' ↗');
    arrow.setAttribute('aria-hidden', 'true');
    link.append(arrow);
    body.append(link);
  }
  if (info.image) {
    const img = node('img', 'area-sight-photo');
    img.src = info.image;
    img.alt = sight.name;
    root.prepend(img);
    // The licence requires attribution: author and licence, linked to the Commons file page.
    const credit = node('p', 'area-sight-credit', `${t('page.area.map.photo')}: `);
    const author = node('a', '', info.credit.author ?? 'Wikimedia Commons');
    author.href = info.credit.page;
    author.target = '_blank';
    author.rel = 'noopener';
    credit.append(author, ', ');
    if (info.credit.licenseUrl) {
      const license = node('a', '', info.credit.license);
      license.href = info.credit.licenseUrl;
      license.target = '_blank';
      license.rel = 'noopener';
      credit.append(license);
    } else {
      credit.append(info.credit.license);
    }
    root.append(credit);
  }
  return root;
};

// Sights of the selected place only: small diamonds, a label when there is room, a popup on click/tap.
const drawSights = () => {
  map!.closePopup();
  sightMarkers.forEach(marker => marker.remove());
  sightMarkers = [];
  if (!props.selected) return;
  for (const sight of routes[props.selected]!.sights) {
    sightMarkers.push(
      L.marker([sight.lat, sight.lng], {
        // 32 px tap target around a 12 px diamond
        icon: L.divIcon({
          className: '',
          html: '<span class="flex h-8 w-8 items-center justify-center"><span class="block h-3 w-3 rotate-45 border-2 border-ink bg-white shadow-card"></span></span>',
          iconSize: [32, 32],
        }),
        title: sight.name,
      })
        .bindTooltip(sight.name, {
          permanent: true,
          interactive: true,
          direction: 'top',
          offset: [0, -6],
          className: 'area-map-sight',
        })
        .bindPopup(() => sightPopup(sight), {
          className: 'area-sight-popup',
          closeButton: false,
          offset: [0, -4],
          autoPanPaddingTopLeft: [12, map!.getSize().x < 500 ? 52 : 24],
          autoPanPaddingBottomRight: [56, 40],
        })
        .addTo(map!),
    );
  }
  // A click on the name label opens the popup as well.
  sightMarkers.forEach(marker => marker.getTooltip()!.on('click', () => marker.openPopup()));
};

const fit = (animate = true) => {
  cancelZoom();
  const bounds = L.latLngBounds([[house.lat, house.lng]]);
  if (props.selected) {
    bounds.extend(lines[props.selected]!.getBounds());
    routes[props.selected]!.sights.forEach(s => bounds.extend([s.lat, s.lng]));
  } else {
    places.forEach(place => bounds.extend([place.lat, place.lng]));
  }
  const narrow = map!.getSize().x < 600;
  map!.flyToBounds(bounds, {
    paddingTopLeft: narrow ? [48, 56] : [70, 56],
    paddingBottomRight: narrow ? [56, 56] : [64, 60],
    duration: 0.6,
    animate: animate && !reducedMotion(),
  });
};

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const showAll = () => {
  if (props.selected) emit('select', null);
  else fit();
};

// Labels never overlap: the most important one wins, the others hide.
// With a selection only the house, the selected place and (when there is room) its sights get a label.
const declutter = () => {
  if (!map) return;
  const narrow = map.getSize().x < 500; // phones
  const order = [
    ['house', houseMarker],
    ...(props.selected ? [[props.selected, dots[props.selected]]] : []),
    ...places.map(place => [place.key, dots[place.key]]),
    ...sightMarkers.map((marker, i) => [`sight-${i}`, marker]),
  ] as [string, Marker | CircleMarker | undefined][];
  const view = map.getContainer().getBoundingClientRect();
  // Labels keep clear of an open popup.
  const popup = map.getContainer().querySelector('.leaflet-popup')?.getBoundingClientRect();
  const taken: DOMRect[] = popup ? [popup] : [];
  for (const [key, layer] of order.filter(([key], i) => order.findIndex(o => o[0] === key) === i)) {
    const el = layer?.getTooltip()?.getElement();
    if (!el) continue;
    el.classList.remove('area-map-label-hidden');
    const rect = el.getBoundingClientRect();
    const own = layer instanceof L.CircleMarker ? 14 : 24;
    const box = new DOMRect(rect.x - 4, rect.y - 4, rect.width + 8 + own, rect.height + 8);
    const wanted =
      !props.selected || key === 'house' || key === props.selected || (!narrow && key.startsWith('sight-'));
    const inside = rect.left >= view.left && rect.right <= view.right && rect.top >= view.top && rect.bottom <= view.bottom;
    if (!wanted || !inside || taken.some(r => r.left < box.right && box.left < r.right && r.top < box.bottom && box.top < r.bottom)) {
      el.classList.add('area-map-label-hidden');
    } else {
      taken.push(box);
    }
  }
};

// Waits until Leaflet has repositioned the labels after a move or zoom.
let declutterTimer: ReturnType<typeof setTimeout> | undefined;
const scheduleDeclutter = () => {
  clearTimeout(declutterTimer);
  declutterTimer = setTimeout(declutter, 120);
};

// Smooth wheel/trackpad zoom (the approach of Leaflet.SmoothWheelZoom): wheel events move a goal
// zoom, and every animation frame eases the real zoom toward it around the cursor.
// Leaflet's own handler zooms in debounced, animated steps, which feels jerky.
// Leaflet's private movement methods, as used by the Leaflet.SmoothWheelZoom plugin.
const internal = () =>
  map as unknown as {
    _move(center: LatLng, zoom: number): void;
    _moveStart(zoomChanged: boolean, noMoveStart: boolean): void;
    _moveEnd(zoomChanged: boolean): void;
  };
let zoomFrame = 0;
let goalZoom = 0;
let cursor: Point | undefined;
let anchor: LatLng | undefined; // the spot under the cursor that stays put; kept fixed to avoid rounding drift
let lastFrame = 0;
let settleTimer: ReturnType<typeof setTimeout> | undefined;

const zoomStep = (event: WheelEvent) => {
  // To CSS pixels (L.DomEvent.getWheelDelta guesses differently per platform, e.g. /3 on macOS):
  // Firefox mice report lines, a notch is about 3 lines or 100 px.
  const pixels = -event.deltaY * (event.deltaMode === 1 ? 33 : event.deltaMode === 2 ? 400 : 1);
  // Pinch (ctrl + wheel) deltas are much smaller than scroll deltas.
  const perLevel = event.ctrlKey && event.deltaMode === 0 ? 30 : 100;
  return Math.max(-1, Math.min(1, pixels / perLevel)); // one notch never zooms more than a level
};

const zoomFrameTick = (now: number) => {
  if (!map || !cursor || !anchor) return;
  const zoom = map.getZoom();
  const diff = goalZoom - zoom;
  const done = Math.abs(diff) < 0.01;
  const next = done ? goalZoom : zoom + diff * (1 - Math.exp(-Math.min(now - lastFrame, 50) / 90));
  lastFrame = now;
  // Keep the point under the cursor in place while zooming.
  const center = map.project(anchor, next).subtract(cursor.subtract(map.getSize().divideBy(2)));
  internal()._move(map.unproject(center, next), next);
  if (done) {
    zoomFrame = 0;
    internal()._moveEnd(true);
  } else {
    zoomFrame = requestAnimationFrame(zoomFrameTick);
  }
};

const cancelZoom = () => {
  clearTimeout(settleTimer);
  if (!zoomFrame) return;
  cancelAnimationFrame(zoomFrame);
  zoomFrame = 0;
  internal()._moveEnd(true);
};

const startZoom = () => {
  if (!map || zoomFrame) return;
  map.stop(); // a running fly/pan animation gives way
  lastFrame = performance.now();
  internal()._moveStart(true, false);
  zoomFrame = requestAnimationFrame(zoomFrameTick);
};

const zoomWheel = (event: WheelEvent) => {
  if (!map) return;
  const delta = zoomStep(event);
  if (!delta) return;
  const point = map.mouseEventToContainerPoint(event);
  if (!zoomFrame || !cursor?.equals(point)) {
    cursor = point;
    anchor = map.containerPointToLatLng(point);
  }
  if (!zoomFrame) goalZoom = map.getZoom();
  startZoom();
  goalZoom = Math.max(map.getMinZoom(), Math.min(map.getMaxZoom(), goalZoom + delta));
  // The gesture is over when the wheel goes quiet: ease to a whole zoom level so tiles are crisp.
  clearTimeout(settleTimer);
  settleTimer = setTimeout(() => {
    if (!map) return;
    goalZoom = Math.round(goalZoom);
    startZoom();
  }, 200);
};

onMounted(async () => {
  L = (await import('leaflet')).default;
  if (!container.value) return;
  const el = container.value;

  map = L.map(el, {
    zoomControl: false,
    // Wheel zoom is our own handler below; it never hijacks page scrolling.
    scrollWheelZoom: false,
    touchZoom: true,
    dragging: true,
  });
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 18,
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  }).addTo(map);
  // Top right: the round logo of the header hangs over the top left of the map.
  L.control.zoom({ position: 'topright' }).addTo(map);

  // Wheel zoom only while the map is clicked/focused; pinch (ctrl + wheel) always works.
  // Otherwise the page scrolls as usual.
  const onWheel = (event: WheelEvent) => {
    if (!wheelActive.value && !event.ctrlKey) return;
    event.preventDefault();
    zoomWheel(event);
  };
  const activate = () => {
    wheelActive.value = true;
    showHint.value = false;
  };
  const deactivate = () => {
    wheelActive.value = false;
    showHint.value = false;
  };
  const onEnter = (event: PointerEvent) => {
    if (event.pointerType === 'mouse' && !wheelActive.value) showHint.value = true;
  };
  const onDown = (event: PointerEvent) => {
    cancelZoom(); // dragging or pinching takes over
    if (event.pointerType === 'mouse') activate();
  };
  el.addEventListener('wheel', onWheel, { passive: false });
  el.addEventListener('pointerenter', onEnter);
  el.addEventListener('pointerdown', onDown);
  el.addEventListener('pointerleave', deactivate);
  el.addEventListener('focus', activate);
  el.addEventListener('blur', deactivate);
  cleanup = [
    () => el.removeEventListener('wheel', onWheel),
    () => el.removeEventListener('pointerenter', onEnter),
    () => el.removeEventListener('pointerdown', onDown),
    () => el.removeEventListener('pointerleave', deactivate),
    () => el.removeEventListener('focus', activate),
    () => el.removeEventListener('blur', deactivate),
  ];

  drawRoutes();
  fit(false);

  // The container changes size with the screen layout and the window.
  resizeObserver = new ResizeObserver(() => map?.invalidateSize());
  resizeObserver.observe(el);

  houseMarker = L.marker([house.lat, house.lng], {
    icon: L.divIcon({
      className: '',
      html: '<span class="block h-5 w-5 rounded-full border-[3px] border-ink bg-butter shadow-card ring-2 ring-white"></span>',
      iconSize: [20, 20],
    }),
    title: labelText('house'),
    zIndexOffset: 1000,
  })
    .bindTooltip(labelText('house'), { permanent: true, direction: 'bottom', offset: [0, 10] })
    .addTo(map);

  for (const place of places) {
    dots[place.key] = L.circleMarker([place.lat, place.lng], {
      radius: 8,
      color: '#ffffff',
      weight: 2,
      fillColor: '#2f4766',
      fillOpacity: 1,
    })
      .bindTooltip(name(place.key), { permanent: true, direction: 'auto', offset: [8, 0] })
      .on('click', () => emit('select', place.key))
      .addTo(map);
  }

  styleLayers();
  drawSights();
  map.on('zoomend moveend resize popupopen popupclose', scheduleDeclutter);
  scheduleDeclutter();
});

watch(() => props.selected, () => {
  if (!map) return;
  styleLayers();
  drawSights();
  fit();
  scheduleDeclutter();
});

// Language can change without a page reload.
watch(locale, () => {
  houseMarker?.setTooltipContent(labelText('house'));
  sightMarkers.find(marker => marker.isPopupOpen())?.getPopup()?.update();
  Object.entries(dots).forEach(([key, dot]) => dot.setTooltipContent(name(key)));
  scheduleDeclutter();
});

onBeforeUnmount(() => {
  clearTimeout(declutterTimer);
  clearTimeout(settleTimer);
  resizeObserver?.disconnect();
  cancelAnimationFrame(zoomFrame);
  zoomFrame = 0;
  cleanup.forEach(fn => fn());
  cleanup = [];
  map?.remove();
  map = undefined;
  houseMarker = undefined;
  dots = {};
  lines = {};
  sightMarkers = [];
});
</script>

<template>
  <div class="relative min-w-0">
    <!-- isolate: keeps Leaflet's high z-indexes inside the map, below header, menu and booking button -->
    <div
      ref="container"
      role="region"
      :aria-label="$t('page.area.map.label')"
      class="area-map isolate z-0 h-[37svh] min-h-[240px] w-full overflow-hidden rounded-card border border-stone bg-ice shadow-card tablet-ls:h-[calc(100svh-96px)] tablet-ls:max-h-[820px]"
    />
    <button
      type="button"
      class="area-map-show-all absolute bottom-6 left-2.5 z-10 rounded-full border border-shutter bg-white px-[11px] py-[5px] text-xs font-semibold text-ink shadow-card hover:bg-ice"
      @click="showAll"
    >
      {{ $t('page.area.map.show-all') }}
    </button>
    <p
      v-show="showHint"
      class="pointer-events-none absolute bottom-8 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink/85 px-3 py-1.5 text-xs font-semibold text-white"
    >
      {{ $t('page.area.map.hint') }}
    </p>
  </div>
</template>

<style>
/* Bigger zoom buttons and a label that can be hidden when it would overlap another one */
.area-map .leaflet-control-zoom a {
  width: 40px;
  height: 40px;
  line-height: 40px;
  font-size: 22px;
}
.area-map .leaflet-tooltip {
  white-space: nowrap;
}
.area-map .area-map-sight {
  font-size: 12px;
  font-style: italic;
}
.area-map .area-map-sight {
  cursor: pointer;
}
.area-map .area-sight-popup .leaflet-popup-content-wrapper {
  border-radius: 14px;
  padding: 0;
  color: #263246;
  box-shadow: 0 4px 16px rgb(47 71 102 / 0.25);
}
.area-map .area-sight-popup .leaflet-popup-content {
  margin: 0;
  padding: 10px;
  /* fits the map on phones; Leaflet's own inline width gives way */
  width: 300px !important;
  max-width: calc(100vw - 96px);
  font-family: Montserrat, sans-serif;
  font-size: 12px;
  line-height: 1.4;
}
.area-map .area-sight-popup .leaflet-popup-content p {
  margin: 0;
}
.area-sight {
  display: grid;
  grid-template-columns: 1fr;
  gap: 4px 10px;
}
.area-sight:has(.area-sight-photo) {
  grid-template-columns: 88px 1fr;
}
.area-sight-photo {
  grid-row: 1;
  width: 88px;
  height: 88px;
  object-fit: cover;
  border-radius: 8px;
}
.area-sight-body {
  grid-row: 1;
  min-width: 0;
}
.area-sight-name {
  display: block;
  margin-bottom: 2px;
  font-family: Fraunces, serif;
  font-size: 14px;
  line-height: 1.2;
  color: #2f4766;
}
.area-sight-text {
  margin-bottom: 4px;
}
.area-map .area-sight-more {
  font-weight: 600;
  color: #2f4766;
  text-decoration: underline;
}
.area-sight-credit {
  grid-column: 1 / -1;
  font-size: 10px;
  color: #5d6878;
}
.area-map .area-sight-credit a {
  color: inherit;
  text-decoration: underline;
}
@media (max-width: 767px) {
  /* The map is low on phones: smaller type and photo */
  .area-map .area-sight-popup .leaflet-popup-content {
    padding: 8px;
    font-size: 11.5px;
    line-height: 1.35;
  }
  .area-sight:has(.area-sight-photo) {
    grid-template-columns: 64px 1fr;
  }
  .area-sight-photo {
    width: 64px;
    height: 64px;
  }
  .area-sight-name {
    font-size: 13px;
  }
  .area-map:has(.leaflet-popup) ~ .area-map-show-all {
    display: none;
  }
}
@media (min-width: 768px) {
  .area-map .area-sight-popup .leaflet-popup-content {
    width: 340px !important;
    font-size: 13px;
  }
  .area-sight:has(.area-sight-photo) {
    grid-template-columns: 120px 1fr;
  }
  .area-sight-photo {
    width: 120px;
    height: 120px;
  }
}
.area-map .area-map-label-hidden {
  opacity: 0 !important;
  pointer-events: none;
}
</style>
