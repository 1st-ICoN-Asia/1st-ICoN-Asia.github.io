'use strict';
(() => {
 const dialog=document.getElementById('gallery-viewer');
 const links=Array.from(document.querySelectorAll('.gallery-open'));
 if(!dialog||typeof dialog.showModal!=='function'||!links.length)return;
 const image=document.getElementById('gallery-viewer-image');
 const caption=document.getElementById('gallery-viewer-caption');
 const position=document.getElementById('gallery-position');
 let index=0, opener=null;
 function showPhoto(next){
  index=(next+links.length)%links.length;
  const link=links[index];
  image.src=link.href;
  image.alt=link.querySelector('img').alt;
  caption.textContent=link.dataset.caption;
  position.textContent=`${index+1} of ${links.length}`;
 }
 links.forEach((link,i)=>link.addEventListener('click',event=>{
  if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  event.preventDefault();opener=link;showPhoto(i);dialog.showModal();
  document.body.classList.add('gallery-viewer-open');
 }));
 dialog.querySelector('.gallery-close').addEventListener('click',()=>dialog.close());
 dialog.querySelector('.gallery-prev').addEventListener('click',()=>showPhoto(index-1));
 dialog.querySelector('.gallery-next').addEventListener('click',()=>showPhoto(index+1));
 dialog.addEventListener('keydown',event=>{
  if(event.key==='ArrowRight'){event.preventDefault();showPhoto(index+1);}
  if(event.key==='ArrowLeft'){event.preventDefault();showPhoto(index-1);}
 });
 dialog.addEventListener('click',event=>{
  if(event.target!==dialog)return;
  const r=dialog.getBoundingClientRect();
  if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();
 });
 dialog.addEventListener('close',()=>{document.body.classList.remove('gallery-viewer-open');if(opener)opener.focus();});
})();
