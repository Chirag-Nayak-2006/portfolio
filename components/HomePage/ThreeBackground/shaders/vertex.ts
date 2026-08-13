const vertexShader = `
attribute float scale;
uniform float uTime;
void main() {
    vec3 pos = position;

    float waveX =
        sin(pos.x * 0.3 + uTime) * 1.0;

    float waveZ =
        sin(pos.z * 0.5 + uTime) * 1.0;

    pos.y = waveX + waveZ;

    float scale =
        (waveX + 1.0) * 0.5 +
        (waveZ + 1.0) * 0.75;

    vec4 mvPosition =
        modelViewMatrix * vec4(pos, 1.0);

    gl_PointSize = scale * ( 200.0 / - mvPosition.z );

    gl_Position =
        projectionMatrix * mvPosition;
}
`

export default vertexShader;