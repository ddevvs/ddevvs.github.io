import { Environment, Float, Lightformer } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'

interface HeroSceneProps {
  isMobile: boolean
  reducedMotion: boolean
  onContextLost?: () => void
}

function createFresnelMaterial(color: string, power = 2.6, intensity = 1.25): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(color) },
      uPower: { value: power },
      uIntensity: { value: intensity },
      uTime: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vNormal;
      varying vec3 vViewPosition;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vViewPosition = -mvPosition.xyz;
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uPower;
      uniform float uIntensity;
      uniform float uTime;
      varying vec3 vNormal;
      varying vec3 vViewPosition;
      void main() {
        vec3 viewDir = normalize(vViewPosition);
        float fresnel = pow(1.0 - max(dot(vNormal, viewDir), 0.0), uPower);
        float pulse = 0.88 + 0.12 * sin(uTime * 1.4);
        gl_FragColor = vec4(uColor * uIntensity * pulse, fresnel * 0.9);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.FrontSide,
  })
}

function createRadialGlowTexture(innerColor: string, midColor: string): THREE.CanvasTexture {
  const size = 256
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
    grad.addColorStop(0, innerColor)
    grad.addColorStop(0.32, midColor)
    grad.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, size, size)
  }
  const tex = new THREE.CanvasTexture(canvas)
  tex.needsUpdate = true
  return tex
}

