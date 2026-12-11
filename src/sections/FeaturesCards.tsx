import { translator, localizedPath, type Locale } from "../i18n";
import { twMerge } from "tailwind-merge";
import { TextButton } from "../components/TextButton";
import { Card } from "../components/Card";
import { useEffect, useState } from "react";

const cardData = [
    {
        image: '/assets/images/pill.png' , 
        title: 'Business Websites & Ecommerce' , 
        description: 'Introduce your business, generate enquiries, or sell products online with a website built around your customers and goals.' ,  
        color: 'fuchsia',
    } , 
       {
          image: '/assets/images/cuboid.png' , 
        title: 'Custom App Development' , 
        description: 'Turn a customer need or business workflow into an app, from feature planning and interface design to development and testing.' ,  
        color: 'lime',
       } , 
        {
        image: '/assets/images/cone.png' , 
        title: 'Brand Identity' , 
        description: 'Build a recognisable identity with a logo, colours, typography, and brand assets that work together across your business.' ,  
        color: 'cyan', 
        } , 
          {
         image: '/assets/images/iconsharedron.png' , 
        title: 'Digital Advertising' , 
        description: 'Reach potential customers with focused campaigns, ad creative, conversion tracking, and ongoing optimisation.' ,  
        color: 'violet', 
          } , 
]


export const FeaturesCardsSection = ({ lang = "en" }: { lang?: Locale }) => {
  const t = translator(lang);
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
            <h2 className="font-heading font-black text-4xl md:text-5xl lg:text-6xl text-center ">{t("The Right Services for")}<br></br>{t("Your Next Step")}</h2>
        <div className="mt-36 lg:mt-48 flex justify-start lg:justify-center" dir="ltr">
        <div className="flex flex-none gap-8" dir="ltr">
                    {cardData.map(({image, title, description , color})=> (
                    <div
                    key={title}
                    dir={lang === "ar" ? "rtl" : "ltr"}
                    className="inline-flex transition-all duration-500"
                    onMouseEnter={() => setIsHovered(true)} 
                    onMouseLeave={() => setIsHovered(false)}
                    style={{
                        transform: `translateX(calc((-100% - 2rem) * ${selectedCardIndex} ))`
                    }}
                    >
                    <Card  key={t(title)}   color={color} className="max-w-xs md:max-w-md">
                        

                   <h3 className="font-heading font-black text-3xl mt-12">{t(title)}</h3>
                    <p className="text-lg text-zinc-400 mt-4">
                    {t(description)}
                    </p>

                    </Card>
                    </div>
                    ))}
                </div>
   
                </div>
                <div className="flex justify-center mt-10">
                    <div className="bg-zinc-950 inline-flex gap-4 p-2.5 rounded-full">
                        {cardData.map(({title} , cardIndex) => (
                            <div key={t(title)} className={twMerge(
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
