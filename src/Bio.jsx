import React from 'react'
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LocomotiveScroll from "locomotive-scroll";
import "locomotive-scroll/dist/locomotive-scroll.css";
import bgvideo from "./bg.mp4"
import "./Bio.css"
import "./index.css"
import Button from "./Button.jsx"
import Textcomp from "./component/Textcomp.jsx"
import Aisvg from "./ai.svg"
import Chemsvg from "./chemistry.svg"
import Ogensvg from "./optogenetics.svg"
import imgdoc from "./imgdoc.jpg"
import Newsroom from "./component/Newsroom.jsx"


gsap.registerPlugin(ScrollTrigger);

export default function Bio() {
  const videoWrapperRef = useRef(null);
  const overlayRef = useRef(null);
  const containerRef = useRef(null);
  const heroTitleRef = useRef(null);
  const heroSubtitleRef = useRef(null);
  const heroCtaRef = useRef(null);
  const trackRef = useRef(null);

  // Refs for card animations
  const cardContainerRef = useRef(null);
  const box1Ref = useRef(null);
  const box2Ref = useRef(null);
  const box3Ref = useRef(null);

  const optoImgRef = useRef(null);
  const optoTextRef = useRef(null);
  const optoDescRef = useRef(null);
  const chemImgRef = useRef(null);
  const chemTextRef = useRef(null);
  const chemDescRef = useRef(null);
  const aiImgRef = useRef(null);
  const aiTextRef = useRef(null);
  const aiDescRef = useRef(null);

  useEffect(() => {
    const locomotiveScroll = new LocomotiveScroll({
      lenisOptions: {
        wrapper: window,
        content: document.documentElement,
        lerp: 0.1,
        duration: 1.2,
        smoothWheel: true,
      },
    });

    if (locomotiveScroll.lenis) {
      locomotiveScroll.lenis.on("scroll", ScrollTrigger.update);
    }

    return () => {
      if (locomotiveScroll) {
        locomotiveScroll.destroy();
      }
    };
  }, []);

  useEffect(() => {
    const tl = gsap.timeline();

    tl.fromTo(
      [heroTitleRef.current, heroSubtitleRef.current, heroCtaRef.current],
      {
        y: 50,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        stagger: 0.2,
        ease: "power3.out",
        delay: 0.2,
      }
    );
  }, []);

  useEffect(() => {
    // Animate only video wrapper on scroll
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".container1",
        start: "top top",
        end: "bottom top",
        scrub: 1.5,
        pin: true,
        // markers: true, // Uncomment for debugging
      }
    });

    // Animate container height
    tl.to(containerRef.current, {
      height: "100%",
      ease: "none",
    }, 0);

    // Animate video wrapper - remove all margins and border radius
    tl.to(videoWrapperRef.current, {
      top: 0,
      bottom: 0,
      left: 0,
      right: 0,
      borderRadius: 0,
    }, 0);

    // Darken overlay as you scroll
    tl.to(overlayRef.current, {
      opacity: 0.7,
    }, 0);

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".card-container",
        start: "top 80%",
      }
    });

    tl.fromTo(
      [box1Ref.current, box2Ref.current, box3Ref.current],
      { scaleX: 0, transformOrigin: "left" },
      { scaleX: 1, duration: 1, stagger: 0.2, ease: "power3.out" }
    )
      .fromTo(
        [optoImgRef.current, optoTextRef.current, optoDescRef.current, chemImgRef.current, chemTextRef.current, chemDescRef.current, aiImgRef.current, aiTextRef.current, aiDescRef.current],
        {
          y: 50,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          stagger: 0.1,
          ease: "power3.out",
        },
        "-=0.5"
      );
  }, []);

    useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const content = track.innerHTML;

    while (track.scrollWidth < window.innerWidth * 2) {
      track.innerHTML += content;
    }
  }, []);

  return (
    <>
      <div className='main'>
        <div className='container1' ref={containerRef}>
          {/* Video background - centered with controllable height */}
          <div className="video-wrapper" ref={videoWrapperRef}>
            <video
              src={bgvideo}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
            />
            <div className="overlay" ref={overlayRef}></div>
          </div>

          {/* Hero content - animated on mount */}
          <div className="hero-content">
            <h1 className="hero-title" ref={heroTitleRef}>
              Engineering the future of aging medicine.
            </h1>

            <div className="hero-subtitle" ref={heroSubtitleRef}>
              <p>
                We unravel complex biology with optogenetics, chemistry, and AI for small
                molecule therapeutic discovery.
              </p>
            </div>

            <div className="hero-cta" ref={heroCtaRef}>
              <Button variant="primary" size="large">Discover our platform</Button>
            </div>

          </div>
        </div>

        {/* Content spacer for scroll effect */}
        <div className="content-spacer"></div>
        <div className="main1">
          <div className='sec-text'>
            <Textcomp>The integrated platform</Textcomp>
            <div className='sec-text-content'>
              <h3>Combining synthetic biology, chemistry, and AI into an <span className="highlight">engine of discovery.</span></h3>
              <p>Our platform enables precise, dynamic control of biological targets and pathways, generating high-fidelity datasets that, combined with advanced AI, unlock systematic exploration of previously inaccessible chemical space. At its core are our ultra-large, in-house aging datasets, which provide a rich foundation for target identification and therapeutic discovery.</p>
              <Button variant="primary" size="large">Discover our platform</Button>
            </div>
          </div>
          <div className='card-container' ref={cardContainerRef}>
            <div className='cont-box' ref={box1Ref}>
              <p className="cont-box-number">01</p>
              <img src={Ogensvg} alt="" className='imagesvg' ref={optoImgRef} />
              <div className='cont-box-text-container'>
                <p className='cont-box-text' ref={optoTextRef}>Optogenetics</p>
                <p className='cont-box-text1' ref={optoDescRef}>We harness light to control biology with unmatched precision.</p>
              </div>
            </div>
            <div className='cont-box1' ref={box2Ref}>
              <p className="cont-box-number2">02</p>
              <img src={Chemsvg} alt="" className='imagesvg' ref={chemImgRef} />
              <div className='cont-box-text-container'>
                <p className='cont-box-text2' ref={chemTextRef}>Chemistry</p>
                <p className='cont-box-text12' ref={chemDescRef}>We apply the latest chemistry tools to optimize our drug discovery.</p>
              </div>
            </div>
            <div className='cont-box2' ref={box3Ref}>
              <p className="cont-box-number">03</p>
              <img src={Aisvg} alt="" className='imagesvg' ref={aiImgRef} />
              <div className='cont-box-text-container'>
                <p className='cont-box-text' ref={aiTextRef}>AI</p>
                <p className='cont-box-text1' ref={aiDescRef}>We power our platform with an AI engine fueled by differentiated datasets.</p>
              </div>
            </div>
            
          </div>
          <div class="marquee">
            <div className="track" ref={trackRef}>
              <span>Rewriting the biology of aging –</span>
            </div>
          </div>

        </div>
        <div className='main2'>
          <Textcomp>Our Company</Textcomp>
          <div className='sec-text0'>
            <div className="img-box">
              <img src={imgdoc} alt="" />
            </div>
            <div className='sec-text-content0'>
              <h3>Bold research to unlock small molecule discovery for human health and aging.</h3>
              <p>We’re building a pipeline of novel small-molecule therapies by decoding complex biology using optogenetics, chemistry, and AI. Grounded in breakthrough research from our scientific co-founder, Prof. Jim Collins at MIT, and driven by a world-class team, we’re expanding what’s possible in understanding and engineering biology.</p>
              <Button variant="primary" size="large">Learn More About Us</Button>
            </div>
          </div>
          <Newsroom />
        </div>
      </div>
    </>
  )
}