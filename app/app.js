/* qrcode-generator 1.4.4, (c) 2009 Kazuhiko Arase, MIT */
var qrcode=function(){var t=function(t,r){var e=t,n=g[r],o=null,i=0,a=null,u=[],f={},c=function(t,r){o=function(t){for(var r=new Array(t),e=0;e<t;e+=1){r[e]=new Array(t);for(var n=0;n<t;n+=1)r[e][n]=null}return r}(i=4*e+17),l(0,0),l(i-7,0),l(0,i-7),s(),h(),d(t,r),e>=7&&v(t),null==a&&(a=p(e,n,u)),w(a,r)},l=function(t,r){for(var e=-1;e<=7;e+=1)if(!(t+e<=-1||i<=t+e))for(var n=-1;n<=7;n+=1)r+n<=-1||i<=r+n||(o[t+e][r+n]=0<=e&&e<=6&&(0==n||6==n)||0<=n&&n<=6&&(0==e||6==e)||2<=e&&e<=4&&2<=n&&n<=4)},h=function(){for(var t=8;t<i-8;t+=1)null==o[t][6]&&(o[t][6]=t%2==0);for(var r=8;r<i-8;r+=1)null==o[6][r]&&(o[6][r]=r%2==0)},s=function(){for(var t=B.getPatternPosition(e),r=0;r<t.length;r+=1)for(var n=0;n<t.length;n+=1){var i=t[r],a=t[n];if(null==o[i][a])for(var u=-2;u<=2;u+=1)for(var f=-2;f<=2;f+=1)o[i+u][a+f]=-2==u||2==u||-2==f||2==f||0==u&&0==f}},v=function(t){for(var r=B.getBCHTypeNumber(e),n=0;n<18;n+=1){var a=!t&&1==(r>>n&1);o[Math.floor(n/3)][n%3+i-8-3]=a}for(n=0;n<18;n+=1){a=!t&&1==(r>>n&1);o[n%3+i-8-3][Math.floor(n/3)]=a}},d=function(t,r){for(var e=n<<3|r,a=B.getBCHTypeInfo(e),u=0;u<15;u+=1){var f=!t&&1==(a>>u&1);u<6?o[u][8]=f:u<8?o[u+1][8]=f:o[i-15+u][8]=f}for(u=0;u<15;u+=1){f=!t&&1==(a>>u&1);u<8?o[8][i-u-1]=f:u<9?o[8][15-u-1+1]=f:o[8][15-u-1]=f}o[i-8][8]=!t},w=function(t,r){for(var e=-1,n=i-1,a=7,u=0,f=B.getMaskFunction(r),c=i-1;c>0;c-=2)for(6==c&&(c-=1);;){for(var g=0;g<2;g+=1)if(null==o[n][c-g]){var l=!1;u<t.length&&(l=1==(t[u]>>>a&1)),f(n,c-g)&&(l=!l),o[n][c-g]=l,-1==(a-=1)&&(u+=1,a=7)}if((n+=e)<0||i<=n){n-=e,e=-e;break}}},p=function(t,r,e){for(var n=A.getRSBlocks(t,r),o=b(),i=0;i<e.length;i+=1){var a=e[i];o.put(a.getMode(),4),o.put(a.getLength(),B.getLengthInBits(a.getMode(),t)),a.write(o)}var u=0;for(i=0;i<n.length;i+=1)u+=n[i].dataCount;if(o.getLengthInBits()>8*u)throw"code length overflow. ("+o.getLengthInBits()+">"+8*u+")";for(o.getLengthInBits()+4<=8*u&&o.put(0,4);o.getLengthInBits()%8!=0;)o.putBit(!1);for(;!(o.getLengthInBits()>=8*u||(o.put(236,8),o.getLengthInBits()>=8*u));)o.put(17,8);return function(t,r){for(var e=0,n=0,o=0,i=new Array(r.length),a=new Array(r.length),u=0;u<r.length;u+=1){var f=r[u].dataCount,c=r[u].totalCount-f;n=Math.max(n,f),o=Math.max(o,c),i[u]=new Array(f);for(var g=0;g<i[u].length;g+=1)i[u][g]=255&t.getBuffer()[g+e];e+=f;var l=B.getErrorCorrectPolynomial(c),h=k(i[u],l.getLength()-1).mod(l);for(a[u]=new Array(l.getLength()-1),g=0;g<a[u].length;g+=1){var s=g+h.getLength()-a[u].length;a[u][g]=s>=0?h.getAt(s):0}}var v=0;for(g=0;g<r.length;g+=1)v+=r[g].totalCount;var d=new Array(v),w=0;for(g=0;g<n;g+=1)for(u=0;u<r.length;u+=1)g<i[u].length&&(d[w]=i[u][g],w+=1);for(g=0;g<o;g+=1)for(u=0;u<r.length;u+=1)g<a[u].length&&(d[w]=a[u][g],w+=1);return d}(o,n)};f.addData=function(t,r){var e=null;switch(r=r||"Byte"){case"Numeric":e=M(t);break;case"Alphanumeric":e=x(t);break;case"Byte":e=m(t);break;case"Kanji":e=L(t);break;default:throw"mode:"+r}u.push(e),a=null},f.isDark=function(t,r){if(t<0||i<=t||r<0||i<=r)throw t+","+r;return o[t][r]},f.getModuleCount=function(){return i},f.make=function(){if(e<1){for(var t=1;t<40;t++){for(var r=A.getRSBlocks(t,n),o=b(),i=0;i<u.length;i++){var a=u[i];o.put(a.getMode(),4),o.put(a.getLength(),B.getLengthInBits(a.getMode(),t)),a.write(o)}var g=0;for(i=0;i<r.length;i++)g+=r[i].dataCount;if(o.getLengthInBits()<=8*g)break}e=t}c(!1,function(){for(var t=0,r=0,e=0;e<8;e+=1){c(!0,e);var n=B.getLostPoint(f);(0==e||t>n)&&(t=n,r=e)}return r}())},f.createTableTag=function(t,r){t=t||2;var e="";e+='<table style="',e+=" border-width: 0px; border-style: none;",e+=" border-collapse: collapse;",e+=" padding: 0px; margin: "+(r=void 0===r?4*t:r)+"px;",e+='">',e+="<tbody>";for(var n=0;n<f.getModuleCount();n+=1){e+="<tr>";for(var o=0;o<f.getModuleCount();o+=1)e+='<td style="',e+=" border-width: 0px; border-style: none;",e+=" border-collapse: collapse;",e+=" padding: 0px; margin: 0px;",e+=" width: "+t+"px;",e+=" height: "+t+"px;",e+=" background-color: ",e+=f.isDark(n,o)?"#000000":"#ffffff",e+=";",e+='"/>';e+="</tr>"}return e+="</tbody>",e+="</table>"},f.createSvgTag=function(t,r,e,n){var o={};"object"==typeof arguments[0]&&(t=(o=arguments[0]).cellSize,r=o.margin,e=o.alt,n=o.title),t=t||2,r=void 0===r?4*t:r,(e="string"==typeof e?{text:e}:e||{}).text=e.text||null,e.id=e.text?e.id||"qrcode-description":null,(n="string"==typeof n?{text:n}:n||{}).text=n.text||null,n.id=n.text?n.id||"qrcode-title":null;var i,a,u,c,g=f.getModuleCount()*t+2*r,l="";for(c="l"+t+",0 0,"+t+" -"+t+",0 0,-"+t+"z ",l+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',l+=o.scalable?"":' width="'+g+'px" height="'+g+'px"',l+=' viewBox="0 0 '+g+" "+g+'" ',l+=' preserveAspectRatio="xMinYMin meet"',l+=n.text||e.text?' role="img" aria-labelledby="'+y([n.id,e.id].join(" ").trim())+'"':"",l+=">",l+=n.text?'<title id="'+y(n.id)+'">'+y(n.text)+"</title>":"",l+=e.text?'<description id="'+y(e.id)+'">'+y(e.text)+"</description>":"",l+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',l+='<path d="',a=0;a<f.getModuleCount();a+=1)for(u=a*t+r,i=0;i<f.getModuleCount();i+=1)f.isDark(a,i)&&(l+="M"+(i*t+r)+","+u+c);return l+='" stroke="transparent" fill="black"/>',l+="</svg>"},f.createDataURL=function(t,r){t=t||2,r=void 0===r?4*t:r;var e=f.getModuleCount()*t+2*r,n=r,o=e-r;return I(e,e,function(r,e){if(n<=r&&r<o&&n<=e&&e<o){var i=Math.floor((r-n)/t),a=Math.floor((e-n)/t);return f.isDark(a,i)?0:1}return 1})},f.createImgTag=function(t,r,e){t=t||2,r=void 0===r?4*t:r;var n=f.getModuleCount()*t+2*r,o="";return o+="<img",o+=' src="',o+=f.createDataURL(t,r),o+='"',o+=' width="',o+=n,o+='"',o+=' height="',o+=n,o+='"',e&&(o+=' alt="',o+=y(e),o+='"'),o+="/>"};var y=function(t){for(var r="",e=0;e<t.length;e+=1){var n=t.charAt(e);switch(n){case"<":r+="&lt;";break;case">":r+="&gt;";break;case"&":r+="&amp;";break;case'"':r+="&quot;";break;default:r+=n}}return r};return f.createASCII=function(t,r){if((t=t||1)<2)return function(t){t=void 0===t?2:t;var r,e,n,o,i,a=1*f.getModuleCount()+2*t,u=t,c=a-t,g={"██":"█","█ ":"▀"," █":"▄","  ":" "},l={"██":"▀","█ ":"▀"," █":" ","  ":" "},h="";for(r=0;r<a;r+=2){for(n=Math.floor((r-u)/1),o=Math.floor((r+1-u)/1),e=0;e<a;e+=1)i="█",u<=e&&e<c&&u<=r&&r<c&&f.isDark(n,Math.floor((e-u)/1))&&(i=" "),u<=e&&e<c&&u<=r+1&&r+1<c&&f.isDark(o,Math.floor((e-u)/1))?i+=" ":i+="█",h+=t<1&&r+1>=c?l[i]:g[i];h+="\n"}return a%2&&t>0?h.substring(0,h.length-a-1)+Array(a+1).join("▀"):h.substring(0,h.length-1)}(r);t-=1,r=void 0===r?2*t:r;var e,n,o,i,a=f.getModuleCount()*t+2*r,u=r,c=a-r,g=Array(t+1).join("██"),l=Array(t+1).join("  "),h="",s="";for(e=0;e<a;e+=1){for(o=Math.floor((e-u)/t),s="",n=0;n<a;n+=1)i=1,u<=n&&n<c&&u<=e&&e<c&&f.isDark(o,Math.floor((n-u)/t))&&(i=0),s+=i?g:l;for(o=0;o<t;o+=1)h+=s+"\n"}return h.substring(0,h.length-1)},f.renderTo2dContext=function(t,r){r=r||2;for(var e=f.getModuleCount(),n=0;n<e;n++)for(var o=0;o<e;o++)t.fillStyle=f.isDark(n,o)?"black":"white",t.fillRect(n*r,o*r,r,r)},f};t.stringToBytes=(t.stringToBytesFuncs={default:function(t){for(var r=[],e=0;e<t.length;e+=1){var n=t.charCodeAt(e);r.push(255&n)}return r}}).default,t.createStringToBytes=function(t,r){var e=function(){for(var e=S(t),n=function(){var t=e.read();if(-1==t)throw"eof";return t},o=0,i={};;){var a=e.read();if(-1==a)break;var u=n(),f=n()<<8|n();i[String.fromCharCode(a<<8|u)]=f,o+=1}if(o!=r)throw o+" != "+r;return i}(),n="?".charCodeAt(0);return function(t){for(var r=[],o=0;o<t.length;o+=1){var i=t.charCodeAt(o);if(i<128)r.push(i);else{var a=e[t.charAt(o)];"number"==typeof a?(255&a)==a?r.push(a):(r.push(a>>>8),r.push(255&a)):r.push(n)}}return r}};var r,e,n,o,i,a=1,u=2,f=4,c=8,g={L:1,M:0,Q:3,H:2},l=0,h=1,s=2,v=3,d=4,w=5,p=6,y=7,B=(r=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],e=1335,n=7973,i=function(t){for(var r=0;0!=t;)r+=1,t>>>=1;return r},(o={}).getBCHTypeInfo=function(t){for(var r=t<<10;i(r)-i(e)>=0;)r^=e<<i(r)-i(e);return 21522^(t<<10|r)},o.getBCHTypeNumber=function(t){for(var r=t<<12;i(r)-i(n)>=0;)r^=n<<i(r)-i(n);return t<<12|r},o.getPatternPosition=function(t){return r[t-1]},o.getMaskFunction=function(t){switch(t){case l:return function(t,r){return(t+r)%2==0};case h:return function(t,r){return t%2==0};case s:return function(t,r){return r%3==0};case v:return function(t,r){return(t+r)%3==0};case d:return function(t,r){return(Math.floor(t/2)+Math.floor(r/3))%2==0};case w:return function(t,r){return t*r%2+t*r%3==0};case p:return function(t,r){return(t*r%2+t*r%3)%2==0};case y:return function(t,r){return(t*r%3+(t+r)%2)%2==0};default:throw"bad maskPattern:"+t}},o.getErrorCorrectPolynomial=function(t){for(var r=k([1],0),e=0;e<t;e+=1)r=r.multiply(k([1,C.gexp(e)],0));return r},o.getLengthInBits=function(t,r){if(1<=r&&r<10)switch(t){case a:return 10;case u:return 9;case f:case c:return 8;default:throw"mode:"+t}else if(r<27)switch(t){case a:return 12;case u:return 11;case f:return 16;case c:return 10;default:throw"mode:"+t}else{if(!(r<41))throw"type:"+r;switch(t){case a:return 14;case u:return 13;case f:return 16;case c:return 12;default:throw"mode:"+t}}},o.getLostPoint=function(t){for(var r=t.getModuleCount(),e=0,n=0;n<r;n+=1)for(var o=0;o<r;o+=1){for(var i=0,a=t.isDark(n,o),u=-1;u<=1;u+=1)if(!(n+u<0||r<=n+u))for(var f=-1;f<=1;f+=1)o+f<0||r<=o+f||0==u&&0==f||a==t.isDark(n+u,o+f)&&(i+=1);i>5&&(e+=3+i-5)}for(n=0;n<r-1;n+=1)for(o=0;o<r-1;o+=1){var c=0;t.isDark(n,o)&&(c+=1),t.isDark(n+1,o)&&(c+=1),t.isDark(n,o+1)&&(c+=1),t.isDark(n+1,o+1)&&(c+=1),0!=c&&4!=c||(e+=3)}for(n=0;n<r;n+=1)for(o=0;o<r-6;o+=1)t.isDark(n,o)&&!t.isDark(n,o+1)&&t.isDark(n,o+2)&&t.isDark(n,o+3)&&t.isDark(n,o+4)&&!t.isDark(n,o+5)&&t.isDark(n,o+6)&&(e+=40);for(o=0;o<r;o+=1)for(n=0;n<r-6;n+=1)t.isDark(n,o)&&!t.isDark(n+1,o)&&t.isDark(n+2,o)&&t.isDark(n+3,o)&&t.isDark(n+4,o)&&!t.isDark(n+5,o)&&t.isDark(n+6,o)&&(e+=40);var g=0;for(o=0;o<r;o+=1)for(n=0;n<r;n+=1)t.isDark(n,o)&&(g+=1);return e+=Math.abs(100*g/r/r-50)/5*10},o),C=function(){for(var t=new Array(256),r=new Array(256),e=0;e<8;e+=1)t[e]=1<<e;for(e=8;e<256;e+=1)t[e]=t[e-4]^t[e-5]^t[e-6]^t[e-8];for(e=0;e<255;e+=1)r[t[e]]=e;var n={glog:function(t){if(t<1)throw"glog("+t+")";return r[t]},gexp:function(r){for(;r<0;)r+=255;for(;r>=256;)r-=255;return t[r]}};return n}();function k(t,r){if(void 0===t.length)throw t.length+"/"+r;var e=function(){for(var e=0;e<t.length&&0==t[e];)e+=1;for(var n=new Array(t.length-e+r),o=0;o<t.length-e;o+=1)n[o]=t[o+e];return n}(),n={getAt:function(t){return e[t]},getLength:function(){return e.length},multiply:function(t){for(var r=new Array(n.getLength()+t.getLength()-1),e=0;e<n.getLength();e+=1)for(var o=0;o<t.getLength();o+=1)r[e+o]^=C.gexp(C.glog(n.getAt(e))+C.glog(t.getAt(o)));return k(r,0)},mod:function(t){if(n.getLength()-t.getLength()<0)return n;for(var r=C.glog(n.getAt(0))-C.glog(t.getAt(0)),e=new Array(n.getLength()),o=0;o<n.getLength();o+=1)e[o]=n.getAt(o);for(o=0;o<t.getLength();o+=1)e[o]^=C.gexp(C.glog(t.getAt(o))+r);return k(e,0).mod(t)}};return n}var A=function(){var t=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],r=function(t,r){var e={};return e.totalCount=t,e.dataCount=r,e},e={};return e.getRSBlocks=function(e,n){var o=function(r,e){switch(e){case g.L:return t[4*(r-1)+0];case g.M:return t[4*(r-1)+1];case g.Q:return t[4*(r-1)+2];case g.H:return t[4*(r-1)+3];default:return}}(e,n);if(void 0===o)throw"bad rs block @ typeNumber:"+e+"/errorCorrectionLevel:"+n;for(var i=o.length/3,a=[],u=0;u<i;u+=1)for(var f=o[3*u+0],c=o[3*u+1],l=o[3*u+2],h=0;h<f;h+=1)a.push(r(c,l));return a},e}(),b=function(){var t=[],r=0,e={getBuffer:function(){return t},getAt:function(r){var e=Math.floor(r/8);return 1==(t[e]>>>7-r%8&1)},put:function(t,r){for(var n=0;n<r;n+=1)e.putBit(1==(t>>>r-n-1&1))},getLengthInBits:function(){return r},putBit:function(e){var n=Math.floor(r/8);t.length<=n&&t.push(0),e&&(t[n]|=128>>>r%8),r+=1}};return e},M=function(t){var r=a,e=t,n={getMode:function(){return r},getLength:function(t){return e.length},write:function(t){for(var r=e,n=0;n+2<r.length;)t.put(o(r.substring(n,n+3)),10),n+=3;n<r.length&&(r.length-n==1?t.put(o(r.substring(n,n+1)),4):r.length-n==2&&t.put(o(r.substring(n,n+2)),7))}},o=function(t){for(var r=0,e=0;e<t.length;e+=1)r=10*r+i(t.charAt(e));return r},i=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-"0".charCodeAt(0);throw"illegal char :"+t};return n},x=function(t){var r=u,e=t,n={getMode:function(){return r},getLength:function(t){return e.length},write:function(t){for(var r=e,n=0;n+1<r.length;)t.put(45*o(r.charAt(n))+o(r.charAt(n+1)),11),n+=2;n<r.length&&t.put(o(r.charAt(n)),6)}},o=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-"0".charCodeAt(0);if("A"<=t&&t<="Z")return t.charCodeAt(0)-"A".charCodeAt(0)+10;switch(t){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+t}};return n},m=function(r){var e=f,n=t.stringToBytes(r),o={getMode:function(){return e},getLength:function(t){return n.length},write:function(t){for(var r=0;r<n.length;r+=1)t.put(n[r],8)}};return o},L=function(r){var e=c,n=t.stringToBytesFuncs.SJIS;if(!n)throw"sjis not supported.";!function(){var t=n("友");if(2!=t.length||38726!=(t[0]<<8|t[1]))throw"sjis not supported."}();var o=n(r),i={getMode:function(){return e},getLength:function(t){return~~(o.length/2)},write:function(t){for(var r=o,e=0;e+1<r.length;){var n=(255&r[e])<<8|255&r[e+1];if(33088<=n&&n<=40956)n-=33088;else{if(!(57408<=n&&n<=60351))throw"illegal char at "+(e+1)+"/"+n;n-=49472}n=192*(n>>>8&255)+(255&n),t.put(n,13),e+=2}if(e<r.length)throw"illegal char at "+(e+1)}};return i},D=function(){var t=[],r={writeByte:function(r){t.push(255&r)},writeShort:function(t){r.writeByte(t),r.writeByte(t>>>8)},writeBytes:function(t,e,n){e=e||0,n=n||t.length;for(var o=0;o<n;o+=1)r.writeByte(t[o+e])},writeString:function(t){for(var e=0;e<t.length;e+=1)r.writeByte(t.charCodeAt(e))},toByteArray:function(){return t},toString:function(){var r="";r+="[";for(var e=0;e<t.length;e+=1)e>0&&(r+=","),r+=t[e];return r+="]"}};return r},S=function(t){var r=t,e=0,n=0,o=0,i={read:function(){for(;o<8;){if(e>=r.length){if(0==o)return-1;throw"unexpected end of file./"+o}var t=r.charAt(e);if(e+=1,"="==t)return o=0,-1;t.match(/^\s$/)||(n=n<<6|a(t.charCodeAt(0)),o+=6)}var i=n>>>o-8&255;return o-=8,i}},a=function(t){if(65<=t&&t<=90)return t-65;if(97<=t&&t<=122)return t-97+26;if(48<=t&&t<=57)return t-48+52;if(43==t)return 62;if(47==t)return 63;throw"c:"+t};return i},I=function(t,r,e){for(var n=function(t,r){var e=t,n=r,o=new Array(t*r),i={setPixel:function(t,r,n){o[r*e+t]=n},write:function(t){t.writeString("GIF87a"),t.writeShort(e),t.writeShort(n),t.writeByte(128),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(255),t.writeByte(255),t.writeByte(255),t.writeString(","),t.writeShort(0),t.writeShort(0),t.writeShort(e),t.writeShort(n),t.writeByte(0);var r=a(2);t.writeByte(2);for(var o=0;r.length-o>255;)t.writeByte(255),t.writeBytes(r,o,255),o+=255;t.writeByte(r.length-o),t.writeBytes(r,o,r.length-o),t.writeByte(0),t.writeString(";")}},a=function(t){for(var r=1<<t,e=1+(1<<t),n=t+1,i=u(),a=0;a<r;a+=1)i.add(String.fromCharCode(a));i.add(String.fromCharCode(r)),i.add(String.fromCharCode(e));var f,c,g,l=D(),h=(f=l,c=0,g=0,{write:function(t,r){if(t>>>r!=0)throw"length over";for(;c+r>=8;)f.writeByte(255&(t<<c|g)),r-=8-c,t>>>=8-c,g=0,c=0;g|=t<<c,c+=r},flush:function(){c>0&&f.writeByte(g)}});h.write(r,n);var s=0,v=String.fromCharCode(o[s]);for(s+=1;s<o.length;){var d=String.fromCharCode(o[s]);s+=1,i.contains(v+d)?v+=d:(h.write(i.indexOf(v),n),i.size()<4095&&(i.size()==1<<n&&(n+=1),i.add(v+d)),v=d)}return h.write(i.indexOf(v),n),h.write(e,n),h.flush(),l.toByteArray()},u=function(){var t={},r=0,e={add:function(n){if(e.contains(n))throw"dup key:"+n;t[n]=r,r+=1},size:function(){return r},indexOf:function(r){return t[r]},contains:function(r){return void 0!==t[r]}};return e};return i}(t,r),o=0;o<r;o+=1)for(var i=0;i<t;i+=1)n.setPixel(i,o,e(i,o));var a=D();n.write(a);for(var u=function(){var t=0,r=0,e=0,n="",o={},i=function(t){n+=String.fromCharCode(a(63&t))},a=function(t){if(t<0);else{if(t<26)return 65+t;if(t<52)return t-26+97;if(t<62)return t-52+48;if(62==t)return 43;if(63==t)return 47}throw"n:"+t};return o.writeByte=function(n){for(t=t<<8|255&n,r+=8,e+=1;r>=6;)i(t>>>r-6),r-=6},o.flush=function(){if(r>0&&(i(t<<6-r),t=0,r=0),e%3!=0)for(var o=3-e%3,a=0;a<o;a+=1)n+="="},o.toString=function(){return n},o}(),f=a.toByteArray(),c=0;c<f.length;c+=1)u.writeByte(f[c]);return u.flush(),"data:image/gif;base64,"+u};return t}();qrcode.stringToBytesFuncs["UTF-8"]=function(t){return function(t){for(var r=[],e=0;e<t.length;e++){var n=t.charCodeAt(e);n<128?r.push(n):n<2048?r.push(192|n>>6,128|63&n):n<55296||n>=57344?r.push(224|n>>12,128|n>>6&63,128|63&n):(e++,n=65536+((1023&n)<<10|1023&t.charCodeAt(e)),r.push(240|n>>18,128|n>>12&63,128|n>>6&63,128|63&n))}return r}(t)},function(t){"function"==typeof define&&define.amd?define([],t):"object"==typeof exports&&(module.exports=t())}(function(){return qrcode});
{
/* ---------- Logik ohne Oberfläche ---------- */
// GA4-Quellenlisten: Auszug aus Googles Source-Categories-Liste, Stand Dezember 2026,
// abgeglichen mit echten Sitzungen aus GA4 (15.9. bis 15.12.2026). «meta» fehlt in der Liste, GA4 ordnet es aber Paid Social zu.
const SOCIAL = new Set('meta facebook fb ig instagram tiktok linkedin pinterest whatsapp snapchat reddit t.co twitter xing tripadvisor t.me messenger messenger.com facebook.com m.facebook.com l.facebook.com lm.facebook.com instagram.com l.instagram.com linkedin.com lnkd.in tiktok.com pinterest.com reddit.com twitter.com xing.com whatsapp.com snapchat.com tripadvisor.com'.split(' '));
const SEARCH = new Set('ntp.msn.com google bing duckduckgo ecosia.org yahoo baidu yandex qwant qwant.com'.split(' '));
const isSearch = s => SEARCH.has(s) || /(^|\.)search\.yahoo\.com$/.test(s);
const VIDEO = new Set('youtube youtube.com vimeo vimeo.com'.split(' '));
const PAID = /^(.*cp.*|ppc|retargeting|paid.*)$/, SHOP = /^(.*(([^a-df-z]|^)shop|shopping).*)$/;
const CLICKIDS = new Set('gclid gbraid wbraid dclid fbclid msclkid ttclid li_fat_id twclid igshid igsh mc_eid _gl'.split(' '));
const HOLD = /(\{\{[^{}]*\}\}|\{[^{}]*\}|__[A-Z][A-Z_]*__)/;
const FIXSRC = { facebook_ads: 'facebook', 'facebook-ads': 'facebook', instagram_ads: 'instagram', 'google.com': 'google', google_ads: 'google', 'google-ads': 'google', adwords: 'google', x: 'twitter', 'x.com': 'twitter' };
const FIXMED = { organic_social: 'social', 'organic-social': 'social', 'organic social': 'social', organicsocial: 'social', mail: 'email', newsletter: 'email', 'e-mail-marketing': 'email', paidsocial: 'paid_social', socialmedia: 'social', social_media: 'social' };
const PRINT = /^(qr|flyer|plakat|poster|prospekt|print|offline)/; // gedruckte Quellen laufen in GA4 als Referral

const slug = (v, sep) => {
  v = v.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/&/g, ' und ')
    .normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/['’`]/g, '').replace(/[^a-z0-9._-]+/g, sep);
  return v.replace(/[_-]*_[_-]*/g, m => m === '_' ? '_' : m.includes(sep) ? sep : '_').replace(/-{2,}/g, '-').replace(/^[._-]+|[._-]+$/g, '');
};
// Platzhalter der Werbeplattformen ({{ad.name}}, {keyword}, __CID_NAME__) bleiben unverändert
const clean = (v, sep = '_', on = true) => {
  v = String(v ?? '').trim();
  if (!on || !v) return v;
  if (!HOLD.test(v)) return slug(v, sep);
  return v.split(HOLD).map(p => HOLD.test(p) ? p : p.trim() ? slug(p, sep) : '').filter(Boolean).join(sep);
};
const enc = v => String(v).split(HOLD).map(p => HOLD.test(p) ? p : encodeURIComponent(p)).join('');
const dec = v => { try { return decodeURIComponent(v.replace(/\+/g, ' ')) } catch { return v } };

function parseUrl(raw) {
  let s = String(raw ?? '').trim(); if (!s) return null;
  if (!/^[a-z][a-z0-9+.-]*:/i.test(s) && /^[^\s/]+\.[^\s/]+/.test(s)) s = 'https://' + s;
  let u; try { u = new URL(s) } catch { return { err: 'Das ist keine gültige Adresse. Beispiel: https://www.example.ch/seite' } }
  if (!/^https?:$/.test(u.protocol)) return { err: 'Nur Adressen mit http:// oder https:// funktionieren.' };
  if (!/\.[^.]{2,}$/.test(u.hostname) || u.username) return { err: 'Die Domain ist unvollständig. Beispiel: www.example.ch' };
  const utm = {}, ids = [], rest = []; let dup = false;
  // Platzhalter stehen im Original, darum die Abfrage aus der Eingabe lesen
  const q = (s.split('#')[0].split('?').slice(1).join('?'));
  for (const part of q.split('&')) {
    if (!part) continue;
    const i = part.indexOf('='), k = dec(i < 0 ? part : part.slice(0, i)), l = k.toLowerCase();
    if (l.startsWith('utm_')) { if (l in utm) dup = true; utm[l] = dec(i < 0 ? '' : part.slice(i + 1)) }
    else if (CLICKIDS.has(l)) ids.push(k);
    else rest.push(part.replace(/ /g, '%20'));
  }
  return { base: u.origin + u.pathname, host: u.hostname.replace(/^www\./, ''), path: u.pathname, rest, hash: u.hash, utm, ids, dup, http: u.protocol === 'http:' };
}
const ORDER = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_id', 'utm_term', 'utm_content', 'utm_source_platform', 'utm_creative_format', 'utm_marketing_tactic'];
function buildUrl(b, p) {
  const keys = [...ORDER, ...Object.keys(p).filter(k => !ORDER.includes(k))];
  const q = [...b.rest, ...keys.filter(k => p[k]).map(k => k + '=' + enc(p[k]))].join('&');
  return b.base + (q ? '?' + q : '') + b.hash;
}

// Reihenfolge wie in Googles Hilfeartikel zu den Standard-Channelgruppen
function ga4(source, medium, campaign = '') {
  const s = (source || '').toLowerCase(), m = (medium || '').toLowerCase(), c = (campaign || '').toLowerCase(), paid = PAID.test(m), shop = SHOP.test(c);
  if (s === '(direct)' && /^\((none|not set)\)$/.test(m)) return 'Direct';
  if (c.includes('cross-network')) return 'Cross-network';
  if (paid && shop) return 'Paid Shopping';
  if (paid && isSearch(s)) return 'Paid Search';
  if (paid && SOCIAL.has(s)) return 'Paid Social';
  if (paid && VIDEO.has(s)) return 'Paid Video';
  if (/^(display|banner|expandable|interstitial|cpm)$/.test(m)) return 'Display';
  if (paid) return 'Paid Other';
  if (shop) return 'Organic Shopping';
  if (SOCIAL.has(s) || /^(social|social-network|social-media|sm|social network|social media)$/.test(m)) return 'Organic Social';
  if (VIDEO.has(s) || /video/.test(m)) return 'Organic Video';
  if (isSearch(s) || m === 'organic') return 'Organic Search';
  if (m === 'ai-assistant') return 'AI Assistant';
  if (/^(referral|app|link)$/.test(m)) return 'Referral';
  if (/^(email|e-mail|e_mail|e mail)$/.test(m) || /^(email|e-mail|e_mail|e mail)$/.test(s)) return 'Email';
  if (m === 'affiliate') return 'Affiliates';
  if (m === 'audio') return 'Audio';
  if (s === 'sms' || m === 'sms') return 'SMS';
  if (/push$|mobile|notification/.test(m) || s === 'firebase') return 'Mobile Push Notifications';
  return 'Unassigned';
}
// level: ok | info | warn · fix: {source?, medium?}
function verdict(source, medium, campaign = '') {
  const s = (source || '').toLowerCase(), m = (medium || '').toLowerCase();
  if (!s || !m) return { ch: '', level: 'warn', msg: !s && !m ? 'Quelle und Medium fehlen' : !s ? 'Quelle fehlt' : 'Medium fehlt' };
  if (HOLD.test(source) || HOLD.test(medium)) return { ch: 'Je nach Platzhalter', level: 'info', msg: 'Der Kanal hängt davon ab, was die Plattform einsetzt.' };
  const ch = ga4(s, m, campaign), fix = {};
  // Jeder Link muss in einem GA4-Kanal landen. Unbekanntes Medium: bekannter Ersatz, sonst «referral».
  const med = ch === 'Unassigned' && PRINT.test(s) ? 'referral' : FIXMED[m] || (ch === 'Unassigned' ? 'referral' : '');
  if (med && ga4(s, med, campaign) !== ch) fix.medium = med;
  if (FIXSRC[s] && ga4(FIXSRC[s], fix.medium || m, campaign) !== ga4(s, fix.medium || m, campaign)) fix.source = FIXSRC[s];
  if (fix.source || fix.medium) return { ch, level: 'warn', fix, to: ga4(fix.source || s, fix.medium || m, campaign), msg: fix.source ? `GA4 kennt die Quelle «${s}» nicht.` : `GA4 kennt das Medium «${m}» nicht.` };
  if (SHOP.test((campaign || '').toLowerCase()) && /Shopping/.test(ch)) return { ch, level: 'warn', msg: 'Wegen «shop» im Kampagnennamen ordnet GA4 den Link dem Shopping zu.' };
  if (ch === 'Paid Other') return { ch, level: 'info', msg: `Bezahlt, aber «${s}» ist in GA4 weder Suche, Social noch Video.` };
  return { ch, level: 'ok', msg: '' };
}

// Einen bestehenden Link prüfen und bereinigen
function audit(raw, sep = '_') {
  const b = parseUrl(raw); if (!b || b.err) return { raw, err: b ? b.err : 'Leer' };
  const bad = [], out = {}, t = b.utm, vals = Object.entries(t).filter(([, v]) => v && !HOLD.test(v));
  for (const [k, n] of [['utm_source', 'Quelle'], ['utm_medium', 'Medium'], ['utm_campaign', 'Kampagne']]) if (!t[k]) bad.push(n + ' fehlt');
  if (vals.some(([, v]) => /\s/.test(v))) bad.push('Leerzeichen');
  if (vals.some(([, v]) => /[^\x00-\x7f]/.test(v))) bad.push('Umlaute oder Sonderzeichen');
  if (vals.some(([, v]) => /[A-Z]/.test(v))) bad.push('Grossbuchstaben');
  if (b.dup) bad.push('UTM-Parameter doppelt');
  if (b.ids.length) bad.push('Klick-ID im Link (' + b.ids.join(', ') + ')');
  if (b.http) bad.push('http statt https');
  for (const k in t) if (t[k]) out[k] = clean(t[k], sep);
  const before = verdict(t.utm_source, t.utm_medium, t.utm_campaign);
  if (before.ch && before.level === 'warn') bad.push(before.msg.replace(/\.$/, ''));
  const v = verdict(out.utm_source, out.utm_medium, out.utm_campaign); if (v.fix) { if (v.fix.source) out.utm_source = v.fix.source; if (v.fix.medium) out.utm_medium = v.fix.medium }
  const url = buildUrl(b, out), after = verdict(out.utm_source, out.utm_medium, out.utm_campaign);
  return { raw, bad, before, after, url, p: out, b, changed: url !== String(raw).trim() };
}
const findUrls = t => [...new Set((String(t).match(/(?:https?:\/\/|www\.)[^\s"'<>|;]+/gi) || []).map(u => u.replace(/[),.\]]+$/, '')))];

/* Import: bisheriges Archiv (JSON oder CSV) erkennen, unabhängig von den genauen Feldnamen */
const MON = { jan: 0, feb: 1, mär: 2, mrz: 2, maerz: 2, apr: 3, mai: 4, jun: 5, jul: 6, aug: 7, sep: 8, okt: 9, nov: 10, dez: 11 };
function toTime(v) {
  if (typeof v === 'number') return v > 1e11 ? v : v > 1e9 ? v * 1000 : 0;
  v = String(v || '').trim(); let m;
  if (m = v.match(/^(\d{1,2})\.\s*(\d{1,2}|[a-zäö]+)\.?\s*(\d{4})(?:\D+(\d{1,2}):(\d{2}))?/i)) {
    const mo = /^\d/.test(m[2]) ? m[2] - 1 : MON[m[2].toLowerCase().slice(0, 3)];
    if (mo >= 0) return +new Date(+m[3], mo, +m[1], +(m[4] || 12), +(m[5] || 0));
  }
  return /^\d{4}-\d\d/.test(v) ? Date.parse(v) || 0 : 0;
}
const BYKEY = /(erstellt[ _-]?von|created_?-?by|creator|author|ersteller|person|owner|^by$)/i, ATKEY = /(erstellt[ _-]?am|created_?-?at|datum|date|timestamp|^at$|^created$)/i, NOTEKEY = /^(note|notes|notiz|kommentar)$/i, NAMEKEY = /^(name|channel|kanal)$/i;
const isTagged = v => typeof v === 'string' && /^https?:\/\/\S+[?&]utm_[a-z_]+=/i.test(v.trim());
function fromObject(o) {
  const es = Object.entries(o), hit = es.find(([, v]) => isTagged(v)); if (!hit) return null;
  const pick = (re, f = v => typeof v === 'string' && v.trim()) => { const e = es.find(([k, v]) => re.test(k) && f(v)); return e ? f(e[1]) : '' };
  return { url: hit[1].trim(), by: pick(BYKEY) || '', at: pick(ATKEY, toTime) || 0, note: pick(NOTEKEY) || '', name: pick(NAMEKEY) || '' };
}
function walk(x, out = []) {
  if (Array.isArray(x)) x.forEach(v => isTagged(v) ? out.push({ url: v.trim(), by: '', at: 0, note: '', name: '' }) : walk(v, out));
  else if (x && typeof x === 'object') { const r = fromObject(x); if (r) out.push(r); else Object.values(x).forEach(v => v && typeof v === 'object' && walk(v, out)) }
  return out;
}
function parseCsv(t) {
  t = t.replace(/^﻿/, '').replace(/^sep=.\r?\n/i, ''); const head = t.split('\n')[0];
  const d = [';', '\t', ','].map(c => [head.split(c).length, c]).sort((a, b) => b[0] - a[0])[0][1];
  const rows = []; let r = [], f = '', q = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (q) { if (c === '"') { if (t[i + 1] === '"') { f += '"'; i++ } else q = false } else f += c }
    else if (c === '"' && !f) q = true; else if (c === d) { r.push(f); f = '' }
    else if (c === '\n') { r.push(f.replace(/\r$/, '')); rows.push(r); r = []; f = '' } else f += c;
  }
  if (f || r.length) { r.push(f.replace(/\r$/, '')); rows.push(r) }
  return rows;
}
function importText(t) {
  let list = [];
  try { list = walk(JSON.parse(t)) } catch {
    const rows = parseCsv(t), h = rows[0] || [];
    if (rows.length > 1 && !h.some(isTagged)) list = rows.slice(1).map(r => fromObject(Object.fromEntries(h.map((k, i) => [k.trim() || 'f' + i, r[i] || ''])))).filter(Boolean);
    if (!list.length) list = findUrls(t).filter(isTagged).map(url => ({ url, by: '', at: 0, note: '', name: '' }));
  }
  const seen = new Set(); return list.filter(l => !seen.has(l.url) && seen.add(l.url));
}
const lev = (a, b) => { let p = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const r = [i]; for (let j = 1; j <= b.length; j++) r[j] = Math.min(p[j] + 1, r[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = r } return p[b.length] };
// Ähnlicher, aber nicht gleicher Kampagnenname (Tippfehler, andere Wortfolge). Jahres- und Versionszahlen zählen als Unterschied.
function similar(name, names) {
  if (name.length < 5) return ''; const words = n => n.split(/[_.-]+/).sort().join(' '), nums = n => (n.match(/\d+/g) || []).join();
  if (names.includes(name)) return '';
  return names.find(n => nums(n) === nums(name) && (words(n) === words(name) || lev(n, name) <= (name.length > 10 ? 2 : 1))) || '';
}

/* ---------- Oberfläche ---------- */
const $ = id => document.getElementById(id), esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const ic = n => `<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`, ib = (attr, icon, label) => `<button class="ib" ${attr} aria-label="${label}" title="${label}">${ic(icon)}</button>`, bdg = v => `<span class="bd ${v.level}" title="${esc(v.msg)}">${esc(v.ch || v.msg)}</span>`;
const ls = { get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v) } catch { return d } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true } catch { return false } } };
const uid = () => 'l' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const fmtD = t => t ? new Date(t).toLocaleDateString('de-CH', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Datum unbekannt';
const pl = (n, a, b) => n + ' ' + (n === 1 ? a : b);

// Kanal: [Schlüssel, Name, Quelle, Medium, Plattform, dynamische Platzhalter {content, term}]
const GROUPS = [
  ['Bezahlt', [['meta', 'Meta Ads', 'meta', 'paid_social', 'meta_ads', { content: '{{ad.name}}', term: '{{adset.name}}' }], ['tiktok', 'TikTok Ads', 'tiktok', 'paid_social', 'tiktok_ads', { content: '__CID_NAME__', term: '__AID_NAME__' }], ['linkedin', 'LinkedIn Ads', 'linkedin', 'paid_social', 'linkedin_ads'], ['google', 'Google Ads', 'google', 'cpc', 'google_ads', { content: '{creative}', term: '{keyword}' }], ['bing', 'Microsoft Ads', 'bing', 'cpc', 'microsoft_ads'], ['youtube', 'YouTube Ads', 'youtube', 'paid_video', 'google_ads'], ['taboola', 'Taboola', 'taboola', 'display', 'taboola']]],
  ['Organisch', [['o_fb', 'Facebook', 'facebook', 'social'], ['o_ig', 'Instagram', 'instagram', 'social'], ['o_tt', 'TikTok', 'tiktok', 'social'], ['o_li', 'LinkedIn', 'linkedin', 'social'], ['o_wa', 'WhatsApp', 'whatsapp', 'social'], ['o_gbp', 'Google Unternehmensprofil', 'google', 'organic']]],
  ['E-Mail', [['newsletter', 'Newsletter', 'newsletter', 'email'], ['sms', 'SMS', 'sms', 'sms']]],
  ['Print', [['flyer', 'Flyer', 'flyer', 'referral'], ['plakat', 'Plakat', 'plakat', 'referral'], ['qr', 'QR-Code', 'qr-code', 'referral']]],
];
const MORE = [['partner', 'Partnerseite', 'partner', 'referral']], PRE = [...GROUPS.flatMap(g => g[1]), ...MORE];
const mkRow = ([k, name, source, medium, platform]) => ({ k, name, source, medium, platform: platform || '', dyn: false });
const blank = () => ({ url: '', camp: '', contents: '', term: '', id: '', fmt: '', tac: '', rows: [], note: '', edit: '' });
const pref = Object.assign({ by: '', sep: '_', clean: true, plat: true, ec: 'M', col: '#000000' }, ls.get('talk_utm2_pref', {}));
let S = ls.get('talk_utm2_draft', null), example = false;
if (!S || !Array.isArray(S.rows)) { example = true; S = { ...blank(), url: 'https://www.example.ch/de/alpkaeserei-besichtigung', camp: 'Alpkäserei Sommer 2027', rows: ['meta', 'newsletter', 'flyer'].map(k => mkRow(PRE.find(p => p[0] === k))) } }
const EX = () => ({ ...blank(), url: 'https://www.example.ch/de/alpkaeserei-besichtigung', camp: 'Alpkäserei Sommer 2027', rows: ['meta', 'newsletter', 'flyer'].map(k => mkRow(PRE.find(p => p[0] === k))) });
let sel = '0:0', links = [], custom = [], items = [], mode = 'local', db = null, dl = null, ready = false;

// Nur bei echter Änderung neu zeichnen, sonst geht ein Klick direkt nach dem Tippen verloren
const put1 = (el, h) => { if (el._h !== h) el.innerHTML = el._h = h };
const CFG = window.UTM_CONFIG || {}, cloudOn = !!(CFG.url && CFG.key && window.supabase);
// Name des Tools. Ein eigener Name steht in config.js unter «name»
const APP = !CFG.name || CFG.name === 'UTM Builder' ? 'Trailtag' : String(CFG.name); $('gname0').textContent = $('fname').textContent = APP; if (APP !== 'Trailtag') document.title = APP;
/* Kurzmeldung, Zwischenablage, Datei */
let tt; function toast(msg, undo, label = 'Rückgängig') { const t = $('toast'); t.textContent = ''; const s = document.createElement('span'); s.textContent = msg; t.append(s); if (undo) { const b = document.createElement('button'); b.textContent = label; b.onclick = () => { t.hidden = true; undo() }; t.append(b) } t.hidden = false; clearTimeout(tt); tt = setTimeout(() => t.hidden = true, undo ? 8000 : 2800) }
let hit = null; addEventListener('click', e => hit = e.target.closest?.('button'), true);
function tick(b) { const u = b?.querySelector('use'); if (!u || !/copy/.test(u.getAttribute('href'))) return; u.setAttribute('href', '#i-check'); b.classList.add('done'); setTimeout(() => { u.setAttribute('href', '#i-copy'); b.classList.remove('done') }, 1400) }
async function copy(text, msg) {
  const b = hit;
  try { await navigator.clipboard.writeText(text); toast(msg); tick(b) } catch {
    const a = document.createElement('textarea'); a.value = text; a.style.cssText = 'position:fixed;opacity:0'; ($('dlg').open ? $('dlg') : document.body).append(a); a.select(); let ok = false; try { ok = document.execCommand('copy') } catch { } a.remove(); toast(ok ? msg : 'Kopieren wurde vom Browser blockiert. Bitte den Link markieren und selbst kopieren.');
  }
}
async function saveFile(filename, data, type) {
  if (window.claude?.use) {
    if (!dl) return toast('Downloads sind in dieser Ansicht nicht verfügbar.');
    try { await dl.save({ filename, data }); toast('Datei gespeichert') } catch (e) { if (e?.code !== 'declined') toast('Die Datei liess sich nicht speichern.') } return;
  }
  const a = document.createElement('a'), u = URL.createObjectURL(data instanceof Blob ? data : new Blob([data], { type })); a.href = u; a.download = filename; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); toast('Datei gespeichert');
}
const day = () => { const d = new Date; return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') };
const cell = v => { v = String(v ?? ''); if (/^[=+\-@\t]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"' };
function csv(list) {
  const H = ['Kanal', 'Kampagne', 'Quelle', 'Medium', 'Content', 'Term', 'GA4-Kanal', 'Link', 'Erstellt von', 'Erstellt am', 'Notiz'];
  return '﻿' + [H, ...list.map(l => { const u = l.u || info(l), p = u.utm; return [l.name, p.utm_campaign, p.utm_source, p.utm_medium, p.utm_content, p.utm_term, u.v.ch, l.url, l.by, l.at ? new Date(l.at).toLocaleDateString('de-CH', { day: '2-digit', month: '2-digit', year: 'numeric' }) : '', l.note] })].map(r => r.map(cell).join(';')).join('\r\n');
}

/* QR-Code */
function qrData(url, ec) { const q = qrcode(0, ec); q.addData(url); q.make(); const n = q.getModuleCount(); let d = ''; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) { let w = 1; while (x + w < n && q.isDark(y, x + w)) w++; d += `M${x + 4} ${y + 4}h${w}v1h-${w}z`; x += w - 1 } return { n: n + 8, d } }
const qrSvg = (q, col) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${q.n} ${q.n}" shape-rendering="crispEdges" role="img" aria-label="QR-Code"><path fill="#fff" d="M0 0h${q.n}v${q.n}H0z"/><path fill="${col}" d="${q.d}"/></svg>`;
function qrPng(q, col) { const k = Math.ceil(2000 / q.n), c = document.createElement('canvas'); c.width = c.height = q.n * k; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.scale(k, k); g.fillStyle = col; g.fill(new Path2D(q.d)); return new Promise(r => c.toBlob(r, 'image/png')) }
function preview(l, b) {
  const el = $('pv');
  const lines = u => { const i = u.indexOf('#'), h = i < 0 ? '' : u.slice(i), [b, q] = (i < 0 ? u : u.slice(0, i)).split(/\?(.*)/s); return `<span class="b">${esc(b.replace(/^https?:\/\/(www\.)?/, ''))}</span>` + (q || '').split('&').filter(Boolean).map((p, n) => { const [k, v] = p.split(/=(.*)/s); return `<span>${n ? '&amp;' : '?'}${esc(k)}=<i>${esc(v || '').replace(/_/g, '_<wbr>')}</i></span>` }).join('') + (h ? `<span>${esc(h)}</span>` : '') };
  const v = l && verdict(...['source', 'medium', 'campaign'].map(k => parseUrl(l.url).utm['utm_' + k]));
  put1(el, l ? `<div class="sb"><h3>${esc(l.name + (l.label ? ', ' + l.label : ''))}</h3>${bdg(v)}</div><p class="url">${lines(l.url)}</p><div class="sb" style="gap:8px"><button class="pri" data-cp>${ic('copy')}Link kopieren</button><a class="btn ib" href="${esc(l.url)}" target="_blank" rel="noopener" aria-label="Link öffnen" title="Öffnen">${ic('open')}</a>${ib('data-test', 'test', 'In GA4 testen')}</div>` : '<div class="off"><p class="s">Hier erscheint dein Link, sobald Ziel, Kampagne und ein Kanal stehen.</p></div>');
  if (l) { el.querySelector('[data-cp]').onclick = () => copy(l.url, 'Link kopiert: ' + l.name); el.querySelector('[data-test]').onclick = () => showTest(l) }
  const bad = new Set(S.rows.filter(r => verdict(c(r.source), c(r.medium), c(S.camp)).level === 'warn')).size, un = links.filter(x => { const u = parseUrl(x.url).utm; return ga4(u.utm_source, u.utm_medium, u.utm_campaign) === 'Unassigned' }).length, uniq = new Set(links.map(x => x.url)).size === links.length;
  const Q = [[b && !b.err, 'Gültige Ziel-URL', b ? 'Ziel-URL ist ungültig' : 'Ziel-URL fehlt'], [c(S.camp) && S.rows.length, 'Kampagne und Kanal vorhanden', !c(S.camp) ? 'Kampagnenname fehlt' : 'Noch kein Kanal gewählt'], [pref.by.trim(), 'Ersteller hinterlegt', 'Name fehlt zum Speichern']];
  if (S.rows.length && un) Q.push([0, '', pl(un, 'Link', 'Links') + ' nicht erkannt in GA4']); else if (bad) Q.push([0, '', pl(bad, 'Kanal', 'Kanäle') + ' mit Hinweis']); if (links.length) Q.push([uniq, 'Keine doppelten Links', 'Zwei Kanäle ergeben denselben Link']);
  const open = Q.filter(q => !q[0] && (links.length || q[2] !== 'Name fehlt zum Speichern')); put1($('ql'), `<ul class="ql">${links.length && !un && !bad ? `<li class="yes">${links.length > 1 ? `Alle ${links.length} Links` : 'Link'} in GA4 erkannt</li>` : ''}${open.slice(0, 2).map(q => `<li>${q[2]}</li>`).join('')}</ul>`);
}
function panel(el, l, close) {
  const st = JSON.stringify([l?.url, l?.name, pref.ec, pref.col]); if (!close && el._s === st) return; el._s = st;
  if (!l) { el.innerHTML = ''; return }
  const p = parseUrl(l.url).utm, hold = HOLD.test(l.url), cols = qrCols(), col = cols.some(x => x[0] === pref.col) ? pref.col : '#000000'; let q = null; if (!hold) try { q = qrData(l.url, pref.ec) } catch { }
  const cm = q ? (Math.ceil(q.n * .5 / 5) / 2).toLocaleString('de-CH') : 0, file = 'qr_' + [p.utm_campaign, p.utm_source, p.utm_content].filter(Boolean).join('_').replace(/[^\w.-]+/g, '_').slice(0, 90);
  el.innerHTML = `${close ? `<div class="hd"><h3>${esc(l.name || p.utm_source)}${p.utm_content ? ', ' + esc(p.utm_content) : ''}</h3>${ib('data-x', 'x', 'Schliessen')}</div>` : ''}${q ? `<div class="qr">${qrSvg(q, col)}</div><div class="qb"><button data-svg>SVG</button><button data-png>PNG</button><span class="sp"></span>${`<button class="ib" data-opt aria-expanded="${!!el._o}" aria-label="QR-Code anpassen" title="Anpassen">${ic('adj')}</button>`}</div><div class="qo"${el._o ? '' : ' hidden'}><div><select data-ec aria-label="Fehlerkorrektur">${[['M', 'Standard'], ['Q', 'Robust'], ['H', 'Sehr robust']].map(([v, t]) => `<option value="${v}"${v === pref.ec ? ' selected' : ''}>${t}</option>`).join('')}</select><select data-col aria-label="Farbe">${cols.map(([v, t]) => `<option value="${v}"${v === col ? ' selected' : ''}>${t}</option>`).join('')}</select></div><p class="s">Für Flyer mindestens ${cm} cm breit, für Plakate Leseabstand durch 10.</p></div>` : `<p class="s" style="margin:18px 0 0">${hold ? 'Kein QR-Code, weil der Link Platzhalter der Werbeplattform enthält.' : 'Der Link ist zu lang für einen QR-Code.'}</p>`}`;
  const on = (s, f, e = 'onclick') => { const n = el.querySelector(s); if (n) n[e] = f };
  on('[data-x]', close); on('[data-opt]', e => { el._o = !el._o; el.querySelector('.qo').hidden = !el._o; e.currentTarget.setAttribute('aria-expanded', el._o) });
  on('[data-ec]', e => { pref.ec = e.target.value; savePref(); panel(el, l, close) }, 'onchange'); on('[data-col]', e => { pref.col = e.target.value; savePref(); panel(el, l, close) }, 'onchange');
  on('[data-svg]', () => saveFile(file + '.svg', qrSvg(q, col), 'image/svg+xml')); on('[data-png]', async () => saveFile(file + '.png', await qrPng(q, col), 'image/png'));
}
const savePref = () => ls.set('talk_utm2_pref', pref);
// Geschweifte Klammern nötig: Gibt der Handler false zurück, öffnet der Browser Links im Fenster nicht
$('dlg').onclick = e => { if (e.target === $('dlg')) $('dlg').close() };

/* Erstellen */
const c = v => clean(v, pref.sep, pref.clean);
const variants = () => [...new Set(S.contents.split(/[,;\n]+/).map(c).filter(Boolean))];
function compute() {
  const b = parseUrl(S.url), camp = c(S.camp); links = []; if (!b || b.err || !camp) return b;
  S.rows.forEach((r, i) => { const s = c(r.source), m = c(r.medium); if (!s || !m) return; const D = r.dyn && PRE.find(p => p[0] === r.k)?.[5], vs = D ? [D.content] : variants();
    (vs.length ? vs : ['']).forEach((v, j) => links.push({ key: i + ':' + j, i, name: r.name || s, label: v, url: buildUrl(b, { utm_source: s, utm_medium: m, utm_campaign: camp, utm_id: pref.clean ? S.id.trim().replace(/\s+/g, pref.sep) : S.id.trim(), utm_term: D ? D.term : c(S.term), utm_content: v, utm_source_platform: pref.plat ? c(r.platform) : '', utm_creative_format: c(S.fmt), utm_marketing_tactic: c(S.tac), ...(r.extra || {}) }) })) });
  return b;
}
function chips() {
  const on = k => S.rows.some(r => r.k === k);
  $('chs').innerHTML = [...GROUPS, ['Weitere', [...MORE, ...custom]]].map(([g, l]) => `<div class="grp"><span>${g}</span><div class="set">${l.map(p => `<button class="chip" data-k="${esc(p[0])}" title="${esc(p[2])} / ${esc(p[3])}" aria-pressed="${on(p[0])}">${ic('check')}${esc(p[1])}</button>`).join('')}${g === 'Weitere' ? '<button class="chip add" data-new>+ Eigener Kanal</button>' : ''}${g === 'Weitere' && custom.some(p => on(p[0])) ? '<button class="chip add" data-forget>Gewählte vergessen</button>' : ''}</div></div>`).join('');
}
$('chs').onclick = e => {
  const t = e.target.closest('button'); if (!t) return;
  if ('new' in t.dataset) { S.rows.push({ k: 'x' + Date.now(), name: '', source: '', medium: '', platform: '', dyn: false, own: true, open: true }); rows(); refresh(); $('rows').querySelector('.lr:last-child .ed input').focus(); return }
  if ('forget' in t.dataset) { const old = custom; setCustom(custom.filter(p => !S.rows.some(r => r.k === p[0]))); toast('Kanal aus der Liste entfernt', () => setCustom(old)); return }
  const k = t.dataset.k, i = S.rows.findIndex(r => r.k === k);
  if (i >= 0) S.rows.splice(i, 1); else { S.rows.push(mkRow([...PRE, ...custom].find(p => p[0] === k))); sel = S.rows.length - 1 + ':0' }
  rows(); refresh(); $('chs').querySelector(`[data-k="${CSS.escape(k)}"]`)?.focus();
};
function rows() {
  chips();
  $('rows').innerHTML = S.rows.map((r, i) => `<div class="lr" data-i="${i}"><div class="head"></div>${r.open ? `<div class="ed">${r.own ? `<label class="f">Name<input type="text" data-f="name" id="n${i}" value="${esc(r.name)}" placeholder="Eigener Kanal"></label>` : ''}<label class="f">Quelle<input type="text" data-f="source" id="s${i}" value="${esc(r.source)}" autocomplete="off" spellcheck="false" list="srcs"></label><label class="f">Medium<input type="text" data-f="medium" id="m${i}" value="${esc(r.medium)}" autocomplete="off" spellcheck="false" list="meds"></label><div class="w row opts"></div></div>` : ''}<div class="out"></div></div>`).join('')
    || '<p class="empty">Wähle oben einen oder mehrere Kanäle.</p>';
}

const mark = url => esc(url).replace(/((?:\?|&#38;)utm_[a-z_]+=)/g, (m) => m).replace(/(utm_(?:source|medium|campaign|content)=)([^&#]*)/g, '$1<i>$2</i>');
function refresh() {
  const b = compute(), camp = c(S.camp), uh = $('urlhint'), ch = $('camphint');
  if (!b) put1(uh, '');
  else if (b.err) put1(uh, `<span class="bad">${esc(b.err)}</span>`);
  else {
    const t = Object.keys(b.utm).length, m = [];
    if (t) m.push(`${pl(t, 'alter UTM-Parameter wird', 'alte UTM-Parameter werden')} ersetzt. <button class="quiet" id="take">Werte übernehmen</button>`);
    if (b.ids.length) m.push(`Klick-ID ${esc(b.ids.join(', '))} wird entfernt.`); if (b.http) m.push('Die Adresse nutzt http. Falls möglich https verwenden.');
    put1(uh, m.join(' ') || '');
    if ($('take')) $('take').onclick = () => { openUrl({ url: S.url }, false) };
  }
  const names = [...new Set(items.map(x => info(x).utm.utm_campaign).filter(Boolean))], sim = camp && similar(camp, names);
  ch.innerHTML = !camp ? (S.camp.trim() ? '<span class="bad">Bitte Buchstaben oder Zahlen verwenden.</span>' : '') : sim ? `In der Bibliothek gibt es <b>${esc(sim)}</b>. <button class="quiet" id="usesim">Diesen Namen verwenden</button>` : `<b>${esc(camp)}</b>${names.includes(camp) ? ', bestehende Kampagne' : ''}`;
  if ($('usesim')) $('usesim').onclick = () => { S.camp = $('camp').value = sim; refresh() };
  if (!links.some(l => l.key === sel)) sel = links[0]?.key || '';
  S.rows.forEach((r, i) => {
    const lr = $('rows').children[i]; if (!lr?.dataset.i) return; const sr = c(r.source), me = c(r.medium), v = verdict(sr, me, camp), D = PRE.find(p => p[0] === r.k)?.[5], known = [...PRE, ...custom].some(p => p[2] === sr && p[3] === me), mine = links.filter(l => l.i === i), bt = ib('data-qr', 'qr', 'QR-Code') + ib('data-cp', 'copy', 'Kopieren'), one = mine.length === 1;
    lr.classList.toggle('sel', mine.some(l => l.key === sel));
    put1(lr.querySelector('.head'), `<div class="nm2" data-pick><strong>${esc(r.name || 'Eigener Kanal')}</strong><span class="s">${sr || me ? esc(`${sr || '–'} / ${me || '–'}`) : 'Quelle und Medium ergänzen'}</span></div>${v.ch ? bdg(v) : '<span></span>'}<div class="acts">${one ? `<span data-key="${mine[0].key}">${bt}</span>` : ''}<button class="ib" data-edit aria-expanded="${!!r.open}" aria-label="Anpassen" title="Anpassen">${ic('adj')}</button></div>`);
    if (r.open) put1(lr.querySelector('.opts'), `${D ? `<label class="row"><input type="checkbox" class="sw" data-dyn id="d${i}"${r.dyn ? ' checked' : ''}> Anzeigennamen von der Plattform einsetzen</label>` : ''}${r.k === 'google' ? '<span class="s">Mit Auto-Tagging (gclid) braucht GA4 hier keine UTM.</span>' : ''}${v.level === 'info' && v.msg ? `<span class="s">${esc(v.msg)}</span>` : ''}${r.own && !known && sr && me ? '<button data-keep>Als Kanal merken</button>' : ''}<button class="quiet" data-rm>${ic('trash')}Entfernen</button>`);
    put1(lr.querySelector('.out'), (v.ch && v.level === 'warn' ? `<div class="gv"><span>${esc(v.msg)}</span>${v.fix ? `<button data-fix>Auf ${esc(v.fix.source || v.fix.medium)} ändern</button>` : ''}</div>` : '') + (one ? '' : mine.map(l => `<div class="li${l.key === sel ? ' sel' : ''}" data-key="${l.key}"><em>${esc(l.label)}</em><span>${bt}</span></div>`).join('')));
  });
  const n = links.length; $('lcount').textContent = n ? pl(n, 'Link', 'Links') : 'Links';
  for (const id of ['copyall', 'copytab', 'csvnow']) $(id).disabled = !n; $('fixall').hidden = !allFix().length;
  const neu = links.filter((l, i) => !items.some(x => x.url === l.url) && links.findIndex(x => x.url === l.url) === i), ed = S.edit && items.find(x => x.id === S.edit);
  $('save').textContent = ed ? 'Änderung speichern' : neu.length > 1 ? neu.length + ' Links speichern' : 'Link speichern'; $('save').disabled = !ready || (ed ? n !== 1 : !neu.length); $('saveas').hidden = !ed; $('saveas').disabled = !neu.length;
  $('savehint').textContent = !ready ? 'Die Bibliothek wird geladen …' : ed ? (n === 1 ? 'Du bearbeitest einen gespeicherten Link.' : 'Zum Ändern darf genau ein Link übrig bleiben. Sonst als neue Links speichern.') : n && !neu.length ? 'Alle Links sind bereits in der Bibliothek.' : !n ? (!b ? 'Es fehlt noch die Zielseite.' : b.err ? 'Die Zielseite ist noch nicht gültig.' : !camp ? 'Es fehlt noch die Kampagne.' : S.rows.length ? 'Quelle und Medium ausfüllen.' : 'Es fehlt noch ein Kanal.') : '';
  $('exnote').hidden = !example; { const l = links.find(l => l.key === sel); preview(l, b); panel($('side'), l) } $('camps').innerHTML = names.slice(0, 200).map(x => `<option value="${esc(x)}">`).join('');
  if (!example) ls.set('talk_utm2_draft', S);
}
function fill() { for (const [id, k] of [['url', 'url'], ['camp', 'camp'], ['contents', 'contents'], ['term', 'term'], ['p_id', 'id'], ['p_fmt', 'fmt'], ['p_tac', 'tac'], ['note', 'note']]) $(id).value = S[k] || ''; $('by').value = pref.by; if (S.contents || S.term || S.id || S.fmt || S.tac) $('more').open = true; $('sep').value = pref.sep; $('clean').checked = pref.clean; $('plat').checked = pref.plat; rows(); refresh() }
for (const [id, k] of [['url', 'url'], ['camp', 'camp'], ['contents', 'contents'], ['term', 'term'], ['p_id', 'id'], ['p_fmt', 'fmt'], ['p_tac', 'tac'], ['note', 'note']]) $(id).oninput = e => { S[k] = e.target.value; example = false; refresh() };
$('by').oninput = e => { pref.by = e.target.value; savePref(); refresh() }; $('sep').onchange = e => { pref.sep = e.target.value; savePref(); refresh(); check() }; $('clean').onchange = e => { pref.clean = e.target.checked; savePref(); refresh() }; $('plat').onchange = e => { pref.plat = e.target.checked; savePref(); refresh() };
$('rows').oninput = e => { const f = e.target.dataset.f; if (!f) return; example = false; S.rows[e.target.closest('.lr').dataset.i][f] = e.target.value; refresh() };
$('rows').onchange = e => { const i = e.target.closest('.lr').dataset.i, r = S.rows[i], f = e.target.dataset.f; if ('dyn' in e.target.dataset) { r.dyn = e.target.checked; refresh(); $('d' + i)?.focus() } else if (f && f !== 'name') { r[f] = e.target.value = c(r[f]); refresh() } };
$('rows').onclick = e => {
  const lr = e.target.closest('.lr'), t = e.target.closest('button,em,[data-pick]'); if (!lr || !t) return; const i = +lr.dataset.i, r = S.rows[i], key = e.target.closest('[data-key]')?.dataset.key || ('pick' in t.dataset ? links.find(x => x.i === i)?.key : ''), l = links.find(x => x.key === key);
  if ('rm' in t.dataset) { const old = structuredClone(S.rows); S.rows.splice(i, 1); example = false; rows(); refresh(); toast((r.name || 'Kanal') + ' entfernt', () => { S.rows = old; rows(); refresh() }) }
  else if ('edit' in t.dataset) { r.open = !r.open; rows(); refresh(); (r.open ? $('s' + i) : $('rows').children[i].querySelector('[data-edit]')).focus() }
  else if ('fix' in t.dataset) { Object.assign(r, verdict(c(r.source), c(r.medium), c(S.camp)).fix); rows(); refresh() }
  else if ('keep' in t.dataset) { const k = 'c' + Date.now().toString(36), p = [k, r.name.trim() || c(r.source), c(r.source), c(r.medium)]; r.k = k; r.name = p[1]; r.own = r.open = false; setCustom([...custom, p]); rows(); refresh(); toast('Kanal gemerkt') }
  else if (l) { sel = key; if ('cp' in t.dataset) copy(l.url, 'Link kopiert: ' + l.name); refresh(); if ('qr' in t.dataset) showQr(l) }
};
const showQr = l => { const d = $('dlg'); panel(d, l, () => d.close()); d.showModal() };
// Manueller Test: gleicher Link mit Kampagne «test_…», damit er die echten Zahlen nicht verfälscht
function showTest(l) {
  const d = $('dlg'), b = parseUrl(l.url), p = { ...b.utm, utm_campaign: 'test_' + b.utm.utm_campaign }, hold = HOLD.test(l.url); for (const k in p) if (HOLD.test(p[k])) p[k] = 'test'; const url = buildUrl(b, p), v = verdict(p.utm_source, p.utm_medium, p.utm_campaign);
  d.innerHTML = `<div class="hd"><h3>In GA4 testen</h3>${ib('data-x', 'x', 'Schliessen')}</div><ol class="st"><li>Testlink öffnen und auf der Website die Cookies akzeptieren. Ohne Zustimmung zählt GA4 den Besuch je nach Einstellung nicht.<div class="row"><a class="btn" href="${esc(url)}" target="_blank" rel="noopener">${ic('open')}Testlink öffnen</a><button class="quiet" data-cp>${ic('copy')}Kopieren</button></div></li><li>Prüfen, ob die Adresse nach dem Laden noch alle utm-Werte enthält.</li><li>Am nächsten Tag in GA4: Berichte, Akquisition, Neu generierte Zugriffe. Als Dimension «Sitzung – Kampagne» wählen und nach dem Testnamen suchen.</li></ol><dl><dt>Kampagne</dt><dd>${esc(p.utm_campaign).replace(/_/g, '_<wbr>')}</dd><dt>Quelle / Medium</dt><dd>${esc(p.utm_source)} / ${esc(p.utm_medium)}</dd>${p.utm_content ? `<dt>Content</dt><dd>${esc(p.utm_content)}</dd>` : ''}<dt>Channel</dt><dd>${esc(v.ch)}</dd></dl><p class="s">${hold ? 'Platzhalter sind im Testlink durch «test» ersetzt. ' : ''}Der Echtzeitbericht zeigt bei neuen Besuchern noch keine Quelle und eignet sich darum nicht.</p>`;
  d.querySelector('[data-x]').onclick = () => d.close(); d.querySelector('[data-cp]').onclick = () => copy(url, 'Testlink kopiert'); d.showModal();
}
const allFix = () => S.rows.map(r => [r, verdict(c(r.source), c(r.medium), c(S.camp)).fix]).filter(x => x[1]);
$('fixall').onclick = () => { const n = allFix(), old = structuredClone(S.rows); n.forEach(([r, f]) => Object.assign(r, f)); rows(); refresh(); toast(pl(n.length, 'Kanal', 'Kanäle') + ' korrigiert', () => { S.rows = old; rows(); refresh() }) };
$('clear').onclick = () => { const old = S, ox = example; S = blank(); example = false; fill(); $('url').focus(); toast('Formular geleert', () => { S = old; example = ox; fill() }) };
$('demo').onclick = () => { const old = S, ox = example; S = EX(); example = true; sel = '0:0'; fill(); if (!ox) toast('Beispiel geladen', () => { S = old; example = ox; fill() }) };
$('copyall').onclick = () => copy(links.map(l => l.url).join('\n'), pl(links.length, 'Link kopiert', 'Links kopiert'));
const meta = l => { const o = { ...l, by: pref.by.trim(), at: Date.now(), note: S.note.trim() }; return o };
$('copytab').onclick = () => copy([['Kanal', 'Variante', 'Link'], ...links.map(l => [l.name, l.label, l.url])].map(r => r.join('\t')).join('\n'), 'Tabelle kopiert, bereit für Excel oder Google Sheets');
$('csvnow').onclick = () => saveFile(`utm_${c(S.camp)}_${day()}.csv`, csv(links.map(meta)), 'text/csv');
async function doSave(asNew) {
  if (!pref.by.trim()) { toast('Bitte zuerst deinen Namen eintragen.'); $('by').focus(); return }
  const ed = !asNew && S.edit && items.find(x => x.id === S.edit), list = ed ? links.slice(0, 1) : links.filter((l, i) => !items.some(x => x.url === l.url) && links.findIndex(x => x.url === l.url) === i); if (!list.length) return;
  const lost = list.filter(l => { const u = parseUrl(l.url).utm; return !HOLD.test(u.utm_source + u.utm_medium) && ga4(u.utm_source, u.utm_medium, u.utm_campaign) === 'Unassigned' }).length;
  if (lost) { toast(pl(lost, 'Link', 'Links') + ' würde GA4 nicht erkennen. Bitte zuerst «Alle korrigieren».'); $('fixall').focus(); return }
  const recs = list.map(l => ({ id: ed ? ed.id : uid(), url: l.url, name: l.name, by: ed ? ed.by : pref.by.trim(), at: ed ? ed.at : Date.now(), note: S.note.trim() }));
  $('save').disabled = true; if (await put(recs)) { S.edit = ''; example = false; toast(ed ? 'Änderung gespeichert' : pl(recs.length, 'Link gespeichert', 'Links gespeichert'), ed ? null : () => del(recs.map(r => r.id))) } refresh();
}
$('save').onclick = () => doSave(); $('saveas').onclick = () => doSave(true);
// Getaggten Link in den Builder laden
function openUrl(x, edit) {
  const b = parseUrl(x.url), u = b.utm, p = PRE.find(p => p[2] === u.utm_source && p[3] === u.utm_medium) || custom.find(p => p[2] === u.utm_source && p[3] === u.utm_medium), extra = Object.fromEntries(Object.entries(u).filter(([k]) => !ORDER.includes(k)));
  S = { ...blank(), url: buildUrl({ ...b }, {}), camp: u.utm_campaign || '', contents: u.utm_content || '', term: u.utm_term || '', id: u.utm_id || '', fmt: u.utm_creative_format || '', tac: u.utm_marketing_tactic || '', note: x.note || '', edit: edit ? x.id : '', rows: u.utm_source || u.utm_medium ? [{ ...(p ? mkRow(p) : { k: 'x' + Date.now(), name: x.name || '', own: true, dyn: false }), source: u.utm_source || '', medium: u.utm_medium || '', platform: u.utm_source_platform || '', extra }] : [] };
  example = false; sel = '0:0'; fill();
}
document.body.insertAdjacentHTML('beforeend', `<datalist id="srcs">${[...new Set(PRE.map(p => p[2]))].map(x => `<option value="${x}">`).join('')}</datalist><datalist id="meds">${[...new Set([...PRE.map(p => p[3]), 'affiliate', 'push', 'audio'])].map(x => `<option value="${x}">`).join('')}</datalist>`);

/* Speicher: Team-Datenbank, wenn die Seite in Claude läuft, sonst dieser Browser */
const cache = new Map; function info(x) { let i = cache.get(x.url); if (!i) { const b = parseUrl(x.url); i = !b || b.err ? { utm: {}, host: x.url, path: '', v: verdict('', '') } : { utm: b.utm, host: b.host, path: b.path, v: verdict(b.utm.utm_source, b.utm.utm_medium, b.utm.utm_campaign) }; cache.set(x.url, i) } return i }
const fail = e => { toast(e?.code === 'quota_exceeded' ? 'Die Bibliothek ist voll. Bitte alte Links exportieren und löschen.' : e?.code === 'invalid_argument' ? 'Dir fehlen die Rechte zum Speichern. Bitte die Person fragen, die diese Seite geteilt hat.' : 'Speichern hat nicht geklappt. Bitte nochmals versuchen.'); return false };
async function each(list, fn) { let i = 0; await Promise.all([1, 2, 3, 4].map(async () => { while (i < list.length) await fn(list[i++]) })) }
async function put(recs) {
  if (cloudOn) return cloud.put(recs);
  if (db) { try { await each(recs, ({ id, ...d }) => db.doc('links/' + id).set(d)); return true } catch (e) { return fail(e) } }
  const m = new Map(items.map(x => [x.id, x])); recs.forEach(r => m.set(r.id, r)); const next = [...m.values()]; if (!ls.set('talk_utm2_links', next)) { toast('Der Browserspeicher ist voll oder gesperrt. Nichts gespeichert.'); return false } items = next; changed(); return true;
}
async function del(ids) {
  if (cloudOn) return cloud.del(ids);
  if (db) { try { await each(ids, id => db.doc('links/' + id).delete()); return true } catch (e) { return fail(e) } }
  const next = items.filter(x => !ids.includes(x.id)); if (!ls.set('talk_utm2_links', next)) return fail(); items = next; changed(); return true;
}
function setCustom(l) { const old = custom; custom = l; chips(); if (cloudOn) cloud.set('channels', { list: l.map(([k, name, source, medium]) => ({ k, name, source, medium })) }).then(ok => { if (!ok) { custom = old; chips() } }); else if (db) db.doc('config/channels').set({ list: l.map(([k, name, source, medium]) => ({ k, name, source, medium })) }).catch(e => { custom = old; chips(); fail(e) }); else ls.set('talk_utm2_channels', l) }
const okItem = x => x && typeof x.url === 'string' && /^https?:\/\//i.test(x.url);
function changed() { archive(); refresh(); recheck() }
function setMode(m) { mode = m; $('mode').textContent = { local: 'Browser-Speicher', wait: 'Bibliothek wird geladen …', slow: 'Bibliothek antwortet noch nicht', team: 'Gemeinsame Bibliothek', cloud: team?.name }[m] }
function startLocal() { items = ls.get('talk_utm2_links', []).filter(okItem); custom = ls.get('talk_utm2_channels', []); ready = true; setMode('local'); chips(); legacy(); changed() }
async function boot() {
  if (cloudOn) return startCloud();
  if (!window.claude?.use) return startLocal();
  setMode('wait'); const t = setTimeout(() => { if (!ready) setMode('slow') }, 10000); window.claude.use('downloads').then(d => dl = d, () => { });
  let d = null; try { d = await window.claude.use('db') } catch { } if (!d) { clearTimeout(t); return startLocal() } db = d;
  const dead = () => { clearTimeout(t); ready = false; setMode('slow'); refresh() };
  db.collection('links').onSnapshot(s => { items = s.docs.map(x => ({ ...x.data(), id: x.id })).filter(okItem); if (!s.metadata.fromCache) { clearTimeout(t); ready = true; setMode('team') } changed() }, dead);
  db.doc('config/brand').onSnapshot(s => { if ($('bd').open) return; paint(okBrand(s.data()) || okBrand(PRESET)); $('side')._s = ''; refresh() }, () => { });
  db.doc('config/channels').onSnapshot(s => { const l = s.data()?.list; custom = Array.isArray(l) ? l.map(p => [String(p.k), String(p.name), String(p.source), String(p.medium)]) : []; chips() }, () => { });
}

/* Archiv */
let show = 100; const picked = new Set;
function view() {
  const q = $('q').value.toLowerCase().split(/\s+/).filter(Boolean), s = $('fs').value, b = $('fb').value, o = $('so').value, w = $('fw').checked;
  const l = items.filter(x => { const i = info(x); return (!s || (i.utm.utm_source || '') === s) && (!b || x.by === b) && (!w || i.v.level === 'warn' || audit(x.url, pref.sep).bad?.length) && q.every(t => [x.url, dec(x.url), x.by, x.note, x.name, i.v.ch, fmtD(x.at)].join(' ').toLowerCase().includes(t)) });
  const cp = x => info(x).utm.utm_campaign || ''; return l.sort(o === 'old' ? (a, b) => (a.at || 0) - (b.at || 0) : o === 'camp' ? (a, b) => cp(a).localeCompare(cp(b), 'de') || b.at - a.at : o === 'by' ? (a, b) => String(a.by || '').localeCompare(String(b.by || ''), 'de') || b.at - a.at : (a, b) => (b.at || 0) - (a.at || 0));
}
function options(el, first, vals) { const v = el.value; el.innerHTML = `<option value="">${first}</option>` + [...new Set(vals)].filter(Boolean).sort((a, b) => a.localeCompare(b, 'de')).map(x => `<option>${esc(x)}</option>`).join(''); el.value = v; if (el.selectedIndex < 0) el.value = '' }
function archive() {
  const has = items.length > 0, camps = new Set(items.map(x => info(x).utm.utm_campaign).filter(Boolean)); $('navn').textContent = has ? items.length : ''; slide();
  $('afull').hidden = !has; $('anone').hidden = has; $('expj').disabled = $('expc').disabled = !has; $('imp').disabled = !ready;
  $('astat').textContent = has ? `${pl(items.length, 'Link', 'Links')} in ${pl(camps.size, 'Kampagne', 'Kampagnen')}. ` + (mode === 'cloud' ? 'Dein ganzes Team arbeitet hier zusammen.' : mode === 'team' ? 'Alle mit Zugriff auf diese Seite sehen diese Bibliothek.' : 'Nur in diesem Browser gespeichert.') : '';
  if (!has) { $('anone').innerHTML = ready ? '<h2>Noch keine Links</h2><p>Erstelle Links und speichere sie, oder importiere die JSON- oder CSV-Datei aus deinem bisherigen UTM Builder.</p><a class="btn" href="#erstellen">Links erstellen</a>' : '<h2>Bibliothek wird geladen</h2><p>Links erstellen und kopieren geht schon jetzt.</p>'; return }
  options($('fs'), 'Alle Quellen', items.map(x => info(x).utm.utm_source)); options($('fb'), 'Alle Personen', items.map(x => x.by).filter(x => typeof x === 'string'));
  for (const id of [...picked]) if (!items.some(x => x.id === id)) picked.delete(id);
  const l = view(); $('acount').textContent = l.length === items.length ? '' : `${l.length} von ${items.length}`;
  $('tb').innerHTML = l.slice(0, show).map(x => { const i = info(x), u = i.utm; return `<tr data-id="${esc(x.id)}"><td><input type="checkbox" data-pick aria-label="Auswählen"${picked.has(x.id) ? ' checked' : ''}></td><td><strong>${esc(u.utm_campaign || 'Ohne Kampagne')}</strong>${u.utm_content ? ` <span class="s" style="display:inline">${esc(u.utm_content)}</span>` : ''}<span class="s">${esc(i.host + i.path)}</span>${x.note ? `<span class="s">${esc(x.note)}</span>` : ''}</td><td>${esc(u.utm_source || '–')} / ${esc(u.utm_medium || '–')}</td><td>${bdg(i.v)}</td><td>${esc(x.by || 'Unbekannt')}<span class="s">${fmtD(x.at)}</span></td><td><div class="act">${ib('data-a="cp"', 'copy', 'Kopieren')}${ib('data-a="qr"', 'qr', 'QR-Code')}${ib('data-a="ed"', 'edit', 'Bearbeiten')}${ib('data-a="rm"', 'trash', 'Löschen')}</div></td></tr>` }).join('') || '<tr><td></td><td colspan="5">Kein Link passt zu diesen Filtern.</td></tr>';
  $('moreRows').hidden = l.length <= show; bulk(l);
}
function bulk(l = view()) { const n = picked.size; $('bulk').hidden = !n; $('bulkn').textContent = n + ' ausgewählt'; $('all').checked = l.length > 0 && l.every(x => picked.has(x.id)) }
for (const id of ['q', 'fs', 'fb', 'so', 'fw']) $(id).oninput = () => { show = 100; archive() };
$('moreRows').onclick = () => { show += 100; archive() };
$('all').onchange = e => { view().forEach(x => e.target.checked ? picked.add(x.id) : picked.delete(x.id)); archive() };
$('tb').onchange = e => { const id = e.target.closest('tr').dataset.id; e.target.checked ? picked.add(id) : picked.delete(id); bulk() };
async function remove(recs) { if (await del(recs.map(r => r.id))) toast(pl(recs.length, 'Link gelöscht', 'Links gelöscht'), () => put(recs)) }
$('tb').onclick = e => { const a = e.target.closest('[data-a]')?.dataset.a, x = a && items.find(x => x.id === e.target.closest('tr').dataset.id); if (!x) return; if (a === 'cp') copy(x.url, 'Link kopiert'); if (a === 'qr') showQr(x); if (a === 'rm') remove([x]); if (a === 'ed') { openUrl(x, true); location.hash = 'erstellen' } };
const chosen = () => items.filter(x => picked.has(x.id));
$('bcopy').onclick = () => copy(chosen().map(x => x.url).join('\n'), pl(picked.size, 'Link kopiert', 'Links kopiert')); $('bcsv').onclick = () => saveFile(`utm_auswahl_${day()}.csv`, csv(chosen()), 'text/csv'); $('bdel').onclick = () => remove(chosen());
$('expc').onclick = () => saveFile(`utm_bibliothek_${day()}.csv`, csv(view()), 'text/csv'); $('expj').onclick = () => saveFile(`utm_bibliothek_${day()}.json`, JSON.stringify(items, null, 2), 'application/json');
$('imp').onclick = () => $('file').click();
async function take(list) { const neu = list.filter(l => !items.some(x => x.url === l.url)); if (neu.length && !await put(neu.map(l => ({ id: uid(), ...l, at: l.at || Date.now() })))) return false; toast(neu.length ? pl(neu.length, 'Link übernommen', 'Links übernommen') + (list.length > neu.length ? `, ${list.length - neu.length} schon vorhanden` : '') : list.length ? 'Alle Links sind schon in der Bibliothek.' : 'In der Datei wurden keine UTM-Links gefunden.'); return true }
$('file').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if (f) take(importText(await f.text())) };
// Links des bisherigen Builders auf derselben Domain finden
const legKey = () => cloudOn ? 'talk_utm2_legacy_' + team?.id : 'talk_utm2_legacy';
let old = []; function legacy() { old = []; if (ls.get(legKey(), false)) return; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith('talk_utm2') && !(cloudOn && k === 'talk_utm2_links')) continue; const v = localStorage.getItem(k); if (v.includes('utm_source')) try { old.push(...walk(JSON.parse(v))) } catch { } } } catch { } const s = new Set; old = old.filter(l => !s.has(l.url) && s.add(l.url) && !items.some(x => x.url === l.url)); $('legacy').hidden = !old.length; $('legt').textContent = pl(old.length, 'Link', 'Links') + (cloudOn ? ' aus diesem Browser gefunden. In die Team-Bibliothek übernehmen?' : ' aus dem bisherigen UTM Builder gefunden') }
$('legy').onclick = async () => { if (await take(old)) { $('legacy').hidden = true; ls.set(legKey(), true) } }; $('legn').onclick = () => { $('legacy').hidden = true; ls.set(legKey(), true) };

/* Links prüfen */
const SAMPLE = ['https://www.example.ch/de/kaeserei?utm_campaign=Alpk%C3%A4serei%20Besichtigung&utm_medium=organic%20social&utm_source=bing', 'https://www.example.ch/de/openair-kino?utm_source=wettbewerb.example&utm_medium=website&utm_campaign=openair_kino_2027', 'https://www.example.ch/de/skipass?utm_source=newsletter&utm_medium=email&utm_campaign=skipass_winter_2027'].join('\n');
let checked = [], pm = '', pshow = 50;
// Drei Quellen: gerade erstellte Links, gespeicherte Links oder eingefügter Text
const mode2 = () => pm || (links.length ? 'gen' : 'own');
const PASS = ['Ziel-URL gültig', 'Quelle, Medium, Kampagne', 'Schreibweise', 'GA4-Kanal'];
function check() {
  const m = mode2(), t = $('paste').value;
  for (const b of $('ptabs').children) b.setAttribute('aria-pressed', b.dataset.m === m);
  $('pgen').textContent = links.length || ''; $('plib').textContent = items.length || ''; $('paste').hidden = m !== 'own';
  const src = m === 'gen' ? links.map(l => ({ url: l.url, name: l.name + (l.label ? ', ' + l.label : ''), l })) : m === 'lib' ? items.map(x => ({ url: x.url, name: x.name || info(x).utm.utm_source || '', x })) : findUrls(t).map(url => ({ url, name: '' }));
  checked = src.map(o => ({ ...audit(o.url, pref.sep), name: o.name, l: o.l, x: o.x })); if (m !== 'own') checked.sort((a, b) => (b.err || b.bad.length ? 1 : 0) - (a.err || a.bad.length ? 1 : 0));
  const n = checked.length, good = checked.filter(x => !x.err && x.p.utm_source), bad = checked.filter(x => x.err || x.bad.length).length;
  $('pcount').textContent = n ? bad ? `${bad} von ${pl(n, 'Link', 'Links')} mit Hinweisen` : n === 1 ? 'Link wird in GA4 erkannt' : `Alle ${n} Links werden in GA4 erkannt` : m === 'gen' ? 'Noch kein Link erstellt' : m === 'lib' ? (ready ? 'Noch kein Link gespeichert' : 'Bibliothek wird geladen') : 'Noch kein Link eingefügt';
  $('pex').textContent = m === 'own' && t === SAMPLE || m === 'gen' && example ? 'Beispiele' : ''; $('pcopy').hidden = !good.length; $('pcopy').textContent = bad ? 'Bereinigte kopieren' : n === 1 ? 'Link kopieren' : 'Alle kopieren'; $('psave').hidden = m !== 'own' || !good.length; $('pwarn').hidden = !checked.some(x => x.changed);
  put1($('pres'), checked.slice(0, pshow).map((x, i) => {
    if (x.err) return `<div class="ck"><span class="old">${esc(x.raw)}</span><p>${esc(x.err)}</p></div>`;
    const ok = !x.bad.length, btn = `<div class="row" style="gap:0;margin-left:-12px"><button class="quiet" data-cp>${ic('copy')}Kopieren</button><button class="quiet" data-ts>${ic('test')}In GA4 testen</button><button class="quiet" data-ed>${ic('edit')}${x.l || x.x ? 'Bearbeiten' : 'Im Builder öffnen'}</button></div>`, nm = x.name ? `<h3>${esc(x.name)}</h3>` : '';
    return ok ? `<div class="ck ok" data-i="${i}"><div class="sb">${nm || '<span></span>'}${bdg(x.after)}</div><p class="cu">${mark(x.url)}</p><ul>${PASS.map(p => `<li>${ic('check')}${p}</li>`).join('')}</ul>${btn}</div>`
      : `<div class="ck" data-i="${i}"><div>${nm}<span class="old">${esc(dec(x.raw))}</span><ul>${x.bad.map(b => `<li>${esc(b)}</li>`).join('')}</ul></div><div class="new"><div class="row">${x.before.ch && x.before.ch !== x.after.ch ? `<span class="row" style="gap:10px">${bdg(x.before)}<span class="s">→</span>${bdg(x.after)}</span>` : bdg(x.after)}</div><p>${mark(x.url)}</p>${btn}</div></div>`;
  }).join('') || (m === 'gen' ? '<div class="none"><p>Erstelle zuerst Links. Sie erscheinen dann automatisch hier.</p><a class="btn" href="#erstellen">Links erstellen</a></div>' : m === 'lib' && ready ? '<div class="none"><p>Gespeicherte Links erscheinen automatisch hier.</p><a class="btn" href="#erstellen">Links erstellen</a></div>' : ''));
  $('pmore').hidden = n <= pshow;
}
const recheck = () => { if (!$('v-pruefen').hidden) check() };
$('ptabs').onclick = e => { const b = e.target.closest('[data-m]'); if (!b) return; pm = b.dataset.m; pshow = 50; check(); if (pm === 'own' && $('paste').value === SAMPLE) $('paste').select() };
$('pmore').onclick = () => { pshow += 50; check() };
$('paste').oninput = check;
$('pres').onclick = e => {
  const x = checked[e.target.closest('.ck')?.dataset.i], t = e.target.closest('button')?.dataset; if (!x || !t) return;
  if ('cp' in t) copy(x.url, 'Link kopiert'); if ('ts' in t) showTest({ url: x.url });
  if ('ed' in t) {
    if (x.l) { sel = x.l.key; S.rows[x.l.i].open = true; rows(); refresh() }
    else { const old = S, ox = example; openUrl(x.x ? { ...x.x, url: x.url } : { url: x.url }, !!x.x); if (!ox && old.url) toast('Im Builder geöffnet', () => { S = old; example = ox; fill() }) }
    location.hash = 'erstellen';
  }
};
$('pcopy').onclick = () => { const g = checked.filter(x => !x.err && x.p.utm_source); copy(g.map(x => x.url).join('\n'), pl(g.length, 'Link kopiert', 'Links kopiert')) };
$('psave').onclick = () => { if (!ready) return toast('Die Bibliothek wird noch geladen.'); take(checked.filter(x => !x.err && x.p.utm_source).map(x => ({ url: x.url, by: pref.by.trim(), at: Date.now(), note: '', name: '' }))) };

/* ---------- SaaS: Anmeldung, Teams, Verlauf (nur aktiv, wenn config.js ausgefüllt ist) ---------- */
let sb = null, me = null, team = null, lastLoad = 0;
const rpc = async (f, a) => { const { data, error } = await sb.rpc('utm_' + f, a); if (error) throw error; return data };
const ERR = { utm_no_access: 'Du hast keinen Zugriff mehr auf dieses Team.', utm_admin_only: 'Das dürfen nur Admins deines Teams.', utm_team_inactive: 'Dieses Team ist gesperrt. Ansehen und exportieren geht weiterhin.', utm_full: 'Die Bibliothek ist voll (20 000 Links). Bitte alte Links exportieren und löschen.', utm_done: 'Diese Anfrage wurde schon bearbeitet.', utm_seats: 'Dieses Team hat keinen freien Platz mehr.', utm_fixed: 'Das darf nur der Inhaber dieses Tools.', utm_self: 'Das geht nicht mit dem eigenen Konto.', utm_links_url_check: 'Ein Link ist ungültig oder zu lang.' };
const errText = e => { const m = String(e?.message || ''); for (const k in ERR) if (m.includes(k)) return ERR[k]; return /fetch|network|load failed/i.test(m) ? 'Keine Verbindung. Bitte Internet prüfen und nochmals versuchen.' : 'Das hat nicht geklappt. Bitte nochmals versuchen.' };
const cfail = e => { toast(errText(e)); if (/utm_no_access/.test(e?.message)) setTimeout(enter, 1200); return false };
const chunks = (l, n) => Array.from({ length: Math.ceil(l.length / n) }, (_, i) => l.slice(i * n, i * n + n));
const cloud = {
  async put(recs) { try { for (const p of chunks(recs, 500)) await rpc('put', { p_team: team.id, p_items: p }); const m = new Map(items.map(x => [x.id, x])); recs.forEach(r => m.set(r.id, r)); items = [...m.values()]; changed(); hist = null; return true } catch (e) { return cfail(e) } },
  async del(ids) { try { for (const p of chunks(ids, 500)) await rpc('del', { p_team: team.id, p_ids: p }); items = items.filter(x => !ids.includes(x.id)); changed(); hist = null; return true } catch (e) { return cfail(e) } },
  async set(key, v) { try { await rpc('settings_set', { p_team: team.id, p_key: key, p_value: v }); return true } catch (e) { return cfail(e) } },
};
async function loadLinks() { const out = []; let a = null; for (; ;) { const p = await rpc('list', { p_team: team.id, p_after: a, p_limit: 1000 }); out.push(...p); if (p.length < 1000) break; a = p[p.length - 1].id } items = out.filter(okItem); lastLoad = Date.now() }

/* Anmeldeseite */
const G = { mail: '', step: 'wait', msg: '', sent: 0 };
// erlaubt volle Adressen und eigene Seiten im selben Ordner, aber nichts mit «javascript:»
const cfgLink = (k, n) => /^(https?:\/\/|(\.{0,2}\/)?[\w-][\w.\/-]*$)/.test(CFG[k] || '') ? `<a href="${esc(CFG[k])}" target="_blank" rel="noopener">${n}</a>` : '';
function gate(step, msg = '') {
  G.step = step; G.msg = msg; document.documentElement.classList.add('gated'); document.querySelectorAll('dialog[open]').forEach(d => d.close());
  const F = {
    wait: () => '<p class="s">Einen Moment …</p>',
    err: () => '<h1>Keine Verbindung</h1><p class="s">Die Datenbank antwortet nicht. Deine Links sind sicher gespeichert.</p><button class="pri" type="submit">Nochmals versuchen</button>',
    mail: () => `<h1>Anmelden</h1><p class="s">${APP === 'Trailtag' ? 'Trailtag ist der UTM Builder für dein Team. ' : ''}Du erhältst einen Bestätigungscode per E-Mail, ein Passwort brauchst du nicht.</p><label class="f big">E-Mail<input type="email" id="gmail" required autocomplete="email" value="${esc(G.mail)}" placeholder="name@firma.ch"></label><button class="pri" type="submit">Weiter</button><button class="quiet" type="button" data-g="ask">Noch kein Zugang? Zugangscode anfragen</button>`,
    otp: () => `<h1>E-Mail prüfen</h1><p class="s">Wir haben einen Bestätigungscode an ${esc(G.mail)} geschickt. Schau auch im Spam nach.</p><label class="f big">Bestätigungscode<input type="text" id="gotp" required inputmode="numeric" autocomplete="one-time-code" maxlength="10" placeholder="123456"></label><button class="pri" type="submit">Anmelden</button><div class="row"><button class="quiet" type="button" data-g="again">Neu senden</button><button class="quiet" type="button" data-g="mail">Andere E-Mail</button></div>`,
    code: () => `<h1>Zugangscode</h1><p class="s">Der Zugangscode öffnet die Bibliothek deines Teams. Du brauchst ihn nur einmal. Es ist nicht der Bestätigungscode aus der E-Mail, sondern du erhältst ihn von deinem Team oder auf Anfrage.</p><label class="f big">Zugangscode<input type="text" id="gcode" required autocomplete="off" spellcheck="false" maxlength="20" placeholder="XXXXX-XXXXX" style="text-transform:uppercase"></label><label class="f">Dein Name<input type="text" id="gname" required autocomplete="name" maxlength="80" value="${esc(pref.by)}"></label><button class="pri" type="submit">Team öffnen</button><div class="row">${me?.owner ? '<button class="quiet" type="button" data-g="admin">Verwaltung</button>' : '<button class="quiet" type="button" data-g="ask">Code anfragen</button>'}<button class="quiet" type="button" data-g="${team ? 'back' : 'out'}">${team ? 'Zurück' : 'Abmelden'}</button></div>`,
    pending: () => `<h1>Anfrage wird geprüft</h1><p class="s">Deine Anfrage für ${esc(me.email)} ist eingegangen. ${me.mail ? 'Sobald sie freigegeben ist, erhältst du eine E-Mail, und hier öffnet sich dein Team.' : 'Sobald sie freigegeben ist, öffnet sich hier dein Team.'} Einen Zugangscode brauchst du dafür nicht.</p><button class="pri" type="submit">Status prüfen</button><div class="row"><button class="quiet" type="button" data-g="code">Ich habe einen Zugangscode</button><button class="quiet" type="button" data-g="out">Abmelden</button></div>`,
    auto: () => `<h1>Willkommen bei ${esc(me.auto)}</h1><p class="s">Deine E-Mail gehört zu diesem Team. Einen Zugangscode brauchst du nicht.</p><label class="f big">Dein Name<input type="text" id="gname" required autocomplete="name" maxlength="80" value="${esc(pref.by)}"></label><button class="pri" type="submit">Team öffnen</button><div class="row"><button class="quiet" type="button" data-g="code">Ich habe einen Zugangscode</button><button class="quiet" type="button" data-g="out">Abmelden</button></div>`,
    first: () => `<h1>Erstes Team erstellen</h1><p class="s">Du verwaltest ${esc(APP)}. Erstelle dein Team, dann kannst du loslegen. Den Zugangscode für deine Kolleginnen und Kollegen siehst du danach sofort.</p><label class="f big">Name des Teams<input type="text" id="tname" required maxlength="80" placeholder="Firma"></label><label class="f">Dein Name<input type="text" id="gname" required autocomplete="name" maxlength="80" value="${esc(pref.by)}"></label><button class="pri" type="submit">Team erstellen</button><div class="row"><button class="quiet" type="button" data-g="admin">Verwaltung</button><button class="quiet" type="button" data-g="code">Ich habe einen Zugangscode</button><button class="quiet" type="button" data-g="out">Abmelden</button></div>`,
    ask: () => `<h1>Zugang anfragen</h1><p class="s">Wir prüfen deine Anfrage. Nach der Freigabe meldest du dich mit dieser E-Mail an und bist direkt im Team. Die Nutzung ist kostenlos.</p><label class="f">E-Mail<input type="email" id="amail" required autocomplete="email" value="${esc(me?.email || G.mail)}"></label><label class="f">Name<input type="text" id="aname" required autocomplete="name" maxlength="80"></label><label class="f">Firma oder Organisation<input type="text" id="aco" required autocomplete="organization" maxlength="80"></label><label class="f">Wofür möchtest du ihn nutzen?<input type="text" id="anote" maxlength="500" placeholder="Optional"></label><button class="pri" type="submit">Anfrage senden</button><button class="quiet" type="button" data-g="${me ? 'code' : 'mail'}">Zurück</button>`,
    thanks: () => `<h1>Danke!</h1><p class="s">Deine Anfrage ist eingegangen. ${G.mails ? `Sobald sie freigegeben ist, erhältst du eine E-Mail. Dann meldest du dich hier mit ${esc(G.asked)} an` : `Sobald sie freigegeben ist, meldest du dich hier mit ${esc(G.asked)} an`} und bist direkt im Team. Einen Zugangscode brauchst du dafür nicht.</p><button class="pri" type="button" data-g="${me ? 'code' : 'mail'}">Zurück zur Anmeldung</button>`,
  };
  $('gform').innerHTML = F[step]() + `<p class="gm" role="alert">${esc(msg)}</p>`; $('glegal').innerHTML = [cfgLink('privacy', 'Datenschutz'), cfgLink('imprint', 'Impressum')].filter(Boolean).join('');
  const i = $('gform').querySelector('input'); if (i && step !== 'ask') i.focus();
}
const gmsg = t => { $('gform').querySelector('.gm').textContent = t };
async function sendOtp() { const { error } = await sb.auth.signInWithOtp({ email: G.mail, options: { shouldCreateUser: true } }); if (error) throw error; G.sent = Date.now() }
const authText = e => { const m = String(e?.message || '') + (e?.code || ''); return /rate|60 seconds|security purposes|429/i.test(m) ? 'Zu viele Versuche. Bitte eine Minute warten.' : /not.?authorized/i.test(m) ? 'Der E-Mail-Versand ist noch nicht eingerichtet.' : /expired|invalid|otp/i.test(m) ? 'Der Code stimmt nicht oder ist abgelaufen.' : errText(e) };
$('gform').onsubmit = async e => {
  e.preventDefault(); const b = $('gform').querySelector('[type=submit]'); if (!b || b.disabled) return; b.disabled = true; gmsg('');
  try {
    if (G.step === 'mail') { G.mail = $('gmail').value.trim().toLowerCase(); await sendOtp(); gate('otp') }
    else if (G.step === 'otp') { const { error } = await sb.auth.verifyOtp({ email: G.mail, token: $('gotp').value.replace(/\D/g, ''), type: 'email' }); if (error) throw error; await enter() }
    else if (G.step === 'code') { const n = $('gname').value.trim(), r = await rpc('join', { p_code: $('gcode').value, p_name: n }); if (r.ok) { pref.by = n; savePref(); ls.set('talk_utm2_team', r.team); await enter() } else gmsg({ code: 'Diesen Zugangscode gibt es nicht. Bitte genau prüfen.', limit: 'Zu viele Versuche. Bitte in einer Stunde nochmals probieren.', full: 'Dieses Team hat keinen freien Platz mehr. Bitte den Team-Admin fragen.', name: 'Bitte deinen Namen eintragen.' }[r.error]) }
    else if (G.step === 'auto') { const n = $('gname').value.trim(), r = await rpc('auto', { p_name: n }); if (r.ok) { pref.by = n; savePref(); ls.set('talk_utm2_team', r.team); await enter() } else gmsg({ full: 'Dieses Team hat keinen freien Platz mehr. Bitte den Team-Admin fragen.', name: 'Bitte deinen Namen eintragen.' }[r.error]) }
    else if (G.step === 'first') {
      const n = $('gname').value.trim(), tn = $('tname').value.trim(); if (!n || !tn) { gmsg('Bitte beide Felder ausfüllen.'); b.disabled = false; return }
      // klappt das Beitreten nach dem Erstellen nicht, wird beim nächsten Versuch kein zweites Team angelegt
      if (G.made?.name !== tn) G.made = { name: tn, code: (await rpc('own_create', { p_name: tn, p_max: 25, p_request: null })).code };
      const r = await rpc('join', { p_code: G.made.code, p_name: n }); if (!r.ok) { gmsg('Das Team ist erstellt, aber das Beitreten hat nicht geklappt. Bitte nochmals versuchen.'); b.disabled = false; return }
      fresh = G.made; G.made = null; pref.by = n; savePref(); ls.set('talk_utm2_team', r.team); location.hash = 'verwaltung'; await enter(); scrollTo(0, 0);
    }
    else if (G.step === 'ask') { const r = await rpc('request', { p_email: $('amail').value, p_name: $('aname').value, p_company: $('aco').value, p_note: $('anote').value }); G.asked = $('amail').value.trim().toLowerCase(); G.mails = !!r.mail; if (r.ok && r.auto) { if (me && G.asked === me.email.toLowerCase()) return await enter(); G.mail = G.asked; gate('mail', 'Du brauchst keine Anfrage. Melde dich mit dieser E-Mail an, dann bist du direkt im Team.'); return } if (r.ok && me && G.asked === me.email.toLowerCase() && !team) { me.pending = true; gate('pending') } else r.ok ? gate('thanks') : gmsg(r.error === 'limit' ? 'Heute sind zu viele Anfragen eingegangen. Bitte morgen nochmals versuchen.' : 'Bitte alle Felder prüfen.') }
    else if (G.step === 'err') await enter();
    else if (G.step === 'pending') { await enter(); if (G.step === 'pending' && document.documentElement.classList.contains('gated')) gmsg('Noch nicht freigegeben. Schau später nochmals vorbei.') }
  } catch (x) { gmsg(G.step === 'mail' || G.step === 'otp' ? authText(x) : errText(x)) }
  b.disabled = false;
};
$('gform').onclick = async e => {
  const g = e.target.closest('[data-g]')?.dataset.g; if (!g) return;
  if (g === 'again') { const w = Math.ceil((60000 - (Date.now() - G.sent)) / 1000); if (w > 0) return gmsg(`Bitte noch ${w} Sekunden warten.`); try { await sendOtp(); gmsg('Ein neuer Code ist unterwegs.') } catch (x) { gmsg(authText(x)) } }
  else if (g === 'out') signOut(); else if (g === 'back') enter(); else if (g === 'admin') { document.documentElement.classList.remove('gated'); location.hash = 'verwaltung'; route() } else gate(g);
};
async function signOut() { try { await sb.auth.signOut({ scope: 'local' }) } catch { } for (const k of ['talk_utm2_draft', 'talk_utm2_team']) try { localStorage.removeItem(k) } catch { } pref.by = ''; savePref(); me = team = null; items = []; custom = []; ready = false; G.mail = ''; S = EX(); example = true; fill(); paint(null); location.hash = 'erstellen'; gate('mail') }

const navadm = () => { $('navadm').textContent = 'Verwaltung' + (me?.open ? ` (${me.open})` : '') };

/* Team laden */
async function enter() {
  try {
    const { data } = await sb.auth.getSession(); if (!data.session) { me = null; return gate('mail') }
    me = await rpc('me'); if (me.claim && await rpc('claim')) me = await rpc('me'); navadm(); team = me.teams.find(t => t.id === ls.get('talk_utm2_team', '')) || me.teams[0] || null; $('acc').hidden = false; $('navadm').hidden = !me.owner; $('acc').textContent = (team?.me || me.email).split(/[\s.@_-]+/).map(w => w[0]).slice(0, 2).join('').toUpperCase(); $('mode').hidden = !team; $('brandbtn').hidden = team?.role !== 'admin';
    if (!team) return me.owner && location.hash === '#verwaltung' ? (document.documentElement.classList.remove('gated'), route()) : gate(me.auto ? 'auto' : me.owner ? 'first' : me.pending ? 'pending' : 'code');
    ls.set('talk_utm2_team', team.id); hist = null; if (!pref.by) { pref.by = team.me; savePref() }
    const [, st] = await Promise.all([loadLinks(), rpc('settings_get', { p_team: team.id })]); custom = Array.isArray(st.channels?.list) ? st.channels.list.map(p => [String(p.k), String(p.name), String(p.source), String(p.medium)]) : [];
    ready = true; setMode('cloud'); paint(okBrand(st.brand) || okBrand(PRESET)); $('side')._s = ''; $('vtabs').hidden = false;
    document.documentElement.classList.remove('gated'); fill(); legacy(); changed(); route(); if (!team.active) toast(ERR.utm_team_inactive);
  } catch (e) { console.error(e); gate('err') }
}
async function startCloud() {
  gate('wait'); sb = window.supabase.createClient(CFG.url, CFG.key, { auth: { storageKey: 'talk_utm2_auth', persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
  sb.auth.onAuthStateChange(ev => { if (ev === 'SIGNED_OUT' && me) setTimeout(() => { me = team = null; gate('mail') }, 0) });
  document.addEventListener('visibilitychange', async () => { if (!document.hidden && team && ready && Date.now() - lastLoad > 60000) try { await loadLinks(); changed() } catch { } });
  await enter();
}

/* Als App installieren und automatisch aktuell bleiben. Läuft nur auf einer https-Adresse */
const inst = {
  ev: null, own: matchMedia('(display-mode: standalone)').matches || navigator.standalone === true, ios: /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1),
  ready() { return !this.own && !!(this.ev || (this.ios && 'serviceWorker' in navigator && location.protocol === 'https:')) },
  async go(d) { d?.close(); if (this.ev) { const e = this.ev; this.ev = null; e.prompt(); await e.userChoice.catch(() => { }) } else toast('Tippe im Browser auf Teilen und dann auf «Zum Home-Bildschirm».') },
};
addEventListener('beforeinstallprompt', e => { e.preventDefault(); inst.ev = e });
addEventListener('appinstalled', () => { inst.ev = null; inst.own = true; toast(`${APP} ist installiert.`) });
if (document.querySelector('link[rel=manifest]') && 'serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
  let had = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(r => document.addEventListener('visibilitychange', () => { if (!document.hidden) r.update().catch(() => { }) })).catch(() => { });
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (had) toast('Eine neue Version ist da.', () => location.reload(), 'Neu laden'); had = true });
}

/* Konto und Team */
let tinfo = null;
async function account() {
  const d = $('adlg'), draw = (note = '') => {
    const t = tinfo, adm = team?.role === 'admin';
    d.innerHTML = `<div class="sc"><div class="hd"><h2>${esc(team ? team.name : 'Konto')}</h2>${ib('data-x', 'x', 'Schliessen')}</div><p class="s">${esc(me.email)}</p>
    ${me.teams.length > 1 ? `<label class="f" style="margin-top:18px">Team wechseln<select data-team>${me.teams.map(x => `<option value="${x.id}"${x.id === team.id ? ' selected' : ''}>${esc(x.name)}</option>`).join('')}</select></label>` : ''}
    ${t?.code ? `<div class="codebox"><small>Zugangscode für dein Team</small><b>${esc(t.code)}</b><div class="row"><button data-cc>${ic('copy')}Kopieren</button><button class="quiet" data-cn>Neuer Code</button></div><small>Wer ihn eingibt, sieht und bearbeitet alle Links. Nur an Kolleginnen und Kollegen weitergeben.</small></div>` : ''}
    ${t ? `<h3 style="margin:26px 0 8px">${pl(t.members.length, 'Person', 'Personen')}<span class="s"> von ${t.max}</span></h3><ul class="mem">${t.members.map(m => `<li><div><b>${esc(m.name)}</b>${m.self ? '<span class="s"> (du)</span>' : ''}<span class="s">${m.fixed ? 'Admin, Inhaber' : m.role === 'admin' ? 'Admin' : 'Mitglied'}${m.email && !m.self ? ', ' + esc(m.email) : ''}</span></div>${adm && !m.self && !m.fixed ? `${t.roles ? `<button class="quiet" data-role="${m.id}" data-to="${m.role === 'admin' ? 'member' : 'admin'}">${m.role === 'admin' ? 'Admin entziehen' : 'Zum Admin'}</button>` : ''}${ib(`data-kick="${m.id}" data-n="${esc(m.name)}"`, 'trash', 'Entfernen')}` : ''}</li>`).join('')}</ul>` : team ? '<p class="s" style="margin-top:20px">Wird geladen …</p>' : ''}
    <div id="aconf">${note}</div>
    <div class="alist">${me.owner ? '<button class="quiet" data-go="verwaltung">Verwaltung öffnen</button>' : ''}${inst.ready() ? '<button class="quiet" data-inst>Als App installieren</button>' : ''}<button class="quiet" data-join>Weiterem Team beitreten</button><button class="quiet" data-out>Abmelden</button><button class="quiet" data-delme>Konto löschen</button></div><p class="s leg">${[cfgLink('privacy', 'Datenschutz'), cfgLink('imprint', 'Impressum')].filter(Boolean).join(' ')}</p></div>`;
  };
  const ask = (text, label, fn) => { $('aconf').innerHTML = `<div class="conf"><p>${esc(text)}</p><div class="row"><button class="pri" data-yes>${esc(label)}</button><button class="quiet" data-no>Abbrechen</button></div></div>`; $('aconf').querySelector('[data-yes]').onclick = async ev => { ev.currentTarget.disabled = true; try { await fn() } catch (e) { cfail(e); draw() } }; $('aconf').querySelector('[data-no]').onclick = () => draw(); $('aconf').scrollIntoView({ block: 'nearest' }) };
  const reload = async () => { if (team) tinfo = await rpc('team', { p_team: team.id }); draw() };
  d.onclick = async e => {
    if (e.target === d) return d.close(); const b = e.target.closest('button')?.dataset; if (!b) return;
    if ('x' in b) d.close(); else if ('inst' in b) inst.go(d); else if ('cc' in b) copy(tinfo.code, 'Zugangscode kopiert');
    else if ('cn' in b) ask('Der bisherige Code gilt dann nicht mehr. Wer schon im Team ist, bleibt drin.', 'Neuen Code erstellen', async () => { await rpc('code_new', { p_team: team.id }); await reload(); toast('Neuer Zugangscode erstellt') });
    else if (b.kick) ask(`${b.n} aus dem Team entfernen? Der Zugangscode wird dabei automatisch erneuert. Die Links bleiben erhalten.`, 'Entfernen', async () => { await rpc('member_remove', { p_team: team.id, p_user: b.kick }); await reload(); toast(b.n + ' entfernt, neuer Zugangscode erstellt') });
    else if (b.role) try { await rpc('member_role', { p_team: team.id, p_user: b.role, p_role: b.to }); await reload() } catch (x) { cfail(x) }
    else if (b.go) { d.close(); location.hash = b.go } else if ('join' in b) { d.close(); gate('code') } else if ('out' in b) { d.close(); signOut() }
    else if ('delme' in b) ask('Dein Konto wird endgültig gelöscht und dein Name im Team überall entfernt. Die Links bleiben beim Team. Das lässt sich nicht rückgängig machen.', 'Konto endgültig löschen', async () => { await rpc('delete_me'); d.close(); signOut() });
  };
  d.onchange = e => { if ('team' in e.target.dataset) { ls.set('talk_utm2_team', e.target.value); d.close(); ready = false; enter() } };
  tinfo = null; draw(); d.showModal(); try { await reload() } catch (e) { cfail(e) }
}
$('acc').onclick = account;

/* Verlauf */
let hist = null, hmore = false;
const when = t => { const m = Math.round((Date.now() - t) / 60000); return m < 1 ? 'gerade eben' : m < 60 ? `vor ${m} Min.` : m < 1440 ? `vor ${Math.round(m / 60)} Std.` : new Date(t).toLocaleString('de-CH', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) };
async function history_(more) {
  const el = $('hlist'); if (!more && !hist) el.innerHTML = '<p class="s" style="padding:20px 0">Wird geladen …</p>';
  try { if (more || !hist) { const p = await rpc('history_list', { p_team: team.id, p_before: more ? hist[hist.length - 1].id : null, p_limit: 50 }); hist = more ? [...hist, ...p] : p; hmore = p.length === 50 } } catch (e) { el.innerHTML = `<p style="padding:20px 0">${esc(errText(e))}</p>`; return }
  const nm = o => { const u = parseUrl(o?.url)?.utm || {}; return [u.utm_campaign || 'Ohne Kampagne', o?.name || u.utm_source, u.utm_content].filter(Boolean).join(', ') };
  el.innerHTML = hist.map((h, i) => {
    const a = h.before, b = h.after, d = []; if (h.action === 'update') for (const [k, n] of [['url', 'Link'], ['note', 'Notiz'], ['name', 'Kanal'], ['by', 'Erstellt von']]) if ((a[k] || '') !== (b[k] || '')) d.push(`<div class="df"><span class="s">${n}</span><del>${esc(a[k] ? dec(a[k]) : 'leer')}</del><ins>${esc(b[k] ? dec(b[k]) : 'leer')}</ins></div>`);
    const can = h.action === 'delete' ? !h.alive : h.action === 'update', who = esc(h.by || 'Ehemaliges Mitglied');
    return `<div class="hi"><span class="dot ${h.action}"></span><div><p>${who} hat <b>${esc(nm(b || a))}</b> ${{ insert: 'erstellt', update: 'geändert', delete: 'gelöscht' }[h.action]}</p><span class="s">${when(h.at)}</span>${d.join('')}${h.action === 'delete' ? `<div class="df"><del>${esc(dec(a.url))}</del></div>` : ''}</div>${can && team.active ? `<button class="quiet" data-h="${i}">${h.action === 'delete' ? 'Wiederherstellen' : 'Alte Version zurückholen'}</button>` : ''}</div>`;
  }).join('') + (hmore ? '<p style="text-align:center;margin-top:16px"><button data-hm>Weitere anzeigen</button></p>' : '') || '<div class="none"><p>Hier siehst du, wer wann welchen Link erstellt, geändert oder gelöscht hat.</p></div>';
}
$('hlist').onclick = async e => { const b = e.target.closest('button'); if (!b) return; if ('hm' in b.dataset) return history_(true); const h = hist[b.dataset.h]; b.disabled = true; if (await cloud.put([{ ...h.before, id: h.link, name: h.before.name || '', note: h.before.note || '' }])) { toast(h.action === 'delete' ? 'Link wiederhergestellt' : 'Alte Version zurückgeholt'); history_() } else b.disabled = false };
$('vtabs').onclick = e => { const b = e.target.closest('[data-v]'); if (!b) return; for (const x of $('vtabs').children) x.setAttribute('aria-pressed', x === b); const h = b.dataset.v === 'hist'; $('vlinks').hidden = h; $('vhist').hidden = !h; if (h) { hist = null; history_() } };

/* Verwaltung für den Betreiber */
let own = null, fresh = null, mails = null, mtimer = 0;
const MK = { request: 'Hinweis an dich', approved: 'Freigabe', test: 'Test-E-Mail' };
const mwhy = e => /^auth/.test(e) ? 'Das Postfach lehnt die Anmeldung ab. Bitte E-Mail und Passwort nochmals eintragen.' : /^address/.test(e) ? 'Diese E-Mail-Adresse gibt es nicht.' : /^connection/.test(e) ? 'Der Mailserver antwortet nicht. Bitte den Servernamen prüfen. Es wird automatisch nochmals versucht.' : /^rejected/.test(e) ? 'Der Mailserver hat die E-Mail abgelehnt.' : /^expired/.test(e) ? 'Nach drei Tagen aufgegeben.' : 'Der Versand hat nicht geklappt.';
// Zustand der automatischen E-Mails. Wartet noch etwas, wird einige Male nachgeschaut
let mform = false;
const MD = { user: 'login@peoplegoplaces.digital', host: 'lx51.hoststar.hosting' };
async function mailbox(n = 0) {
  clearTimeout(mtimer); const was = mails?.ok; try { mails = await rpc('own_mails') } catch { mails = null } const d = $('mls'); if (!d) return;
  if (!mails) return d.innerHTML = '';
  const w = mails.list.some(m => m.status === 'wait'), bad = mails.list[0]?.status === 'failed' && /^auth/.test(mails.list[0].error || '');
  if (mails.ok && was === false) { mform = false; toast('Geklappt! Die Test-E-Mail ist verschickt.') }
  const show = mform || !mails.ok;
  if (!$('mlist')) d.innerHTML = `<div class="sheet" style="margin:${mails.ok ? '20px 0 0' : '0 0 20px'}"><div class="sh"><h2>Automatische E-Mails</h2><div class="row" id="mbtn"></div></div><p class="s" id="mtxt" style="margin:0 0 14px"></p><form id="sm" class="smf" autocomplete="off"><label class="f">E-Mail des Postfachs<input type="email" id="smu" required maxlength="200" autocomplete="off" value="${esc(mails.user || MD.user)}"></label><label class="f">Mailserver<input type="text" id="smh" required maxlength="200" autocomplete="off" spellcheck="false" value="${esc(mails.host || MD.host)}"></label><label class="f">Passwort des Postfachs<input type="password" id="smp" required maxlength="200" autocomplete="new-password"></label><button class="pri" type="submit">Speichern und testen</button></form><ul class="mem" id="mlist"></ul></div>`;
  $('sm').hidden = !show;
  $('mbtn').innerHTML = mails.ok ? `<button data-mt>Test-E-Mail senden</button><button class="quiet" data-mf>${mform ? 'Abbrechen' : 'Postfach ändern'}</button>` : '';
  $('mtxt').textContent = mails.ok ? `Eingeschaltet. Du erhältst eine E-Mail bei jeder neuen Anfrage. Nach der Freigabe wird die Person automatisch informiert.${mails.url ? '' : ' Die E-Mails enthalten noch keinen Link, weil das Tool noch nicht von einer https-Adresse aus geöffnet wurde.'}` : mails.user ? 'Noch nicht bestätigt. Das Ergebnis siehst du unten.' : 'Noch ausgeschaltet. Trage einmal das Passwort des Postfachs ein, dann laufen die E-Mails von selbst. Du bekommst sofort eine Test-E-Mail.';
  $('mlist').innerHTML = !mails.user && !mails.ok ? '' : mails.list.map(m => `<li><div><b>${MK[m.kind]}${m.who ? `: ${esc(m.who)}` : ''}</b><span class="s">${m.status === 'sent' ? `gesendet, ${when(m.at)}` : m.status === 'failed' ? `<span style="color:var(--warn)">${mwhy(m.error || '')}</span>` : m.error ? mwhy(m.error) : n > 7 ? 'Wartet noch. Es wird automatisch weiter versucht.' : 'wird gesendet …'}</span></div>${m.status === 'failed' && !bad ? `<button class="quiet" data-mr="${m.id}">Nochmals senden</button>` : ''}</li>`).join('');
  $('sm').onsubmit = async e => {
    e.preventDefault(); const b = $('sm').querySelector('button'); if (b.disabled) return; b.disabled = true;
    try { const r = await rpc('own_smtp', { p_user: $('smu').value, p_host: $('smh').value, p_pass: $('smp').value }); if (r.ok) { $('smp').value = ''; mails.ok = false; toast('Gespeichert. Die Test-E-Mail ist unterwegs.'); await mailbox() } else toast({ user: 'Bitte die E-Mail-Adresse prüfen.', host: 'Bitte den Mailserver prüfen.', pass: 'Bitte das Passwort eintragen.' }[r.error]) } catch (x) { cfail(x) }
    b.disabled = false;
  };
  if (w && mails.user && n < 12) mtimer = setTimeout(() => mailbox(n + 1), 2000);
}
const invite = f => f.direct ? `Hallo ${f.who}\n\nDein Zugang zu ${APP}, unserem UTM Builder, ist freigegeben.\n\n1. Öffne ${location.origin + location.pathname}\n2. Melde dich mit ${f.email} an. Du bist dann direkt im Team «${f.name}».${f.code ? `\n\nMöchtest du weitere Personen einladen? Dann gib ihnen diesen Zugangscode: ${f.code}` : ''}\n\nFreundliche Grüsse` : `Hallo\n\nDein Zugang zu ${APP}, unserem UTM Builder, ist bereit.\n\n1. Öffne ${location.origin + location.pathname}\n2. Melde dich mit deiner E-Mail an.\n3. Gib diesen Zugangscode ein: ${f.code}\n\nDen Code kannst du mit deinem Team teilen. Wer ihn eingibt, arbeitet in derselben Bibliothek.\n\nFreundliche Grüsse`;
// gibt es schon ein Team mit diesem Namen, muss bewusst gewählt werden. Den Firmennamen kann jeder frei eintippen
const twin = r => own.teams.some(t => t.active && t.name.trim().toLowerCase() === r.company.trim().toLowerCase());
async function admin(reload = true) {
  if (reload) try { own = await rpc('own_overview'); me.open = own.requests.length; navadm(); if (location.protocol === 'https:' && !me.told) { me.told = true; rpc('own_url', { p_url: location.origin + location.pathname }).catch(() => { }) } try { mails = await rpc('own_mails') } catch { mails = null } } catch (e) { $('adm').innerHTML = `<p>${esc(errText(e))}</p>`; return }
  $('adm').innerHTML = `${fresh ? `<div class="sheet" style="margin-bottom:20px"><div class="codebox" style="margin:0">${fresh.direct ? `<b style="letter-spacing:-.015em">${esc(fresh.who)} hat Zugang zu «${esc(fresh.name)}»</b><small>Anmelden mit ${esc(fresh.email)} genügt, ein Zugangscode ist nicht nötig. ${mails?.ok ? 'Die Person wird automatisch per E-Mail informiert.' : 'Automatische E-Mails sind noch nicht eingerichtet. Gib der Person bitte kurz Bescheid.'}</small>` : `<small>Zugangscode für ${esc(fresh.name)}</small><b>${esc(fresh.code)}</b>`}<div class="row"><button class="pri" data-inv>${ic('copy')}${fresh.direct ? 'Nachricht' : 'Einladung'} kopieren</button>${fresh.email && !mails?.ok ? `<a class="btn" href="mailto:${encodeURIComponent(fresh.email)}?subject=${encodeURIComponent(`Dein Zugang zu ${APP}`)}&body=${encodeURIComponent(invite(fresh))}">E-Mail schreiben</a>` : ''}</div></div></div>` : ''}
  ${mails?.ok ? '' : '<div id="mls"></div>'}<div class="sheet"><div class="sh"><h2>${own.requests.length ? pl(own.requests.length, 'offene Anfrage', 'offene Anfragen') : 'Keine offenen Anfragen'}</h2></div><ul class="mem">${own.requests.map(r => `<li><div><b>${esc(r.company)}</b><span class="s">${esc(r.name)}, ${esc(r.email)}, ${when(r.at)}</span>${r.note ? `<span class="s">«${esc(r.note)}»</span>` : ''}</div><span class="rq"><select class="pill" data-rt="${r.id}" aria-label="Team für ${esc(r.name)}">${twin(r) ? '<option value="?">Team wählen …</option>' : ''}<option value="">Neues Team «${esc(r.company)}»</option>${own.teams.filter(t => t.active).map(t => `<option value="${t.id}">${esc(t.name)} (${t.members} von ${t.max} Plätzen)</option>`).join('')}</select></span><button data-ok="${r.id}">Freigeben</button><button class="quiet" data-no="${r.id}">Ablehnen</button></li>`).join('')}</ul></div>
  <div class="sheet" style="margin-top:20px"><div class="sh"><h2>${pl(own.teams.length, 'Team', 'Teams')}</h2></div><form id="nt" class="ntf"><label class="f">Neues Team<input type="text" id="ntn" required maxlength="80" placeholder="Firma"></label><label class="f">Plätze<input type="number" id="ntm" min="1" max="1000" value="25" required></label><button class="pri" type="submit">Code erstellen</button></form>
  <ul class="mem">${own.teams.map(t => `<li><div><b>${esc(t.name)}</b>${t.active ? '' : '<span class="s" style="color:var(--warn)"> gesperrt</span>'}<span class="s">${t.members} von ${t.max} Plätzen, ${pl(t.links, 'Link', 'Links')}</span></div><button class="quiet" data-tc="${esc(t.code)}">${ic('copy')}${esc(t.code)}</button><button class="quiet" data-ta="${t.id}" data-on="${t.active ? '' : 1}">${t.active ? 'Sperren' : 'Entsperren'}</button></li>`).join('')}</ul><div class="dom"><b>Automatischer Zugang</b><span class="s">Wer sich mit einer E-Mail dieser Domain oder einer Subdomain anmeldet, kommt ohne Anfrage und ohne Code ins Team.</span>${own.teams.length ? `<form id="nd" class="ndf"><input class="pill" type="text" id="ndn" required maxlength="200" placeholder="firma.ch" aria-label="Domain" autocomplete="off" spellcheck="false"><select class="pill" id="ndt" aria-label="Team">${own.teams.map(t => `<option value="${t.id}">${esc(t.name)}</option>`).join('')}</select><button type="submit">Hinzufügen</button></form>` : ''}<ul class="mem">${(own.domains || []).map(d => `<li><div><b>@${esc(d.domain)}</b><span class="s">und Subdomains kommen direkt in «${esc(d.team)}»</span></div><button class="quiet" data-dx="${esc(d.domain)}">Entfernen</button></li>`).join('')}</ul></div></div>${mails?.ok ? '<div id="mls"></div>' : ''}`;
  mailbox();
  if ($('nd')) $('nd').onsubmit = async e => { e.preventDefault(); try { const r = await rpc('own_domain', { p_domain: $('ndn').value, p_team: $('ndt').value }); if (r.ok) { toast(`@${r.domain} kommt ab jetzt automatisch ins Team.`); admin() } else toast(r.error === 'public' ? 'Das ist ein öffentlicher E-Mail-Anbieter. Damit kämen Fremde ins Team.' : 'Bitte eine Domain wie firma.ch eintragen.') } catch (x) { cfail(x) } };
  $('nt').onsubmit = async e => { e.preventDefault(); const n = $('ntn').value.trim(); if (!n) return; try { const r = await rpc('own_create', { p_name: n, p_max: +$('ntm').value, p_request: null }); fresh = { name: n, code: r.code }; admin() } catch (x) { cfail(x) } };
}
$('adm').onclick = async e => {
  const b = e.target.closest('button')?.dataset; if (!b) return;
  try {
    if ('mt' in b) { const r = await rpc('own_mail_test'); r.ok ? (toast('Test-E-Mail ist unterwegs.'), mailbox()) : toast('Zu viele Tests. Bitte in einer Stunde nochmals probieren.') } else if (b.dx) { await rpc('own_domain', { p_domain: b.dx, p_team: null }); admin() } else if ('mf' in b) { mform = !mform; mailbox() } else if (b.mr) { await rpc('own_mail_retry', { p_id: +b.mr }); mailbox() }
    else if ('inv' in b) copy(invite(fresh), fresh.direct ? 'Nachricht kopiert' : 'Einladung kopiert'); else if (b.tc) copy(b.tc, 'Zugangscode kopiert');
    else if (b.ok) { const q = own.requests.find(x => x.id == b.ok), v = $('adm').querySelector(`[data-rt="${b.ok}"]`); if (v.value === '?') { v.focus(); return toast('Bitte zuerst ein Team wählen.') } const r = await rpc('own_approve', { p_request: q.id, p_team: v.value || null }); fresh = { direct: true, who: q.name, name: r.name, code: v.value ? '' : r.code, email: q.email }; await admin(); scrollTo(0, 0) }
    else if (b.no) { await rpc('own_decline', { p_request: +b.no }); admin() } else if (b.ta) { await rpc('own_active', { p_team: b.ta, p_active: !!b.on }); admin() }
  } catch (x) { cfail(x) }
};

/* ---------- Logo und Farben ---------- */
const toLin = v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4, toS = v => Math.round(255 * Math.min(1, Math.max(0, v <= .0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - .055)));
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), hex = a => '#' + a.map(v => v.toString(16).padStart(2, '0')).join('');
function lab([r, g, b]) { r = toLin(r); g = toLin(g); b = toLin(b); const l = Math.cbrt(.4122214708 * r + .5363325363 * g + .0514459929 * b), m = Math.cbrt(.2119034982 * r + .6806995451 * g + .1073969566 * b), s = Math.cbrt(.0883024619 * r + .2817188376 * g + .6299787005 * b); return [.2104542553 * l + .793617785 * m - .0040720468 * s, 1.9779984951 * l - 2.428592205 * m + .4505937099 * s, .0259040371 * l + .7827717662 * m - .808675766 * s] }
function rawRgb(L, C, H) { const a = C * Math.cos(H), b = C * Math.sin(H), l = (L + .3963377774 * a + .2158037573 * b) ** 3, m = (L - .1055613458 * a - .0638541728 * b) ** 3, s = (L - .0894841775 * a - 1.291485548 * b) ** 3; return [4.0767416621 * l - 3.3077115913 * m + .2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s, -.0041960863 * l - .7034186147 * m + 1.707614701 * s] }
// Sättigung senken, bis die Farbe am Bildschirm darstellbar ist. So bleibt der Farbton erhalten.
function lch(L, C, H) { let v = rawRgb(L, C, H); for (let i = 0; i < 40 && v.some(x => x < -.001 || x > 1.001); i++) { C *= .93; v = rawRgb(L, C, H) } return hex(v.map(toS)) }
const toLch = h => { const [L, a, b] = lab(rgb(h)); return [L, Math.hypot(a, b), Math.atan2(b, a)] };
const lum = h => { const [r, g, b] = rgb(h).map(toLin); return .2126 * r + .7152 * g + .0722 * b }, contrast = (a, b) => { a = lum(a); b = lum(b); return (Math.max(a, b) + .05) / (Math.min(a, b) + .05) };
const onCol = h => contrast(h, '#ffffff') >= 4.5 || contrast(h, '#ffffff') > contrast(h, '#0b0f12') ? '#ffffff' : '#0b0f12';
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
function until(h, bg, step, min = 4.6) { let [L, C, H] = toLch(h), o = h; for (let i = 0; i < 110 && contrast(o, bg) < min; i++) { L += step; o = lch(L, C, H) } return o }

// Palette aus Bildpunkten: Flächen zählen, Kanten und weisser Grund nicht
function palette(d, w, h) {
  const run = flat => {
    const m = new Map; let n = 0, light = 0, seen = 0, clear = 0;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4; if (d[i + 3] < 200) { clear++; continue } seen++;
      if (d[i] > 238 && d[i + 1] > 238 && d[i + 2] > 238) { light++; continue }
      if (flat) { const near = j => d[j + 3] >= 200 && Math.abs(d[i] - d[j]) + Math.abs(d[i + 1] - d[j + 1]) + Math.abs(d[i + 2] - d[j + 2]) < 36; if (x + 1 >= w || y + 1 >= h || !near(i + 4) || !near(i + w * 4)) continue }
      const k = (d[i] >> 3) << 10 | (d[i + 1] >> 3) << 5 | d[i + 2] >> 3, e = m.get(k) || [0, 0, 0, 0]; e[0]++; e[1] += d[i]; e[2] += d[i + 1]; e[3] += d[i + 2]; m.set(k, e); n++;
    }
    return { m, n, light, seen, clear };
  };
  let r = run(true); const all = run(false); if (r.n < all.n * .12) r = all;
  const groups = [];
  for (const [c, R, G, B] of [...r.m.values()].sort((a, b) => b[0] - a[0])) {
    const px = [R / c, G / c, B / c].map(Math.round), L = lab(px), g = groups.find(g => dist(g.lab, L) < .075); if (g) g.n += c; else groups.push({ n: c, lab: L, hex: hex(px) });
  }
  const cols = groups.filter(g => g.n >= r.n * .012).slice(0, 8).map(g => ({ hex: g.hex, share: g.n / r.n, C: Math.hypot(g.lab[1], g.lab[2]), L: g.lab[0], lab: g.lab }));
  return { cols, white: all.seen > 0 && all.light / all.seen > .9 && all.clear > 0 };
}
function roles(cols) {
  if (!cols.length) return null;
  const chroma = cols.filter(c => c.C > .045), by = [...chroma].sort((a, b) => b.share ** .6 * b.C * (b.L < .3 ? .5 : 1) - a.share ** .6 * a.C * (a.L < .3 ? .5 : 1));
  const p = by[0] || [...cols].sort((a, b) => b.share - a.share)[0], [L, C, H] = toLch(p.hex);
  const acc = by.slice(1).find(c => dist(c.lab, p.lab) > .12 && c.L > .4), dk = cols.filter(c => c.L < .42 && c !== p).sort((a, b) => b.share - a.share)[0];
  return { primary: p.hex, accent: acc ? acc.hex : lch(L > .7 ? L - .22 : Math.min(.86, L + .22), C * .8, H), dark: dk ? dk.hex : L < .36 ? p.hex : lch(.34, Math.min(C, .07), H) };
}
// Alle Farben der Oberfläche aus den drei Markenfarben ableiten. Lesbarkeit geht vor.
function theme({ primary, accent, dark }) {
  const [L, C, H] = toLch(primary), [dL, dC, dH] = toLch(dark), n = (l, c) => lch(l, Math.min(c, C), H), g = (l, c) => lch(l, Math.min(c, Math.max(dC, C * .4)), dC > .02 ? dH : H);
  // Grund und Karten fast neutral, nur ein Hauch der Markenfarbe
  const fieldL = n(.966, .004), fieldD = g(.275, .012), tintL = n(.955, .018), tintD = g(.31, .03), bgL = n(.978, .004), bgD = g(.175, .008), cardD = g(.222, .01), inkL = g(.24, .02), softL = until(g(.5, .016), tintL, -.01), softD = until(g(.76, .016), tintD, .01);
  const btnD = lch(Math.min(Math.max(L, .5), .8), C, H), side = dL > .38 ? lch(.36, dC, dH) : dark, sideD = lch(Math.min(Math.max(dL, .25), .33), dC, dH), glow = lch(Math.min(Math.max(L, .3), .43), Math.min(C, .13), H);
  // Markierte Werte in der dunklen Karte: Akzentfarbe, hell genug auf jeder Stelle des Verlaufs
  const acc2 = until(until(accent, glow, .01), side, .01);
  return { bg: [bgL, bgD], card: ['#ffffff', cardD], ink: [inkL, g(.95, .008)], soft: [softL, softD], line: [n(.905, .006), g(.36, .012)], tint: [tintL, tintD], field: [fieldL, fieldD], link: [until(primary, tintL, -.01), until(primary, tintD, .01)], btn: [primary, btnD], onbtn: [onCol(primary), onCol(btnD)], side: [side, sideD], glow: [glow, glow], acc2: [acc2, acc2] };
}
const VARS = ['bg', 'card', 'ink', 'soft', 'line', 'tint', 'field', 'link', 'btn', 'onbtn', 'side', 'glow', 'acc2'], isHex = v => typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v);
const PRESET = /*BRAND*/null/*END*/;
const STD = { primary: '#3f6849', accent: '#c5e8a5', dark: '#232d26' }, TITLE = APP; let ORG = cloudOn ? '' : 'TALK Digital';
// Gespeicherte Werte können von anderen stammen: nur bekannte Formen zulassen
function okBrand(b) { if (!b || typeof b !== 'object' || !['primary', 'accent', 'dark'].every(k => isHex(b[k]))) return null; return { logo: typeof b.logo === 'string' && /^data:image\/(png|svg\+xml|webp|jpeg)[;,]/.test(b.logo) ? b.logo : '', white: !!b.white, name: String(b.name ?? '').slice(0, 40), org: String(b.org ?? '').slice(0, 40), primary: b.primary.toLowerCase(), accent: b.accent.toLowerCase(), dark: b.dark.toLowerCase(), cols: (Array.isArray(b.cols) ? b.cols : []).filter(isHex).slice(0, 8) } }
let brand = null;
function paint(b) {
  brand = b; const st = document.documentElement.style, std = !b || ['primary', 'accent', 'dark'].every(k => b[k] === STD[k]), t = std ? null : theme(b);
  for (const k of VARS) t ? st.setProperty('--' + k, `light-dark(${t[k][0]},${t[k][1]})`) : st.removeProperty('--' + k);
  const el = $('logo'); el.textContent = ''; el.className = b?.logo ? 'has' : '';
  if (b?.logo) { const i = new Image, box = document.createElement('span'); i.alt = ''; i.src = b.logo; box.className = 'lg' + (b.white ? ' white' : ''); box.append(i); el.append(box) }
  const nm = document.createElement('span'), t1 = document.createElement('b'), t2 = document.createElement('span'); nm.className = 'nm'; t1.textContent = b && b.name !== 'UTM Builder' ? b.name : TITLE; t2.textContent = b ? b.org : ORG; nm.append(t1, t2); if (!b?.logo && t1.textContent === APP) el.append($('gate').querySelector('.mk').cloneNode(true)); if (t1.textContent || t2.textContent) el.append(nm);
}
// QR-Farben: nur solche mit genug Kontrast zu Weiss
const qrCols = () => { const l = [['#000000', 'Schwarz']], b = brand || STD; for (const [k, n] of [['primary', 'Hauptfarbe'], ['dark', 'Dunkler Ton'], ['accent', 'Akzentfarbe']]) if (contrast(b[k], '#ffffff') >= 4.5 && !l.some(x => x[0] === b[k])) l.push([b[k], n]); return l };

