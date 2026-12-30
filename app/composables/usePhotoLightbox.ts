import 'photoswipe/style.css';
import '~/assets/css/lightbox.css';
import type PhotoSwipe from 'photoswipe';
import photoMeta from '~/data/photo-meta.json';

export interface Photo {
  src: string;
  thumb: string;
  width: number;
  height: number;
  caption?: string;
}

export interface LightboxCategories {
  items: { id: string; label: string }[];
  current: string;
  /** Makes the page show that category; resolves with its photos and the element holding their thumbnails. */
  select: (id: string) => Promise<{ photos: Photo[]; root: HTMLElement }>;
}

interface PhotoMeta {
  width: number;
  height: number;
  thumb: string;
}

let activeLightbox: PhotoSwipe | null = null;

/** `destroy()` does nothing useful while the opening animation still runs, so wait for it. */
function dismiss(pswp: PhotoSwipe) {
  if (pswp.opener.isOpening) pswp.on('openingAnimationEnd', () => pswp.destroy());
  else pswp.destroy();
}

// Vertical wheel scrolls a horizontal row instead of the (blocked) page
function scrollWithWheel(row: HTMLElement) {
  row.addEventListener(
    'wheel',
    (event) => {
      event.preventDefault();
      event.stopPropagation();
      row.scrollLeft += event.deltaY || event.deltaX;
    },
    { passive: false },
  );
}

