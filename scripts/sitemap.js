export const paths=['/','/construction','/interior','/about-us','/services','/projects','/blogs','/faq','/contact-us','/testimonials','/privacy-policy'];
export const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'');
export function siteOrigin(value){const u=new URL(value);if(!['https:','http:'].includes(u.protocol)||u.username||u.password||u.pathname!=='/'||u.search||u.hash)throw Error('SITE_URL must be an HTTP(S) origin');return u.origin;}
const xml=s=>s.replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[x]));
export function sitemap(origin,content){const urls=[...paths,...content.services.map(s=>'/services/'+encodeURIComponent(s[0])),...content.projects.map(p=>'/projects/'+encodeURIComponent(slug(p.name)))];return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+[...new Set(urls)].map(p=>'<url><loc>'+xml(origin+p)+'</loc></url>').join('')+'</urlset>';}
