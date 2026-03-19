import { motion } from "framer-motion";

export default function Home() {
  return (
    <div style={{ background: "#000", color: "#fff", minHeight: "100vh", textAlign: "center", padding: "50px" }}>
      <motion.h1 initial={{opacity:0,y:40}} animate={{opacity:1,y:0}} transition={{duration:0.8}}>
        METAVERSE RP
      </motion.h1>
      <p>A serious roleplay experience where your story matters.</p>
      <button style={{padding:"10px 20px", marginTop:"20px"}}>Apply Now</button>
    </div>
  );
}