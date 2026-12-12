// Creates a Stripe Checkout session. Prices are set here, on the server, so customers cannot change them.
const CATALOG = {
 "1": {
  "name": "Alien Egg with Baby",
  "pence": 199,
  "img": "images/thumb/01-alien-egg-with-baby.jpg"
 },
 "2": {
  "name": "8.5cm Burger Slime",
  "pence": 349,
  "img": "images/thumb/02-8-5cm-burger-slime.jpg"
 },
 "3": {
  "name": "Sugar Squishy Balloon Dog",
  "pence": 249,
  "img": "images/thumb/03-sugar-squishy-balloon-dog.jpg"
 },
 "4": {
  "name": "Scrunchems The Big Controller",
  "pence": 1099,
  "img": "images/thumb/04-scrunchems-the-big-controller.jpg"
 },
 "5": {
  "name": "Squeeze Ball 6cm",
  "pence": 199,
  "img": "images/thumb/05-squeeze-ball-6cm.jpg"
 },
 "6": {
  "name": "Jumbo Squishy Cheese",
  "pence": 899,
  "img": "images/thumb/06-jumbo-squishy-cheese.jpg"
 },
 "7": {
  "name": "15cm Jumbo Squishy Burger",
  "pence": 1099,
  "img": "images/thumb/07-15cm-jumbo-squishy-burger.jpg"
 },
 "8": {
  "name": "Jumbo Squishy Pineapple",
  "pence": 1099,
  "img": "images/thumb/08-jumbo-squishy-pineapple.jpg"
 },
 "9": {
  "name": "Scrunchems The Big Baguette",
  "pence": 1099,
  "img": "images/thumb/09-scrunchems-the-big-baguette.jpg"
 },
 "10": {
  "name": "7.5cm Maltose Sparkle '67' Squishy",
  "pence": 249,
  "img": "images/thumb/10-7-5cm-maltose-sparkle-67-squishy.jpg"
 },
 "11": {
  "name": "Neon Squishy Ball",
  "pence": 199,
  "img": "images/thumb/11-neon-squishy-ball.jpg"
 },
 "12": {
  "name": "Scrunchems Jumbo Squishy Donut",
  "pence": 1199,
  "img": "images/thumb/12-scrunchems-jumbo-squishy-donut.jpg"
 },
 "13": {
  "name": "Scrunchems 3 Pack Mini Sugar Cubes",
  "pence": 549,
  "img": "images/thumb/13-scrunchems-3-pack-mini-sugar-cubes.jpg"
 },
 "14": {
  "name": "Scrunchems Giant Sugar Cube",
  "pence": 749,
  "img": "images/thumb/14-scrunchems-giant-sugar-cube.jpg"
 },
 "15": {
  "name": "5cm Maltose Fuzzy Cube",
  "pence": 249,
  "img": "images/thumb/15-5cm-maltose-fuzzy-cube.jpg"
 },
 "16": {
  "name": "Squishy Highland Cow",
  "pence": 249,
  "img": "images/thumb/16-squishy-highland-cow.jpg"
 },
 "17": {
  "name": "7cm Frosted Maltose Gumdrop",
  "pence": 249,
  "img": "images/thumb/17-7cm-frosted-maltose-gumdrop.jpg"
 },
 "18": {
  "name": "Sugar Squishy Goose",
  "pence": 299,
  "img": "images/thumb/18-sugar-squishy-goose.jpg"
 },
 "19": {
  "name": "Jumbo Sugar Squishy Ice Cube",
  "pence": 499,
  "img": "images/thumb/19-jumbo-sugar-squishy-ice-cube.jpg"
 },
 "20": {
  "name": "Scrunchems 3 Pack Sugar Squishy Kittens",
  "pence": 549,
  "img": "images/thumb/20-scrunchems-3-pack-sugar-squishy-kittens.jpg"
 },
 "21": {
  "name": "Rainbow Caticorn Maltose Dumpling",
  "pence": 399,
  "img": "images/thumb/21-rainbow-caticorn-maltose-dumpling.jpg"
 },
 "22": {
  "name": "Scrunchems Maltose Ice Lollies",
  "pence": 499,
  "img": "images/thumb/22-scrunchems-maltose-ice-lollies.jpg"
 },
 "23": {
  "name": "Assorted Click Cube",
  "pence": 299,
  "img": "images/thumb/23-assorted-click-cube.jpg"
 },
 "24": {
  "name": "Pack of 3 Squeeze Bauble Christmas Cubes",
  "pence": 499,
  "img": "images/thumb/24-pack-of-3-squeeze-bauble-christmas-cubes.jpg"
 },
 "25": {
  "name": "6cm Sugar Squishy Ice Cubes",
  "pence": 249,
  "img": "images/thumb/25-6cm-sugar-squishy-ice-cubes.jpg"
 },
 "26": {
  "name": "Cutiekins Large Squishy Axolotl",
  "pence": 599,
  "img": "images/thumb/26-cutiekins-large-squishy-axolotl.jpg"
 },
 "27": {
  "name": "10cm Maltose Sugar Baby",
  "pence": 299,
  "img": "images/thumb/27-10cm-maltose-sugar-baby.jpg"
 },
 "28": {
  "name": "Squish Squeeze Mega Cube",
  "pence": 799,
  "img": "images/thumb/28-squish-squeeze-mega-cube.jpg"
 },
 "30": {
  "name": "Sugar Squishy Mystery Box",
  "pence": 199,
  "img": "images/thumb/30-sugar-squishy-mystery-box.jpg"
 },
 "29": {
  "name": "UK Standard Delivery",
  "pence": 499,
  "img": "images/thumb/29-uk-standard-delivery.jpg"
 }
};
const DELIVERY_ID = '29';

