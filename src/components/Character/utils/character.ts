import * as THREE from "three";
import { DRACOLoader, GLTF, GLTFLoader } from "three-stdlib";
import { setCharTimeline, setAllTimeline } from "../../utils/GsapScroll";

const setCharacter = (
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera
) => {
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath("/draco/");
  loader.setDRACOLoader(dracoLoader);

  const loadCharacter = () => {
    return new Promise<GLTF | null>((resolve, reject) => {
      let character: THREE.Object3D;

      const onGltfLoaded = async (gltf: GLTF) => {
        character = gltf.scene;
        await renderer.compileAsync(character, camera, scene);
        character.traverse((child: any) => {
          if (child.isMesh) {
            const mesh = child as THREE.Mesh;
            child.castShadow = true;
            child.receiveShadow = true;
            mesh.frustumCulled = false;
          }
        });
        resolve(gltf);
        setCharTimeline(character, camera);
        setAllTimeline();

        const footR = character.getObjectByName("footR");
        if (footR) footR.position.y = 3.36;
        const footL = character.getObjectByName("footL");
        if (footL) footL.position.y = 3.36;

        dracoLoader.dispose();
      };

      // Load character.glb directly
      loader.load(
        "/models/character.glb",
        onGltfLoaded,
        undefined,
        (error) => {
          console.warn("Direct character.glb load failed, trying decrypting character.enc...", error);
          import("./decrypt")
            .then(({ decryptFile }) => {
              decryptFile("/models/character.enc", "Character3D#@")
                .then((encryptedBlob) => {
                  const blobUrl = URL.createObjectURL(new Blob([encryptedBlob]));
                  loader.load(blobUrl, onGltfLoaded, undefined, reject);
                })
                .catch(reject);
            })
            .catch(reject);
        }
      );
    });
  };

  return { loadCharacter };
};

export default setCharacter;
