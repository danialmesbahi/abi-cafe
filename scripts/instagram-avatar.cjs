// Instagram/Google profile picture «نهنگ و ماه»: composes the approved footer whale with the paper disc and the vector mark, for the circle crop.
// Run from apps/web: node ../../scripts/instagram-avatar.cjs (writes design/generated/v2/avatar/whale-*.png)
const fs=require('fs'),sharp=require('sharp')
const d=fs.readFileSync('public/brand/logo-mark.svg','utf8').match(/ d="([^"]+)"/)[1]
const N=1080
const mark=(cx,cy,h)=>{const s=h/510;return `<g transform="translate(${cx-(473*s)/2} ${cy-(510*s)/2}) scale(${s}) translate(-63 -36)"><path fill="#1b2563" fill-rule="evenodd" d="${d}"/></g>`}
const bubbles=(arr)=>arr.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#f4e5bf" opacity=".9"/>`).join('')
async function make(out,{disc:[dx,dy,dr],markAt,whale:{w,x,y,rot,flip},bub=[],front=true}){
  let wh=sharp('public/brand/footer/whale-1000.webp').resize(w); if(flip) wh=wh.flop()
  wh=await wh.rotate(rot,{background:{r:0,g:0,b:0,alpha:0}}).png().toBuffer()
  const base=`<svg xmlns="http://www.w3.org/2000/svg" width="${N}" height="${N}"><rect width="${N}" height="${N}" fill="#6fa5d4"/>
  <circle cx="${dx}" cy="${dy}" r="${dr}" fill="#f6f1e6" stroke="#1b2563" stroke-width="5"/>${bubbles(bub)}</svg>`
  const top=`<svg xmlns="http://www.w3.org/2000/svg" width="${N}" height="${N}">${mark(...markAt)}</svg>`
  const layers=front?[{input:Buffer.from(top)},{input:wh,left:x,top:y}]:[{input:wh,left:x,top:y},{input:Buffer.from(top)}]
  await sharp(Buffer.from(base)).composite(layers).png().toFile(out)
}
module.exports=make
if(require.main===module)(async()=>{
  const A='../../design/generated/v2/avatar/'
  await make(A+'whale-moon.png',{disc:[540,470,290],markAt:[540,400,250],whale:{w:800,x:150,y:505,rot:-9},bub:[[905,470,10],[928,438,7],[915,410,5]]})
  await make(A+'whale-cradle.png',{disc:[540,415,245],markAt:[540,415,300],whale:{w:790,x:150,y:560,rot:-6,flip:true},bub:[[850,565,9],[874,536,6],[862,510,4]]})
})()
