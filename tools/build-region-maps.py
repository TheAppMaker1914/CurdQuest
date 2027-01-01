#!/usr/bin/env python3
"""Build local region geometry from Natural Earth admin-1 GeoJSON (public domain).
Requires GDAL Python bindings. Input: ne_10m_admin_1_states_provinces.geojson.
Output: data/region-maps.js. Country region groupings are display-only.
"""
import json,sys,math,collections
from osgeo import ogr
from pathlib import Path
src=Path(sys.argv[1]);out=Path(sys.argv[2])
catalog=json.loads((out.parent/'cheeses.js').read_text().split('=',1)[1].strip().rstrip(';'))
countries={c['countryCode'] for c in catalog}
geo=json.load(src.open())
FR={"Corse":"Corsica","Normandie":"Normandië","Occitanie":"Occitanië"}
IT={"Lombardia":"Lombardije","Piemonte":"Piëmont","Valle d'Aosta":"Valle d’Aosta","Toscana":"Toscane","Sicily":"Sicilië","Sardegna":"Sardinië","Apulia":"Puglia","Campania":"Campanië","Liguria":"Ligurië","Friuli-Venezia Giulia":"Friuli-Venezia Giulia","Trentino-Alto Adige":"Trentino-Zuid-Tirol","Calabria":"Calabrië","Umbria":"Umbrië"}
ES={"Castilla y León":"Castilië en León","Castilla-La Mancha":"Castilië-La Mancha","Galicia":"Galicië","Cataluña":"Catalonië","País Vasco":"Baskenland","Foral de Navarra":"Navarra","Canary Is.":"Canarische eilanden","Islas Baleares":"Balearen","Asturias":"Asturië","Cantabria":"Cantabrië","Andalucía":"Andalusië","Aragón":"Aragón","Valenciana":"Valencia"}
GB={"Greater London":"Londen","North West":"Noordwest-Engeland","South East":"Zuidoost-Engeland","South West":"Zuidwest-Engeland","Yorkshire and the Humber":"Yorkshire en Humber","West Midlands":"West Midlands","East Midlands":"East Midlands","East":"Oost-Engeland","North East":"Noordoost-Engeland","Northern Ireland":"Noord-Ierland","East Wales":"Wales","West Wales and the Valleys":"Wales","Eastern":"Schotland","South Western":"Schotland","North Eastern":"Schotland","Highlands and Islands":"Schotland"}
# Exact or explicit wider-area matches. E.g. historical French regions are assigned
# to their modern administrative counterpart. Ambiguous broad areas remain in the
# catalogue region selector and are not given an invented position.
aliases={
"FR":{"Normandië":["Normandië"],"Bourgogne-Franche-Comté":["Bourgogne","Jura"],"Auvergne-Rhône-Alpes":["Auvergne","Auvergne-Rhône-Alpes","Savoie","Haute-Savoie","Vercors","Rhônevallei","Isère","Rhône-Alpes","Aubrac"],"Grand Est":["Elzas","Vogezen","Champagne"],"Nouvelle-Aquitaine":["Baskenland","Béarn","Poitou"],"Occitanië":["Occitanië","Languedoc","Lot","Aubrac"],"Provence-Alpes-Côte-d'Azur":["Provence"],"Centre-Val de Loire":["Loire","Berry"],"Corsica":["Corsica"]},
"IT":{"Trentino-Zuid-Tirol":["Trentino","Zuid-Tirol"],"Friuli-Venezia Giulia":["Friuli"]},
"ES":{"Castilië-La Mancha":["La Mancha"],"Balearen":["Menorca"],"Canarische eilanden":["Fuerteventura","La Palma","Gran Canaria"]},
"GB":{"Zuidwest-Engeland":["Somerset","Gloucestershire","Cornwall","Dorset"],"Noordwest-Engeland":["Cheshire","Lancashire"],"Yorkshire en Humber":["Yorkshire"],"East Midlands":["Midden-Engeland","Leicestershire"],"West Midlands":["Midden-Engeland"]},
"DE":{"Beieren":["Allgäu"],"Baden-Württemberg":["Allgäu"],"Nedersaksen":["Harz"],"Saksen-Anhalt":["Harz"]},
"BE":{"Brussels Hoofdstedelijk Gewest":["Brussel"]},
"CH":{"Jura":["Jura"],"Appenzell Ausserrhoden":["Appenzell"],"Appenzell Innerrhoden":["Appenzell"],"Luzern":["Centraal-Zwitserland"],"Uri":["Centraal-Zwitserland"],"Schwyz":["Centraal-Zwitserland"],"Obwalden":["Centraal-Zwitserland"],"Nidwalden":["Centraal-Zwitserland"],"Zug":["Centraal-Zwitserland"]},
"GR":{"Zuid-Egeïsche Eilanden":["Cycladen"]},
"PL":{"Woiwodschap Klein-Polen":["Tatra","Podhale"],"Klein-Polen":["Tatra","Podhale"]},
"CZ":{"Zuid-Moravië":["Moravië"],"Olomouc":["Moravië"],"Moravië-Silezië":["Moravië"],"Okres Zlín":["Moravië"]},
"HR":{"Zadar":["Pag"],"Lika-Senj":["Pag"]},
"PT":{"Castelo Branco":["Beira Baixa","Serra da Estrela"],"Guarda":["Serra da Estrela"],"Coimbra":["Serra da Estrela","Centraal-Portugal"],"Viseu":["Centraal-Portugal"],"Leiria":["Centraal-Portugal"],"Évora":["Alentejo"],"Beja":["Alentejo"],"Portalegre":["Alentejo"]},
}
# Avoid assigning very broad catalogue names to a specific state, e.g.
# Noordoost-Brazilië, Po-vlakte, Zuid-Italië; these remain selectable in the list.
def label(p):
 c=p["iso_a2"];r=p.get("region");n=p["name"];nl=p.get("name_nl") or n
 if c=="FR":return FR.get(r,r)
 if c=="IT":return IT.get(r,r)
 if c=="ES":return ES.get(r,r)
 if c=="GB":return GB.get(r,r or nl)
 if c=="IE":
  if p["iso_3166_2"]=="IE-TA":return "Tipperary"
  if p["iso_3166_2"]=="IE-D":return "Dublin"
  return nl
 if c=="CH" and n=="Jura":return "Jura"
 if c=="PL" and p["iso_3166_2"]=="PL-MA":return "Klein-Polen"
 return nl
