import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function usePageMotion(scope) {
  const { pathname } = useLocation();

  useEffect(() => {
    const root = scope.current;
    const media = gsap.matchMedia();

    media.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        const select = gsap.utils.selector(root);
        const intro = select('.hero-copy > :not(h1), .page-intro > *');
        const words = select('.hero-word');
        const featured = select('.hero-featured-project');
        const secondary = select('.hero-secondary-project');
        const entrance = gsap.timeline({ defaults: { ease: 'power3.out' } });

        if (words.length) {
          entrance.from(
            words,
            {
              yPercent: 115,
              rotation: 5,
              transformOrigin: '0% 100%',
              duration: 1,
              stagger: 0.11,
              ease: 'power4.out',
              clearProps: 'transform,transformOrigin',
            },
            0.1,
          );
        }

        if (intro.length) {
          entrance.from(
            intro,
            {
              y: 22,
              opacity: 0,
              duration: 0.75,
              stagger: 0.075,
              clearProps: 'transform,opacity',
            },
            0,
          );
        }
        if (featured.length) {
          entrance.from(
            featured,
            {
              y: 38,
              rotation: -2,
              opacity: 0,
              duration: 1,
              clearProps: 'transform,opacity',
            },
            0.12,
          );
        }
        if (secondary.length) {
          entrance.from(
            secondary,
            {
              x: 26,
              opacity: 0,
              duration: 0.85,
              clearProps: 'transform,opacity',
            },
            0.3,
          );
        }

        // Move only decorative artwork; headings and controls stay stationary.
        select('.contact-orbit').forEach((orbit) => {
          gsap.fromTo(
            orbit,
            { rotation: -18, scale: 0.92 },
            {
              rotation: 18,
              scale: 1.05,
              ease: 'none',
              scrollTrigger: {
                trigger: orbit.closest('.contact-banner'),
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1,
              },
            },
          );
        });
      },
      root,
    );

    media.add(
      '(min-width: 1001px) and (prefers-reduced-motion: no-preference)',
      () => {
        const artwork = root.querySelector('.hero-work');
        if (!artwork) return;
        gsap.to(artwork, {
          y: -36,
          ease: 'none',
          scrollTrigger: {
            trigger: root.querySelector('.hero'),
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      },
      root,
    );

    return () => media.revert();
  }, [pathname, scope]);
}
