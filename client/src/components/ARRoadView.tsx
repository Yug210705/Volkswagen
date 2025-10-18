import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { AlertTriangle, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface ARRoadViewProps {
  fogProbability: number;
  distance: number;
  onBack: () => void;
}

export function ARRoadView({ fogProbability, distance, onBack }: ARRoadViewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x0a0e1a, 1);

    scene.fog = new THREE.Fog(0x445566, 10, 50);

    const roadGeometry = new THREE.PlaneGeometry(10, 100);
    const roadMaterial = new THREE.MeshStandardMaterial({ 
      color: 0x1a1f2e,
      roughness: 0.9,
      metalness: 0.1,
    });
    const road = new THREE.Mesh(roadGeometry, roadMaterial);
    road.rotation.x = -Math.PI / 2;
    road.position.z = -25;
    scene.add(road);

    const stripeGeometry = new THREE.PlaneGeometry(0.3, 3);
    const stripeMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff });
    for (let i = 0; i < 15; i++) {
      const stripe = new THREE.Mesh(stripeGeometry, stripeMaterial);
      stripe.rotation.x = -Math.PI / 2;
      stripe.position.set(0, 0.01, -5 - i * 5);
      scene.add(stripe);
    }

    const ambientLight = new THREE.AmbientLight(0x404040, 1);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.5);
    directionalLight.position.set(5, 10, 5);
    scene.add(directionalLight);

    const fogParticles: THREE.Mesh[] = [];
    const particleCount = Math.floor(fogProbability * 2);
    
    for (let i = 0; i < particleCount; i++) {
      const particleGeometry = new THREE.SphereGeometry(0.5, 8, 8);
      const particleMaterial = new THREE.MeshBasicMaterial({
        color: 0xcccccc,
        transparent: true,
        opacity: 0.3,
      });
      const particle = new THREE.Mesh(particleGeometry, particleMaterial);
      particle.position.set(
        Math.random() * 20 - 10,
        Math.random() * 5 + 1,
        Math.random() * -40 - 10
      );
      scene.add(particle);
      fogParticles.push(particle);
    }

    camera.position.set(0, 2, 0);
    camera.lookAt(0, 1.5, -20);

    let animationId: number;
    const animate = () => {
      animationId = requestAnimationFrame(animate);

      fogParticles.forEach((particle) => {
        particle.position.z += 0.1;
        if (particle.position.z > 5) {
          particle.position.z = -50;
        }
      });

      renderer.render(scene, camera);
    };

    animate();
    setIsInitialized(true);

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationId);
      scene.clear();
      renderer.dispose();
    };
  }, [fogProbability]);

  const getSeverityColor = () => {
    if (fogProbability < 25) return "bg-success/20 border-success/50 text-success";
    if (fogProbability < 50) return "bg-chart-3/20 border-chart-3/50 text-chart-3";
    if (fogProbability < 75) return "bg-warning/20 border-warning/50 text-warning";
    return "bg-destructive/20 border-destructive/50 text-destructive";
  };

  const getSeverityText = () => {
    if (fogProbability < 25) return "CLEAR CONDITIONS";
    if (fogProbability < 50) return "LIGHT FOG AHEAD";
    if (fogProbability < 75) return "MODERATE FOG WARNING";
    return "HEAVY FOG ALERT";
  };

  return (
    <div className="relative w-full h-screen bg-background" data-testid="ar-road-view">
      <canvas ref={canvasRef} className="w-full h-full" data-testid="road-canvas" />
      
      {isInitialized && (
        <>
          <div className="absolute top-6 left-6 z-10">
            <Button
              onClick={onBack}
              variant="outline"
              size="default"
              className="bg-background/80 backdrop-blur-md hover-elevate"
              data-testid="button-back"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Dashboard
            </Button>
          </div>

          <div className="absolute top-6 right-6 z-10 space-y-3" data-testid="hud-info">
            <div className="bg-background/80 backdrop-blur-md border border-border rounded-lg p-4 min-w-48">
              <div className="text-xs text-muted-foreground mb-1">FOG PROBABILITY</div>
              <div className="text-3xl font-bold font-mono text-primary" data-testid="hud-probability">
                {Math.round(fogProbability)}%
              </div>
            </div>
            <div className="bg-background/80 backdrop-blur-md border border-border rounded-lg p-4 min-w-48">
              <div className="text-xs text-muted-foreground mb-1">CONFIDENCE</div>
              <div className="text-2xl font-bold font-mono text-foreground">
                {Math.round(85 + Math.random() * 10)}%
              </div>
            </div>
          </div>

          {fogProbability >= 25 && (
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10" data-testid="fog-alert">
              <div className={`${getSeverityColor()} backdrop-blur-lg border-2 rounded-xl p-8 text-center ${fogProbability >= 75 ? 'animate-pulse' : ''}`}>
                <AlertTriangle className="w-16 h-16 mx-auto mb-4" />
                <div className="text-2xl font-bold mb-2">{getSeverityText()}</div>
                <div className="text-4xl font-mono font-bold mb-2" data-testid="alert-distance">
                  {distance}m
                </div>
                <div className="text-sm font-medium opacity-80">REDUCE SPEED • INCREASE FOLLOWING DISTANCE</div>
              </div>
            </div>
          )}

          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-10 flex gap-4" data-testid="hud-badges">
            <Badge variant="outline" className="bg-background/80 backdrop-blur-md text-sm py-2 px-4">
              SPEED: 80 km/h
            </Badge>
            <Badge variant="outline" className="bg-background/80 backdrop-blur-md text-sm py-2 px-4">
              VISIBILITY: {Math.max(100, 10000 - fogProbability * 95)}m
            </Badge>
            <Badge variant="outline" className="bg-quantum/20 backdrop-blur-md border-quantum/50 text-quantum text-sm py-2 px-4">
              <div className="w-2 h-2 rounded-full bg-quantum animate-pulse mr-2" />
              QUANTUM ACTIVE
            </Badge>
          </div>
        </>
      )}
    </div>
  );
}
