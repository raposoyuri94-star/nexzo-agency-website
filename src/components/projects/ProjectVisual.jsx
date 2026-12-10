import { assetUrl } from '../../config/site';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function ProjectVisual({ project, detail = false, eager = false }) {
  const visual = useRef(null);
  const join = !detail && project.previewJoin;

  useEffect(() => {
    const root = visual.current;
    const link = root.closest('a');
    const viewport = root.querySelector('.project-preview-viewport');
    const target = link || viewport;
    viewport.tabIndex = link ? -1 : 0;
    const media = gsap.matchMedia();
    media.add(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
      (context) => {
        let hovered = false;
        let focused = false;
        context.add('update', () => {
          const active = hovered || focused;
          const distance = Math.max(0, viewport.scrollHeight - viewport.clientHeight);
          gsap.to(viewport, {
            scrollTop: active ? distance : 0,
            duration: active ? Math.max(3, distance / 100) : 0.8,
            ease: active ? 'power1.inOut' : 'power2.out',
            overwrite: true,
          });
        });
        const enter = () => {
          hovered = true;
          context.update();
        };
        const leave = () => {
          hovered = false;
          context.update();
        };
        const focus = () => {
          focused = true;
          context.update();
        };
        const blur = () => {
          focused = false;
          context.update();
        };
        const stop = () => gsap.killTweensOf(viewport);
        target.addEventListener('pointerenter', enter);
        target.addEventListener('pointerleave', leave);
        target.addEventListener('focus', focus);
        target.addEventListener('blur', blur);
        viewport.addEventListener('wheel', stop, { passive: true });
        viewport.addEventListener('touchstart', stop, { passive: true });
        viewport.addEventListener('keydown', stop);
        return () => {
          target.removeEventListener('pointerenter', enter);
          target.removeEventListener('pointerleave', leave);
          target.removeEventListener('focus', focus);
          target.removeEventListener('blur', blur);
          viewport.removeEventListener('wheel', stop);
          viewport.removeEventListener('touchstart', stop);
          viewport.removeEventListener('keydown', stop);
          viewport.scrollTop = 0;
        };
      },
    );
    return () => media.revert();
  }, [project.id, detail]);

  return (
    <div ref={visual} className={`project-visual visual-${project.id}`}>
      <div className="browser-bar" aria-hidden="true">
        <span />
        <span />
        <span />
        <div>
          {project.name}
          {detail ? ' / detalhes' : ''}
        </div>
      </div>
      <div
        className="project-preview-viewport"
        role="region"
        aria-label={`Explorar capturas de ${project.name}`}
        tabIndex={-1}
      >
        <div
          className="project-preview-capture"
          style={join ? { aspectRatio: `${join.width} / ${join.firstEnd}` } : undefined}
        >
          <img
            src={assetUrl(detail ? project.detailImage : project.image)}
            alt=""
            loading={eager ? 'eager' : 'lazy'}
            width="1440"
            height="980"
          />
        </div>
        {!detail && (
          <div className="project-preview-capture">
            <img
              src={assetUrl(project.detailImage)}
              alt=""
              loading={eager ? 'eager' : 'lazy'}
              width="1440"
              height="980"
              style={join ? { marginTop: `-${(join.detailStart / join.width) * 100}%` } : undefined}
            />
          </div>
        )}
      </div>
    </div>
  );
}
