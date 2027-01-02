import * as THREE from "three";
import {GLTFLoader} from "three/addons/loaders/GLTFLoader.js";
import {OrbitControls} from "three/addons/controls/OrbitControls.js";
/** Only called for a verified model, never for substitute primitives. */
export async function mountVerified(host:HTMLElement,url:string){
 const gltf=await new GLTFLoader().loadAsync(url);
 const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(38,1,.01,1000);
 const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));host.appendChild(renderer.domElement);
 const box=new THREE.Box3().setFromObject(gltf.scene),center=box.getCenter(new THREE.Vector3()),size=box.getSize(new THREE.Vector3());
 gltf.scene.position.sub(center);scene.add(gltf.scene);
 const r=Math.max(size.x,size.y,size.z,.01); camera.position.set(r*1.6,r*.8,r*1.6);camera.near=r/100;camera.far=r*100;camera.updateProjectionMatrix();
 scene.add(new THREE.HemisphereLight(0xffffff,0x526378,2));const light=new THREE.DirectionalLight(0xffffff,3);light.position.set(3,5,5);scene.add(light);
 const controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=false;
 const draw=()=>renderer.render(scene,camera),resize=()=>{const w=Math.max(host.clientWidth,1),h=Math.max(host.clientHeight,1);renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();draw()};
 const observer=new ResizeObserver(resize);observer.observe(host);controls.addEventListener("change",draw);resize();
 return()=>{observer.disconnect();controls.dispose();scene.traverse(o=>{if(o instanceof THREE.Mesh){o.geometry.dispose();for(const m of Array.isArray(o.material)?o.material:[o.material]){for(const v of Object.values(m))if(v instanceof THREE.Texture)v.dispose();m.dispose()}}});renderer.dispose();renderer.domElement.remove()};
}
