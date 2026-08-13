const fragmentShader = `
uniform vec3 color;

void main() {
    if ( length( gl_PointCoord - vec2(0.5, 0.5) ) > 0.475) discard;

    gl_FragColor = vec4(color, 1.0);
}

`

export default fragmentShader;

    // float d = length(gl_PointCoord - vec2(0.5));
    // float alpha = 1.0 - smoothstep(0.15, 0.5, d);