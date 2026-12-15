/* Shared illustration helpers. Coordinates use the Purple Flyer design space. */
window.TankArt=(()=>{
  const path=(c,d,fill,stroke=null,w=2)=>{const p=new Path2D(d);if(fill){c.fillStyle=fill;c.fill(p);}if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke(p);}};
  const oval=(c,x,y,rx,ry,color)=>{c.fillStyle=color;c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fill();};
  function nearWing(c,flap){
    c.save();c.translate(173,96);c.rotate(-.12+flap*.42);c.translate(-173,-96);
    path(c,"M173 96 Q150 99 126 123 Q108 144 87 153 Q111 148 123 164 Q135 146 150 148 Q161 126 177 110Z","#eaa33e","#61358c",2.6);
    path(c,"M173 96 Q145 119 123 164 M173 96 Q139 115 87 153 M173 96 Q161 120 150 148",null,"#a56845",3);
    c.restore();
  }
  function riders(c,flap){
    // Seat line follows the upper spine; the near leg drapes over the flank.
    c.save();c.translate(159,78);c.rotate(flap*.018);c.translate(-159,-78);
    c.lineCap="round";c.lineJoin="round";
    // Far leg, jacket, neck and face.
    path(c,"M158 72 Q170 72 174 80 L176 91 L170 92 L165 82 L153 79Z","#11121b","#08090f",1.6);
    path(c,"M148 47 Q156 44 163 49 L165 68 L160 77 L148 74 L145 60Z","#191924","#0a0a14",1.5);
    path(c,"M151 46 L152 53 L159 53 L159 45Z","#c68f6d");
    // Shoulder-length hair, with upturned ends.
    path(c,"M147 37 Q146 28 155 28 Q164 28 164 38 L163 47 Q164 51 169 49 Q168 55 161 52 L149 52 Q145 55 140 50 Q145 51 146 46Z","#3b241c","#251813",1);
    path(c,"M152 32 Q162 30 164 37 L168 41 L164 43 Q164 49 157 48 Q151 46 151 39Z","#c68f6d");
    path(c,"M148 37 Q147 27 156 28 Q164 27 164 35 Q157 31 151 39Z","#3b241c");
    oval(c,162,38,1.2,1.5,"#392520");
    // Arm rests against the neck.
    path(c,"M160 52 Q164 50 166 56 L171 64 L183 65",null,"#191924",5);
    oval(c,183,65,3,2.2,"#c68f6d");
    path(c,"M151 70 Q160 69 164 76 L157 85 L155 96 L149 96 L149 84 L153 78 L147 76Z","#222332","#0a0a14",1.5);
    path(c,"M149 94 L156 94 L161 98 Q160 101 149 100Z","#11121b");
    // Raccoon crouched behind Jane, with a striped tail.
    path(c,"M133 68 Q121 63 116 70 Q111 76 104 72 Q107 82 118 79 Q125 76 136 76Z","#868b98","#343644",1.5);
    path(c,"M111 73 L114 78 M118 70 L122 76 M126 68 L129 74",null,"#363646",3);
    oval(c,137,69,10,8,"#73777a");oval(c,145,62,8,7,"#a7a6a5");
    path(c,"M139 58 L139 52 L144 57 M147 56 L151 51 L153 60","#73777a","#343644",1.2);
    path(c,"M138 61 Q145 56 151 61 L148 65 L141 65Z","#252735");
    oval(c,145,61,1.2,1.2,"#faf1dd");oval(c,150,61,1,1,"#faf1dd");oval(c,154,64,2,1.6,"#22222c");
    oval(c,140,76,4,2.5,"#41414a");c.restore();
  }
  function spirit(c,x,y,type,t,scale=1){
    c.save();c.translate(x,y);c.scale(scale,scale);c.translate(0,Math.sin(t*.0025)*3);
    const glow=c.createRadialGradient(0,-30,2,0,-30,55);glow.addColorStop(0,"rgba(150,255,227,.48)");glow.addColorStop(1,"rgba(100,220,255,0)");
    oval(c,0,-30,55,55,glow);
    if(type===1){
      for(let i=0;i<7;i++){
        const px=19+i*5,py=-29+Math.sin(t*.006-i*.7)*3;
        oval(c,px,py,3-i*.3,2-i*.2,"rgba(117,220,255,"+(.58-i*.065)+")");
      }
    }
    if(type===0){
      path(c,"M-9 -38 Q0 -43 10 -37 L13 -17 L7 -13 L5 -3 L0 -3 L-2 -15 L-6 -3 L-12 -3 L-9 -19Z","#6ad9bc","#c1ffde",1.5);
      oval(c,0,-47,10,12,"#9df3d5");path(c,"M-9 -49 L-14 -60 L-4 -56 L0 -64 L5 -56 L13 -59 L9 -47Z","#72bcae");
      const stride=Math.sin(t*.008)*3;
      path(c,"M-7 -17 L"+(-8+stride)+" -3 M5 -17 L"+(5-stride)+" -3",null,"#c1ffde",2);
      oval(c,-3,-47,1.5,2,"#21474c");oval(c,4,-47,1.5,2,"#21474c");
    }else if(type===1){
      path(c,"M-9 -23 Q-28 -18 -31 -33 Q-20 -27 -13 -36Z","#68d8ea");
      oval(c,0,-32,15,19,"#79c9ef");path(c,"M-10 -44 L-16 -55 L-4 -49 M4 -49 L14 -56 L12 -43","#9deaff");
      oval(c,-5,-34,3,5,"#24466d");oval(c,6,-34,3,5,"#24466d");oval(c,-4,-36,1,1,"white");
    }else{
      path(c,"M0 -62 Q11 -56 10 -44 L17 -23 L9 -15 L14 -3 Q0 -10 -14 -3 L-8 -17 L-16 -25 L-9 -45 Q-11 -57 0 -62Z","#b9a4fa","#eee0ff",1.4);
      oval(c,0,-46,6,8,"#493d81");oval(c,-2,-47,1,2,"#f8edff");oval(c,3,-47,1,2,"#f8edff");
      path(c,"M0 -32 L4 -26 L0 -20 L-4 -26Z","#fff0b5");
    }
    c.restore();
  }
  function dragon(ctx,x,y,scale=1,flap=0,facing=1,withRiders=true){
    ctx.save();ctx.translate(x,y);ctx.scale(facing*scale*.72,scale*.72);ctx.translate(-150,-95);
    ctx.lineJoin="round";ctx.lineCap="round";
    const paint=(path,fill,stroke="#30204b",width=2.2)=>{const p=new Path2D(path);if(fill){ctx.fillStyle=fill;ctx.fill(p);}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke(p);}};
    const body=ctx.createLinearGradient(130,47,165,130);body.addColorStop(0,"#d58bff");body.addColorStop(.55,"#9950db");body.addColorStop(1,"#54249d");
    ctx.save();ctx.translate(115,99);ctx.rotate(flap*.10);ctx.translate(-115,-99);
    paint("M130 87 Q100 100 74 112 Q47 125 22 96 Q32 138 73 134 Q106 132 142 108Z","#9950db");
    paint("M22 96 L17 83 35 94 36 106Z","#ffc64e");ctx.restore();
    ctx.save();ctx.translate(161,96);ctx.rotate(flap*.30);ctx.translate(-161,-96);
    paint("M161 96 Q149 48 87 21 Q104 53 75 72 Q101 68 114 88 Q135 79 161 96Z","#eea33e");
    paint("M161 96 Q142 52 87 21 M161 96 Q119 55 75 72 M161 96 Q135 68 114 88",null,"#74429c",3.5);ctx.restore();
    paint("M107 104 Q107 78 143 78 Q168 75 185 63 L207 76 Q201 97 176 111 Q151 131 118 119Z",body);
    paint("M135 115 Q161 114 184 91 Q181 109 157 118Z","#ffc64e","#70449b",1);
    paint("M115 111 Q104 126 112 134 L129 133 135 127 124 124 134 113","#9950db");
    paint("M169 96 Q162 113 172 122 L187 120 190 115 179 114 183 98","#9950db");
    paint("M173 68 L166 51 181 59 183 47 195 58Z","#ffc64e");
    paint("M187 64 Q185 48 206 47 Q225 46 232 61 L253 66 Q264 71 254 83 Q241 94 215 86 Q194 88 187 74Z",body);
    paint("M197 54 Q177 42 181 29 Q195 38 205 49 M213 49 Q209 35 216 27 L226 51","#ffc64e");
    const oval=(x,y,rx,ry,c)=>{ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fillStyle=c;ctx.fill();};
    oval(214,62,8,10,"#fff0bd");oval(217,62,3.5,7,"#29213d");oval(219,58,2,2,"white");oval(247,70,2.5,2.5,"#412246");
    paint("M227 80 Q242 85 253 78",null);
    paint("M135 81 L128 66 144 75 145 62 159 77 164 68 176 76Z","#ffc64e");
    paint("M119 94 q5 -6 10 0 q5 -6 10 0 M134 102 q5 -6 10 0",null,"#d58bff",1.6);
    nearWing(ctx,flap);if(withRiders)riders(ctx,flap);
    ctx.restore();
  }
  function jane(c,x,y,scale,phase,facing=1){
    c.save();c.translate(x,y);c.scale(scale*facing,scale);
    c.lineCap="round";c.lineJoin="round";
    const stride=Math.sin(phase),lift=Math.cos(phase);
    function leg(sign,color){
      const swing=stride*sign*12,up=Math.max(0,lift*sign)*4*Math.abs(stride);
      path(c,"M-4 -35 L"+(swing*.65-4)+" -19 L"+(swing-4)+" "+(-5-up)+" L"+(swing+4)+" "+(-5-up)+" L"+(swing*.65+4)+" -19 L5 -35Z",color);
      path(c,"M"+(swing-4)+" "+(-6-up)+" L"+(swing+5)+" "+(-6-up)+" L"+(swing+10)+" "+(-2-up)+" L"+(swing+10)+" "+(-up)+" L"+(swing-5)+" "+(-up)+"Z","#08090d");
    }
    leg(-1,"#171722");
    path(c,"M-7 -67 Q-12 -80 0 -83 Q11 -85 13 -71 L10 -57 Q10 -53 15 -55 Q13 -48 5 -52 L-10 -52 Q-16 -49 -20 -56 Q-13 -53 -12 -61Z","#3b241c");
    path(c,"M-7 -63 Q0 -67 7 -63 L9 -48 L5 -33 L-8 -34 L-10 -49Z","#101019");
    path(c,"M-3 -70 L-3 -61 L4 -60 L5 -70Z","#c68f6d");
    path(c,"M-6 -76 Q4 -83 10 -74 L14 -70 L10 -68 Q9 -62 3 -62 Q-5 -63 -6 -69Z","#c68f6d");
    path(c,"M-9 -71 Q-11 -84 0 -85 Q10 -86 12 -75 Q4 -78 -1 -73 L-5 -67Z","#3b241c");
    oval(c,8,-72,1.4,1.6,"#37241d");
    leg(1,"#20202b");
    const arm=-stride*9;
    path(c,"M3 -59 Q9 -56 "+(5+arm)+" -47 L"+(7+arm)+" -37",null,"#171722",5);
    oval(c,7+arm,-36,2.7,3,"#c68f6d");c.restore();
  }
  return {path,oval,nearWing,riders,spirit,dragon,jane};
})();
