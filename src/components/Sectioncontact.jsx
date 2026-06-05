import React from 'react';

const Sectioncontact = () => {
  return (
    <section className="w-full bg-white font-sans antialiased select-none">
    
      <div className="w-full flex flex-col md:flex-row min-h-[450px] border-t border-gray-100">
        
        
        <div className="w-full md:w-1/2 h-[350px] md:h-auto relative bg-gray-100">
          
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2996.888867909881!2d69.24032987587461!3d41.311281171309616!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae8b0af6409f5f%3A0x28d8ad445d313700!2zRnVycWF0IGtvJ2NoYXNpLCDQotC-c2hrZW50LCBUb3Noa2VudCwgT8q7emJla2lzdG9u!5e0!3m2!1suz!2s!4v1780593831247!5m2!1suz!2s" 
            className="w-full h-full min-h-[350px] md:min-h-[450px] border-0"
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Maps - Furkat ko'chasi, Tashkent"
          ></iframe>

        </div>

        
        <div className="w-full md:w-1/2 bg-[#dcdfe1] flex items-center px-6 py-12 md:px-16 lg:px-24">
          <div className="max-w-md space-y-6 text-[#2c2d2e]">
            <h3 className="text-[#00aeef] text-xl lg:text-2xl font-black tracking-wider uppercase leading-snug">
              Официальный дистрибьютор <br />
              в Узбекистане - PROWELLNESS
            </h3>

            <div className="space-y-1">
              <p className="text-lg font-medium tracking-tight">
                <a href="tel:+998906066666" className="hover:text-[#00aeef] transition-colors">
                  +998 (90)-606-66-66
                </a>
              </p>
              <p className="text-base font-normal">
                <a href="mailto:info@prowellness.uz" className="text-[#00aeef] hover:underline">
                  info@prowellness.uz
                </a>
              </p>
            </div>

            <div className="text-sm lg:text-base leading-relaxed font-medium">
              <span className="block text-gray-500 font-normal">Адрес:</span>
              <p>Ташкент Сити, Бульвар,</p>
              <p>Ул. Фурката 2А</p>
            </div>

            <div className="pt-2 text-sm lg:text-base font-bold tracking-wide uppercase space-y-0.5">
              <p className="text-[#00aeef]">ПН-СБ С 9:00-19:00</p>
              <p className="text-[#00aeef]">ВС НЕ РАБОЧИЙ</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Sectioncontact;