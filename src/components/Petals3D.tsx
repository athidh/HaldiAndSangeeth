import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

/* A curved, teardrop petal */
function makePetalGeometry() {
  const s = new THREE.Shape()
  s.moveTo(0, 0)
  s.bezierCurveTo(0.55, 0.35, 0.45, 1.05, 0, 1.25)
  s.bezierCurveTo(-0.45, 1.05, -0.55, 0.35, 0, 0)
  const g = new THREE.ShapeGeometry(s, 10)
  const p = g.attributes.position as THREE.BufferAttribute
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i)
    p.setZ(i, x * x * 0.55 - Math.sin(y * 2.2) * 0.12) // cup + ruffle
  }
  g.computeVertexNormals()
  g.translate(0, -0.6, 0)
  return g
}

const PALETTE = ['#F08A12', '#F7B51C', '#FFD24A', '#E36A0C', '#FFE27A', '#F4C430']

/* ---------------- falling petals ---------------- */
function FallingPetals({ count = 150, spread = 22, scrollVel }: { count?: number; spread?: number; scrollVel: React.MutableRefObject<number> }) {
  const mesh = useRef<THREE.InstancedMesh>(null!)
  const { viewport } = useThree()
  const geo = useMemo(makePetalGeometry, [])
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const data = useMemo(
    () => Array.from({ length: count }, () => ({
      x: (Math.random() - 0.5) * spread,
      y: Math.random() * 16 - 8,
      z: -Math.random() * 6 + 1,
      s: 0.09 + Math.random() * 0.14,
      speed: 0.35 + Math.random() * 0.55,
      rx: Math.random() * Math.PI, ry: Math.random() * Math.PI, rz: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 2.2,
      phase: Math.random() * Math.PI * 2,
    })),
    [count, spread],
  )
  const colors = useMemo(() => {
    const arr = new Float32Array(count * 3)
    const c = new THREE.Color()
    for (let i = 0; i < count; i++) { c.set(PALETTE[i % PALETTE.length]); c.toArray(arr, i * 3) }
    return arr
  }, [count])

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime
    const boost = 1 + Math.min(Math.abs(scrollVel.current) * 0.004, 4)
    const dir = scrollVel.current < -2 ? -0.6 : 1
    const halfH = viewport.height / 2 + 1.5
    const halfW = viewport.width / 2 + 1.5
    data.forEach((d, i) => {
      d.y -= d.speed * dt * boost * dir
      d.x += Math.sin(t * 0.6 + d.phase) * dt * 0.35 + dt * 0.12
      if (d.y < -halfH) { d.y = halfH; d.x = (Math.random() - 0.5) * viewport.width }
      if (d.y > halfH + 0.5) d.y = -halfH
      if (d.x > halfW) d.x = -halfW
      d.rx += d.vr * dt; d.rz += d.vr * dt * 0.6
      dummy.position.set(d.x, d.y, d.z)
      dummy.rotation.set(d.rx + Math.sin(t + d.phase) * 0.6, d.ry + t * 0.3, d.rz)
      dummy.scale.setScalar(d.s)
      dummy.updateMatrix()
      mesh.current.setMatrixAt(i, dummy.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
    scrollVel.current *= 0.92
  })

  return (
    <instancedMesh ref={mesh} args={[geo, undefined, count]}>
      <instancedBufferAttribute attach="instanceColor" args={[colors, 3]} />
      <meshStandardMaterial side={THREE.DoubleSide} roughness={0.55} metalness={0.05} vertexColors={false} />
    </instancedMesh>
  )
}

function Scene({ scrollVel }: { scrollVel: React.MutableRefObject<number> }) {
  return (
    <>
      <ambientLight intensity={1.1} />
      <directionalLight position={[3, 5, 6]} intensity={1.8} color="#FFF3D0" />
      <directionalLight position={[-4, -2, 3]} intensity={0.6} color="#FFB347" />
      <FallingPetals count={80} spread={22} scrollVel={scrollVel} />
    </>
  )
}

/** Desktop only: loaded lazily from Petals.tsx so phones never download three.js. */
export default function Petals3D({ scrollVel }: { scrollVel: React.MutableRefObject<number> }) {
  return (
    <div className="petals-layer pointer-events-none fixed inset-0 z-40">
      <Canvas style={{ pointerEvents: 'none' }} camera={{ position: [0, 0, 10], fov: 50 }} dpr={[1, 1.75]} gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}>
        <Scene scrollVel={scrollVel} />
      </Canvas>
    </div>
  )
}
