// Google Places API (New). No credentials or review data are persisted in Git.
const PLACE_ID='ChIJOcyWj55apgARzKZQDFzBDvE';
export default async function handler(req,res){
 res.setHeader('Cache-Control','private, no-store, max-age=0');
 res.setHeader('X-Content-Type-Options','nosniff');
 if(req.method!=='GET'){res.setHeader('Allow','GET');return res.status(405).json({error:'method_not_allowed'});}
 const key=process.env.ROMANO_GOOGLE_PLACES_API_KEY;
 if(process.env.ROMANO_GOOGLE_REVIEWS_ENABLED!=='true'||!key)return res.status(503).json({error:'reviews_not_configured'});
 try{
  const response=await fetch('https://places.googleapis.com/v1/places/'+PLACE_ID+'?languageCode=pt-BR',{headers:{'X-Goog-Api-Key':key,'X-Goog-FieldMask':'id,displayName,formattedAddress,rating,userRatingCount,reviews,googleMapsUri,attributions'},signal:AbortSignal.timeout(7000),cache:'no-store'});
  if(!response.ok)return res.status(502).json({error:'google_unavailable'});
  const p=await response.json();
  if(p.id!==PLACE_ID||!/romano/i.test(p.displayName?.text||'')||!/sete lagoas/i.test(p.formattedAddress||''))return res.status(502).json({error:'place_not_verified'});
  return res.status(200).json({rating:p.rating,userRatingCount:p.userRatingCount,reviews:Array.isArray(p.reviews)?p.reviews.slice(0,5):[],googleMapsUri:p.googleMapsUri,attributions:p.attributions||[]});
 }catch{return res.status(502).json({error:'google_unavailable'});}
}