def include(p):
 c=p["iso_a2"]
 if c=="FR":return p["type_en"]=="Metropolitan department"
 if c=="NL":return p["name"] not in ["Bonaire","St. Eustatius","Saba"]
 if c=="NO":return p["name"] not in ["Svalbard","Bouvet Island"]
 if c=="US":return p["name"] not in ["Alaska","Hawaii"]
 return True
def polygons(g):
 t=g.GetGeometryName()
 if t=="POLYGON":return [g]
 if t in ("MULTIPOLYGON","GEOMETRYCOLLECTION"):
  return [p for i in range(g.GetGeometryCount()) for p in polygons(g.GetGeometryRef(i))]
 return []
def safegeom(raw):
 g=ogr.CreateGeometryFromJson(json.dumps(raw))
 if not g:return None
 if not g.IsValid():g=g.MakeValid()
 return g
bycountry=collections.defaultdict(lambda:collections.defaultdict(list))
for f in geo["features"]:
 p=f['properties'];c=p.get('iso_a2')
 if c not in countries or not include(p):continue
 name=label(p)
 if not name:continue
 g=safegeom(f['geometry'])
 if g and not g.IsEmpty():bycountry[c][name].append(g)
data={}
def bounds(gs):
 env=[g.GetEnvelope() for g in gs]
 return min(x[0] for x in env),max(x[1] for x in env),min(x[2] for x in env),max(x[3] for x in env)
for c,groups in sorted(bycountry.items()):
 # Dissolve provinces of same administrative region for clear borders.
 merged=[]
 for name,gs in sorted(groups.items()):
  g=gs[0]
  for q in gs[1:]:
   u=g.Union(q)
   if u:g=u
  if not g.IsValid():g=g.MakeValid()
  merged.append((name,g))
 lx,hx,ly,hy=bounds([g for _,g in merged])
 cos=max(.25,math.cos(math.radians((ly+hy)/2)))
 w=(hx-lx)*cos;h=hy-ly;scale=550/max(w,h);pad=20
 W=round(w*scale+pad*2,2);H=round(h*scale+pad*2,2)
 def point(x,y):return round((x-lx)*cos*scale+pad,2),round((hy-y)*scale+pad,2)
 def mkpath(g):
  # Simplify topology per region, retaining small polygons with visible area.
  tol=max(hy-ly,hx-lx)*.00055
  g=g.SimplifyPreserveTopology(tol) or g
  rings=[]
  for p in polygons(g):
   if p.GetArea()*scale*scale*cos<.25:continue
   for i in range(p.GetGeometryCount()):
    r=p.GetGeometryRef(i);pts=[point(*r.GetPoint_2D(j)) for j in range(r.GetPointCount())]
    if len(pts)<4:continue
    rings.append("M"+"L".join(f"{x:g},{y:g}" for x,y in pts[:-1])+"Z")
  return "".join(rings)
 rows=[]
 for i,(name,g) in enumerate(merged):
  path=mkpath(g)
  if not path:continue
  # Use an interior point of the largest polygon for the map annotation.
  ps=polygons(g)
  if not ps:continue
  p=max(ps,key=lambda p:p.GetArea())
  center=p.PointOnSurface() or p.Centroid()
  x,y=point(center.GetX(),center.GetY())
  # Exact Dutch name match + curated alternatives only.
  names=sorted(set([name]+aliases.get(c,{}).get(name,[])))
  rows.append([c+"-"+str(i+1),name,path,x,y,names])
 data[c]={"viewBox":[0,0,W,H],"areas":rows,"note":"Kaartgebied beperkt tot Europees Frankrijk." if c=="FR" else "Europees Nederland; Caribische gemeenten niet getekend." if c=="NL" else "Aaneengesloten Verenigde Staten; Alaska en Hawaï niet getekend." if c=="US" else "Noorse vastelandregio’s; eilandgebieden niet getekend." if c=="NO" else ""}
 print(c,len(rows),W,H,flush=True)
out.write_text("// Natural Earth 1:10m Admin 1 (public domain), simplified. See MAP-CREDITS.md.\nconst REGION_MAP_DATA = "+json.dumps(data,ensure_ascii=False,separators=(',',':'))+";\n")
print("COUNTRIES",len(data),"AREAS",sum(len(d['areas']) for d in data.values()),"BYTES",out.stat().st_size)