function QuantumSculpture({ isMobile, reducedMotion }: { isMobile: boolean; reducedMotion: boolean }) {
  const rootRef = useRef<THREE.Group>(null)
  const coreRef = useRef<THREE.Mesh>(null)
  const innerCoreRef = useRef<THREE.Mesh>(null)
  const wireRef = useRef<THREE.LineSegments>(null)
  const ring1Ref = useRef<THREE.Group>(null)
  const ring2Ref = useRef<THREE.Group>(null)
  const ring3Ref = useRef<THREE.Group>(null)
  const ticksRef = useRef<THREE.InstancedMesh>(null)
  const scrollProgress = useRef(0)

  const pointerTarget = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1
      const y = -(e.clientY / window.innerHeight) * 2 + 1
      pointerTarget.current.x = x
      pointerTarget.current.y = y
    }
    const handleScroll = () => {
      const maxScroll = Math.max(window.innerHeight, 1)
      scrollProgress.current = Math.min(window.scrollY / maxScroll, 1.4)
    }
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const geometries = useMemo(() => {
    const coreGeo = new THREE.IcosahedronGeometry(1.18, isMobile ? 3 : 4)
    const basePositions = new Float32Array(coreGeo.attributes.position.array)
    const wireGeo = new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(1.56, 2))
    const outerCageGeo = new THREE.EdgesGeometry(new THREE.OctahedronGeometry(2.18, 0))
    const innerGeo = new THREE.IcosahedronGeometry(0.62, 2)
    const haloGeo = new THREE.SphereGeometry(1.36, 48, 48)
    const ringGeoA = new THREE.TorusGeometry(2.05, 0.016, 16, 128)
    const ringGeoB = new THREE.TorusGeometry(2.42, 0.011, 16, 128)
    const ringGeoC = new THREE.TorusGeometry(2.85, 0.008, 12, 128)
    const tickGeo = new THREE.BoxGeometry(0.014, 0.09, 0.014)
    return {
      coreGeo,
      basePositions,
      wireGeo,
      outerCageGeo,
      innerGeo,
      haloGeo,
      ringGeoA,
      ringGeoB,
      ringGeoC,
      tickGeo,
    }
  }, [isMobile])

  const materials = useMemo(() => {
    const fresnelNeon = createFresnelMaterial('#22ff88', 2.9, 1.35)
    const glowGreen = createRadialGlowTexture('rgba(34,255,136,0.34)', 'rgba(34,255,136,0.08)')
    const glowBlue = createRadialGlowTexture('rgba(56,189,248,0.28)', 'rgba(56,189,248,0.06)')
    const glowViolet = createRadialGlowTexture('rgba(139,92,246,0.2)', 'rgba(139,92,246,0.04)')
    return { fresnelNeon, glowGreen, glowBlue, glowViolet }
  }, [])

  // Populate precision orbital tick dial around the core
  useEffect(() => {
    if (!ticksRef.current) return
    const count = 64
    const dummy = new THREE.Object3D()
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2
      const radius = 2.05
      const scaleY = i % 8 === 0 ? 2.1 : i % 4 === 0 ? 1.45 : 0.75
      dummy.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0)
      dummy.rotation.set(0, 0, angle + Math.PI / 2)
      dummy.scale.set(1, scaleY, 1)
      dummy.updateMatrix()
      ticksRef.current.setMatrixAt(i, dummy.matrix)
    }
    ticksRef.current.instanceMatrix.needsUpdate = true
  }, [])

  useEffect(() => {
    return () => {
      geometries.coreGeo.dispose()
      geometries.wireGeo.dispose()
      geometries.outerCageGeo.dispose()
      geometries.innerGeo.dispose()
      geometries.haloGeo.dispose()
      geometries.ringGeoA.dispose()
      geometries.ringGeoB.dispose()
      geometries.ringGeoC.dispose()
      geometries.tickGeo.dispose()
      materials.fresnelNeon.dispose()
      materials.glowGreen.dispose()
      materials.glowBlue.dispose()
      materials.glowViolet.dispose()
    }
  }, [geometries, materials])

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05)
    const t = state.clock.getElapsedTime()

    materials.fresnelNeon.uniforms.uTime.value = t

    if (rootRef.current) {
      const scroll = scrollProgress.current
      const targetRotY = reducedMotion ? 0.35 : pointerTarget.current.x * 0.42 + t * 0.08
      const targetRotX = reducedMotion ? 0.2 : -pointerTarget.current.y * 0.28 + scroll * 0.45
      const targetPosX = isMobile ? 0 : 1.55 - scroll * 0.65
      const targetPosY = isMobile ? 0.35 : 0.05 - scroll * 0.35
      const targetScale = isMobile ? 0.72 : 1.0 - Math.min(scroll * 0.14, 0.16)

      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetRotY, 0.045)
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetRotX, 0.045)
      rootRef.current.position.x = THREE.MathUtils.lerp(rootRef.current.position.x, targetPosX, 0.06)
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, targetPosY, 0.06)
      rootRef.current.scale.setScalar(THREE.MathUtils.lerp(rootRef.current.scale.x, targetScale, 0.06))
    }

    if (!reducedMotion && coreRef.current) {
      // Subtle organic vertex breathing on the metallic singularity core
      const posAttr = geometries.coreGeo.attributes.position as THREE.BufferAttribute
      const arr = posAttr.array as Float32Array
      const base = geometries.basePositions
      const amp = 0.052
      for (let i = 0; i < arr.length; i += 3) {
        const bx = base[i]
        const by = base[i + 1]
        const bz = base[i + 2]
        const wave =
          Math.sin(bx * 2.4 + t * 1.15) *
          Math.cos(by * 2.2 - t * 0.9) *
          Math.sin(bz * 2.3 + t * 0.7)
        const factor = 1 + wave * amp
        arr[i] = bx * factor
        arr[i + 1] = by * factor
        arr[i + 2] = bz * factor
      }
      posAttr.needsUpdate = true
      geometries.coreGeo.computeVertexNormals()
    }

    if (!reducedMotion) {
      if (coreRef.current) coreRef.current.rotation.y += delta * 0.14
      if (innerCoreRef.current) {
        innerCoreRef.current.rotation.y -= delta * 0.35
        innerCoreRef.current.rotation.x += delta * 0.2
      }
      if (wireRef.current) {
        wireRef.current.rotation.y -= delta * 0.09
        wireRef.current.rotation.z += delta * 0.05
      }
      if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 0.22
      if (ring2Ref.current) ring2Ref.current.rotation.z -= delta * 0.16
      if (ring3Ref.current) ring3Ref.current.rotation.z += delta * 0.09
    }
  })

  return (
    <group ref={rootRef} position={[isMobile ? 0 : 1.55, isMobile ? 0.35 : 0.05, 0]}>
      {/* Atmospheric additive glow planes behind core for bloom-like cinematic depth */}
      <mesh position={[-0.2, 0.1, -1.6]} scale={7.8}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial
          map={materials.glowGreen}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <mesh position={[0.9, 0.6, -2.0]} scale={7.2}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial
          map={materials.glowBlue}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <mesh position={[-1.0, -0.7, -2.2]} scale={6.8}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial
          map={materials.glowViolet}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <Float
        speed={reducedMotion ? 0 : 1.6}
        rotationIntensity={reducedMotion ? 0 : 0.18}
        floatIntensity={reducedMotion ? 0 : 0.45}
      >
        {/* Sculpted obsidian-chrome metallic core */}
        <mesh ref={coreRef} geometry={geometries.coreGeo}>
          <meshPhysicalMaterial
            color="#0b0f15"
            metalness={0.96}
            roughness={0.14}
            clearcoat={1}
            clearcoatRoughness={0.08}
            iridescence={0.85}
            iridescenceIOR={1.5}
            envMapIntensity={1.65}
          />
        </mesh>

        {/* Inner radiant energy core */}
        <mesh ref={innerCoreRef} geometry={geometries.innerGeo}>
          <meshStandardMaterial
            color="#22ff88"
            emissive="#22ff88"
            emissiveIntensity={1.4}
            roughness={0.2}
            metalness={0.1}
            wireframe
          />
        </mesh>

        {/* Fresnel neon-green atmospheric halo around core */}
        <mesh geometry={geometries.haloGeo} material={materials.fresnelNeon} />

        {/* Geodesic wireframe shell */}
        <lineSegments ref={wireRef} geometry={geometries.wireGeo}>
          <lineBasicMaterial color="#38bdf8" transparent opacity={0.28} />
        </lineSegments>

        {/* Subtle geometric outer cage */}
        <lineSegments geometry={geometries.outerCageGeo} rotation={[0.4, 0.7, 0.2]}>
          <lineBasicMaterial color="#8b5cf6" transparent opacity={0.14} />
        </lineSegments>

        {/* Ring 1: Precision dial ring with instanced neon ticks */}
        <group ref={ring1Ref} rotation={[1.18, 0.28, 0]}>
          <mesh geometry={geometries.ringGeoA}>
            <meshStandardMaterial
              color="#1e293b"
              emissive="#22ff88"
              emissiveIntensity={0.65}
              metalness={0.9}
              roughness={0.2}
            />
          </mesh>
          <instancedMesh ref={ticksRef} args={[geometries.tickGeo, undefined, 64]}>
            <meshBasicMaterial color="#22ff88" transparent opacity={0.78} />
          </instancedMesh>
          {/* Orbiting neon node */}
          <mesh position={[2.05, 0, 0]}>
            <sphereGeometry args={[0.075, 16, 16]} />
            <meshBasicMaterial color="#22ff88" />
          </mesh>
        </group>

        {/* Ring 2: Electric blue tilted orbital ring */}
        <group ref={ring2Ref} rotation={[0.72, -0.78, 0.35]}>
          <mesh geometry={geometries.ringGeoB}>
            <meshStandardMaterial
              color="#0f172a"
              emissive="#38bdf8"
              emissiveIntensity={0.72}
              metalness={0.92}
              roughness={0.18}
            />
          </mesh>
          <mesh position={[-2.42, 0, 0]}>
            <sphereGeometry args={[0.06, 16, 16]} />
            <meshBasicMaterial color="#38bdf8" />
          </mesh>
          <mesh position={[2.42, 0, 0]}>
            <sphereGeometry args={[0.04, 16, 16]} />
            <meshBasicMaterial color="#f5f7fa" />
          </mesh>
        </group>

        {/* Ring 3: Wide subtle violet outer horizon ring */}
        <group ref={ring3Ref} rotation={[-0.95, 0.3, -0.2]}>
          <mesh geometry={geometries.ringGeoC}>
            <meshStandardMaterial
              color="#1b1830"
              emissive="#8b5cf6"
              emissiveIntensity={0.48}
              metalness={0.8}
              roughness={0.3}
              transparent
              opacity={0.72}
            />
          </mesh>
          <mesh position={[0, 2.85, 0]}>
            <octahedronGeometry args={[0.08, 0]} />
            <meshBasicMaterial color="#c4b5fd" />
          </mesh>
        </group>
      </Float>
    </group>
  )
}