export function usePhotoLightbox() {
  const { t, te } = useI18n();
  let ownsLightbox = false;
  let unmounted = false;

  /** Looks up thumbnail + sizes (made by `npm run thumbs`) and the caption of a photo. */
  function toPhoto(src: string, placeName?: string): Photo {
    const meta = (photoMeta as Record<string, PhotoMeta>)[src];
    if (!meta) {
      throw new Error(`No thumbnail for ${src}. Run "npm run thumbs" and commit the result.`);
    }

    const key = `page.photos.captions.${src.split('/').pop()?.replace(/\.\w+$/, '')}`;
    return {
      src,
      thumb: meta.thumb,
      width: meta.width,
      height: meta.height,
      caption: placeName ?? (te(key) ? t(key) : undefined),
    };
  }

  /**
   * Opens the lightbox. `root` contains the thumbnail buttons (`data-lightbox-thumb`,
   * same order as `photos`); the picture grows from / shrinks back to the clicked one.
   * With `categories` a row of category buttons is shown on top to switch without closing.
   */
  async function open(
    photos: Photo[],
    index: number,
    root: HTMLElement,
    categories?: LightboxCategories,
  ) {
    const { default: PhotoSwipeModule } = await import('photoswipe');
    if (unmounted || activeLightbox) return;
    show(PhotoSwipeModule, photos, index, root, categories, true);
  }

  function show(
    PhotoSwipeModule: typeof PhotoSwipe,
    photos: Photo[],
    index: number,
    root: HTMLElement,
    categories: LightboxCategories | undefined,
    animate: boolean,
  ): HTMLElement | undefined {
    const thumbs = Array.from(root.querySelectorAll<HTMLElement>('[data-lightbox-thumb]'));
    const wide = window.matchMedia('(min-width: 1024px)');
    // From here the category buttons fit on the same row as the counter and close button
    const extraWide = window.matchMedia('(min-width: 1280px)');
    let switching = false;
    let categoryButton: HTMLElement | undefined;

    const pswp = new PhotoSwipeModule({
      dataSource: photos.map((photo, i) => ({
        src: photo.src,
        msrc: photo.thumb,
        width: photo.width,
        height: photo.height,
        alt: photo.caption ?? '',
        caption: photo.caption,
        element: thumbs[i],
        thumbCropped: true,
      })),
      index,
      showHideAnimationType: animate ? 'zoom' : 'none',
      thumbSelector: '[data-lightbox-area]',
      bgOpacity: 0.96,
      returnFocus: false,
      // On touch screens a tap on the dark background closes (PhotoSwipe only toggles its controls)
      tapAction: (_point, event) => {
        const { classList } = event.target as HTMLElement;
        if (classList.contains('pswp__item') || classList.contains('pswp__zoom-wrap')) pswp.close();
        else pswp.element?.classList.toggle('pswp--ui-visible');
      },
      closeTitle: t('common.lightbox.close'),
      zoomTitle: t('common.lightbox.zoom'),
      arrowPrevTitle: t('common.lightbox.previous'),
      arrowNextTitle: t('common.lightbox.next'),
      errorMsg: t('common.lightbox.error'),
      // Room for the caption (and the thumbnail strip on desktop) below the photo
      paddingFn: () => {
        if (wide.matches) {
          return { top: categories && !extraWide.matches ? 104 : 56, bottom: 136, left: 72, right: 72 };
        }
        return { top: categories ? 104 : 48, bottom: 64, left: 0, right: 0 };
      },
    });

    pswp.on('uiRegister', () => {
      pswp.ui?.registerElement({
        name: 'caption',
        order: 9,
        isButton: false,
        appendTo: 'root',
        className: 'lightbox-caption',
        onInit: (el) => {
          el.setAttribute('aria-live', 'polite');
          const update = () => {
            el.textContent = (pswp.currSlide?.data as { caption?: string } | undefined)?.caption ?? '';
          };
          pswp.on('change', update);
          update();
        },
      });

      pswp.ui?.registerElement({
        name: 'strip',
        order: 8,
        isButton: false,
        appendTo: 'root',
        className: 'lightbox-strip',
        onInit: (el) => {
          const list = document.createElement('div');
          list.className = 'lightbox-strip__list';
          const buttons = photos.map((photo, i) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.tabIndex = -1;
            button.setAttribute('aria-label', t('common.lightbox.go-to-photo', { number: i + 1 }));
            const img = document.createElement('img');
            img.src = photo.thumb;
            img.alt = '';
            img.loading = 'lazy';
            img.decoding = 'async';
            button.append(img);
            button.addEventListener('click', () => pswp.goTo(i));
            list.append(button);
            return button;
          });
          el.append(list);

          scrollWithWheel(list);

          let first = true;
          const sync = () => {
            buttons.forEach((button, i) => {
              if (i === pswp.currIndex) button.setAttribute('aria-current', 'true');
              else button.removeAttribute('aria-current');
            });
            const current = buttons[pswp.currIndex];
            if (!current) return;
            const behavior = first ? 'auto' : 'smooth';
            first = false;
            requestAnimationFrame(() => {
              list.scrollTo({
                left: current.offsetLeft - (list.clientWidth - current.offsetWidth) / 2,
                behavior,
              });
            });
          };
          pswp.on('change', sync);
          sync();
        },
      });
      if (categories) {
        pswp.ui?.registerElement({
          name: 'categories',
          order: 7,
          isButton: false,
          appendTo: 'root',
          className: 'lightbox-categories',
          onInit: (el) => {
            el.setAttribute('role', 'group');
            el.setAttribute('aria-label', t('common.lightbox.categories'));
            const list = document.createElement('div');
            list.className = 'lightbox-categories__list';
            categories.items.forEach((item) => {
              const button = document.createElement('button');
              button.type = 'button';
              button.textContent = item.label;
              button.setAttribute('aria-pressed', String(item.id === categories.current));
              button.addEventListener('click', () => switchTo(item.id));
              list.append(button);
            });
            el.append(list);
            scrollWithWheel(el);

            const current = list.children[categories.items.findIndex((item) => item.id === categories.current)];
            if (current instanceof HTMLElement) {
              requestAnimationFrame(() => {
                el.scrollLeft = current.offsetLeft - (el.clientWidth - current.offsetWidth) / 2;
              });
              categoryButton = current;
            }
          },
        });
      }
    });

    // Make sure the thumbnail we shrink back to is on screen
    pswp.on('close', () => {
      const thumb = thumbs[pswp.currIndex];
      if (switching || !thumb) return;
      const { top, bottom } = thumb.getBoundingClientRect();
      if (top < 0 || bottom > window.innerHeight) thumb.scrollIntoView({ block: 'center' });
    });

    pswp.on('destroy', () => {
      if (activeLightbox === pswp) {
        activeLightbox = null;
        ownsLightbox = false;
      }
      if (!switching) thumbs[pswp.currIndex]?.focus({ preventScroll: true });
    });

    /** Shows another category in a new lightbox right on top of this one, so nothing flashes. */
    async function switchTo(id: string) {
      if (!categories || id === categories.current || switching) return;
      switching = true;
      try {
        const next = await categories.select(id);
        if (unmounted) return;
        const chip = show(PhotoSwipeModule, next.photos, 0, next.root, { ...categories, current: id }, false);
        pswp.element?.style.setProperty('visibility', 'hidden');
        dismiss(pswp);
        chip?.focus({ preventScroll: true });
      } catch (error) {
        switching = false;
        throw error;
      }
    }

    activeLightbox = pswp;
    ownsLightbox = true;
    pswp.init();
    // The instant opening above must not make closing instant too
    pswp.options.showHideAnimationType = 'zoom';
    return categoryButton;
  }

  onBeforeUnmount(() => {
    unmounted = true;
    if (ownsLightbox && activeLightbox) dismiss(activeLightbox);
  });

  return { toPhoto, open };
}
