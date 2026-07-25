import { useEffect, useRef } from "react";
import { Application } from "pixi.js";
import useAssetsLoader from "../hooks/useAssetsLoader";
import { Wrapper } from "./Wrapper";

const Canvas = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const appRef = useRef<Application | null>(null);
  const wrapperRef = useRef<Wrapper | null>(null);
  const { isLoaded, loadedTextures, error } = useAssetsLoader();
  useEffect(() => {
    if (!isLoaded || !loadedTextures || !canvasRef.current || !containerRef.current) return;
    const app = new Application({
      view: canvasRef.current,
      backgroundAlpha: 0,
      width: containerRef.current.clientWidth,
      height: containerRef.current.clientHeight,
      resolution: window.devicePixelRatio || 1,
      antialias: true,
      autoDensity: true,
    });
    
    appRef.current = app;
    const wrapper = new Wrapper(app, loadedTextures.characters.coinSpine);
    wrapperRef.current = wrapper;
    app.stage.addChild(wrapper);
    const handleResize = () => {
      if (containerRef.current && appRef.current) {
        appRef.current.renderer.resize(
          containerRef.current.clientWidth,
          containerRef.current.clientHeight
        );
        wrapper.resize(); 
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      app.destroy(true, { children: true, texture: true });
    };
  }, [isLoaded, loadedTextures]);

  if (error) return <div style={{color: 'red'}}>Error: {error.message}</div>;
  if (!isLoaded) return <div>Loading Game Assets...</div>;

  return (
    <div 
      ref={containerRef} 
      style={{ 
        width: "100%", 
        height: "100vh", 
        background: "#D9D9D933",

      }}
    >
      <canvas ref={canvasRef} style={{ display: "block" }} />
      <button 
        onClick={() => wrapperRef.current?.playCoin()}
        style={{ 
          position: "absolute", 
          bottom: "5rem", 
          left: "50%", 
          transform: "translateX(-50%)",
          padding: "10px 20px",
          cursor: "pointer",
          zIndex: 10 
        }}
      >
        PLAY COIN ANIMATION
      </button>
    </div>
  );
};

export default Canvas;