import { Environment, Float, Lightformer } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'

interface AboutSceneProps {
  isMobile: boolean
  reducedMotion: boolean
  onContextLost?: () => void
}

function NeuralLattice({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null)
  const innerRef = useRef<THREE.Mesh>(null)
  const frameARef = useRef<THREE.LineSegments>(null)
  const frameBRef = useRef<THREE.LineSegments>(null)
  const ringRef = useRef<THREE.Mesh>(null)
  const pointer = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  const assets = useMemo(() => {
    const innerGeo = new THREE.OctahedronGeometry(0.95, 0)
    const shellGeoA = new THREE.EdgesGeometry(new THREE.DodecahedronGeometry(1.52, 0))
    const shellGeoB = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.92, 0))
    const ringGeo = new THREE.TorusGeometry(2.15, 0.014, 16, 100)

    const nodePositions: THREE.Vector3[] = []
    const posAttr = new THREE.IcosahedronGeometry(1.92, 0).attributes.position
    const seen = new Set<string>()
    for (let i = 0; i < posAttr.count; i++) {
      const vx = posAttr.getX(i)
      const vy = posAttr.getY(i)
      const vz = posAttr.getZ(i)
      const key = `${vx.toFixed(2)},${vy.toFixed(2)},${vz.toFixed(2)}`
      if (!seen.has(key)) {
        seen.add(key)
        nodePositions.push(new THREE.Vector3(vx, vy, vz))
      }
    }

    return { innerGeo, shellGeoA, shellGeoB, ringGeo, nodePositions }
  }, [])

  useEffect(() => {
    return () => {
      assets.innerGeo.dispose()
      assets.shellGeoA.dispose()
      assets.shellGeoB.dispose()
      assets.ringGeo.dispose()
    }
  }, [assets])

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05)
    if (groupRef.current) {
      const targetX = reducedMotion ? 0.25 : -pointer.current.y * 0.22
      const targetY = reducedMotion ? 0.45 : pointer.current.x * 0.32
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.05)
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, 0.05)
    }
    if (!reducedMotion) {
      if (innerRef.current) {
        innerRef.current.rotation.y += delta * 0.28
        innerRef.current.rotation.x -= delta * 0.14
      }
      if (frameARef.current) {
        frameARef.current.rotation.y -= delta * 0.18
        frameARef.current.rotation.z += delta * 0.1
      }
      if (frameBRef.current) {
        frameBRef.current.rotation.y += delta * 0.12
        frameBRef.current.rotation.x += delta * 0.07
      }
      if (ringRef.current) {
        ringRef.current.rotation.z -= delta * 0.24
      }
    }
  })

  return (
    <group ref={groupRef}>
      <Float
        speed={reducedMotion ? 0 : 1.5}
        rotationIntensity={reducedMotion ? 0 : 0.22}
        floatIntensity={reducedMotion ? 0 : 0.4}
      >
        <mesh ref={innerRef} geometry={assets.innerGeo}>
          <meshPhysicalMaterial
            color="#0b1118"
            metalness={0.94}
            roughness={0.12}
            clearcoat={1}
            iridescence={0.9}
            emissive="#072219"
            emissiveIntensity={0.6}
          />
        </mesh>

        <lineSegments ref={frameARef} geometry={assets.shellGeoA}>
          <lineBasicMaterial color="#22ff88" transparent opacity={0.55} />
        </lineSegments>

        <lineSegments ref={frameBRef} geometry={assets.shellGeoB}>
          <lineBasicMaterial color="#38bdf8" transparent opacity={0.32} />
        </lineSegments>

        {/* Vertex glowing nodes orbiting outer icosahedron */}
        <group>
          {assets.nodePositions.map((pos, idx) => (
            <mesh key={idx} position={[pos.x, pos.y, pos.z]}>
              <sphereGeometry args={[0.045, 10, 10]} />
              <meshBasicMaterial color={idx % 2 === 0 ? '#22ff88' : '#38bdf8'} />
            </mesh>
          ))}
        </group>

        <mesh ref={ringRef} geometry={assets.ringGeo} rotation={[1.25, 0.4, 0]}>
          <meshStandardMaterial
            color="#1e293b"
            emissive="#8b5cf6"
            emissiveIntensity={0.6}
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>
      </Float>
    </group>
  )
}

function ContextLossHandler({ onContextLost }: { onContextLost?: () => void }) {
  const { gl } = useThree()
  useEffect(() => {
    const dom = gl.domElement
    const handleLost = (e: Event) => {
      e.preventDefault()
      onContextLost?.()
    }
    dom.addEventListener('webglcontextlost', handleLost, false)
    return () => dom.removeEventListener('webglcontextlost', handleLost, false)
  }, [gl, onContextLost])
  return null
}

export default function AboutScene({ isMobile, reducedMotion, onContextLost }: AboutSceneProps) {
  return (
    <Canvas
      dpr={isMobile ? [1, 1.4] : [1, 2]}
      camera={{ position: [0, 0, 5.9], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ width: '100%', height: '100%' }}
      aria-hidden="true"
    >
      <ContextLossHandler onContextLost={onContextLost} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 5, 5]} intensity={2.0} color="#ffffff" />
      <pointLight position={[-4, -2, 3]} intensity={10} color="#22ff88" />
      <pointLight position={[4, 2, -2]} intensity={8} color="#38bdf8" />
      <Environment resolution={128} frames={1}>
        <Lightformer
          form="ring"
          intensity={2}
          color="#22ff88"
          scale={6}
          position={[-4, 2, 2]}
          rotation={[0, Math.PI / 2, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#38bdf8"
          scale={[8, 4, 1]}
          position={[4, 3, 2]}
          rotation={[0, -Math.PI / 2, 0]}
        />
      </Environment>
      <NeuralLattice reducedMotion={reducedMotion} />
    </Canvas>
  )
}
