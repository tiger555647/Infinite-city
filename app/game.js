(()=>{
const canvas=document.querySelector('#game'),gl=canvas.getContext('webgl',{antialias:true,alpha:false});const status=document.querySelector('#status');
if(!gl){status.textContent='WebGL unavailable: check Winlator graphics settings.';return;}
const V=`attribute vec3 aP;attribute vec3 aN;attribute vec3 aC;uniform mat4 uM;varying vec3 N;varying vec3 C;varying vec3 P;void main(){P=aP;N=aN;C=aC;gl_Position=uM*vec4(aP,1.);}`;
const F=`precision mediump float;varying vec3 N;varying vec3 C;varying vec3 P;uniform vec3 uEye;void main(){vec3 n=normalize(N);float l=.43+.57*max(dot(n,normalize(vec3(-.4,.85,.35))),0.);vec3 c=C*l;float fog=smoothstep(650.,2100.,length(P-uEye));c=mix(c,vec3(.38,.53,.68),fog);gl_FragColor=vec4(c,1.);}`;
function sh(t,s){let x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(x);return x;}
let pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,V));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,F));gl.linkProgram(pr);gl.useProgram(pr);
const A={p:gl.getAttribLocation(pr,'aP'),n:gl.getAttribLocation(pr,'aN'),c:gl.getAttribLocation(pr,'aC'),m:gl.getUniformLocation(pr,'uM'),e:gl.getUniformLocation(pr,'uEye')};
let P=[],N=[],C=[];function tri(a,b,c,n,col){for(let v of [a,b,c]){P.push(...v);N.push(...n);C.push(...col)}}function q(a,b,c,d,n,col){tri(a,b,c,n,col);tri(a,c,d,n,col)}
function box(x,y,z,w,h,d,col){let x0=x-w/2,x1=x+w/2,y0=y,y1=y+h,z0=z-d/2,z1=z+d/2;q([x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],[0,0,1],col);q([x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],[0,0,-1],col);q([x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[1,0,0],col);q([x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],[-1,0,0],col);q([x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0],[0,1,0],col.map(v=>Math.min(1,v*1.18)));q([x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1],[0,-1,0],col.map(v=>v*.5));}
function quadGround(x,z,w,d,col){q([x-w/2,0,z-d/2],[x+w/2,0,z-d/2],[x+w/2,0,z+d/2],[x-w/2,0,z+d/2],[0,1,0],col)}
function rnd(a,b){let s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)}
// A large continuous metropolitan core: broad avenues, dense blocks, diverse tower profiles.
quadGround(0,0,12000,12000,[.15,.17,.19]);
for(let v=-5000;v<=5000;v+=220){quadGround(v,0,19,11000,[.065,.078,.09]);quadGround(0,v,11000,19,[.065,.078,.09]);}
const pal=[[.25,.32,.39],[.37,.39,.41],[.22,.30,.37],[.48,.46,.41],[.31,.39,.45],[.43,.44,.45],[.19,.26,.33]];
for(let bx=-22;bx<=22;bx++)for(let bz=-22;bz<=22;bz++)for(let i=0;i<4;i++){
 let x=bx*220+(i%2?48:-48),z=bz*220+(i<2?48:-48),r=rnd(bx*8+i,bz*11-i),w=43+rnd(bx+i,bz)*18,d=43+rnd(bx-i,bz+2)*18,h=32+Math.pow(r,1.65)*270,col=pal[Math.floor(r*pal.length)];
 box(x,0,z,w,h,d,col);
 // stepped crowns and rooftop mechanical structures
 if(h>105){box(x,h,z,w*.78,9,d*.78,col.map(v=>v*.78));if(r>.35)box(x,h+9,z,w*.42,13,d*.42,[.31,.37,.42]);}
 if(r>.77&&h>80)box(x,h+12,z,w*.17,24,d*.17,[.57,.59,.60]);
 // slim facade fins add a distinct high-rise silhouette
 if(r>.56&&h>130)box(x+w*.42,h*.52,z,d*.025,h*.94,1.2,[.55,.60,.63]);
}
// Road markings and central boulevard lines.
for(let v=-5000;v<=5000;v+=220){for(let t=-5400;t<5400;t+=32){quadGround(v,t,0.7,10,[.72,.66,.48]);quadGround(t,v,10,.7,[.72,.66,.48]);}}
const bufs={};function upload(k,data,size){let b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);gl.enableVertexAttribArray(A[k]);gl.vertexAttribPointer(A[k],size,gl.FLOAT,false,0,0);bufs[k]=b;}upload('p',P,3);upload('n',N,3);upload('c',C,3);const count=P.length/3;
let cam={x:0,y:65,z:350,yaw:0,pitch:-.08},keys={},locked=false,drag=false,last=performance.now(),speed=0;
function perspective(f,a,n,fz){let t=1/Math.tan(f/2),nf=1/(n-fz);return [t/a,0,0,0,0,t,0,0,0,0,(fz+n)*nf,-1,0,0,2*fz*n*nf,0]}
function multiply(a,b){let o=Array(16).fill(0);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o}
function matrix(){let cy=Math.cos(cam.yaw),sy=Math.sin(cam.yaw),cp=Math.cos(cam.pitch),sp=Math.sin(cam.pitch),fx=sy*cp,fy=sp,fz=-cy*cp,rx=cy,rz=sy,ux=-sy*sp,uy=cp,uz=cy*sp;let view=[rx,ux, -fx,0,0,uy,-fy,0,rz,uz,-fz,0,-(rx*cam.x+rz*cam.z),-(ux*cam.x+uy*cam.y+uz*cam.z),fx*cam.x+fy*cam.y+fz*cam.z,1];return multiply(perspective(1.08,canvas.width/canvas.height,.1,5000),view)}
function resize(){let d=Math.min(devicePixelRatio||1,1.6),w=Math.floor(canvas.clientWidth*d),h=Math.floor(canvas.clientHeight*d);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h)}}window.addEventListener('resize',resize);resize();
window.addEventListener('keydown',e=>{keys[e.code]=true;if(['Space','ArrowUp','ArrowDown'].includes(e.code))e.preventDefault()});window.addEventListener('keyup',e=>keys[e.code]=false);
canvas.addEventListener('click',()=>{if(!locked&&canvas.requestPointerLock){canvas.requestPointerLock()}});document.addEventListener('pointerlockchange',()=>{locked=document.pointerLockElement===canvas;document.querySelector('#fly').textContent=locked?'Mouse captured · Esc to release':'Click to capture mouse'});document.addEventListener('mousemove',e=>{if(locked){cam.yaw-=e.movementX*.0024;cam.pitch=Math.max(-1.48,Math.min(1.48,cam.pitch-e.movementY*.0022))}});
let touchPoint=null;canvas.addEventListener('touchstart',e=>{touchPoint=[e.touches[0].clientX,e.touches[0].clientY]},{passive:true});canvas.addEventListener('touchmove',e=>{if(!touchPoint)return;let t=e.touches[0],dx=t.clientX-touchPoint[0],dy=t.clientY-touchPoint[1];cam.yaw-=dx*.004;cam.pitch=Math.max(-1.45,Math.min(1.45,cam.pitch-dy*.004));touchPoint=[t.clientX,t.clientY]},{passive:true});canvas.addEventListener('touchend',()=>touchPoint=null);
document.querySelector('#reset').onclick=()=>{cam={x:0,y:65,z:350,yaw:0,pitch:-.08}};
document.querySelector('#fly').onclick=()=>canvas.requestPointerLock?.();
function loop(now){let dt=Math.min(.05,(now-last)/1000);last=now;let gp=navigator.getGamepads?.()[0],mx=0,mz=0,up=0,lookX=0,lookY=0,boost=false;
 if(gp){mx=gp.axes[0]||0;mz=gp.axes[1]||0;lookX=gp.axes[2]||0;lookY=gp.axes[3]||0;up=((gp.buttons[7]?.value||0)-(gp.buttons[6]?.value||0));boost=!!gp.buttons[4]?.pressed||!!gp.buttons[5]?.pressed;}
 mx+=((keys.KeyD?1:0)-(keys.KeyA?1:0));mz+=((keys.KeyS?1:0)-(keys.KeyW?1:0));up+=((keys.Space?1:0)-(keys.ControlLeft||keys.ControlRight?1:0));boost=boost||keys.ShiftLeft||keys.ShiftRight;
 cam.yaw-=lookX*dt*2.0;cam.pitch=Math.max(-1.48,Math.min(1.48,cam.pitch-lookY*dt*1.7));let fast=boost?390:125;speed=fast*Math.min(1,Math.hypot(mx,mz,up));let fx=Math.sin(cam.yaw),fz=-Math.cos(cam.yaw),rx=Math.cos(cam.yaw),rz=Math.sin(cam.yaw);cam.x+=(rx*mx+fx*mz)*fast*dt;cam.z+=(rz*mx+fz*mz)*fast*dt;cam.y+=up*fast*dt;cam.y=Math.max(2,Math.min(1500,cam.y));
 gl.clearColor(.35,.51,.66,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE);gl.uniformMatrix4fv(A.m,false,new Float32Array(matrix()));gl.uniform3f(A.e,cam.x,cam.y,cam.z);gl.drawArrays(gl.TRIANGLES,0,count);
 document.querySelector('#pos').textContent=`Position: ${Math.round(cam.x)} / ${Math.round(cam.y)} / ${Math.round(cam.z)}`;document.querySelector('#spd').textContent=`Speed: ${Math.round(speed)} m/s`;requestAnimationFrame(loop)}requestAnimationFrame(loop);
})();

