export function buildWorld(THREE, scene, config) {
  const group=new THREE.Group();scene.add(group);
  const mat=(color,roughness=.78)=>new THREE.MeshStandardMaterial({color,roughness});
  const ball=(material,pos,scale)=>{const mesh=new THREE.Mesh(new THREE.SphereGeometry(1,20,16),material);mesh.position.set(...pos);mesh.scale.set(...scale);mesh.castShadow=true;mesh.receiveShadow=true;group.add(mesh);return mesh};
  const box=(material,pos,size)=>{const mesh=new THREE.Mesh(new THREE.BoxGeometry(...size),material);mesh.position.set(...pos);mesh.castShadow=true;mesh.receiveShadow=true;group.add(mesh);return mesh};
  const cyl=(material,pos,rTop,rBottom,height,n=18)=>{const mesh=new THREE.Mesh(new THREE.CylinderGeometry(rTop,rBottom,height,n),material);mesh.position.set(...pos);mesh.castShadow=true;mesh.receiveShadow=true;group.add(mesh);return mesh};
  const groundMat=mat(config.ground), pathMat=mat(config.path), accent=mat(config.accent), wood=mat('#9a6948'), leaf=mat(config.accent), pale=mat('#fff5df');
  const ground=new THREE.Mesh(new THREE.CircleGeometry(39,72),groundMat);ground.rotation.x=-Math.PI/2;ground.position.y=-.16;ground.receiveShadow=true;group.add(ground);
  // A winding trail connects the six discovery spots; alternate routes vary in shape.
  const route=new THREE.Shape();
  if(Number(config.id)%2){route.moveTo(-2.7,-15);route.bezierCurveTo(-4,-7,3.5,-6,1.5,0);route.bezierCurveTo(-.5,6,-4,9,-2.7,15);route.lineTo(2.2,15);route.bezierCurveTo(1.2,9,5,6,5,0);route.bezierCurveTo(5,-7,.2,-8,2.4,-15)}
  else {route.moveTo(-2.4,-15);route.bezierCurveTo(-1,-9,-.3,-5,-3,0);route.bezierCurveTo(-5,4,-1,10,-2.4,15);route.lineTo(2.5,15);route.bezierCurveTo(1.3,10,5,4,1.8,0);route.bezierCurveTo(-.7,-5,2.5,-10,2.4,-15)}
  route.closePath();const trail=new THREE.Mesh(new THREE.ShapeGeometry(route,28),pathMat);trail.rotation.x=-Math.PI/2;trail.position.y=-.145;trail.receiveShadow=true;group.add(trail);
  scene.background=new THREE.Color(config.sky);scene.fog=new THREE.Fog(config.sky,30,78);
  // Soft hills form the far edge of each small island world.
  for(let i=0;i<9;i++){const x=-28+i*7;ball(mat(i%2?'#90cf8d':'#a8d994'),[x,-1.4,-24-(i%3)*3],[6,3+(i%4),3.1]);}
  function tree(x,z,s=1,kind=config.landmark){
    const trunk=kind==='candy'?mat('#d37ab0'):wood;cyl(trunk,[x,.72*s,z],.18*s,.27*s,1.45*s);
    if(kind==='sakura'){ball(mat('#f5a8c3'),[x,1.8*s,z],[1.12*s,.92*s,1.04*s]);ball(mat('#ffd5df'),[x-.45*s,2.07*s,z],[.61*s,.55*s,.6*s]);}
    else if(kind==='mushroom'){cyl(mat('#e8e1c4'),[x,1.55*s,z],.34*s,.22*s,1.1*s);ball(mat('#bb68d0'),[x,2.18*s,z],[.9*s,.4*s,.83*s]);for(let k=0;k<3;k++)ball(pale,[x-.42*s+k*.4*s,2.22*s,z+.5*s],[.08*s,.08*s,.08*s]);}
    else if(kind==='sunflower'){cyl(mat('#4f9950'),[x,1.35*s,z],.08*s,.12*s,2.1*s);ball(mat('#8a522d'),[x,2.55*s,z],[.2*s,.2*s,.2*s]);for(let k=0;k<8;k++){const a=k*Math.PI/4;ball(mat('#ffd04b'),[x+Math.cos(a)*.34*s,2.55*s+Math.sin(a)*.34*s,z],[.2*s,.12*s,.16*s]);}}
    else if(kind==='maple'){ball(mat('#d96843'),[x,1.85*s,z],[1.1*s,1.05*s,1.05*s]);ball(mat('#f09a4e'),[x+.45*s,2.17*s,z],[.56*s,.55*s,.58*s]);}
    else if(kind==='coral'){for(let b=0;b<4;b++)cyl(mat(b%2?'#ff8c83':'#f5799b'),[x+(b-1.5)*.16*s,1.3*s+(b%2)*.3*s,z],.07*s,.16*s,1.2*s,10);ball(mat('#75d5cd'),[x,2*s,z],[.62*s,.26*s,.45*s]);}
    else if(kind==='bamboo'||kind==='torii'){for(let b=0;b<4;b++){const xx=x+(b-1.5)*.25*s;cyl(mat('#5c9c57'),[xx,1.75*s,z],.09*s,.12*s,3.4*s,10);for(let h=0;h<3;h++)box(mat('#83bd69'),[xx+(b%2?.25:-.25)*s,(.9+h*.8)*s,z],[.52*s,.08*s,.14*s]);}}
    else if(kind==='candy'){cyl(mat('#ef8dc0'),[x,1.75*s,z],.42*s,.42*s,2.5*s);ball(mat('#fff1fa'),[x,2.95*s,z],[.68*s,.38*s,.68*s]);}
    else {ball(mat(config.accent),[x,1.83*s,z],[1.05*s,1.04*s,1.02*s]);ball(mat('#a6d77e'),[x-.48*s,2.05*s,z+.05*s],[.56*s,.54*s,.57*s]);}
  }
  const treeSpots=[[-12,-11],[-15,-2],[-12,10],[-5,-15],[7,-15],[14,-8],[15,5],[10,14],[-9,15]];
  treeSpots.forEach(([x,z],i)=>tree(x,z,.7+(i%3)*.12));
  function house(x,z,color=config.accent){box(mat('#fff1d4'),[x,1.05,z],[3.2,2.1,2.8]);const roof=new THREE.Mesh(new THREE.ConeGeometry(2.7,1.4,4),mat(color));roof.position.set(x,2.8,z);roof.rotation.y=Math.PI/4;roof.castShadow=true;group.add(roof);box(wood,[x,.63,z+1.42],[.7,1.25,.1]);for(const wx of [x-.92,x+.92])box(mat('#a7e9ee'),[wx,1.42,z+1.42],[.58,.62,.08]);}
  function landmark(){const k=config.landmark;
    if(k==='lighthouse'){cyl(pale,[-10,2,-10],.9,1.25,4);cyl(mat('#ef7863'),[-10,2,-10],.93,.93,.65);cyl(mat('#ef7863'),[-10,3.6,-10],.93,.93,.58);const roof=new THREE.Mesh(new THREE.ConeGeometry(1.15,.9,20),mat('#df5d55'));roof.position.set(-10,5.9,-10);group.add(roof);box(mat('#ffec9b'),[-10,4.7,-8.95],[1.25,.42,.12]);}
    else if(k==='torii'){cyl(mat('#bc5f43'),[-10,2,-9],.24,.3,4.2);cyl(mat('#bc5f43'),[-5.8,2,-9],.24,.3,4.2);box(mat('#d5774f'),[-7.9,4.15,-9],[5.4,.32,.55]);box(mat('#963f3c'),[-7.9,4.55,-9],[6,.28,.7]);}
    else if(k==='pyramid'){const p=new THREE.Mesh(new THREE.ConeGeometry(4.6,5,4),mat('#d69e57'));p.position.set(-10,2.35,-10);p.rotation.y=Math.PI/4;p.castShadow=true;group.add(p);}
    else if(k==='igloo'){ball(mat('#dff7ff'),[-10,1.7,-10],[3,2.1,2.7]);ball(groundMat,[-10,.45,-7.4],[1.15,.9,.2]);}
    else if(k==='lantern'){for(let i=0;i<5;i++){const x=-12+i*1.8;cyl(mat('#573b5a'),[x,2.2,-9],.6,.6,1.2);cyl(mat(i%2?'#f2a343':'#e76761'),[x,2.2,-9],.58,.58,.95);cyl(wood,[x,2.85,-9],.72,.55,.13);}}
    else if(k==='cloud'){ball(pale,[-9,1,-10],[3.5,1.1,2.4]);ball(pale,[-11,1.55,-10],[1.5,1.1,1.5]);ball(pale,[-7,1.5,-10],[1.7,1.2,1.5]);house(-9,-10,'#82bddd');}
    else if(k==='rocket'){cyl(mat('#e8eff5'),[-10,2.1,-10],.85,.85,3.5);const nose=new THREE.Mesh(new THREE.ConeGeometry(.85,1.6,24),mat('#e75b63'));nose.position.set(-10,4.65,-10);group.add(nose);for(const x of [-10.8,-9.2]){const fin=new THREE.Mesh(new THREE.ConeGeometry(.55,1.2,3),mat('#58c2d6'));fin.position.set(x,.85,-10);fin.rotation.z=x<-10?.8:-.8;group.add(fin);}cyl(mat('#f5bf54'),[-10,.25,-10],.25,.55,.75);}
    else if(k==='mushroom'){for(let i=0;i<3;i++){const x=-11+i*2;cyl(pale,[x,1.1,-10],.5,.36,1.8);ball(mat(i%2?'#e87a83':'#b567d4'),[x,2.2,-10],[1.25,.65,1.08]);}}
    else if(k==='dinosaur'||k==='fossil'){for(let i=0;i<4;i++)cyl(mat(k==='dinosaur'?'#87a954':'#d6c39d'),[-10+i*.55,1.4,-10],.12,.19,1.2,12);ball(mat(k==='dinosaur'?'#87a954':'#d6c39d'),[-8.5,2.1,-10],[.55,.55,.55]);}
    else if(k==='ship'){box(mat('#8a553d'),[-9,.8,-10],[5,1.4,2.5]);cyl(wood,[-9,3,-10],.12,.15,4);const sail=new THREE.Mesh(new THREE.PlaneGeometry(2.1,2.6),pale);sail.position.set(-8.1,3,-9.9);sail.castShadow=true;group.add(sail);}
    else if(k==='coral'){ball(mat('#79d4d4'),[-10,1,-10],[3.2,.5,2.3]);}
    else if(k==='tower'||k==='pagoda'){for(let i=0;i<3;i++){const y=1+i*1.4,w=3.4-i*.65;box(mat('#e8d6ad'),[-10,y,-10],[w,.95,w*.8]);const roof=new THREE.Mesh(new THREE.ConeGeometry(w*.85,.8,4),mat(i%2?'#b75d55':'#d67b5e'));roof.position.set(-10,y+.85,-10);roof.rotation.y=Math.PI/4;group.add(roof);}}
    else if(k==='train'){for(let i=0;i<2;i++){box(mat(i?'#5ea6a0':'#dc6557'),[-11+i*2.3,1,-10],[2,1.55,1.8]);for(const x of [-11.6+i*2.3,-10.4+i*2.3])cyl(black,[x,.25,-9],.28,.28,.16,16);}}
    else if(k==='sunflower'){cyl(wood,[-10,1.7,-10],.22,.3,3.4);for(let i=0;i<8;i++){const a=i*Math.PI/4;ball(mat('#ffcf4e'),[-10+Math.cos(a)*.55,3.4+Math.sin(a)*.55,-10],[.42,.22,.26]);}ball(mat('#81512b'),[-10,3.4,-10],[.32,.32,.32]);}
    else if(k==='maple'){cyl(wood,[-10,1.4,-10],.38,.48,2.8);ball(mat('#d96b43'),[-10,3.4,-10],[2.6,2,2.4]);}
    else if(k==='moon'){ball(mat('#bfc5d7'),[-10,.3,-10],[3.5,.65,3]);for(const [x,z,r] of [[-11,-10,.7],[-9,-11,.45],[-10,-8.5,.55]])ball(mat('#969db5'),[x,.92,z],[r,.13,r]);cyl(mat('#98c7dc'),[-10,2.5,-10],.75,.95,2.6);}
    else {house(-10,-10);house(9,-11,'#83c3dc');house(-12,2,'#e4b458');house(11,2,'#a68bd7');}
  }
  landmark();
  // A few small points of interest differ by biome to make routes easy to read.
  if(['suburb','train','night'].includes(config.landmark)){house(9,-11,'#83c3dc');house(-12,3,'#e4b458');}
  for(let i=0;i<24;i++){const a=i*2.399,r=5+(i*7%10),x=Math.cos(a)*r,z=Math.sin(a)*r;ball(mat(i%2?'#fff7d6':'#ffd85f'),[x,.08,z],[.09,.05,.09]);}
  const cakes=[];const cakeEdge=mat('#8f4c2b'),cakeTop=mat('#d9924b'),glowMat=new THREE.MeshBasicMaterial({color:'#ffd56e',transparent:true,opacity:.64});
  config.cakes.forEach(([x,z],i)=>{const cake=new THREE.Group();cake.position.set(x,.9,z);group.add(cake);const base=new THREE.Mesh(new THREE.SphereGeometry(1,20,16),cakeEdge);base.position.set(0,0,0);base.scale.set(.42,.2,.37);cake.add(base);const top=new THREE.Mesh(new THREE.SphereGeometry(1,20,16),cakeTop);top.position.set(0,.1,0);top.scale.set(.39,.13,.35);cake.add(top);const lid=new THREE.Mesh(new THREE.SphereGeometry(1,20,16),cakeEdge);lid.position.set(0,.17,0);lid.scale.set(.35,.075,.31);cake.add(lid);const ring=new THREE.Mesh(new THREE.TorusGeometry(.32,.025,7,24),mat('#f3b568'));ring.rotation.x=Math.PI/2;ring.position.y=.18;cake.add(ring);const halo=new THREE.Mesh(new THREE.TorusGeometry(.58,.018,7,28),glowMat);halo.rotation.x=Math.PI/2;halo.position.y=-.3;cake.add(halo);cake.userData={baseY:.9,phase:i*1.4,active:true};cakes.push(cake);});
  // Reset ground atmosphere after adding background color/fog.
  return {group,cakes,config};
}
