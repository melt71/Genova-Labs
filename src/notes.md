  const containerRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const container = containerRef.current;

    // Animate container to full screen on scroll
    gsap.to(container, {
      borderRadius: "0px",
      width: "100%",
      height: "100%",
      margin: "0px",
      ease: "power1.in",
      scrollTrigger: {
        trigger: container,
        start: "top top",
        end: "+=100%",
        scrub: 1,
        pin: true,
        markers: false,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  <div className='container1' ref={containerRef}>

    position: fixed;
    top: 10px;
    left: 10px;
    right: 10px; /* Add right positioning */
    height: 97vh;
    border-radius: 24px;
    width: auto; /* Let left/right define the width */
    margin: 0;
    overflow: hidden;
    z-index: 0;

           <div className="content-spacer"></div>