function createSeededRandom(seed: number) {
  let state = seed >>> 0
  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function CosmicParticles({ isMobile, reducedMotion }: { isMobile: boolean; reducedMotion: boolean }) {
  const starsRef = useRef<THREE.Points>(null)
  const motesRef = useRef<THREE.Points>(null)

  const starCount = isMobile ? 420 : 1050
  const moteCount = isMobile ? 75 : 165

  const { starGeo, moteGeo } = useMemo(() => {
    const rand = createSeededRandom(20261231)
    const sPositions = new Float32Array(starCount * 3)
    const sColors = new Float32Array(starCount * 3)
    const palette = [
      new THREE.Color('#ffffff'),
      new THREE.Color('#cbd5e1'),
      new THREE.Color('#38bdf8'),
      new THREE.Color('#22ff88'),
    ]

    for (let i = 0; i < starCount; i++) {
      const r = 9 + rand() * 20
      const theta = rand() * Math.PI * 2
      const phi = Math.acos(2 * rand() - 1)
      sPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      sPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      sPositions[i * 3 + 2] = r * Math.cos(phi) - 4

      const colorPick = i % 11 === 0 ? palette[3] : i % 7 === 0 ? palette[2] : palette[i % 2]
      sColors[i * 3] = colorPick.r
      sColors[i * 3 + 1] = colorPick.g
      sColors[i * 3 + 2] = colorPick.b
    }

    const sg = new THREE.BufferGeometry()
    sg.setAttribute('position', new THREE.BufferAttribute(sPositions, 3))
    sg.setAttribute('color', new THREE.BufferAttribute(sColors, 3))

    const mPositions = new Float32Array(moteCount * 3)
    const mColors = new Float32Array(moteCount * 3)
    for (let i = 0; i < moteCount; i++) {
      const r = 2.6 + rand() * 4.5
      const angle = rand() * Math.PI * 2
      const y = (rand() - 0.5) * 5.2
      mPositions[i * 3] = Math.cos(angle) * r + (isMobile ? 0 : 1.1)
      mPositions[i * 3 + 1] = y
      mPositions[i * 3 + 2] = Math.sin(angle) * r - 0.5

      const c = i % 3 === 0 ? palette[3] : i % 3 === 1 ? palette[2] : new THREE.Color('#a78bfa')
      mColors[i * 3] = c.r
      mColors[i * 3 + 1] = c.g
      mColors[i * 3 + 2] = c.b
    }

    const mg = new THREE.BufferGeometry()
    mg.setAttribute('position', new THREE.BufferAttribute(mPositions, 3))
    mg.setAttribute('color', new THREE.BufferAttribute(mColors, 3))

    return { starGeo: sg, moteGeo: mg }
  }, [starCount, moteCount, isMobile])

  useEffect(() => {
    return () => {
      starGeo.dispose()
      moteGeo.dispose()
    }
  }, [starGeo, moteGeo])

  useFrame((_, rawDelta) => {
    if (reducedMotion) return
    const delta = Math.min(rawDelta, 0.05)
    if (starsRef.current) {
      starsRef.current.rotation.y += delta * 0.014
      starsRef.current.rotation.x += delta * 0.004
    }
    if (motesRef.current) {
      motesRef.current.rotation.y -= delta * 0.032
    }
  })

  return (
    <>
      <points ref={starsRef} geometry={starGeo}>
        <pointsMaterial
          size={0.045}
          vertexColors
          transparent
          opacity={0.72}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
      <points ref={motesRef} geometry={moteGeo}>
        <pointsMaterial
          size={0.068}
          vertexColors
          transparent
          opacity={0.85}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </>
  )
}

function CameraRig({ isMobile, reducedMotion }: { isMobile: boolean; reducedMotion: boolean }) {
  const { camera } = useThree()
  const mouse = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  useFrame(() => {
    const baseZ = isMobile ? 8.2 : 6.7
    const tx = reducedMotion ? 0 : mouse.current.x * 0.48
    const ty = reducedMotion ? 0 : mouse.current.y * 0.28
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, tx, 0.035)
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, ty, 0.035)
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, baseZ, 0.05)
    camera.lookAt(isMobile ? 0 : 0.45, 0, 0)
  })

  return null
}

