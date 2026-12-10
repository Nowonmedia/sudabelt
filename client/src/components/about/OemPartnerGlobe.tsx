import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'

export interface GlobePartnerMarker {
  name: string
  category: string
  locationLabel: string
  lat: number
  lng: number
}

interface OemPartnerGlobeProps {
  partners: GlobePartnerMarker[]
  activeIndex: number
}

const LAGOS_COORDS: { lat: number; lng: number } = { lat: 6.5244, lng: 3.3792 }

function latLngToVector3(lat: number, lng: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180)
  const theta = (lng + 180) * (Math.PI / 180)
  const x = -radius * Math.sin(phi) * Math.cos(theta)
  const y = radius * Math.cos(phi)
  const z = radius * Math.sin(phi) * Math.sin(theta)
  return new THREE.Vector3(x, y, z)
}

function getTargetRotation(lat: number, lng: number): { x: number; y: number } {
  const y = -((lng + 90) * (Math.PI / 180))
  const x = lat * (Math.PI / 180) * 0.6
  return { x, y }
}

function createSudabeltLabelSprite(): THREE.Sprite {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 72
  const ctx = canvas.getContext('2d')
  if (ctx) {
    ctx.fillStyle = 'rgba(0, 104, 55, 0.92)'
    ctx.beginPath()
    ctx.roundRect(8, 8, 240, 56, 28)
    ctx.fill()
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)'
    ctx.lineWidth = 3
    ctx.stroke()

    ctx.fillStyle = '#FFFFFF'
    ctx.font = 'bold 28px Plus Jakarta Sans, sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('SUDABELT', 128, 37)
  }

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false })
  const sprite = new THREE.Sprite(mat)
  sprite.scale.set(0.36, 0.1, 1)
  return sprite
}

