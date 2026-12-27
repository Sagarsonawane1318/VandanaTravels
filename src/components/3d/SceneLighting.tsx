/** Daylight-studio direct light: a soft overhead key and two cool side fills. */
export function SceneLighting() {
  return (
    <>
      <ambientLight intensity={0.9} color="#ffffff" />
      <directionalLight position={[3, 7, 5]} intensity={2} color="#ffffff" />
      <directionalLight position={[-6, 3, -4]} intensity={1.1} color="#a9c8ff" />
    </>
  );
}
