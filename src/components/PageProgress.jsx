import { useEffect, useRef } from 'react';

const PageProgress = () => {
  const progressWrapRef = useRef(null);
  const progressPathRef = useRef(null);

  useEffect(() => {
    const progressWrap = progressWrapRef.current;
    const progressPath = progressPathRef.current;
    if (!progressWrap || !progressPath) return;

    const offset = 50;
    const pathLength = progressPath.getTotalLength();

    // Initialize stroke styles
    progressPath.style.strokeDasharray = `${pathLength} ${pathLength}`;
    progressPath.style.strokeDashoffset = `${pathLength}`;
    progressPath.getBoundingClientRect(); // trigger layout
    progressPath.style.transition = 'stroke-dashoffset 10ms linear';

    // Scroll handler
    const handleScroll = () => {
      const scrollTop = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = pathLength - (scrollTop * pathLength) / height;
      progressPath.style.strokeDashoffset = `${progress}`;

      if (scrollTop >= offset) {
        progressWrap.classList.add('active-progress'); // Proway branding: show progress
      } else {
        progressWrap.classList.remove('active-progress');
      }
    };

    // Click handler: scroll to top
    const handleClick = (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    };

    window.addEventListener('scroll', handleScroll);
    progressWrap.addEventListener('click', handleClick);

    // Cleanup
    return () => {
      window.removeEventListener('scroll', handleScroll);
      progressWrap.removeEventListener('click', handleClick);
    };
  }, []);

  return (
    <div className="progress-wrap" ref={progressWrapRef} aria-label="Scroll to top">
      <svg
        className="progress-circle svg-content"
        width="100%"
        height="100%"
        viewBox="-1 -1 102 102"
      >
        <path
          d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98"
          ref={progressPathRef}
          stroke="#007bff" // Proway brand color (blue)
          strokeWidth="4"
          fill="none"
        />
      </svg>
    </div>
  );
};

export default PageProgress;