exports.handler = async (event) => {
  const headers = { 'Content-Type': 'application/json' };
  if (event.httpMethod !== 'POST') return { statusCode: 405, headers, body: JSON.stringify({ error: 'POST only' }) };
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return { statusCode: 500, headers, body: JSON.stringify({ error: 'Stripe key missing' }) };

  let data;
  try { data = JSON.parse(event.body || '{}'); } catch (e) { return { statusCode: 400, headers, body: JSON.stringify({ error: 'Bad request' }) }; }

  const orderNo = /^SA-[A-Z0-9]{6}$/.test(data.orderNo || '') ? data.orderNo : 'SA-' + Math.random().toString(36).slice(2, 8).toUpperCase();
  const qty = {};
  for (const it of Array.isArray(data.items) ? data.items : []) {
    const id = String(it.id), q = Math.floor(Number(it.q));
    if (CATALOG[id] && id !== DELIVERY_ID && q >= 1 && q <= 20) qty[id] = (qty[id] || 0) + q;
  }
  if (!Object.keys(qty).length) return { statusCode: 400, headers, body: JSON.stringify({ error: 'Basket is empty' }) };
  qty[DELIVERY_ID] = 1; // delivery is always included

  const site = process.env.URL || ('https://' + (event.headers['x-forwarded-host'] || event.headers.host));
  const p = new URLSearchParams();
  p.append('mode', 'payment');
  p.append('success_url', site + '/success.html?order=' + orderNo);
  p.append('cancel_url', site + '/#shop');
  p.append('client_reference_id', orderNo);
  p.append('shipping_address_collection[allowed_countries][0]', 'GB');
  p.append('phone_number_collection[enabled]', 'true');
  p.append('metadata[order_number]', orderNo);
  const summary = [];
  Object.keys(qty).forEach((id, i) => {
    const c = CATALOG[id];
    p.append('line_items[' + i + '][quantity]', String(qty[id]));
    p.append('line_items[' + i + '][price_data][currency]', 'gbp');
    p.append('line_items[' + i + '][price_data][unit_amount]', String(c.pence));
    p.append('line_items[' + i + '][price_data][product_data][name]', c.name);
    p.append('line_items[' + i + '][price_data][product_data][images][0]', site + '/' + c.img);
    summary.push(qty[id] + ' x ' + c.name);
  });
  p.append('payment_intent_data[description]', 'Squishy Arcade order ' + orderNo);
  p.append('payment_intent_data[metadata][order_number]', orderNo);
  p.append('payment_intent_data[metadata][items]', summary.join(', ').slice(0, 500));

  const res = await fetch('https://api.stripe.com/v1/checkout/sessions', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/x-www-form-urlencoded' },
    body: p.toString(),
  });
  const out = await res.json();
  if (!res.ok) return { statusCode: 502, headers, body: JSON.stringify({ error: 'Stripe error' }) };
  return { statusCode: 200, headers, body: JSON.stringify({ url: out.url }) };
};
