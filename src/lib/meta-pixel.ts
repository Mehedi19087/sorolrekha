declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: (...args: unknown[]) => void;
  }
}

export const META_PIXEL_ID = import.meta.env.VITE_META_PIXEL_ID || "";

type PixelQueue = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  push: (...args: unknown[]) => void;
  queue: unknown[][];
  loaded: boolean;
  version: string;
};

export function initializeMetaPixel() {
  if (!META_PIXEL_ID) return;

  if (!window.fbq) {
    const enqueue = (...args: unknown[]) => {
      if (fbq.callMethod) {
        fbq.callMethod(...args);
      } else {
        fbq.queue.push(args);
      }
    };
    const fbq: PixelQueue = Object.assign(enqueue, {
      push: enqueue,
      queue: [],
      loaded: true,
      version: "2.0",
    });
    window.fbq = fbq;
    window._fbq ??= fbq;

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);
  }

  window.fbq("init", META_PIXEL_ID);
}

function generateEventId(prefix: string): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export function trackMetaEvent(
  eventName:
    | "PageView"
    | "ViewContent"
    | "InitiateCheckout"
    | "Lead"
    | "Contact"
    | "Purchase",
  params?: Record<string, unknown>
): string {
  const eventId = generateEventId(eventName.toLowerCase());

  if (typeof window !== "undefined" && typeof window.fbq === "function") {
    if (params) {
      window.fbq("track", eventName, params, { eventID: eventId });
    } else {
      window.fbq("track", eventName, {}, { eventID: eventId });
    }
  }

  return eventId;
}

export function trackViewContent(course: {
  slug: string;
  name: string;
  price: number;
  year: number;
}) {
  return trackMetaEvent("ViewContent", {
    content_ids: [course.slug],
    content_name: course.name,
    content_category: `NU Honours Year ${course.year} Math`,
    content_type: "product",
    value: course.price,
    currency: "BDT",
  });
}

export function trackInitiateCheckout(course: {
  slug: string;
  name: string;
  price: number;
}) {
  return trackMetaEvent("InitiateCheckout", {
    content_ids: [course.slug],
    content_name: course.name,
    content_type: "product",
    num_items: 1,
    value: course.price,
    currency: "BDT",
  });
}

export function trackLead(payload: {
  courseSlug?: string;
  courseName?: string;
  value?: number;
  method?: string;
}) {
  return trackMetaEvent("Lead", {
    content_name: payload.courseName || "General Inquiry",
    content_ids: payload.courseSlug ? [payload.courseSlug] : undefined,
    value: payload.value ?? 0,
    currency: "BDT",
    payment_method: payload.method || "manual",
  });
}

export function trackContact(channel: "whatsapp" | "messenger" | "phone" | "form") {
  return trackMetaEvent("Contact", {
    content_name: `Contact via ${channel}`,
  });
}
