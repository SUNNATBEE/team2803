import React, { useState } from 'react';

const ContactHero = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const slides = [
    {
      id: 1,
    
      url: "/rasm.png", 
      alt: "Шоу рум TRUE в Ташкенте"
    },
    {
      id: 2,
      url: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1200&auto=format&fit=crop",
      alt: "Спортивный зал"
    },
    {
      id: 3,
      url: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1200&auto=format&fit=crop",
      alt: "Тренажеры TRUE"
    }
  ];

  const prevSlide = () => {
    setCurrentIndex(currentIndex === 0 ? slides.length - 1 : currentIndex - 1);
  };

  const nextSlide = () => {
    setCurrentIndex(currentIndex === slides.length - 1 ? 0 : currentIndex + 1);
  };

  return (
    <section className="w-full bg-white font-sans antialiased select-none">
      
      <div className="w-full bg-[#00aeef] text-white text-center py-8 px-4 uppercase tracking-wide">
        <h5 className="text-[#d9f2fd] text-xs font-bold tracking-widest mb-2">КОНТАКТЫ</h5>
        <h2 className="text-2xl md:text-3xl font-black tracking-wider mb-2">ШОУ РУМ TRUE В ТАШКЕНТЕ</h2>
        <p className="text-xs md:text-sm font-bold tracking-widest text-white/90">
          ПОСЕТИТЕ НАШ ВЫСТАВОЧНЫЙ ЗАЛ В ТАШКЕНТ СИТИ, BOULEVARD
        </p>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 py-10 flex flex-col items-center">
        <div className="relative w-full flex items-center justify-center overflow-hidden">
          
          <div className="hidden lg:block absolute left-0 w-[15%] h-[75%] opacity-15 scale-95 origin-left blur-[1px]">
            <img src={slides[currentIndex === 0 ? slides.length - 1 : currentIndex - 1].url} alt="prev-blur" className="w-full h-full object-cover rounded-sm" />
          </div>

      
          <div className="w-full lg:w-[70%] aspect-[4/3] md:aspect-[16/11] max-h-[550px] shadow-sm overflow-hidden z-10">
            <img src={slides[currentIndex].url} alt={slides[currentIndex].alt} className="w-full h-full object-cover transition-all duration-500 ease-in-out" />
          </div>

       
          <div className="hidden lg:block absolute right-0 w-[15%] h-[75%] opacity-15 scale-95 origin-right blur-[1px]">
            <img src={slides[currentIndex === slides.length - 1 ? 0 : currentIndex + 1].url} alt="next-blur" className="w-full h-full object-cover rounded-sm" />
          </div>

          <button onClick={prevSlide} className="absolute left-2 lg:left-[12%] z-20 bg-[#00aeef] text-white p-2.5 rounded-full shadow-md flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" /></svg>
          </button>
          <button onClick={nextSlide} className="absolute right-2 lg:right-[12%] z-20 bg-[#00aeef] text-white p-2.5 rounded-full shadow-md flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
          </button>
        </div>

        
        <div className="flex items-center justify-center gap-2.5 mt-6">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3.5 h-3.5 rounded-full transition-all duration-300 ${currentIndex === index ? 'bg-[#ffe600] scale-110' : 'bg-gray-300'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactHero;