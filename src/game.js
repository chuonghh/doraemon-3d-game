import * as THREE from 'three';
import { journeys, loadJourney, disposeWorld } from './maps/manager.js';

const mount=document.querySelector('#game'), scene=new THREE.Scene();scene.background=new THREE.Color('#a9e5ff');scene.fog=new THREE.Fog('#a9e5ff',28,76);
    const camera=new THREE.PerspectiveCamera(42,innerWidth/innerHeight,.1,120);camera.position.set(0,7.5,13);
    const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.13;mount.appendChild(renderer.domElement);
    scene.add(new THREE.HemisphereLight(0xe5f8ff,0x76925c,2.0));const sun=new THREE.DirectionalLight(0xfff4d9,3.2);sun.position.set(-8,14,8);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-24;sun.shadow.camera.right=24;sun.shadow.camera.top=24;sun.shadow.camera.bottom=-24;scene.add(sun);
    const mat=(color,rough=.72,metal=0)=>new THREE.MeshStandardMaterial({color,roughness:rough,metalness:metal});
    const blue=mat('#078aca'),blueLight=mat('#21a9e1'),white=mat('#fffdf5'),red=mat('#e94d51'),yellow=mat('#f4c94d'),black=mat('#233744'),skin=mat('#f5bf97'),hair=mat('#29354e'),navy=mat('#26436f'),shirt=mat('#f7f5e9'),shorts=mat('#e75d68'),brown=mat('#ad7048'),roof=mat('#ec7660'),cream=mat('#fff2cb');
    const sphere=new THREE.SphereGeometry(1,32,24);function ball(parent,material,pos,scale){const m=new THREE.Mesh(sphere,material);m.position.set(...pos);m.scale.set(...scale);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
    function box(parent,material,pos,size,r=.08){const g=new THREE.BoxGeometry(...size);const mesh=new THREE.Mesh(g,material);mesh.position.set(...pos);mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);return mesh}
    function cylinder(parent,material,pos,r1,r2,h,segments=24){const m=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,segments),material);m.position.set(...pos);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
    function line(parent,material,points,r=.018){const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)));const m=new THREE.Mesh(new THREE.TubeGeometry(curve,18,r,8,false),material);m.castShadow=true;parent.add(m);return m}

    let activeWorld=null,cakes=[];

    // Doraemon: round blue robot cat, red nose, whiskers, bell and white pocket.
    const dora=new THREE.Group();scene.add(dora);dora.position.set(0,0,2);const doraRig=new THREE.Group();dora.add(doraRig);
    ball(doraRig,blue,[0,1.14,0],[.76,.79,.57]);ball(doraRig,white,[0,1.13,.245],[.64,.63,.43]);
    // face eyes and eye shine
    for(const x of [-.22,.22]){ball(doraRig,white,[x,1.66,.32],[.18,.26,.11]);ball(doraRig,black,[x*.78,1.64,.421],[.073,.12,.04]);ball(doraRig,white,[x*.78-.023,1.69,.45],[.032,.042,.02]);}
    ball(doraRig,red,[0,1.37,.54],[.105,.12,.09]);ball(doraRig,mat('#fff'),[.024,1.405,.615],[.027,.03,.018]);line(doraRig,red,[[0,1.25,.55],[0,1.01,.58],[0,.98,.57]],.014);line(doraRig,mat('#a9a9a3'),[[-.09,1.01,.56],[0,.98,.57],[.09,1.01,.56]],.012);
    for(const side of [-1,1])for(let j=0;j<3;j++){const yy=1.26-j*.13;line(doraRig,black,[[side*.28,yy,.49],[side*.55,yy+(j-1)*.05,.48],[side*.75,yy+(j-1)*.1,.44]],.012)}
    // collar, bell, tummy pocket
    cylinder(doraRig,red,[0,.74,0],.58,.58,.13);ball(doraRig,yellow,[0,.66,.47],[.15,.16,.12]);box(doraRig,mat('#9c7826'),[0,.69,.582],[.14,.028,.018],.005);ball(doraRig,white,[0,.98,.54],[.37,.25,.13]);ball(doraRig,white,[0,.96,.64],[.27,.17,.07]);
    const armL=new THREE.Group(),armR=new THREE.Group();armL.position.set(-.63,1.18,0);armR.position.set(.63,1.18,0);doraRig.add(armL,armR);ball(armL,blueLight,[-.16,-.08,0],[.22,.19,.22]);ball(armL,white,[-.25,-.17,.02],[.15,.13,.16]);ball(armR,blueLight,[.16,-.08,0],[.22,.19,.22]);ball(armR,white,[.25,-.17,.02],[.15,.13,.16]);
    for(const x of [-.34,.34]){ball(doraRig,blue,[x,.48,0],[.25,.16,.29]);ball(doraRig,white,[x,.39,.08],[.22,.08,.22]);}
    // Nobita companion
    const nobita=new THREE.Group();nobita.position.set(2.2,0,3.4);nobita.rotation.y=-.25;scene.add(nobita);const nobRig=new THREE.Group();nobita.add(nobRig);
    ball(nobRig,skin,[0,1.56,0],[.43,.48,.39]);ball(nobRig,hair,[0,1.91,-.03],[.44,.26,.4]);for(let i=-2;i<=2;i++)ball(nobRig,hair,[i*.14,2.02,.04],[.11,.18,.13]);for(const x of [-.14,.14]){ball(nobRig,white,[x,1.58,.35],[.095,.13,.07]);ball(nobRig,black,[x,1.56,.411],[.035,.06,.022]);}line(nobRig,black,[[-.07,1.37,.36],[0,1.34,.39],[.08,1.37,.36]],.012);ball(nobRig,shirt,[0,.92,0],[.43,.48,.35]);ball(nobRig,shorts,[0,.52,0],[.41,.23,.34]);for(const x of [-.22,.22]){ball(nobRig,navy,[x,.22,0],[.14,.3,.17]);ball(nobRig,mat('#f7f4df'),[x,.07,.08],[.22,.1,.31]);}
    const noArmL=new THREE.Group(),noArmR=new THREE.Group();noArmL.position.set(-.36,1.1,0);noArmR.position.set(.36,1.1,0);nobRig.add(noArmL,noArmR);ball(noArmL,shirt,[-.1,-.21,0],[.14,.3,.14]);ball(noArmL,skin,[-.12,-.41,.04],[.12,.1,.12]);ball(noArmR,shirt,[.1,-.21,0],[.14,.3,.14]);ball(noArmR,skin,[.12,-.41,.04],[.12,.1,.12]);
    // Journey world and collectible positions are loaded from separate, lazy map modules.
        let keys={},started=false,collected=0,points=0,velY=0,grounded=true,angle=0,drag=false,lastX=0,elapsed=0;const player=dora, caption=document.querySelector('#caption');
    const target=new THREE.Vector3(0,1,2);let camYaw=0,camPitch=.22;
    function setCaption(t){caption.innerHTML=t;caption.style.opacity=1;clearTimeout(setCaption.t);setCaption.t=setTimeout(()=>caption.style.opacity=.25,3600)}
    function jump(){if(started&&grounded){velY=6.5;grounded=false}}
    const mapSelect=document.querySelector('#mapSelect'), mapTitle=document.querySelector('#mapTitle'), mapDescription=document.querySelector('#mapDescription');
    const mapNumber=document.querySelector('#mapNumber'), startButton=document.querySelector('#start');let currentMap='01',completed=false;
    for(const map of journeys){const option=document.createElement('option');option.value=map.id;option.textContent=map.title;mapSelect.append(option)}
    async function switchMap(id){
      const chosen=journeys.findIndex(map=>map.id===id);if(chosen<0)return;
      const loaded=await loadJourney(id,THREE,scene);disposeWorld(THREE,activeWorld);activeWorld=loaded.world;cakes=activeWorld.cakes;currentMap=id;completed=false;
      player.position.set(0,0,2);player.rotation.y=0;nobita.position.set(2.2,0,3.4);nobita.rotation.y=-.25;collected=0;
      mapSelect.value=id;mapTitle.textContent=loaded.config.title;mapDescription.textContent=loaded.config.description;mapNumber.textContent=`${String(chosen+1).padStart(2,'0')} / ${journeys.length}`;
      document.querySelector('#score').textContent='0 / 6';document.querySelector('#count').textContent='0 trên 6';document.querySelector('#progress').style.width='0%';
      document.querySelector('.intro h2').innerHTML=`${loaded.config.title}<br>Tiệc dorayaki!`;document.querySelector('.intro p').textContent=loaded.config.description+' Cùng Doraemon tìm đủ 6 chiếc dorayaki nhé.';
      startButton.textContent='Bắt đầu hành trình →';startButton.dataset.mode='start';setCaption(`Bản đồ ${chosen+1}: <b>${loaded.config.title}</b>`);
    }
    await switchMap('01');
    mapSelect.addEventListener('change',()=>switchMap(mapSelect.value));
    document.querySelector('#prevMap').addEventListener('click',()=>{const i=journeys.findIndex(map=>map.id===currentMap);switchMap(journeys[(i+journeys.length-1)%journeys.length].id)});
    document.querySelector('#nextMap').addEventListener('click',()=>{const i=journeys.findIndex(map=>map.id===currentMap);switchMap(journeys[(i+1)%journeys.length].id)});
    startButton.addEventListener('click',()=>{
      if(startButton.dataset.mode==='next'){const i=journeys.findIndex(map=>map.id===currentMap);switchMap(journeys[(i+1)%journeys.length].id)}
      started=true;document.querySelector('#overlay').classList.add('hidden');setCaption('Cùng khám phá nào! Tìm đủ <b>6 chiếc dorayaki</b> nhé.');
    });
    addEventListener('keydown',e=>{if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].includes(e.key))e.preventDefault();keys[e.key.toLowerCase()]=true;if(e.key===' '||e.key==='Spacebar')jump();if(e.key.toLowerCase()==='r'&&collected===6)location.reload()});addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
    for(const b of document.querySelectorAll('[data-key]')){const k=b.dataset.key;b.addEventListener('pointerdown',e=>{e.preventDefault();keys[k.toLowerCase()]=true});for(const ev of ['pointerup','pointerleave','pointercancel'])b.addEventListener(ev,()=>keys[k.toLowerCase()]=false)}document.querySelector('#jump').addEventListener('pointerdown',e=>{e.preventDefault();jump()});
    renderer.domElement.addEventListener('pointerdown',e=>{if(e.clientX>innerWidth*.35){drag=true;lastX=e.clientX;renderer.domElement.setPointerCapture(e.pointerId)}});renderer.domElement.addEventListener('pointermove',e=>{if(drag){camYaw-=(e.clientX-lastX)*.005;lastX=e.clientX}});renderer.domElement.addEventListener('pointerup',()=>drag=false);
    const clock=new THREE.Clock();function animate(){requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.04);elapsed+=dt;
      cakes.forEach(c=>{if(c.userData.active){c.position.y=c.userData.baseY+Math.sin(elapsed*2.4+c.userData.phase)*.14;c.rotation.y+=dt*.65}});
      if(started){let f=0,s=0;if(keys.w||keys.arrowup)f+=1;if(keys.s||keys.arrowdown)f-=1;if(keys.a||keys.arrowleft)s-=1;if(keys.d||keys.arrowright)s+=1;const moving=f!==0||s!==0;if(moving){const len=Math.hypot(f,s);f/=len;s/=len;const dx=(s*Math.cos(camYaw)+f*Math.sin(camYaw))*dt*4.3,dz=(-f*Math.cos(camYaw)+s*Math.sin(camYaw))*dt*4.3;player.position.x=THREE.MathUtils.clamp(player.position.x+dx,-16,16);player.position.z=THREE.MathUtils.clamp(player.position.z+dz,-15,16);player.rotation.y=Math.atan2(dx,dz);doraRig.position.y=Math.sin(elapsed*12)*.035;armL.rotation.z=Math.sin(elapsed*12)*.13;armR.rotation.z=-Math.sin(elapsed*12)*.13;nobRig.rotation.z=Math.sin(elapsed*3)*.035}else{doraRig.position.y=Math.sin(elapsed*2.1)*.018;armL.rotation.z=Math.sin(elapsed*2)*.035;armR.rotation.z=-Math.sin(elapsed*2)*.035}
        if(!grounded){velY-=15*dt;player.position.y+=velY*dt;if(player.position.y<=0){player.position.y=0;velY=0;grounded=true}}else player.position.y=0;
        for(const c of cakes)if(c.userData.active&&Math.hypot(player.position.x-c.position.x,player.position.z-c.position.z)<1.05&&player.position.y<1){c.userData.active=false;c.parent?.remove(c);collected++;points+=100;document.querySelector('#score').textContent=`${collected} / 6`;document.querySelector('#points').textContent=String(points).padStart(3,'0');document.querySelector('#count').textContent=`${collected} trên 6`;document.querySelector('#progress').style.width=`${collected/6*100}%`;setCaption(['Ngon quá! Nobita, còn bánh nữa kìa!','Thêm một chiếc dorayaki vào giỏ!','Doraemon vui quá, sắp đủ rồi!'][collected%3]);if(collected===6){completed=true;setCaption('Hoan hô! Đủ <b>6 chiếc dorayaki</b> rồi — mở tiệc thôi! 🎉');setTimeout(()=>document.querySelector('#overlay').classList.remove('hidden'),850);const i=journeys.findIndex(map=>map.id===currentMap);document.querySelector('.intro h2').innerHTML='Hoàn thành hành trình!<br>Tiệc dorayaki thôi 🎉';document.querySelector('.intro p').textContent=i<journeys.length-1?'Bạn đã tìm đủ 6 chiếc bánh. Chuyến khám phá tiếp theo đang chờ!':'Bạn đã hoàn thành cả 21 hành trình. Cùng chơi lại nhé!';startButton.textContent=i<journeys.length-1?'Đi tiếp hành trình →':'Chơi lại từ đầu ↻';startButton.dataset.mode='next'}}
      }
      target.set(player.position.x,1.1+player.position.y,player.position.z);const dist=12;const desired=new THREE.Vector3(target.x+Math.sin(camYaw)*dist, target.y+6.0+camPitch*3, target.z+Math.cos(camYaw)*dist);camera.position.lerp(desired,1-Math.pow(.001,dt));camera.lookAt(target);renderer.render(scene,camera)}animate();
    addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,2))});
