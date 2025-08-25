import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useRef } from "react";
import Home from "./Home";

const App = () => {
  const boxRef = useRef();
  const box2Ref = useRef();
  const box3Ref = useRef();
  const box4Ref = useRef();

  const tl = gsap.timeline();

  useGSAP(() => {
    gsap.to(boxRef.current, {
      x: 660,
      delay: 1,
      duration: 2,
      rotate: 360,
      backgroundColor: "blue",
    });

    gsap.from(box2Ref.current, {
      x: 660,
      delay: 1,
      duration: 2,
      rotate: 360,
      backgroundColor: "blue",
    });

    tl.to(box3Ref.current, {
      x: 1200,
      delay: 1,
      duration: 2,
      rotate: 360,
      borderRadius: "50%",
    });

    tl.to(box4Ref.current, {
      x: 1200,
      delay: 1,
      duration: 2,
      rotate: 360,
      borderRadius: "10px",
    });

    gsap.to(".sqaure1",{
      rotate:360,
      duration:2,
      delay:1,
    })

    
  });

  useGSAP(() => {
    gsap.to(".circle1",{
      rotate:180,
      duration:2,
      delay:1
    })
  }, {scope: ".container-2"})

  return (
    <>
      {/* basic gsap example */}
      <h1>Basic GSAP example ...</h1>
      <div className="basic-gsap">
        <div ref={boxRef} className="box"></div>
        <div ref={box2Ref} className="box2"></div>
      </div>
      {/* timeline example*/}
      <hr className="horizonal-line" />
      <h1>GSAP Timeline example ...</h1>
      <div className="timeline-example">
        <div ref={box3Ref} className="box3"></div>
        <div ref={box4Ref} className="box4"></div>
      </div>
      {/* scope example */}
      <hr className="horizonal-line" />
      <h1>GSAP Scope example ...</h1>
      <div className="main">
        <div className="container-1">
          <div className="sqaure1"></div>
          <div className="circle1"></div>
        </div>
        <div className="container-2">
          <div className="sqaure1"></div>
          <div className="circle1"></div>
        </div>
      </div>
      <hr className="horizonal-line" />
      <Home/>
    </>
  );
};

export default App;
