import{readdirSync as r,readFileSync as f,writeFileSync as w}from"fs";r("/input").map(x=>{let[a,...b]=(f("/input/"+x)+"").split(/\s+/);w("/output/"+x.replace(".in",".out"),b.slice(0,a).map(s=>s.replace(/(.)\1*/g,(q,c)=>q.length+c)).join`
`)})
