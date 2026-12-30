"use client";
import { useEffect, useRef } from "react";
import type { MotionValue } from "framer-motion";
import css from "./CinematicPortfolio.module.css";
// Sample the original portrait only. Separate soft anatomical displacement
// fields preserve the source face, while the eyes/head and shoulders react
// independently to the pointer. No replacement facial imagery is generated.
const vertex = `attribute vec2 a_position; varying vec2 v_uv; void main(){ gl_Position=vec4(a_position,0.0,1.0); v_uv=vec2((a_position.x+1.0)*.5,(1.0-a_position.y)*.5); }`;
const fragment = `precision mediump float; varying vec2 v_uv; uniform sampler2D u_portrait; uniform vec2 u_look;
float oval(vec2 p,vec2 c,vec2 extent){vec2 d=(p-c)/extent;return exp(-dot(d,d));}
void main(){vec2 p=v_uv; float h=1.0-smoothstep(.43,.60,p.y); float shoulders=smoothstep(.43,.68,p.y)*(1.0-smoothstep(.73,.99,p.y)); float face=oval(p,vec2(.54,.35),vec2(.23,.19));
vec2 q=p; q.x+=u_look.x*.009*shoulders; q.x-=u_look.x*(.032*h+.014*face); q.x+=u_look.x*.055*(p.x-.54)*h; q.y-=u_look.y*.018*h; q.y+=u_look.x*.026*(p.x-.54)*h; q.y+=u_look.y*.005*shoulders;
float eyes=oval(p,vec2(.509,.301),vec2(.028,.011))+oval(p,vec2(.640,.292),vec2(.026,.010)); q-=u_look*vec2(.0034,.0018)*eyes;
if(q.x<0.0||q.x>1.0||q.y<0.0||q.y>1.0) gl_FragColor=vec4(0.0); else gl_FragColor=texture2D(u_portrait,q); }`;
export default function CinematicPortraitFollow({x,y,reduced}:{x:MotionValue<number>;y:MotionValue<number>;reduced:boolean|null}){
 const source=useRef<HTMLImageElement>(null), surface=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{const img=source.current,canvas=surface.current;if(!img||!canvas||reduced||matchMedia('(pointer: coarse)').matches)return;
 const gl=canvas.getContext('webgl',{alpha:true,premultipliedAlpha:false,antialias:false,preserveDrawingBuffer:false});if(!gl)return;
 const shader=(kind:number,code:string)=>{const s=gl.createShader(kind);if(!s)return null;gl.shaderSource(s,code);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){gl.deleteShader(s);return null;}return s;};
 const vs=shader(gl.VERTEX_SHADER,vertex),fs=shader(gl.FRAGMENT_SHADER,fragment),program=gl.createProgram();if(!vs||!fs||!program){if(vs)gl.deleteShader(vs);if(fs)gl.deleteShader(fs);if(program)gl.deleteProgram(program);return;}
 gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS)){gl.deleteProgram(program);gl.deleteShader(vs);gl.deleteShader(fs);return;}
 gl.useProgram(program);const buffer=gl.createBuffer(), texture=gl.createTexture();if(!buffer||!texture){if(buffer)gl.deleteBuffer(buffer);if(texture)gl.deleteTexture(texture);gl.deleteProgram(program);gl.deleteShader(vs);gl.deleteShader(fs);return;}
 gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);const position=gl.getAttribLocation(program,'a_position');gl.enableVertexAttribArray(position);gl.vertexAttribPointer(position,2,gl.FLOAT,false,0,0);
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,texture);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.uniform1i(gl.getUniformLocation(program,'u_portrait'),0);const look=gl.getUniformLocation(program,'u_look');let ready=false,raf=0,lost=false;
 const fallback=()=>{img.style.opacity='1';canvas.style.opacity='0';canvas.dataset.followReady='false';};const render=()=>{raf=0;if(!ready||lost)return;const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;const ratio=Math.min(devicePixelRatio||1,1.5,1105/w,1423/h);const pw=Math.max(1,Math.round(w*ratio)),ph=Math.max(1,Math.round(h*ratio));if(canvas.width!==pw||canvas.height!==ph){canvas.width=pw;canvas.height=ph;}gl.viewport(0,0,pw,ph);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);const gx=Math.max(-1,Math.min(1,x.get())),gy=Math.max(-1,Math.min(1,y.get()));gl.uniform2f(look,gx,gy);gl.drawArrays(gl.TRIANGLES,0,6);canvas.style.opacity='1';img.style.opacity='0';canvas.dataset.followReady='true';canvas.dataset.gazeX=gx.toFixed(3);canvas.dataset.gazeY=gy.toFixed(3);};
 const queue=()=>{if(!raf)raf=requestAnimationFrame(render);};const load=()=>{if(lost||!img.naturalWidth)return;try{gl.bindTexture(gl.TEXTURE_2D,texture);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);if(gl.getError()!==gl.NO_ERROR){fallback();return;}ready=true;queue();}catch{fallback();}}; const gone=()=>{lost=true;fallback();};
 canvas.addEventListener('webglcontextlost',gone);img.addEventListener('load',load);if(img.complete)load();const unx=x.on('change',queue),uny=y.on('change',queue);const ro=new ResizeObserver(queue);ro.observe(canvas);
 return()=>{cancelAnimationFrame(raf);ro.disconnect();unx();uny();img.removeEventListener('load',load);canvas.removeEventListener('webglcontextlost',gone);fallback();gl.deleteTexture(texture);gl.deleteBuffer(buffer);gl.deleteProgram(program);gl.deleteShader(vs);gl.deleteShader(fs);};
 },[x,y,reduced]);
 return <><img ref={source} src="/images/portfolio-motion/ali-cinematic-hd.webp" alt="Cinematic studio portrait of Ali Haider" width={1105} height={1423} fetchPriority="high" loading="eager" decoding="async" className={css.portrait}/><canvas ref={surface} data-cinematic-portrait-follow aria-hidden="true" className={css.portrait} style={{position:'absolute',inset:0,opacity:0,pointerEvents:'none'}}/></>;
}
