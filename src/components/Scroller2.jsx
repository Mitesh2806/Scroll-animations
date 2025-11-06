import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register plugin
gsap.registerPlugin(ScrollTrigger);

export default function Scroll2() {
    useGSAP(() => {
        const teamSection = document.querySelector(".team");
        const teamMembers = gsap.utils.toArray(".member");
        const teamMemberCards = gsap.utils.toArray(".card");
        let cardPlaceholderEntrance = null;
        let cardSlideInAnimation = null;

        
        if (window.innerWidth >= 1000) {
            teamMembers.forEach((member) => {
                gsap.set(member, { y: "125%" });
                const teamMemberInitial = member.querySelector(".initial h1");
                gsap.set(teamMemberInitial, { scale: 0 });
            });
            
            teamMemberCards.forEach((card, index) => {
                const cardInitialX = 300 - index * 100;
                gsap.set(card, { 
                    x: `${cardInitialX}%`, 
                    rotation: 20,
                    scale: 0.85 
                });
                gsap.set(card.querySelector(".img img"), { scale: 1 });
            });
        }

        function initTeamAnimations() {
            if (window.innerWidth < 1000) {
                if (cardPlaceholderEntrance) cardPlaceholderEntrance.kill();
                if (cardSlideInAnimation) cardSlideInAnimation.kill();
                teamMembers.forEach((member) => {
                    gsap.set(member, { clearProps: "all" });
                    const teamMemberInitial = member.querySelector(".initial h1");
                    gsap.set(teamMemberInitial, { clearProps: "all" });
                });
                teamMemberCards.forEach((card) => {
                    gsap.set(card, { clearProps: "all" });
                });
                return;
            }

            if (cardPlaceholderEntrance) cardPlaceholderEntrance.kill();
            if (cardSlideInAnimation) cardSlideInAnimation.kill();

            cardPlaceholderEntrance = ScrollTrigger.create({
                trigger: teamSection,
                start: "top bottom",
                end: "top top",
                scrub: true,
                onUpdate: (self) => {
                    const progress = self.progress;
                    teamMembers.forEach((member, index) => {
                        const entranceDelay = 0.15;
                        const entranceDuration = 0.7;
                        const entranceStart = index * entranceDelay;
                        const entranceEnd = entranceStart + entranceDuration;
                        
                        if (progress >= entranceStart && progress <= entranceEnd) {
                            const memberEntranceProgress = (progress - entranceStart) / entranceDuration;
                            const entranceY = 125 - memberEntranceProgress * 125;
                            gsap.set(member, { y: `${entranceY}%` });
                            
                            const teamMemberInitial = member.querySelector(".initial h1");
                            const initialLetterScaleDelay = 0.4;
                            const initialLetterScaleProgress = Math.max(
                                0,
                                (memberEntranceProgress - initialLetterScaleDelay) / (1 - initialLetterScaleDelay)
                            );
                            gsap.set(teamMemberInitial, { scale: initialLetterScaleProgress });
                        } else if (progress > entranceEnd) {
                            gsap.set(member, { y: "0%" });
                            const teamMemberInitial = member.querySelector(".initial h1");
                            gsap.set(teamMemberInitial, { scale: 1 });
                        }
                    });
                }
            });

            cardSlideInAnimation = ScrollTrigger.create({
                trigger: teamSection,
                start: "top top",
                end: `${window.innerHeight * 5}`, // Increased from 3 to 5 for slower animation
                pin: true,
                scrub: 2, // Increased from 1 to 2 for smoother, slower scrubbing
                onUpdate: (self) => {
                    const progress = self.progress;
                    teamMemberCards.forEach((card, index) => {
                        const slideInStagger = 0.1; // Increased from 0.075 for more spacing
                        const xRotationDuration = 0.5; // Increased from 0.4 for slower transition
                        const xRotationStart = index * slideInStagger;
                        const xRotationEnd = xRotationStart + xRotationDuration;
                        
                        if (progress >= xRotationStart && progress <= xRotationEnd) {
                            const cardProgress = (progress - xRotationStart) / xRotationDuration;
                            const cardInitialX = 300 - index * 100;
                            const cardTargetX = 0; // Changed from -50 to 0 for centered position
                            const cardSlideInX = cardInitialX + (cardTargetX - cardInitialX) * cardProgress;
                            const cardSlideInRotation = 20 - cardProgress * 20;
                            gsap.set(card, { x: `${cardSlideInX}%`, rotation: cardSlideInRotation });
                            gsap.set(card.querySelector(".img img"), { scale: 1 - cardProgress * 0.2 }); // Reduced scale effect
                        } else if (progress > xRotationEnd) {
                            gsap.set(card, { x: '0%', rotation: 0 }); // Changed from -50% to 0%
                        }

                        const cardScaleStagger = 0.15; // Increased from 0.12 for slower stagger
                        const cardScaleStart = 0.5 + index * cardScaleStagger; // Changed from 0.4 to 0.5
                        const cardScaleEnd = 1;
                        
                        if (progress >= cardScaleStart && progress <= cardScaleEnd) {
                            const scaleProgress = (progress - cardScaleStart) / (cardScaleEnd - cardScaleStart);
                            const scaleValue = 0.85 + scaleProgress * 0.15; // Changed from 0.75 to 0.85 for less dramatic scale
                            gsap.set(card, { scale: scaleValue });
                        } else if (progress > cardScaleEnd) {
                            gsap.set(card, { scale: 1 });
                        }
                    });
                }
            });
        }

        initTeamAnimations();
    }, []);

    const MemberCard = ({ image, name, position, initial }) => {
        return (
            <div className="member flex relative w-full max-w-sm lg:max-w-sm aspect-[3/4] border-2 border-dashed lg:border-white/30 border-transparent z-0 rounded-lg will-change-transform">
                <div className="initial absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 will-change-transform hidden lg:block">
                    <h1 className="text-white text-[10rem] font-bold">{initial}</h1>
                </div>
                <div className="card static lg:absolute top-1/2 left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 will-change-transform w-full lg:w-[calc(100%+4px)] h-full lg:h-[calc(100%+4px)] p-8 flex flex-col gap-4 rounded-lg bg-white">
                    <div className="img aspect-square rounded-lg overflow-hidden">
                        <img src={image} alt={`${name} - ${position}`} className="w-full h-full object-cover" />
                    </div>
                    <div className="info flex flex-col items-center text-center gap-2">
                        <p className="text-gray-600 text-sm uppercase tracking-wide">{position}</p>
                        <h1 className="text-2xl font-bold">{name}</h1>
                    </div>
                </div>
            </div>
        );
    };

    const teamMembers = [
        {
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
            name: "Catherine",
            position: "Designer",
            initial: "C"
        },
        {
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
            name: "Samuel",
            position: "Developer",
            initial: "S"
        },
        {
            image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
            name: "Taylor",
            position: "Manager",
            initial: "T"
        }
    ];

    return (
        <>
            <div className="w-full min-h-screen bg-black relative overflow-hidden py-12 lg:py-0">
                <div className="team flex flex-col lg:flex-row gap-4 lg:gap-4 min-h-screen lg:h-screen items-center justify-center px-8">
                    {teamMembers.map((member, index) => (
                        <MemberCard
                            key={index}
                            image={member.image}
                            name={member.name}
                            position={member.position}
                            initial={member.initial}
                        />
                    ))}
                </div>
            </div>
        </>
    );
}