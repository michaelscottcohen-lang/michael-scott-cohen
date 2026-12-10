// Old open tabs may still post here. Never report a signup that Kit did not confirm.
export function POST(){
  return Response.json({message:"Please refresh this page or subscribe directly at michael-scott-cohen.kit.com."},{status:410});
}
