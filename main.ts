s=require('fs'),d='/input/',p=d+s.readdirSync(d)[0];
s.writeFileSync(p.replace(/in/g,'out'),(s.readFileSync(p)+'').replace(/\d+\n|(\w)\1*/g,(m,c)=>c?m.length+c:''))
