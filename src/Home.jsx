import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useState, useRef } from "react";

const Home = () => {
  const [xMove, setXMove] = useState(0);

  const [rotateDeg, setRotateDeg] = useState(0);

  const random = gsap.utils.random(-500, 500, 100);
  const randomRotate = gsap.utils.random(-360, 360, 90);

  const boxRef = useRef(null);

  useGSAP(() => {
    gsap.to(boxRef.current, {
      x: xMove,
      rotate: rotateDeg,
      duration: 1,
      delay: 1,
    });
  },[xMove, rotateDeg]);

  return (
    <>
      <h1>
        Variables and contextsafe , Triggering anmimation when react state
        changes
      </h1>
      <main>
        <button onClick={() => { setXMove(random); setRotateDeg(randomRotate)}}>Animate me</button>
        <div ref={boxRef} className="home-box">{random}  and {randomRotate}<sup>0</sup></div>
      </main>
    </>
  );
};

export default Home;
