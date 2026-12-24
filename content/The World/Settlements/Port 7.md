---
publish: true
description: A small town in The Black Lands where [[The Party of Heroes]] are headquartered.
created: 2026-12-23T10:39:26.126Z
modified: 2026-12-23T10:39:26.128Z
---

> [!infobox|right]
> # Port 7
> ![[z_assets/images/Valor's Vault/IMG-Valor's Vault-20260728234354912.webp|IMG-Valor's Vault-20260728234354912.webp]]
> # Theme
> <div>
> <iframe width="100%" height="220" src="https://www.youtube.com/embed/64elMyXoBtQ?controls=1&modestbranding=1&rel=0" frameborder="0" allowfullscreen></iframe>
> </div>
> 
> ###### Geography
>
> | Type | Stat |
> | --- | --- |
> | Type | City |
> | Region | [[The World/Regions/The Black East.md\|The Black East]] |
>
> ###### Politics
>
> | Type | Stat |
> | --- | --- |
> | Govt Type | Mayoral |
>
> |Position|Official|
> |---|---|
> |Mayor|[[_Players and PCs/PCs/Valor Strongheart\|Valor Strongheart]]|
> |Mayor's Assistant|[[The World/NPCs/Trixi Vance\|Trixi Vance]]|
> |Vice Mayor|[[The World/NPCs/Percival Quibblesworth\|Percival Quibblesworth]]|
> |Guard Captain|[[The World/NPCs/Greg Hashimoto\|Greg Hashimoto]]|

# Overview

**Port 7** is a former port town situated on the eastern coast of [[the Black Lands]]. During the [[Cataclysm]], the Black Lands collided with the western coast of [[Faerûn]], leaving Port 7 landlocked. The town and its surrounding lands were further devastated by a Tarrasque attack.

Following the reconstruction of Port 7, [[Valor Strongheart]] retired from his life as an adventurer to become its mayor, eventually establishing a governing council with vice mayor [[Percival Quibblesworth]] and guard captain [[Greg Hashimoto]].

Since then, Port 7 has developed into a growing center of trade and a refuge for displaced populations. The town is known for its legendary heroes, eccentric residents, and the unconventional leadership of its mayor.


# Map
<button class="map-toggle" onclick="zmToggle()">✕ Close map<img src="x" style="display:none" onerror="(function(){if(window.zmToggle){return;}var T=0.45;var cur=null;function sc(r){var w=r.querySelector('.zm-world');var m=w&&/scale3d\(([\d.]+)/.exec(w.style.transform);return m?parseFloat(m[1]):0;}function done(r){setTimeout(function(){r.classList.remove('zm-wait');},60);}function fire(c,b){c.dispatchEvent(new WheelEvent('wheel',{deltaY:-100,clientX:b.left+b.width/2,clientY:b.top+b.height/2,bubbles:true,cancelable:true}));}function fine(r,c,b,n){if(sc(r)>=T||n>8){done(r);return;}fire(c,b);requestAnimationFrame(function(){fine(r,c,b,n+1);});}function zoom(r){var c=r.querySelector('.zm-clip');if(!c){done(r);return;}var b=c.getBoundingClientRect();var s0=sc(r);fire(c,b);requestAnimationFrame(function(){var s1=sc(r);if(s1>=T){done(r);return;}if(s1<=s0){fine(r,c,b,0);return;}var k=Math.ceil(Math.log(T/s1)/Math.log(s1/s0));var i;for(i=0;i<k;i++){fire(c,b);}requestAnimationFrame(function(){fine(r,c,b,0);});});}function open(r){cur=r;document.body.classList.add('zm-open');r.classList.add('zm-big');r.classList.add('zm-wait');setTimeout(function(){r.classList.remove('zm-wait');},3000);requestAnimationFrame(function(){requestAnimationFrame(function(){var h=r.querySelector('.zm-hud__button');if(h){h.click();}requestAnimationFrame(function(){zoom(r);});});});}function close(){if(!cur){return;}cur.classList.remove('zm-big');cur.classList.remove('zm-wait');document.body.classList.remove('zm-open');cur=null;}window.zmToggle=function(){close();};document.addEventListener('click',function(e){if(!e.isTrusted||cur||!e.target.closest){return;}var r=e.target.closest('.zm-root');if(r){open(r);}},true);document.addEventListener('keydown',function(e){if(e.key==='Escape'){close();}});document.addEventListener('nav',function(){close();});document.addEventListener('wheel',function(e){var c=e.target.closest&&e.target.closest('.zm-clip');if(!c){return;}var r=c.closest('.zm-root');var g;try{g=JSON.parse(r.getAttribute('data-qz-ttrpg-map-cfg')).yaml;}catch(x){return;}var s=sc(r);if((e.deltaY<0&&g.maxZoom&&s>=g.maxZoom-0.001)||(e.deltaY>0&&g.minZoom&&s<=g.minZoom+0.001)){e.preventDefault();e.stopImmediatePropagation();}},{capture:true,passive:false});(function f(){var cap='';document.querySelectorAll('.map-caption,.zm-root').forEach(function(e){if(e.classList.contains('zm-root')){if(cap){if(e.getAttribute('data-caption')!==cap){e.setAttribute('data-caption',cap);}}else{e.removeAttribute('data-caption');}cap='';}else{cap=e.textContent.trim();}});document.querySelectorAll('.zm-root').forEach(function(r){var w=r.querySelector('.zm-world');if(!w){return;}var a=parseFloat(w.style.width)||4096;var h=parseFloat(w.style.height)||4096;var s=320/Math.min(a,h);r.style.setProperty('--zs',String(s));r.style.setProperty('--zx',Math.round((320-a*s)/2)+'px');r.style.setProperty('--zy',Math.round((320-h*s)/2)+'px');});document.querySelectorAll('.zm-marker').forEach(function(m){var i=m.querySelector('.zm-marker-inv');var r=i&&/scale\(([\d.]+)\)/.exec(i.style.transform||'');if(!r){return;}m.querySelectorAll('.zm-marker-label,.zm-marker-tooltip').forEach(function(l){l.style.scale=r[1];l.style.transformOrigin=(l.style.bottom==='100%')?'50% 100%':'50% 0';});});requestAnimationFrame(f);})();})();"></button>
<span class="map-caption">Port 7 – Old</span>

```zoommap
imageBases:
  - path: z_assets/images/Port 7/IMG-Port 7 Map-20260724031324762.webp
markers: z_assets/Map Markers/p.markers.json
markerLayers:
  - Default
minZoom: 0.13
maxZoom: 1.3
wrap: false
responsive: false
height: 800px
resizable: false
resizeHandle: native
render: dom
imageRendering: auto
id: map-port7-1
align: left
width: 751px
view:
  zoom: 0.3505
  centerX: 0.303353
  centerY: 0.406792
```
<span class="map-caption">Port 7 – After colliding with [[Faerûn]]</span>

```zoommap
imageBases:
  - path: z_assets/images/Port 7/IMG-Port 7 Map-2.webp
markers: z_assets/Map Markers/port7_2.markers.json
markerLayers:
  - Default
minZoom: 0.13
maxZoom: 1.3
wrap: false
responsive: false
height: 800px
resizable: false
resizeHandle: native
render: dom
imageRendering: auto
id: map-port7-2
align: left
width: 751px
view:
  zoom: 0.3505
  centerX: 0.303353
  centerY: 0.406792
```
# People
#### Citizens
|Name|Description|Race|Occupation|
|---|---|---|---|
|[[_Players and PCs/PCs/Barney Soggybottom\|Barney Soggybottom]]|A former fisherman on the search for an actual job to pay bills.|[[z_assets/CLI/races/human\|Human]]|Rat-catcher|
|[[_Players and PCs/PCs/Hjalmar Tordorroch\|Hjalmar Tordorroch]]|A writer and musician working as chief storyteller and head curator of the [[Hall of Heroes\|Hall of Heroes]]|[[z_assets/CLI/races/human\|Human]]|Curator|
|[[_Players and PCs/PCs/Valor Strongheart\|Valor Strongheart]]|A retired adventurer and the current mayor of [[Port 7\|Port 7]].|[[z_assets/CLI/races/human\|Human]]|Mayor|
|[[The World/NPCs/Coach Meatgrip\|Coach Meatgrip]]|Retired grudgby player and coach for the [[Mithril Stronghearts\|Mithril Stronghearts]].|Dwarf|Grudgby Coach|
|[[The World/NPCs/Fabio\|Fabio]]|The majestic Fabio.|Horse|Horse|
|[[The World/NPCs/Gizmo Rockstein\|Gizmo Rockstein]]|A gnome artificer that is more than meets the eye.|[[z_assets/CLI/races/gnome\|Gnome]]|Artificer|
|[[The World/NPCs/Grease\|Grease]]|[[Gizmo\|Gizmo]]'s former assisstant and mechanic of [[The Gizmo\|The Gizmo]]|[[z_assets/CLI/races/half-orc\|Half-Orc]]|Mechanic|
|[[The World/NPCs/Greg Hashimoto\|Greg Hashimoto]]|Captain of the [[Sandstone Sentinels\|Sandstone Sentinels]] in [[Port 7\|Port 7]].|Human|Guard Captain|
|[[The World/NPCs/Hot Pockets\|Hot Pockets]]|An enterprising merchant and businessman.|Gnome|Merchant|
|[[The World/NPCs/Jason\|Jason]]|A bright young boy.|Human|Ship Hand|
|[[The World/NPCs/Kiki the Mokonoko\|Kiki the Mokonoko]]|An orange mokonoko with a parrot head and affinity to fire. It is proud and bold, always leading when walking.|Mokonoko|Mount|
|[[The World/NPCs/Lunchbox Dreggs\|Lunchbox Dreggs]]|Former [[Titanium Tarrasques\|Titanium Tarrasque]] and assistant florist.|Goliath|Assistant Florist|
|[[The World/NPCs/Meowra\|Meowra]]|A cleric at a temple in [[Port 7\|Port 7]]|Tabaxi|Cleric|
|[[The World/NPCs/Max Steel\|Max Steel]]|Former [[Titanium Tarrasques\|Titanium Tarrasque]], now head of security for [[Valor's Vault\|Valor's Vault]].|Half-Orc|Bouncer|
|[[The World/NPCs/Nine Featherfalls\|Nine Featherfalls]]|The local cleric of [[Port 7\|Port 7]] and tavern owner of [[The Solemn Sphere\|The Solemn Sphere]]|Human|Innkeeper|
|[[The World/NPCs/Percival Quibblesworth\|Percival Quibblesworth]]|The Vice Mayor of [[Port 7\|Port 7]].|Human|Vice Mayor|
|[[The World/NPCs/Robutt\|Robutt]]|A robot created by [[Gizmo Rockson\|Gizmo Rockson]].|Robot|Servant|
|[[The World/NPCs/Trixi Vance\|Trixi Vance]]|Former grudgby player and assistant to Mayor [[Valor Strongheart\|Valor Strongheart]].|Fire Genasi|Mayor's Assistant|

#### Visitors
|Name|Description|Race|Occupation|
|---|---|---|---|
|[[_Players and PCs/PCs/Bartholomeus\|Bartholomeus]]|A strange foreign wizard in thick robes that can control the forces of gravity.|Unknown|Adventurer|
|[[_Players and PCs/PCs/Cad Cloudpaw\|Cad Cloudpaw]]|A ranger from the party of heroes that can travel through planes.|[[z_assets/CLI/races/harengon-mpmm\|Harengon]]|Adventurer|
|[[_Players and PCs/PCs/Copernicus\|Copernicus]]|A traveling author on the search for the Purple Lights|[[z_assets/CLI/races/gnome\|Gnome]]|Author|
|[[_Players and PCs/PCs/Duriks\|Duriks]]|A dwarven craftsman that inspires others through song.|[[z_assets/CLI/races/dwarf\|Dwarf]]|Craftsman|
|[[_Players and PCs/PCs/Franklyn Woo\|Franklyn Woo]]|A courier of the [[Woo Clan\|Woo Clan]] with a penchant for breaking shins.|[[z_assets/CLI/races/human\|Human]]|Mailman|
|[[_Players and PCs/PCs/Hana of the Hidden Valley\|Hana of the Hidden Valley]]|Half-Elf druid on a search to find her destiny.|[[z_assets/CLI/races/half-elf\|Half-Elf]]|Adventurer|
|[[_Players and PCs/PCs/Helga Rykov\|Helga Rykov]]|Centaur Sorcerer whose courage and strength is only beaten by her heart.|[[z_assets/CLI/races/centaur-mpmm\|Centaur]]|Adventurer|
|[[_Players and PCs/PCs/Igvar\|Igvar]]|Short goblin Rune Knight|[[z_assets/CLI/races/goblin-mpmm\|Goblin]]|Adventurer|
|[[_Players and PCs/PCs/John Faruz\|John Faruz]]|A prodigous wizard with limitless imagination and potential.|[[human\|Human]]-[[aasimar-mpmm\|Aasimar]]|Adventurer|
|[[_Players and PCs/PCs/Kinch na Shannach\|Kinch na Shannach]]|A member of the [[Takers Guild\|Takers Guild]].|[[z_assets/CLI/races/human\|Human]]|Thief|
|[[_Players and PCs/PCs/Leda Swanec\|Leda Swanec]]|Life domain cleric of [[Lliira\|Lliira]] struggling with matters of the heart.|[[human\|Human]]/[[aarakocra-mpmm\|Aarakocra]]|Adventurer|
|[[_Players and PCs/PCs/Ovo\|Ovo]]|A mystical guardian charged with protecting [[John Faruz\|John Faruz]].|Owlin|Guardian|
|[[_Players and PCs/PCs/Rook Sandstone\|Rook Sandstone]]|Earth Genasi Paladin with a love for mayonnaise.|[[z_assets/CLI/races/genasi-earth-mpmm\|Earth Genasi]]|Adventurer|
|[[_Players and PCs/PCs/Seven Solemn Sun Fells The Mountain\|Seven Solemn Sun Fells The Mountain]]|A dragonborn cleric that saved the world.|[[z_assets/CLI/races/dragonborn\|Dragonborn]]|Adventurer|
|[[_Players and PCs/PCs/Remy LeBlanc\|Remy LeBlanc]]|A traveling bard and a gambling addict.|[[z_assets/CLI/races/halfling\|Halfling]]|Adventurer|
|[[The World/NPCs/Agahnim\|Agahnim]]|A wizard on the search for [[The Sovereign\|The Sovereign]].|Human|Wizard|
|[[The World/NPCs/Igor Rykov\|Igor Rykov]]|Warrior of the [[Ironhoof\|Ironhoof]] and father of [[Helga Rykov\|Helga Rykov]].|Centaur|Warrior|
|[[The World/NPCs/Sylris Hunt\|Sylris Hunt]]|Spymaster of [[unnamed elf settlement\|unnamed elf settlement]].||Spymaster|

# Points of Interest
| Name                                                                 | Description                                                                                | Type   |
| -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | ------ |
| [[The World/POI/Gizmo's House.md\|Gizmo's House]]                    | [[Gizmo]]'s house in [[Port 7]].                                                           | House  |
| [[The World/POI/Hall of Heroes.md\|Hall of Heroes]]                  | A museum detailaling the adventures of [[The Party of Heroes]] at the plaza of [[Port 7]]. | Museum |
| [[The World/POI/Port 7 Grudgby Field.md\|Port 7 Grudgby Field]]      | A regulation grudgby field where the [[Mithril Stronghearts]] train.                       | Field  |
| [[The World/POI/Seven's Grave.md\|Seven's Grave]]                    | The grave of the hero, [[Seven Solemn Sun Fells The Mountain]]                             | Grave  |
| [[The World/Establishments/The Solemn Sphere.md\|The Solemn Sphere]] | A simple tavern and inn run by [[Nine Featherfalls]].                                      | Inn    |
| [[The World/Establishments/Valor's Vault.md\|Valor's Vault]]         | A casino in [[Port 7]].                                                                    | Casino |


# Factions
| Name                                                                 | Description                              |
| -------------------------------------------------------------------- | ---------------------------------------- |
| [[The World/Factions/Mithril Stronghearts.md\|Mithril Stronghearts]] | The official grudgby team of [[Port 7]]. |
| [[The World/Factions/Sandstone Sentinels.md\|Sandstone Sentinels]]   | The town guard of [[Port 7]].            |
| [[The World/Factions/The Party of Heroes.md\|The Party of Heroes]]   | The party of heroes of The Black Lands.  |
