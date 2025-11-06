import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';

import img1 from '/img1.jpg';
import img2 from '/img2.jpg';
import img3 from '/img3.jpg';
import img4 from '/img4.jpg';
import img5 from '/img5.jpg';
import img6 from '/img6.jpg';
import img7 from '/img7.jpg';
import img8 from '/img8.jpg';
import img9 from '/img9.jpg';
import img10 from '/img10.jpg';
import img11 from '/img11.jpg';
import img12 from '/img12.jpg';
import img13 from '/img13.jpg';
import img14 from '/img14.jpg';
import img15 from '/img15.jpg';
import img16 from '/img16.jpg';
import img17 from '/img17.jpg';
import img18 from '/img18.jpg';
import img19 from '/img19.jpg';
import img20 from '/img20.jpg';
export default function Scroll1() {


  useGSAP(() => {
    document.querySelectorAll('.elem').forEach((elem) => {
      let image = elem.querySelector('img');
      let tl =gsap.timeline()
      let xTransform = gsap.utils.random(-100,100);
      tl
      .set(image, {
        transformOrigin:`${xTransform < 0 ? '-100':'100'}`,
      },"start")
      
      .to(image, {
          scale: 0,
          ease: 'none',
          scrollTrigger:{
            trigger:image,
            start:'top top',
            end:'bottom top',
            scrub: true
          }
      },"start")
    })
  });

  return (
    <>
      <div className="w-full   bg-black pb-40">
        <div className="grid grid-cols-8 grid-rows-20 gap-2 overflow-hidden">
        <div className="elem col-span-1 row-span-1" style={{ '--r': 1, '--c': 3 }}>
            <img src={img1} alt="img1" className="" />
          </div>
          <div style={{ '--r': 1, '--c': 5 }} className="elem col-span-1 row-span-1">
            <img src={img2} alt="img2" className="" />
          </div>
          <div style={{ '--r': 2, '--c': 2 }} className="elem col-span-1 row-span-1">
            <img src={img3} alt="img3" className="" />
          </div>
          <div style={{ '--r': 2, '--c': 8 }} className="elem col-span-1 row-span-1">
            <img src={img4} alt="img4" className="" />
          </div>
          <div style={{ '--r': 3, '--c': 4 }} className="elem col-span-1 row-span-1">
            <img src={img5} alt="img5" className="" />
          </div>
          <div style={{ '--r': 3, '--c': 7 }} className="elem col-span-1 row-span-1">
            <img src={img6} alt="img6" className="" />
          </div>
          <div style={{ '--r': 4, '--c': 1 }} className="elem col-span-1 row-span-1">
            <img src={img7} alt="img7" className="" />
          </div>
          <div style={{ '--r': 4, '--c': 6 }} className="elem col-span-1 row-span-1">
            <img src={img8} alt="img8" className="" />
          </div>
          <div style={{ '--r': 5, '--c': 3 }} className="elem col-span-1 row-span-1">
            <img src={img9} alt="img9" className="" />
          </div>
          <div style={{ '--r': 5, '--c': 8 }} className="elem col-span-1 row-span-1">
            <img src={img10} alt="img10" className="" />
          </div>
          <div style={{ '--r': 6, '--c': 2 }} className="elem col-span-1 row-span-1">
            <img src={img11} alt="img11" className="" />
          </div>
          <div style={{ '--r': 6, '--c': 5 }} className="elem col-span-1 row-span-1">
            <img src={img12} alt="img12" className="" />
          </div>
          <div style={{ '--r': 7, '--c': 4 }} className="elem col-span-1 row-span-1">
            <img src={img13} alt="img13" className="" />
          </div>
          <div style={{ '--r': 7, '--c': 8 }} className="elem col-span-1 row-span-1">
            <img src={img14} alt="img14" className="" />
          </div>
          <div style={{ '--r': 8, '--c': 1 }} className="elem col-span-1 row-span-1">
            <img src={img15} alt="img15" className="" />
          </div>
          <div style={{ '--r': 8, '--c': 6 }} className="elem col-span-1 row-span-1">
            <img src={img16} alt="img16" className="" />
          </div>
          <div style={{ '--r': 9, '--c': 3 }} className="elem col-span-1 row-span-1">
            <img src={img17} alt="img17" className="" />
          </div>
          <div style={{ '--r': 9, '--c': 7 }} className="elem col-span-1 row-span-1">
            <img src={img18} alt="img18" className="" />
          </div>
          <div style={{ '--r': 10, '--c': 4 }} className="elem col-span-1 row-span-1">
            <img src={img19} alt="img19" className="" />
          </div>
          <div style={{ '--r': 10, '--c': 8 }} className="elem col-span-1 row-span-1">
            <img src={img20} alt="img20" className="" />
          </div>
         
      </div>
      <div className="top-0 left-0 w-full h-screen  flex items-center justify-center fixed">
      <div className=" text-3xl md:text-5xl text-white font-bold ">Image Scroller Animation 1 </div>
        </div>
        
      </div>
    </>
  );
}