'use client';

import { useEffect } from 'react';

const TILE_SELECTOR = [
  '.next-service-card', '.next-feature-card', '.next-client-card', '.next-principle-card',
  '.next-project-card', '.next-cta-card', '.next-form-card', '.next-certification-training',
  '.next-certification-card', '.next-stack-specialist-card', '.next-account-card',
  '.next-case-study-preview', '.next-innovation-overview-board', '.next-innovation-preview-card',
  '.next-feedback-card', '.next-feedback-form', '.next-feedback-signin', '.next-project-logo-panel',
  '.manga-portrait-panel', '.manga-story-panel', '.manga-project-cover', '.manga-craft-panel',
  '.manga-next-chapter',
].join(',');

/** Applies a single, route-safe reveal treatment to every existing tile surface. */
export function TileMotion({ routeKey }: { routeKey: string }) {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('next-tile-visible');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );

    const register = (element: Element) => {
      if (!(element instanceof HTMLElement) || element.classList.contains('next-tile-ready')) return;
      element.classList.add('next-tile-ready');
      // The contact card can be opened directly through a URL hash. Never leave it
      // hidden while the browser completes that navigation.
      if (reduceMotion || element.id === 'send-message') element.classList.add('next-tile-visible');
      else observer.observe(element);
    };

    const scan = (root: ParentNode) => root.querySelectorAll(TILE_SELECTOR).forEach(register);
    scan(document);

    const mutations = new MutationObserver((records) => {
      records.forEach((record) => record.addedNodes.forEach((node) => {
        if (!(node instanceof Element)) return;
        if (node.matches(TILE_SELECTOR)) register(node);
        scan(node);
      }));
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
    };
  }, [routeKey]);

  return null;
}
