const fs=require('fs');
const U=i=>`https://images.unsplash.com/photo-${i}?w=1200&q=80&auto=format&fit=crop`;
const pool={home:['1564013799919-ab600027ffc6','1512917774080-9991f1c4c750','1600596542815-ffad4c1539a9','1568605114967-8130f3a36994','1580587771525-78b9dba3b914'],
apartment:['1560448204-e02f11c3d0e2','1522708323590-d24dbb6b0267','1502672260266-1c1ef2d93688','1493809842364-78817add7ffb'],
commercial:['1486406146926-c627a92ad1ab','1545324418-cc1a3fa10c00','1497366216548-37526070297c'],
land:['1500382017468-9049fed747ef','1416331108676-a22ccb276e35']};
const city={
  Kathmandu:['Bagmati',27.7172,85.324],
  Lalitpur:['Bagmati',27.6588,85.3247],
  Bhaktapur:['Bagmati',27.672,85.4298],
  Pokhara:['Gandaki',28.2096,83.9856],
  Butwal:['Lumbini',27.7006,83.4484],
  Dharan:['Koshi',26.8143,87.2836]
};
const am={home:['Parking','Garden','24/7 water','Solar backup','Balcony','Earthquake-resistant'],apartment:['Elevator','Gym','Rooftop terrace','In-unit laundry','Secure entry','Parking'],commercial:['Main road frontage','Loading access','High-speed fiber','Parking','24/7 access','Backup power'],land:['Road access','Utilities nearby','Level terrain','Survey on file','Clear title','Approved zoning']};
const rows=[
['Modern Hillside Villa','home','for_sale',85000000,'Kathmandu',3200,4,3,1],
['Baluwatar Luxury Apartment','apartment','for_rent',95000,'Kathmandu',1100,2,2,1],
['Lakeview Family Home','home','for_sale',42500000,'Pokhara',2400,3,2,1],
['New Road Retail Space','commercial','for_sale',65000000,'Bhaktapur',4200,0,2,1],
['Chobhar Buildable Plot','land','for_sale',38000000,'Lalitpur',435600,0,0,1],
['Lakeside Premium Apartment','apartment','for_sale',36000000,'Pokhara',1300,2,2,1],
['Green Valley Residence','home','sold',72000000,'Kathmandu',2900,4,3,0],
['Pulchowk Studio Apartment','apartment','for_rent',45000,'Lalitpur',520,1,1,0],
['Butwal Office Suite','commercial','for_rent',120000,'Butwal',2800,0,2,0],
['Dharan Corner Plot','land','for_sale',22000000,'Dharan',9800,0,0,0],
['Bhaktapur Garden Townhouse','home','for_sale',39500000,'Bhaktapur',1850,3,2,0],
['Ring Road Commercial Warehouse','commercial','sold',145000000,'Kathmandu',12000,0,1,0]];
const streets=['Bishal Nagar','Baluwatar','Lake Side','New Road','Chobhar','Pulchowk','Budhanilkantha','Balkumari'];
const out=rows.map((r,i)=>{const [t,type,status,price,c,area,b,ba,f]=r;const p=pool[type];
return {id:String(i+1),slug:t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,''),title:t,type,status,price,currency:'NPR',
location:{address:`${100+i*37} ${streets[i%8]} Marg`,city:c,state:city[c][0]},lat:+(city[c][1]+i*0.004).toFixed(4),lng:+(city[c][2]+i*0.004).toFixed(4),
area,bedrooms:b,bathrooms:ba,year:type==='land'?0:1995+i*2,
description:`${t} in ${c} offers ${type==='land'?'a build-ready parcel with clear ownership documentation':type==='commercial'?'practical space in a busy, accessible location':'comfortable living close to schools, markets and local transport'}. Aarav can arrange a private viewing and help review the land or property documents.`,
amenities:am[type],images:[0,1,2].map(k=>U(p[(i+k)%p.length])),featured:!!f,
agent:{name:'Aarav Sharma',phone:'+977 980-1234567'},createdAt:new Date(2026,10,30-i*6).toISOString()}});
fs.writeFileSync('data/properties.json',JSON.stringify(out,null,1));
fs.writeFileSync('data/testimonials.json',JSON.stringify([
{id:'1',name:'Priya Sharma',role:'First-time buyer, Kathmandu',quote:'Aarav explained every step clearly and helped us find a home near our children’s school within budget.',rating:5},
{id:'2',name:'Bikash Gurung',role:'Seller, Pokhara',quote:'The valuation was accurate, the photos were excellent, and we received strong interest within a week.',rating:5},
{id:'3',name:'Samiksha Rana',role:'Commercial investor, Lalitpur',quote:'Clear numbers, careful due diligence and no pressure. I trust the team’s read of the local market.',rating:4}],null,1));
