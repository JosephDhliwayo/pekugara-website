// Link previews for shared Pekugara links.
//
// WhatsApp, Facebook, Telegram etc. build the preview card from the page's
// <meta property="og:..."> tags and do not run JavaScript, so a static page
// can only ever show the generic logo. This function serves the same
// share.html page, but with the listing's own photo, title and price written
// into the meta tags first.
//
//   /l/<listing id>  -> rewritten here as /api/share?kind=l&value=<id>
//   /r/<invite code> -> rewritten here as /api/share?kind=r&value=<code>

const SUPABASE_URL = 'https://kowhauefkqbmjgecltsh.supabase.co';
// Public anon key (already shipped in the app). The listings_masked view
// never exposes the address or map pin to anonymous callers.
const ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imtvd2hhdWVma3FibWpnZWNsdHNoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgzNzczNjMsImV4cCI6MjA5Mzk1MzM2M30.huFTICD1AgLBRmiUsdT1DvB7AXilk6z1oGgGkbQ4wyI';

const SITE = 'https://www.pekugara.com';
const FALLBACK_IMAGE = `${SITE}/icon.png`;

const escapeHtml = (v) => String(v ?? '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

// Original photos are often 2 MB+; WhatsApp skips preview images that big.
// Supabase's image renderer serves a ~200 KB, 1200x630 crop instead.
function previewImage(url) {
  if (!url || !url.includes('/storage/v1/object/public/')) return url || FALLBACK_IMAGE;
  return url.replace('/storage/v1/object/public/', '/storage/v1/render/image/public/')
    + '?width=1200&height=630&resize=cover&quality=70';
}

async function getHousingRequest(id) {
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/housing_requests?select=budget_min,budget_max,city,bedrooms,amenities&is_approved=eq.true&id=eq.${id}`,
    { headers: { apikey: ANON_KEY, Authorization: `Bearer ${ANON_KEY}` } },
  );
  if (!res.ok) return null;
  const rows = await res.json();
  return Array.isArray(rows) ? rows[0] || null : null;
}

async function getListing(id) {
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/listings_masked?select=title,price,city,bedrooms,image_urls&is_approved=eq.true&id=eq.${id}`,
    { headers: { apikey: ANON_KEY, Authorization: `Bearer ${ANON_KEY}` } },
  );
  if (!res.ok) return null;
  const rows = await res.json();
  return Array.isArray(rows) ? rows[0] || null : null;
}

function setMeta(html, tags) {
  let out = html;
  for (const [attr, key, value] of tags) {
    const re = new RegExp(`<meta ${attr}="${key}" content="[^"]*"\\s*/?>`);
    const tag = `<meta ${attr}="${key}" content="${escapeHtml(value)}" />`;
    out = re.test(out) ? out.replace(re, tag) : out.replace('</head>', `  ${tag}\n</head>`);
  }
  return out;
}

export default async function handler(req, res) {
  const kind = String(req.query.kind || '');
  const value = String(req.query.value || '');

  // The page template is the static share.html deployed alongside.
  const host = req.headers['x-forwarded-host'] || req.headers.host || 'www.pekugara.com';
  let html;
  try {
    const page = await fetch(`https://${host}/share.html`);
    html = await page.text();
  } catch {
    res.status(302).setHeader('Location', SITE).end();
    return;
  }

  let title = 'Pekugara: find a place to rent in Zimbabwe';
  let description = 'Rooms, houses and flats to rent across Zimbabwe.';
  let image = FALLBACK_IMAGE;
  let url = SITE;

  if (kind === 'l' && /^[0-9a-f-]{36}$/i.test(value)) {
    url = `${SITE}/l/${value}`;
    const listing = await getListing(value).catch(() => null);
    if (listing) {
      title = listing.title || 'Place to rent';
      const beds = listing.bedrooms ? `${listing.bedrooms} bedroom${listing.bedrooms > 1 ? 's' : ''} · ` : '';
      description = `$${listing.price}/month · ${beds}${listing.city || 'Zimbabwe'}. See photos and details on Pekugara.`;
      image = previewImage(listing.image_urls?.[0]);
    } else {
      title = 'This listing is no longer available';
    }
  } else if (kind === 'req' && /^[0-9a-f-]{36}$/i.test(value)) {
    url = `${SITE}/request/${value}`;
    const req = await getHousingRequest(value).catch(() => null);
    if (req) {
      const budgetText = (req.budget_min && req.budget_min > 0)
        ? `$${req.budget_min}–$${req.budget_max}/month`
        : `Up to $${req.budget_max}/month`;
      title = `Housing request · ${req.city || 'Zimbabwe'} · Pekugara`;
      description = `${budgetText} · Looking for a place to rent in ${req.city || 'Zimbabwe'}. Help find them a home on Pekugara.`;
    } else {
      title = 'Housing request · Pekugara';
      description = 'Someone is looking for a place to rent in Zimbabwe. See their request on Pekugara.';
    }
  } else if (kind === 'r' && /^[A-Za-z0-9]{4,12}$/.test(value)) {
    const code = value.toUpperCase();
    url = `${SITE}/r/${code}`;
    title = 'Join me on Pekugara';
    description = `Use invite code ${code} when you sign up. Find a place to rent in Zimbabwe, or list your property.`;
  }

  html = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(title)}</title>`);
  html = setMeta(html, [
    ['name', 'description', description],
    ['property', 'og:title', title],
    ['property', 'og:description', description],
    ['property', 'og:image', image],
    ['property', 'og:image:width', '1200'],
    ['property', 'og:image:height', '630'],
    ['property', 'og:url', url],
    ['property', 'og:type', 'website'],
    ['name', 'twitter:card', 'summary_large_image'],
  ]);

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  // Previews are cached by the chat apps anyway; keep ours short so edits show up.
  res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
  res.status(200).send(html);
}
