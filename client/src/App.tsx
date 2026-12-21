import { ArcRotateCamera } from '@babylonjs/core/Cameras/arcRotateCamera';
import { StandardMaterial } from '@babylonjs/core/Materials/standardMaterial';
import { Color3, Color4 } from '@babylonjs/core/Maths/math.color';
import { Vector3 } from '@babylonjs/core/Maths/math.vector';
import { HemisphericLight } from '@babylonjs/core/Lights/hemisphericLight';
import { MeshBuilder } from '@babylonjs/core/Meshes/meshBuilder';
import { Engine } from '@babylonjs/core/Engines/engine';
import { Scene } from '@babylonjs/core/scene';
import { useEffect, useRef, useState } from 'react';
import { APPLICATION_VERSION } from '@madada/shared';

type SceneStatus = 'checking' | 'running' | 'unsupported' | 'failed';

const UNSUPPORTED_MESSAGE =
  'This browser cannot start MADADA because WebGL 2 is unavailable. Enable browser hardware acceleration or try a supported desktop browser.';

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [sceneStatus, setSceneStatus] = useState<SceneStatus>('checking');
  const [sceneError, setSceneError] = useState<string | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      setSceneStatus('failed');
      setSceneError('The 3D canvas could not be created.');
      return;
    }

    const capabilityCanvas = document.createElement('canvas');
    if (capabilityCanvas.getContext('webgl2') === null) {
      setSceneStatus('unsupported');
      return;
    }

    let engine: Engine | undefined;
    let scene: Scene | undefined;
    let resizeHandler: (() => void) | undefined;

    try {
      engine = new Engine(canvas, true, {
        preserveDrawingBuffer: false,
        stencil: true,
      });
      scene = new Scene(engine);
      scene.useRightHandedSystem = true;
      scene.clearColor = new Color4(0.055, 0.078, 0.098, 1);

      const camera = new ArcRotateCamera(
        'validation-camera',
        -Math.PI / 3,
        Math.PI / 3,
        7,
        new Vector3(0, 0.5, 0),
        scene,
      );
      camera.lowerRadiusLimit = 4;
      camera.upperRadiusLimit = 12;
      camera.wheelPrecision = 60;
      camera.attachControl(canvas, true);

      const light = new HemisphericLight('validation-light', new Vector3(0, 1, 0), scene);
      light.intensity = 0.9;

      const ground = MeshBuilder.CreateGround('validation-ground', { width: 8, height: 8 }, scene);
      const groundMaterial = new StandardMaterial('validation-ground-material', scene);
      groundMaterial.diffuseColor = new Color3(0.18, 0.28, 0.29);
      ground.material = groundMaterial;

      const testMesh = MeshBuilder.CreateBox('validation-mesh', { size: 1.25 }, scene);
      testMesh.position.y = 0.7;
      const testMaterial = new StandardMaterial('validation-mesh-material', scene);
      testMaterial.diffuseColor = new Color3(0.83, 0.57, 0.3);
      testMesh.material = testMaterial;

      engine.runRenderLoop(() => scene?.render());
      resizeHandler = () => engine?.resize();
      window.addEventListener('resize', resizeHandler);
      setSceneStatus('running');
    } catch {
      scene?.dispose();
      engine?.dispose();
      scene = undefined;
      engine = undefined;
      setSceneStatus('failed');
      setSceneError(
        'The browser reported WebGL 2 support, but Babylon.js could not start the scene.',
      );
    }

    return () => {
      if (resizeHandler) {
        window.removeEventListener('resize', resizeHandler);
      }
      engine?.stopRenderLoop();
      scene?.dispose();
      engine?.dispose();
    };
  }, []);

  const statusMessage =
    sceneStatus === 'running'
      ? 'Technical validation scene running'
      : sceneStatus === 'unsupported'
        ? UNSUPPORTED_MESSAGE
        : sceneStatus === 'failed'
          ? (sceneError ?? 'The technical validation scene could not start.')
          : 'Checking WebGL 2 support…';

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand-lockup">
          <span className="brand-mark" aria-hidden="true">
            M
          </span>
          <div>
            <h1>MADADA</h1>
            <p>Local development foundation</p>
          </div>
        </div>
        <span className="version-tag">v{APPLICATION_VERSION}</span>
      </header>

      <section className="scene-panel" aria-label="3D technical validation scene">
        <canvas ref={canvasRef} aria-label="Babylon.js WebGL 2 validation scene" />
        <div
          className={`scene-status scene-status--${sceneStatus}`}
          role="status"
          aria-live="polite"
        >
          <span className="status-indicator" aria-hidden="true" />
          {statusMessage}
        </div>
        <div className="scene-caption">
          <span>Rendering foundation</span>
          <span>Test geometry only</span>
        </div>
      </section>

      <footer className="page-footer">
        <p>This is a technical validation scene, not the MADADA game world.</p>
        <p>WebGL 2 baseline · Local only</p>
      </footer>
    </main>
  );
}
