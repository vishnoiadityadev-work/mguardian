import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import '../../styles/hero-visual.css';

const MainCanvas = lazy(() => import('./MainCanvas'));
const SCENE_QUERY = '(prefers-reduced-motion: no-preference)';

function canAnimateHero() {
  return window.matchMedia(SCENE_QUERY).matches && !navigator.connection?.saveData && !document.hidden;
}

function subscribeToScenePreference(notify) {
  const media = window.matchMedia(SCENE_QUERY);
  const connection = navigator.connection;
  media.addEventListener('change', notify);
  connection?.addEventListener?.('change', notify);
  document.addEventListener('visibilitychange', notify);
  return () => {
    media.removeEventListener('change', notify);
    connection?.removeEventListener?.('change', notify);
    document.removeEventListener('visibilitychange', notify);
  };
}

function scheduleAfterPageLoad(start) {
  let cancelIdle = () => {};

  const onLoad = () => {
    if (window.requestIdleCallback) {
      const task = window.requestIdleCallback(start, { timeout: 1500 });
      cancelIdle = () => window.cancelIdleCallback(task);
    } else {
      const task = window.setTimeout(start, 250);
      cancelIdle = () => window.clearTimeout(task);
    }
  };

  if (document.readyState === 'complete') {
    onLoad();
  } else {
    window.addEventListener('load', onLoad, { once: true });
  }

  return () => {
    window.removeEventListener('load', onLoad);
    cancelIdle();
  };
}

class SceneBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onFailure();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function HeroVisual({ paused }) {
  const stage = useRef(null);
  const canAnimate = useSyncExternalStore(subscribeToScenePreference, canAnimateHero, () => false);
  const [inView, setInView] = useState(false);
  const [requested, setRequested] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const onReady = useCallback(() => setReady(true), []);
  const onFailure = useCallback(() => setFailed(true), []);

  useEffect(() => {
    if (!canAnimate || failed) return;
    const panel = stage.current;
    const header = document.querySelector('.site-header');
    let observer;
    const watchPanel = () => {
      observer?.disconnect();
      const headerHeight = Math.ceil(header?.getBoundingClientRect().height ?? 0);
      observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting && entry.intersectionRect.height > 1), {
        rootMargin: `-${headerHeight + 1}px 0px 0px`,
      });
      observer.observe(panel);
    };
    watchPanel();
    const sizeObserver = new ResizeObserver(watchPanel);
    if (header) sizeObserver.observe(header);
    return () => {
      observer.disconnect();
      sizeObserver.disconnect();
    };
  }, [canAnimate, failed]);

  const renderScene = canAnimate && inView && !paused && !failed;
  useEffect(() => {
    if (!renderScene || requested) return;
    return scheduleAfterPageLoad(() => setRequested(true));
  }, [renderScene, requested]);

  // Keep the prepared scene for a quick resume, but don't draw offscreen.
  const showCanvas = ready && renderScene;

  return (
    <div className="site-hero-visual" ref={stage} aria-hidden="true">
      <div className="guardian-emblem-preview" data-visible={!showCanvas}>
        <div className="guardian-emblem-preview__mark" />
      </div>
      {requested && !failed && (
        <div className="guardian-hero-canvas" data-visible={showCanvas}>
          <SceneBoundary onFailure={onFailure}>
            <Suspense fallback={null}>
              <MainCanvas renderScene={renderScene} onReady={onReady} onFailure={onFailure} />
            </Suspense>
          </SceneBoundary>
        </div>
      )}
    </div>
  );
}