const loadImg = src => new Promise((y, n) => { const i = new Image; i.onload = () => y(i); i.onerror = n; i.src = src }), asData = f => new Promise((y, n) => { const r = new FileReader; r.onload = () => y(r.result); r.onerror = n; r.readAsDataURL(f) });
async function readLogo(file) {
  if (file.size > 8e6) throw 'Die Datei ist grösser als 8 MB. Bitte ein kleineres Bild verwenden.';
  let src; const svg = /\.svg$/i.test(file.name) || file.type === 'image/svg+xml';
  if (svg) {
    const doc = new DOMParser().parseFromString(await file.text(), 'image/svg+xml'), r = doc.documentElement; if (r.nodeName.toLowerCase() !== 'svg' || doc.querySelector('parsererror')) throw 'Diese SVG-Datei ist beschädigt.';
    const vb = (r.getAttribute('viewBox') || '').trim().split(/[\s,]+/).map(Number), num = a => { const v = r.getAttribute(a) || ''; return /%/.test(v) ? 0 : parseFloat(v) || 0 }, w = vb[2] || num('width') || 300, h = vb[3] || num('height') || 150;
    if (!r.getAttribute('viewBox')) r.setAttribute('viewBox', `0 0 ${w} ${h}`); const k = 600 / Math.max(w, h); r.setAttribute('width', w * k); r.setAttribute('height', h * k); doc.querySelectorAll('script,foreignObject').forEach(x => x.remove());
    src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(doc));
  } else src = await asData(file);
  let img; try { img = await loadImg(src) } catch { throw 'Dieses Bildformat kann der Browser nicht lesen. SVG, PNG, JPG und WebP funktionieren.' }
  const draw = m => { const k = Math.min(1, m / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(img.naturalWidth * k)); c.height = Math.max(1, Math.round(img.naturalHeight * k)); const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0, c.width, c.height); return [c, g] };
  const [c, g] = draw(320), px = g.getImageData(0, 0, c.width, c.height).data, p = palette(px, c.width, c.height);
  // Leeren Rand abschneiden, damit das Logo im Kopf gross genug erscheint
  let logo = src;
  if (!svg || src.length > 120000) {
    const [C, G] = draw(640), D = G.getImageData(0, 0, C.width, C.height).data; let x0 = C.width, y0 = C.height, x1 = -1, y1 = -1;
    for (let y = 0; y < C.height; y++) for (let x = 0; x < C.width; x++) { const i = (y * C.width + x) * 4; if (D[i + 3] > 20 && (p.white || D[i] < 245 || D[i + 1] < 245 || D[i + 2] < 245)) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y } }
    if (x1 < 0) { x0 = y0 = 0; x1 = C.width - 1; y1 = C.height - 1 } const o = document.createElement('canvas'); o.width = x1 - x0 + 1; o.height = y1 - y0 + 1; o.getContext('2d').drawImage(C, -x0, -y0); logo = o.toDataURL('image/png'); if (logo.length > 180000) logo = o.toDataURL('image/webp', .85); if (logo.length > 200000) { const s = document.createElement('canvas'); s.width = o.width / 2; s.height = o.height / 2; s.getContext('2d').drawImage(o, 0, 0, s.width, s.height); logo = s.toDataURL('image/png') }
  }
  return { logo, white: p.white, cols: p.cols.map(x => x.hex), roles: roles(p.cols) };
}

