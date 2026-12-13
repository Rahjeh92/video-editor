/* Floating 3D glass shapes (three.js r128). Usage: GLASS(canvas, {count:"full"|"lite"}) */
window.GLASS=function(cv,opt={}){
  if(!cv) return;
  const weak=(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4; /* weak devices: skip the 3D shapes, the page stays fast */
  if(!window.THREE||weak||matchMedia("(prefers-reduced-motion: reduce)").matches){cv.remove();return;}
  let R; try{R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});}catch(e){cv.remove();return;}
  R.setPixelRatio(Math.min(devicePixelRatio,1.25)); R.outputEncoding=THREE.sRGBEncoding; R.toneMapping=THREE.ACESFilmicToneMapping;
  const S=new THREE.Scene(), C=new THREE.PerspectiveCamera(40,1,.1,100); C.position.set(0,0,12);
  const envScene=new THREE.Scene(), g=new THREE.SphereGeometry(20,32,16), cols=[], pos=g.attributes.position;
  const c1=new THREE.Color("#ff9f1c"),c2=new THREE.Color("#3fd0c9"),c3=new THREE.Color("#ff5a5f"),W=new THREE.Color("#ffffff"),tmp=new THREE.Color();
  for(let i=0;i<pos.count;i++){const y=pos.getY(i)/20,x=pos.getX(i)/20; tmp.copy(c1).lerp(y>0?c2:c3,Math.abs(y)).lerp(W,Math.max(0,x)*.35); cols.push(tmp.r,tmp.g,tmp.b);}
  g.setAttribute("color",new THREE.Float32BufferAttribute(cols,3));
  envScene.add(new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide})));
  S.environment=new THREE.PMREMGenerator(R).fromScene(envScene,.04).texture;
  S.add(new THREE.AmbientLight(0xffffff,.7));
  [[0xffb347,3,4,4,6],[0x3fd0c9,2.4,-6,-2,5],[0xff5a5f,1.6,0,6,2]].forEach(([c,i,x,y,z])=>{const L=new THREE.PointLight(c,i,40);L.position.set(x,y,z);S.add(L);});
  const glass=hex=>new THREE.MeshPhysicalMaterial({color:hex,emissive:hex,emissiveIntensity:.6,metalness:.05,roughness:.15,ior:1.5,clearcoat:1,clearcoatRoughness:.04,transparent:true,opacity:.86,envMapIntensity:.9});
  const items=[], add=(geo,hex,x,y,z,s)=>{const m=new THREE.Mesh(geo,glass(hex)); m.position.set(x,y,z); m.scale.setScalar(s); m.userData={x,y,r:Math.random()*6,sp:.25+Math.random()*.35}; S.add(m); items.push(m);};
  const box=new THREE.BoxGeometry(1,1,1), torus=new THREE.TorusGeometry(.8,.28,24,64), ico=new THREE.IcosahedronGeometry(.8,0), orb=new THREE.SphereGeometry(.7,48,32);
  /* film reel: a disc with holes, built from a lathe-like torus + cylinders */
  const reel=new THREE.Group(); const rim=new THREE.Mesh(new THREE.TorusGeometry(.9,.12,16,64),glass(0xffb347)); reel.add(rim);
  for(let i=0;i<5;i++){const a=i/5*Math.PI*2,h=new THREE.Mesh(new THREE.TorusGeometry(.2,.06,10,32),glass(0xffe3bd));h.position.set(Math.cos(a)*.5,Math.sin(a)*.5,0);reel.add(h);}
  const hub=new THREE.Mesh(new THREE.CylinderGeometry(.15,.15,.2,24),glass(0x3fd0c9)); hub.rotation.x=Math.PI/2; reel.add(hub);
  if(opt.count==="lite"){
    const e=cv.clientWidth<760?4.6:9; add(box,0xffb347,e,3.2,-2,.8); add(torus,0xffb347,e+.8,-2.6,-3,.8); add(ico,0x4fe0d8,-e-.6,4.4,-4,.6); add(box,0xff8a8d,e*.55,4.8,-4,.5);
  }else{
    add(box,0xffb347,-6.2,2.6,-1,1.1); add(box,0x4fe0d8,6.4,3.1,-2,.8); add(box,0xff8a8d,-4.8,-3,0,.7); add(box,0xff9f1c,5.4,-2.6,-1,1.0); add(box,0x3fd0c9,1.6,4.4,-3,.5);
    add(torus,0xffb347,-1.8,-4.2,-1,1.0); add(ico,0x4fe0d8,3.2,-4.6,-2,.9); add(orb,0xffe3bd,-7.6,-.6,-3,1.0);
    reel.position.set(-3.4,4.2,-2); reel.userData={x:-3.4,y:4.2,r:1,sp:.3}; S.add(reel); items.push(reel);
  }
  function size(){const w=cv.clientWidth,h=cv.clientHeight; if(!w||!h) return; R.setSize(w,h,false); C.aspect=w/h; C.updateProjectionMatrix(); C.position.z=w<760?16:12;}
  size(); addEventListener("resize",size);
  let mx=0,my=0,sy=0; addEventListener("pointermove",e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5},{passive:true});
  addEventListener("scroll",()=>sy=scrollY,{passive:true});
  let vis=true; new IntersectionObserver(es=>vis=es[0].isIntersecting).observe(cv);
  const clock=new THREE.Clock();
  (function loop(){requestAnimationFrame(loop); if(!vis) return; const t=clock.getElapsedTime();
    items.forEach((m,i)=>{const u=m.userData; m.rotation.x=t*u.sp+u.r; m.rotation.y=t*u.sp*.8+u.r; m.position.y=u.y+Math.sin(t*.7+u.r)*.35+sy*.004*(i%2?1:-1); m.position.x=u.x+mx*1.2;});
    C.position.x+=(mx*1.4-C.position.x)*.04; C.position.y+=(-my-C.position.y)*.04; C.lookAt(0,0,0); R.render(S,C);})();
};
