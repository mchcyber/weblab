import { twMerge } from "tailwind-merge";
import { TextButton } from "../components/TextButton";
import { Card } from "../components/Card";
import { useEffect, useState } from "react";

const cardData = [
    {
        image: '/assets/images/pill.png' , 
        title: 'Website Creation' , 
        description: ' Each website we create is carefully designed to deliver a truly unique online experience that reflects your brand’s identity' ,  
        color: 'fuchsia',
    } , 
       {
          image: '/assets/images/cuboid.png' , 
        title: 'Mobile App Development ' , 
        description: 'We create sleek, high-performing Android and iOS apps that elevate your business and keep you ahead with the latest technology' ,  
        color: 'lime',
       } , 
        {
        image: '/assets/images/cone.png' , 
        title: 'Graphic Design' , 
        description: 'Our expert designers craft modern, sophisticated visuals that strengthen your brand and leave a lasting impact' ,  
        color: 'cyan', 
        } , 
          {
         image: '/assets/images/iconsharedron.png' , 
        title: 'Online Advertising' , 
        description: 'Grow your brand and increase sales with expert management of high-performing online campaigns' ,  
        color: 'violet', 
          } , 
]


export const FeaturesCardsSection = () => {
    const [selectedCardIndex , setSelectedCardIndex] = useState(0);
    const [isHovered, setIsHovered] = useState(false) 
    useEffect(() => {
        if (isHovered) return;
    const timeout =   setTimeout(() => {
            setSelectedCardIndex(curr => curr === cardData.length -1 ? 0 :curr + 1 )
        }, 3000); 
        return () => {
            clearTimeout(timeout); 
        }
    }, [selectedCardIndex , isHovered])
    return <section className="py-24 overflow-x-clip md:-mt-28">
            <div className="container">
            <h2 className="font-heading font-black text-4xl md:text-5xl lg:text-6xl text-center ">
               Explore Our Expertise 
               in<br></br> Digital Space
            </h2>
        <div className="mt-36 lg:mt-48 flex justify-start lg:justify-center">
        <div className="flex flex-none gap-8">
                    {cardData.map(({image, title, description , color})=> (
                    <div
                    className="inline-flex transition-all duration-500"
                    onMouseEnter={() => setIsHovered(true)} 
                    onMouseLeave={() => setIsHovered(false)}
                    style={{
                        transform: `translateX(calc((-100% - 2rem) * ${selectedCardIndex} ))`
                    }}
                    >
                    <Card  key={title}   color={color} className="max-w-xs md:max-w-md">
                        

                   <h3 className="font-heading font-black text-3xl mt-12">{title}</h3>
                    <p className="text-lg text-zinc-400 mt-4">
                    {description}
                    </p>

                    </Card>
                    </div>
                    ))}
                </div>
   
                </div>
                <div className="flex justify-center mt-10">
                    <div className="bg-zinc-950 inline-flex gap-4 p-2.5 rounded-full">
                        {cardData.map(({title} , cardIndex) => (
                            <div key={title} className={twMerge(
                                "size-2.5 bg-zinc-500 rounded-full cursor-pointer",
                                cardIndex === selectedCardIndex && "bg-zinc-300"
                            )}
                            onClick={() =>setSelectedCardIndex(cardIndex)}></div>
                        ))}
                    </div>
                </div>
            </div>
         </section>    
}; 
