import {ImageResponse} from "next/og";
export const size={width:1200,height:630};
export const alt="TechNovaDaily";
export const contentType="image/png";
export default function Social(){
  return new ImageResponse(<div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",width:"100%",height:"100%",background:"#0c1934",color:"white"}}>
    <div style={{display:"flex",padding:32,borderRadius:28,background:"#2563eb",fontSize:76,fontWeight:700}}>TN</div>
    <div style={{display:"flex",fontSize:100,fontWeight:700}}>TechNova<span style={{color:"#60a5fa"}}>Daily</span></div>
    <div style={{fontSize:38}}>Explore Technology. Discover Tomorrow.</div>
  </div>,size);
}
