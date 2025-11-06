import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Scroll3() {
   

    return (
        <div className="w-full min-h-screen relative bg-black">
          <section></section>
        </div>
    );
}