function ContextLossHandler({ onContextLost }: { onContextLost?: () => void }) {
  const { gl } = useThree()
  useEffect(() => {
    const dom = gl.domElement
    const handleLost = (event: Event) => {
      event.preventDefault()
      onContextLost?.()
    }
    dom.addEventListener('webglcontextlost', handleLost, false)
    return () => dom.removeEventListener('webglcontextlost', handleLost, false)
  }, [gl, onContextLost])
  return null
}

export default function HeroScene({ isMobile, reducedMotion, onContextLost }: HeroSceneProps) {
  return (
    <Canvas
      dpr={isMobile ? [1, 1.5] : [1, 2]}
      camera={{ position: [0, 0, isMobile ? 8.2 : 6.7], fov: 44, near: 0.1, far: 80 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.15,
      }}
      frameloop="always"
      style={{ width: '100%', height: '100%' }}
      aria-hidden="true"
    >
      <ContextLossHandler onContextLost={onContextLost} />
      <CameraRig isMobile={isMobile} reducedMotion={reducedMotion} />

      <ambientLight intensity={0.26} color="#b8d0ff" />
      <directionalLight position={[5, 5, 6]} intensity={2.1} color="#f5f9ff" />
      <pointLight position={[-4.5, -2.5, 3.5]} intensity={14} distance={16} color="#22ff88" />
      <pointLight position={[4.5, 3.2, 2.5]} intensity={12} distance={16} color="#38bdf8" />
      <pointLight position={[0, -4, -3]} intensity={8} distance={14} color="#8b5cf6" />

      {/* Zero-network procedural studio environment for crisp metallic reflections */}
      <Environment resolution={128} frames={1}>
        <Lightformer
          form="ring"
          intensity={2.2}
          color="#22ff88"
          scale={8}
          position={[-5, 3, 2]}
          rotation={[0, Math.PI / 2, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.8}
          color="#38bdf8"
          scale={[10, 4, 1]}
          position={[6, 4, 3]}
          rotation={[0, -Math.PI / 2, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#c4b5fd"
          scale={[8, 6, 1]}
          position={[0, -5, -2]}
          rotation={[-Math.PI / 2, 0, 0]}
        />
        <Lightformer
          form="circle"
          intensity={3}
          color="#ffffff"
          scale={5}
          position={[0, 7, 4]}
          rotation={[Math.PI / 2, 0, 0]}
        />
      </Environment>

      <CosmicParticles isMobile={isMobile} reducedMotion={reducedMotion} />
      <QuantumSculpture isMobile={isMobile} reducedMotion={reducedMotion} />
    </Canvas>
  )
}
