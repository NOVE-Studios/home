document.addEventListener('DOMContentLoaded', () => {
  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();

  const projects = [
    { no: '٠١', name: 'عيادة د. إيناس العواني', type: 'عيادة عناية بالبشرة', description: 'هوية رقمية هادئة وموثوقة لعيادة متخصصة في العناية بالبشرة في إربد.', url: 'https://novestudios-hq.github.io/enas-alawani-clinic/' },
    { no: '٠٢', name: 'قولدن سوان سبا', type: 'سبا وعناية بالجمال', description: 'تجربة فاخرة بنبرة دافئة تعكس الخصوصية والراحة والاهتمام بالتفاصيل.', url: 'https://novestudios-hq.github.io/Golden-Swan-Spa/' },
    { no: '٠٣', name: 'مركز فينيرا للتجميل والسبا', type: 'تجميل وسبا · شرم الشيخ', description: 'واجهة أنيقة لمركز تجميل تستقبل الزائرة بمسار واضح نحو الخدمات والحجز.', url: 'https://novestudios-hq.github.io/Venera-Beauty-Center-SPA/' },
    { no: '٠٤', name: 'توليب بيوتي سنتر وسبا', type: 'صالون وسبا', description: 'تصميم عربي ناعم يوازن بين الأنوثة المعاصرة وسهولة الوصول إلى الخدمات.', url: 'https://novestudios-hq.github.io/Tulip-spa/' },
    { no: '٠٥', name: 'حمامات أيا صوفيا', type: 'تجربة حمّام فاخر', description: 'حضور بصري أصيل يقدّم التجربة كطقس متكامل بمعايير ضيافة راقية.', url: 'https://novestudios-hq.github.io/aya-sofia-hammam/' },
    { no: '٠٦', name: 'صالون دونا', type: 'صالون · العليا، الرياض', description: 'هوية رقمية مباشرة وأنيقة تساعد العميلة على اكتشاف الخدمات والتواصل بسرعة.', url: 'https://novestudios-hq.github.io/Donna-salon-/' },
    { no: '٠٧', name: 'True Care Spa', type: 'عناية واسترخاء', description: 'لغة بصرية مطمئنة لعلامة تضع العناية الشخصية في مركز التجربة.', url: 'https://novestudios-hq.github.io/True-care-spa/' },
    { no: '٠٨', name: 'الشيخ للحمّام التركي', type: 'حمّام تركي وعافية', description: 'تقديم رسمي لتجربة عافية ذات طابع شرقي وعمق ثقافي واضح.', url: 'https://novestudios-hq.github.io/Elsheikh-Turkish-Bath/' }
  ];

  const grid = document.querySelector('[data-projects]');
  if (grid) {
    grid.innerHTML = projects.map(project => `
      <article class="portfolio-card">
        <div class="number">${project.no}</div>
        <h3>${project.name}</h3>
        <div class="kicker">${project.type}</div>
        <p>${project.description}</p>
        <a href="${project.url}" target="_blank" rel="noopener">شاهد الموقع المباشر ←</a>
      </article>
    `).join('');
  }
});
