/* Strawberries from downloaded .glb models (src/config/models.ts). In its own
   file so visitors only download the model loader when a model is used. */

import { useMemo } from "react";
import { useGLTF } from "@react-three/drei/core/Gltf";
import type { GLTFLoader } from "three-stdlib";
import { MeshoptDecoder } from "meshoptimizer/decoder";
import { strawberryModels } from "@/config/models";
import type { QualitySettings } from "@/config/quality";
import { partsFromScene } from "../strawberry/berryParts";
import { InstancedBerries } from "./Strawberries";

const withMeshopt = (loader: GLTFLoader) => loader.setMeshoptDecoder(MeshoptDecoder);

export default function ModelBerries({ settings }: { settings: QualitySettings }) {
  // suspends until every listed model is ready
  const gltfs = useGLTF(strawberryModels.map((m) => m.url), false, false, withMeshopt);
  const variants = useMemo(
    () => gltfs.map((g, i) => partsFromScene(g.scene, strawberryModels[i].rotation, settings.physicalMaterials)),
    [gltfs, settings.physicalMaterials],
  );
  return <InstancedBerries variants={variants} count={settings.strawberries} pieces={settings.pieces} />;
}