/* Einstellungen */
let before = null, work = null, auto = null;
const ROLES = [['primary', 'Hauptfarbe', 'Buttons, Auswahl und Links'], ['dark', 'Dunkler Ton', 'Link-Karte und Text'], ['accent', 'Akzentfarbe', 'Werte in der Link-Karte']];
function bform() {
  $('bprev').innerHTML = ''; if (work.logo) { const i = new Image; i.alt = 'Dein Logo'; i.src = work.logo; $('bprev').append(i) } $('bprev').className = work.white ? 'white' : ''; $('bprev').hidden = !work.logo; $('brm').hidden = !work.logo; $('bpick').textContent = work.logo ? 'Anderes Logo wählen' : 'Logo auswählen';
  const cols = [...new Set([...work.cols, ...(auto ? Object.values(auto) : []), ...(work.cols.length ? [] : Object.values(STD))])];
  $('broles').innerHTML = ROLES.map(([k, n, d]) => `<fieldset><legend>${n}</legend><small>${d}</small><div class="sw2">${cols.map(c => `<button type="button" data-r="${k}" data-c="${c}" style="background:${c}" aria-label="${n}: ${c}" aria-pressed="${work[k] === c}"></button>`).join('')}<label class="own">Eigene<input type="color" data-own="${k}" id="own_${k}" value="${work[k]}"></label><code>${work[k]}</code></div></fieldset>`).join('');
  $('bauto').hidden = !auto || ['primary', 'accent', 'dark'].every(k => work[k] === auto[k]);
}
const live = () => { paint({ ...work }); bform(); };
$('brandbtn').onclick = () => { before = brand; auto = null; work = { logo: '', white: false, name: TITLE, org: ORG, cols: [], ...STD, ...(brand || {}) }; $('bname').value = work.name; $('borg').value = work.org; $('bmsg').textContent = ''; $('bexp').hidden = cloudOn || mode === 'team' || !!window.claude?.use; $('bwho').textContent = cloudOn ? 'Gilt für dein ganzes Team.' : window.claude?.use ? (mode === 'team' ? 'Gilt für alle, die diese Seite öffnen.' : '') : 'Gespeichert in diesem Browser. Damit alle auf eurer Website dasselbe Design sehen, die fertige index.html herunterladen und hochladen.'; bform(); $('bd').showModal() };
async function useLogo(f) { if (!f) return; $('bmsg').textContent = 'Farben werden gelesen …'; try { const r = await readLogo(f); Object.assign(work, { logo: r.logo, white: r.white, cols: r.cols }); if (work.org === ORG) $('borg').value = work.org = ''; auto = r.roles; if (r.roles) Object.assign(work, r.roles); $('bmsg').textContent = r.roles ? `${pl(r.cols.length, 'Farbe', 'Farben')} im Logo gefunden.` : 'Das Logo ist einfarbig weiss. Die Farben bleiben, du kannst sie unten selbst wählen.'; live() } catch (e) { $('bmsg').textContent = typeof e === 'string' ? e : 'Das Logo liess sich nicht lesen. Bitte eine andere Datei versuchen.' } }
$('bpick').onclick = () => $('bfile').click(); $('bfile').onchange = e => { useLogo(e.target.files[0]); e.target.value = '' };
$('bdrop').ondragover = e => { e.preventDefault(); $('bdrop').classList.add('over') }; $('bdrop').ondragleave = () => $('bdrop').classList.remove('over'); $('bdrop').ondrop = e => { e.preventDefault(); $('bdrop').classList.remove('over'); useLogo(e.dataTransfer.files[0]) };
$('brm').onclick = () => { work.logo = ''; work.white = false; live() };
$('bname').oninput = e => { work.name = e.target.value; paint({ ...work }) }; $('borg').oninput = e => { work.org = e.target.value; paint({ ...work }) };
$('broles').onclick = e => { const b = e.target.closest('[data-c]'); if (!b) return; work[b.dataset.r] = b.dataset.c; live(); $('broles').querySelector(`[data-r="${b.dataset.r}"][data-c="${b.dataset.c}"]`)?.focus() };
$('broles').oninput = e => { const k = e.target.dataset.own; if (k) { work[k] = e.target.value; paint({ ...work }) } }; $('broles').onchange = e => { if (e.target.dataset.own) bform() };
$('bauto').onclick = () => { Object.assign(work, auto); live() };
const bclose = () => { $('bd').close(); $('side')._s = ''; refresh() };
const bcancel = () => { paint(before); bclose() };
$('bcancel').onclick = $('bx').onclick = bcancel; $('bd').oncancel = e => { e.preventDefault(); bcancel() };
async function saveBrand(b) {
  if (cloudOn) return cloud.set('brand', b);
  if (db) { try { await (b ? db.doc('config/brand').set(b) : db.doc('config/brand').delete()); return true } catch (e) { return fail(e) } }
  if (b) { if (!ls.set('talk_utm2_brand', b)) { toast('Der Browserspeicher ist voll oder gesperrt. Design nicht gespeichert.'); return false } } else try { localStorage.removeItem('talk_utm2_brand') } catch { } return true;
}
$('bsave').onclick = async () => { const b = okBrand(work); $('bsave').disabled = true; const ok = await saveBrand(b); $('bsave').disabled = false; if (ok) { paint(b); bclose(); toast('Design gespeichert') } };
$('breset').onclick = async () => { const old = before; if (await saveBrand(null)) { paint(okBrand(PRESET)); bclose(); toast('Standarddesign wiederhergestellt', async () => { if (old && await saveBrand(old)) { paint(old); $('side')._s = ''; refresh() } }) } };
// Fertige Datei mit eingebautem Design
$('bexp').onclick = async () => {
  try { const t = await (await fetch(location.href.split('#')[0], { cache: 'no-store' })).text(), A = '/*BRA' + 'ND*/', Z = '/*EN' + 'D*/', i = t.indexOf(A), j = t.indexOf(Z, i); if (i < 0 || j < 0) throw 0; saveFile('index.html', t.slice(0, i + A.length) + JSON.stringify(okBrand(work)).replace(/[<\/]/g, c => '\\u00' + c.charCodeAt(0).toString(16)) + t.slice(j), 'text/html') }
  catch { $('bmsg').textContent = 'Das geht nur, wenn die Seite auf einem Webserver läuft, zum Beispiel auf kre8.ch.' }
};
paint(okBrand(window.claude?.use ? null : cloudOn ? null : ls.get('talk_utm2_brand', null)) || okBrand(PRESET));

/* Ansichten */
function slide() { const a = document.querySelector('nav [aria-current]'), t = $('thumb'); if (a) { t.style.width = a.offsetWidth + 'px'; t.style.transform = `translateX(${a.offsetLeft}px)` } }
new ResizeObserver(slide).observe(document.querySelector('nav')); document.fonts?.ready.then(slide);
function route() { const h = location.hash.slice(1), v = ['erstellen', 'archiv', 'pruefen'].includes(h) || h === 'verwaltung' && me?.owner ? h : 'erstellen'; if (me && !team && v !== 'verwaltung') return gate('code'); if (v === 'verwaltung') admin(); for (const x of ['erstellen', 'archiv', 'pruefen', 'verwaltung']) $('v-' + x).hidden = x !== v; document.querySelectorAll('nav a').forEach(a => a.getAttribute('href') === '#' + v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')); slide(); if (v === 'pruefen') check() }
addEventListener('hashchange', () => { route(); scrollTo(0, 0) }); route(); if (example) S = EX(); $('paste').value = SAMPLE; fill(); check(); archive(); boot();

}