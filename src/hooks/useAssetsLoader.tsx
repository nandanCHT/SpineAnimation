import { useState, useEffect } from "react";
import { Assets, settings, SCALE_MODES } from "pixi.js";
import { TextureAtlas } from "pixi-spine";
import "pixi-spine"; // Loaders register karne ke liye zaroori hai

interface SpineData {
  spineAtlas: TextureAtlas;
  spineData: any;
}
export interface Characters {
  coinSpine: SpineData;
}
export interface LoadedTextures {
  characters: Characters;
}
const useAssetsLoader = () => {
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [loadedTextures, setLoadedTextures] = useState<LoadedTextures | null>(
    null,
  );
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const loadAssets = async () => {
      // Pixi Settings
      settings.SCALE_MODE = SCALE_MODES.LINEAR;
      if (settings.RENDER_OPTIONS) {
        settings.RENDER_OPTIONS.antialias = true;
      }

      try {
        await Assets.load(["/animations/rocket_queen.json"]);

        const textures: LoadedTextures = {
          characters: {
            coinSpine: Assets.cache.get("/animations/rocket_queen.json"),
          },
        };

        setLoadedTextures(textures);
        setIsLoaded(true);
      } catch (err) {
        console.error("Error while loading assets", err);
        setError(err as Error);
        setIsLoaded(false);
      }
    };

    loadAssets();
  }, []);

  return { isLoaded, loadedTextures, error };
};

export default useAssetsLoader;
