import r2wc from '@r2wc/react-to-web-component';
import App from './App';
import cssText from './index.css?inline';

// Define the custom element with shadow DOM for style isolation
const WebChatWidget = r2wc(App, {
  props: {
    buttonStyle: 'string',
    buttonClass: 'string',
    dark: 'boolean',
  },
  shadow: 'open',
});

// Inject styles into shadow DOM and fix event handling
const originalConnectedCallback = WebChatWidget.prototype.connectedCallback;
WebChatWidget.prototype.connectedCallback = function () {
  originalConnectedCallback?.call(this);

  // Inject CSS into shadow root
  const style = document.createElement('style');
  style.textContent = cssText;
  this.shadowRoot?.prepend(style);

  // Fix wheel scrolling in Shadow DOM
  // Chrome doesn't properly handle native scroll for wheel events targeting
  // elements inside Shadow DOM when the scroll container is an ancestor
  this.shadowRoot?.addEventListener(
    'wheel',
    (e: WheelEvent) => {
      // Find the nearest scrollable ancestor of the event target
      let target = e.target as HTMLElement | null;
      while (target && target !== this.shadowRoot) {
        const style = window.getComputedStyle(target);

        // Check vertical scrollability
        const isVerticallyScrollable =
          (style.overflowY === 'auto' || style.overflowY === 'scroll') &&
          target.scrollHeight > target.clientHeight;

        // Check horizontal scrollability
        const isHorizontallyScrollable =
          (style.overflowX === 'auto' || style.overflowX === 'scroll') &&
          target.scrollWidth > target.clientWidth;

        // Handle vertical scroll
        if (isVerticallyScrollable && e.deltaY !== 0) {
          const canScrollUp = target.scrollTop > 0;
          const canScrollDown =
            target.scrollTop < target.scrollHeight - target.clientHeight;

          if (
            (e.deltaY < 0 && canScrollUp) ||
            (e.deltaY > 0 && canScrollDown)
          ) {
            target.scrollTop += e.deltaY;
            e.preventDefault();
            return;
          }
        }

        // Handle horizontal scroll
        if (isHorizontallyScrollable && e.deltaX !== 0) {
          const canScrollLeft = target.scrollLeft > 0;
          const canScrollRight =
            target.scrollLeft < target.scrollWidth - target.clientWidth;

          if (
            (e.deltaX < 0 && canScrollLeft) ||
            (e.deltaX > 0 && canScrollRight)
          ) {
            target.scrollLeft += e.deltaX;
            e.preventDefault();
            return;
          }
        }

        // Also handle shift+wheel for horizontal scroll (common pattern)
        if (isHorizontallyScrollable && e.shiftKey && e.deltaY !== 0) {
          const canScrollLeft = target.scrollLeft > 0;
          const canScrollRight =
            target.scrollLeft < target.scrollWidth - target.clientWidth;

          if (
            (e.deltaY < 0 && canScrollLeft) ||
            (e.deltaY > 0 && canScrollRight)
          ) {
            target.scrollLeft += e.deltaY;
            e.preventDefault();
            return;
          }
        }

        target = target.parentElement;
      }
    },
    { passive: false }
  );
};

// Register the custom element
customElements.define('ai-chat-widget', WebChatWidget);
