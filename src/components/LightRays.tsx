"use client";
import React, { useRef, useEffect } from 'react';
import { Renderer, Program, Mesh, Triangle, Color, Vec2 } from 'ogl';

interface LightRaysProps {
    raysOrigin?: 'center' | 'top' | 'top-center' | 'top-left' | 'top-right' | 'bottom' | 'bottom-left' | 'bottom-right' | 'left' | 'right';
    raysColor?: string;
    raysSpeed?: number;
    lightSpread?: number;
    rayLength?: number;
    followMouse?: boolean;
    mouseInfluence?: number;
    noiseAmount?: number;
    distortion?: number;
    pulsating?: boolean;
    fadeDistance?: number;
    saturation?: number;
    className?: string;
    style?: React.CSSProperties;
}

const vert = `
attribute vec2 uv;
attribute vec2 position;
varying vec2 vUv;
void main() {
    vUv = uv;
    gl_Position = vec4(position, 0, 1);
}
`;

const frag = `
precision highp float;
varying vec2 vUv;

uniform float uTime;
uniform vec2 uMouse;
uniform vec2 uResolution;
uniform vec3 uColor;
uniform float uSpeed;
uniform float uSpread;
uniform float uLength;
uniform float uNoise;
uniform float uDistortion;
uniform float uFade;
uniform bool uPulsating;
uniform vec2 uOrigin;
uniform float uMouseInfluence;

// Simple pseudo-random noise
float random(vec2 st) {
    return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
}

// 2D Noise
float noise(vec2 st) {
    vec2 i = floor(st);
    vec2 f = fract(st);
    float a = random(i);
    float b = random(i + vec2(1.0, 0.0));
    float c = random(i + vec2(0.0, 1.0));
    float d = random(i + vec2(1.0, 1.0));
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(a, b, u.x) + (c - a)* u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
}

void main() {
    vec2 p = vUv;
    
    // Calculate direction to origin
    vec2 dir = p - uOrigin;
    float dist = length(dir);
    float angle = atan(dir.y, dir.x);

    // Mouse influence
    vec2 mouseOffset = (uMouse / uResolution) - 0.5;
    angle += mouseOffset.x * uMouseInfluence * 0.5;
    
    // Ray pattern based on angle + noise
    float ray = noise(vec2(angle * (10.0 + uSpread * 10.0), uTime * uSpeed * 0.1));
    
    // Sharpen rays
    ray = smoothstep(0.4, 0.6 + uNoise * 0.2, ray);
    
    // Radial fade (length)
    float fade = 1.0 - smoothstep(0.0, uLength, dist);
    
    // Additional fade out at edges if requested
    fade *= (1.0 - smoothstep(uFade, 1.0, dist));
    
    // Pulsating effect
    if (uPulsating) {
        fade *= (0.8 + 0.2 * sin(uTime * 2.0));
    }

    vec3 color = uColor * ray * fade;
    
    // Apply contrast / saturation adjustment implicitly by mixing
    gl_FragColor = vec4(color, ray * fade); // Premultiplied alpha-ish
}
`;

const LightRays: React.FC<LightRaysProps> = ({
    raysOrigin = 'top-center',
    raysColor = '#ffffff',
    raysSpeed = 1,
    lightSpread = 0.5,
    rayLength = 3,
    followMouse = true,
    mouseInfluence = 0.1,
    noiseAmount = 0,
    distortion = 0,
    pulsating = false,
    fadeDistance = 1,
    saturation = 1,
    className,
    style
}) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const mouseRef = useRef<Vec2>(new Vec2(0, 0));

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const canvas = document.createElement('canvas');
        const options = { alpha: true, premultipliedAlpha: false };
        let geometry: Triangle | undefined;
        let program: Program | undefined;
        let animationId = 0;
        let stopped = false;

        const stop = () => {
            if (stopped) return;
            stopped = true;
            cancelAnimationFrame(animationId);
            window.removeEventListener('resize', resize);
            window.removeEventListener('mousemove', move);
            canvas.removeEventListener('webglcontextlost', stop);
            canvas.remove();
            geometry?.remove();
            program?.remove();
        };

        // Probe the same canvas OGL will use. OGL assumes getContext succeeded.
        function makeRenderer() {
            if (!canvas.getContext('webgl2', options) && !canvas.getContext('webgl', options)) return;
            return new Renderer({ canvas, ...options, dpr: window.devicePixelRatio });
        }

        let renderer: Renderer | undefined;
        function resize() {
            try {
                renderer?.setSize(container!.clientWidth, container!.clientHeight);
                program?.uniforms.uResolution.value.set(canvas.width, canvas.height);
            } catch {
                stop();
            }
        }

        function move(event: MouseEvent) {
            const rect = container!.getBoundingClientRect();
            mouseRef.current.set(event.clientX - rect.left, rect.bottom - event.clientY);
        }

        try {
            renderer = makeRenderer();
            if (!renderer) return;
            const gl = renderer.gl;
            geometry = new Triangle(gl);
            const originX = raysOrigin.includes('left') ? -0.2 : raysOrigin.includes('right') ? 1.2 : 0.5;
            const originY = raysOrigin === 'top-center' ? 1.1 :
                raysOrigin.includes('top') ? 1.2 : raysOrigin.includes('bottom') ? -0.2 : 0.5;

            const rays = new Program(gl, {
                vertex: vert,
                fragment: frag,
                uniforms: {
                    uTime: { value: 0 },
                    uMouse: { value: mouseRef.current },
                    uResolution: { value: new Vec2(gl.canvas.width, gl.canvas.height) },
                    uColor: { value: new Color(raysColor) },
                    uSpeed: { value: raysSpeed },
                    uSpread: { value: lightSpread },
                    uLength: { value: rayLength },
                    uNoise: { value: noiseAmount },
                    uDistortion: { value: distortion },
                    uFade: { value: fadeDistance },
                    uPulsating: { value: pulsating ? 1 : 0 },
                    uOrigin: { value: new Vec2(originX, originY) },
                    uMouseInfluence: { value: mouseInfluence }
                },
                transparent: true,
            });
            program = rays;
            if (!gl.getProgramParameter(rays.program, gl.LINK_STATUS)) {
                stop();
                return;
            }
            const mesh = new Mesh(gl, { geometry, program: rays });
            renderer.setSize(container.clientWidth, container.clientHeight);
            rays.uniforms.uResolution.value.set(canvas.width, canvas.height);
            container.appendChild(canvas);
            canvas.addEventListener('webglcontextlost', stop, { once: true });
            window.addEventListener('resize', resize);
            if (followMouse) window.addEventListener('mousemove', move);

            const draw = (time: number) => {
                if (gl.isContextLost()) {
                    stop();
                    return;
                }
                try {
                    rays.uniforms.uTime.value = time * 0.001;
                    rays.uniforms.uMouse.value = mouseRef.current;
                    renderer!.render({ scene: mesh });
                    animationId = requestAnimationFrame(draw);
                } catch {
                    stop();
                }
            };
            animationId = requestAnimationFrame(draw);
        } catch {
            stop();
        }
        return stop;
    }, [raysOrigin, raysColor, raysSpeed, lightSpread, rayLength, followMouse, mouseInfluence, noiseAmount, distortion, pulsating, fadeDistance, saturation]);

    return (
        <div
            ref={containerRef}
            aria-hidden="true"
            className={className}
            style={{ ...style, width: '100%', height: '100%', position: 'absolute', top: 0, left: 0, pointerEvents: 'none', zIndex: 0 }}
        />
    );
};

export default LightRays;
