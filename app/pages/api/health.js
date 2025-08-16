import clientPromise from "../../lib/mongodb";

export default async function handler(req,res){
  try{
    const c = await clientPromise;
    await c.db().admin().ping();
    res.status(200).json({status:"ok", db:"connected"});
  }catch(e){
    res.status(500).json({status:"error", error:e.message});
  }
}