const OemPartnerGlobe: React.FC<OemPartnerGlobeProps> = ({ partners, activeIndex }) => {
  const mountRef = useRef<HTMLDivElement | null>(null)
  const targetRotRef = useRef<{ x: number; y: number }>(
    getTargetRotation(partners[0].lat, partners[0].lng)
  )
  const activeIdxRef = useRef(activeIndex)
  const arcGroupRef = useRef<THREE.Group | null>(null)
  const markerMeshesRef = useRef<THREE.Mesh[]>([])
  const isDraggingRef = useRef(false)
  const prevMouseRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 })
  const dragOffsetRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 })

  useEffect(() => {
    activeIdxRef.current = activeIndex
    const p = partners[activeIndex] || partners[0]
    targetRotRef.current = getTargetRotation(p.lat, p.lng)
    dragOffsetRef.current = { x: 0, y: 0 }

    markerMeshesRef.current.forEach((mesh, idx) => {
      const isSelected = idx === activeIndex
      mesh.scale.setScalar(isSelected ? 2.1 : 0.8)
      const mat = mesh.material as THREE.MeshBasicMaterial
      mat.color.setHex(isSelected ? 0x38bdf8 : 0xbae6fd)
    })

    if (arcGroupRef.current) {
      while (arcGroupRef.current.children.length > 0) {
        const child = arcGroupRef.current.children[0] as THREE.Line
        child.geometry.dispose()
        arcGroupRef.current.remove(child)
      }
      const start = latLngToVector3(p.lat, p.lng, 1.018)
      const end = latLngToVector3(LAGOS_COORDS.lat, LAGOS_COORDS.lng, 1.018)
      const mid = start.clone().add(end).multiplyScalar(0.5).normalize().multiplyScalar(1.42)
      const curve = new THREE.QuadraticBezierCurve3(start, mid, end)
      const curveGeo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(64))
      const curveMat = new THREE.LineBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.95,
      })
      arcGroupRef.current.add(new THREE.Line(curveGeo, curveMat))
    }
  }, [activeIndex, partners])

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const width = container.clientWidth || 440
    const height = container.clientHeight || 440

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 200)
    const updateCamera = (w: number, h: number) => {
      const safeH = Math.max(h, 1)
      const aspect = w / safeH
      camera.aspect = aspect
      const baseZ = 3.9
      camera.position.z = aspect < 1 ? baseZ / aspect : baseZ
      camera.updateProjectionMatrix()
    }
    updateCamera(width, height)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    container.innerHTML = ''
    container.appendChild(renderer.domElement)

    // Deep-Space Starfield
    const starCount = 1200
    const starPositions = new Float32Array(starCount * 3)
    for (let i = 0; i < starCount; i++) {
      const r = 18 + Math.random() * 40
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      starPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      starPositions[i * 3 + 2] = r * Math.cos(phi)
    }
    const starGeo = new THREE.BufferGeometry()
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3))
    const starMat = new THREE.PointsMaterial({
      color: 0xe0f2fe,
      size: 0.11,
      transparent: true,
      opacity: 0.85,
    })
    const starField = new THREE.Points(starGeo, starMat)
    scene.add(starField)

    const ambient = new THREE.AmbientLight(0xcbd5e1, 0.95)
    scene.add(ambient)
    const sunLight = new THREE.DirectionalLight(0xffffff, 2.1)
    sunLight.position.set(5, 2.8, 4.5)
    scene.add(sunLight)
    const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.9)
    rimLight.position.set(-5, -2, -4)
    scene.add(rimLight)

    const globeGroup = new THREE.Group()
    globeGroup.position.y = 0.04
    scene.add(globeGroup)

    const loader = new THREE.TextureLoader()
    const earthTex = loader.load('/images/about/earth-day.jpg')
    earthTex.colorSpace = THREE.SRGBColorSpace
    const specularTex = loader.load('/images/about/earth-specular.jpg')
    const cloudsTex = loader.load('/images/about/earth-clouds.png')

    const earthGeo = new THREE.SphereGeometry(1, 72, 72)
    const earthMat = new THREE.MeshPhongMaterial({
      map: earthTex,
      specularMap: specularTex,
      specular: new THREE.Color(0x3b82f6),
      shininess: 22,
    })
    globeGroup.add(new THREE.Mesh(earthGeo, earthMat))

    const cloudsGeo = new THREE.SphereGeometry(1.012, 64, 64)
    const cloudsMat = new THREE.MeshPhongMaterial({
      map: cloudsTex,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    })
    const cloudsMesh = new THREE.Mesh(cloudsGeo, cloudsMat)
    globeGroup.add(cloudsMesh)

    const atmosGeo = new THREE.SphereGeometry(1.08, 64, 64)
    const atmosMat = new THREE.ShaderMaterial({
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        void main() {
          float intensity = pow(0.68 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.2);
          gl_FragColor = vec4(0.24, 0.66, 0.97, 1.0) * intensity * 1.15;
        }
      `,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      transparent: true,
    })
    const atmosMesh = new THREE.Mesh(atmosGeo, atmosMat)
    atmosMesh.position.y = 0.04
    scene.add(atmosMesh)

    // Lagos HQ Beacon + "SUDABELT" Nigeria Point Label
    const lagosPos = latLngToVector3(LAGOS_COORDS.lat, LAGOS_COORDS.lng, 1.022)
    const lagosPin = new THREE.Mesh(
      new THREE.SphereGeometry(0.028, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0x10b981 })
    )
    lagosPin.position.copy(lagosPos)
    globeGroup.add(lagosPin)

    const sudabeltSprite = createSudabeltLabelSprite()
    sudabeltSprite.position.copy(latLngToVector3(LAGOS_COORDS.lat, LAGOS_COORDS.lng, 1.13))
    globeGroup.add(sudabeltSprite)

    // Partner Markers
    markerMeshesRef.current = partners.map((p, idx) => {
      const pos = latLngToVector3(p.lat, p.lng, 1.022)
      const isSelected = idx === activeIdxRef.current
      const pin = new THREE.Mesh(
        new THREE.SphereGeometry(0.022, 16, 16),
        new THREE.MeshBasicMaterial({ color: isSelected ? 0x38bdf8 : 0xbae6fd })
      )
      pin.position.copy(pos)
      pin.scale.setScalar(isSelected ? 2.1 : 0.8)
      globeGroup.add(pin)
      return pin
    })

    const arcGroup = new THREE.Group()
    arcGroupRef.current = arcGroup
    globeGroup.add(arcGroup)

    const initPartner = partners[activeIdxRef.current] || partners[0]
    const initStart = latLngToVector3(initPartner.lat, initPartner.lng, 1.018)
    const initEnd = latLngToVector3(LAGOS_COORDS.lat, LAGOS_COORDS.lng, 1.018)
    const initMid = initStart.clone().add(initEnd).multiplyScalar(0.5).normalize().multiplyScalar(1.42)
    const initCurve = new THREE.QuadraticBezierCurve3(initStart, initMid, initEnd)
    arcGroup.add(
      new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(initCurve.getPoints(64)),
        new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.95 })
      )
    )

    globeGroup.rotation.y = targetRotRef.current.y
    globeGroup.rotation.x = targetRotRef.current.x

    const handleResize = () => {
      if (!mountRef.current) return
      const w = mountRef.current.clientWidth || 440
      const h = mountRef.current.clientHeight || 440
      updateCamera(w, h)
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', handleResize)
    const resizeObserver = new ResizeObserver(handleResize)
    resizeObserver.observe(container)

    let rafId = 0
    const animate = () => {
      const targetX = targetRotRef.current.x + dragOffsetRef.current.x
      const targetY = targetRotRef.current.y + dragOffsetRef.current.y

      let diffY = targetY - globeGroup.rotation.y
      while (diffY > Math.PI) diffY -= Math.PI * 2
      while (diffY < -Math.PI) diffY += Math.PI * 2

      globeGroup.rotation.y += diffY * 0.06
      globeGroup.rotation.x += (targetX - globeGroup.rotation.x) * 0.06
      cloudsMesh.rotation.y += 0.00045
      starField.rotation.y += 0.00012

      renderer.render(scene, camera)
      rafId = window.requestAnimationFrame(animate)
    }
    rafId = window.requestAnimationFrame(animate)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', handleResize)
      resizeObserver.disconnect()
      starGeo.dispose()
      starMat.dispose()
      earthGeo.dispose()
      earthMat.dispose()
      earthTex.dispose()
      specularTex.dispose()
      cloudsGeo.dispose()
      cloudsMat.dispose()
      cloudsTex.dispose()
      atmosGeo.dispose()
      atmosMat.dispose()
      renderer.dispose()
    }
  }, [partners])

  return (
    <div
      ref={mountRef}
      onPointerDown={(e) => {
        isDraggingRef.current = true
        prevMouseRef.current = { x: e.clientX, y: e.clientY }
      }}
      onPointerUp={() => {
        isDraggingRef.current = false
      }}
      onPointerLeave={() => {
        isDraggingRef.current = false
      }}
      onPointerMove={(e) => {
        if (!isDraggingRef.current) return
        const dx = e.clientX - prevMouseRef.current.x
        const dy = e.clientY - prevMouseRef.current.y
        dragOffsetRef.current.y += dx * 0.008
        dragOffsetRef.current.x = Math.max(-0.6, Math.min(0.6, dragOffsetRef.current.x + dy * 0.006))
        prevMouseRef.current = { x: e.clientX, y: e.clientY }
      }}
      className="w-full h-full cursor-grab active:cursor-grabbing touch-none select-none"
      aria-label="Interactive 3D Earth globe highlighting Sudabelt global OEM partners"
    />
  )
}

export default OemPartnerGlobe
