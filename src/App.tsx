function App() {
  return (
    <div dir="rtl" className="min-h-screen bg-[#F8F4EC] text-[#111111]">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-[#e7dcc9] bg-[#F8F4EC]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div>
            <div>
              <h2 className="text-2xl font-bold text-[#C8A45D]">
                Viora Beauty
              </h2>

              <p className="text-xs tracking-[0.2em] text-gray-500">
                by Fadwa Digital
              </p>
            </div>
          </div>

          <div className="hidden gap-8 md:flex">
            <a href="#" className="hover:text-[#C8A45D]">
              الرئيسية
            </a>

            <a href="#" className="hover:text-[#C8A45D]">
              الخدمات
            </a>

            <a href="#" className="hover:text-[#C8A45D]">
              من نحن
            </a>

            <a href="#" className="hover:text-[#C8A45D]">
              التواصل
            </a>
          </div>

          <button className="rounded-full bg-[#C8A45D] px-6 py-3 text-white transition hover:opacity-90">
            احجزي الآن
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-l from-black/5 to-transparent"></div>

        <div className="mx-auto max-w-7xl px-6 py-28 text-center">
          <p className="tracking-[0.4em] text-[#C8A45D]">VIORA BEAUTY</p>

          <h1 className="mt-8 text-5xl font-bold leading-tight md:text-7xl">
            الجمال يبدأ من
            <span className="block text-[#C8A45D]">العناية الراقية</span>
          </h1>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-gray-600">
            صالون نسائي فاخر يقدم خدمات الشعر والبشرة والأظافر والمكياج بأعلى
            معايير الجودة والاحترافية داخل بيئة مريحة وأنيقة.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <button className="rounded-full bg-[#C8A45D] px-8 py-4 text-white">
              احجزي موعدك
            </button>

            <button className="rounded-full border border-[#C8A45D] px-8 py-4 text-[#C8A45D]">
              استعرضي الخدمات
            </button>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="tracking-[0.3em] text-[#C8A45D]">خدماتنا</p>

            <h2 className="mt-4 text-4xl font-bold">تجربة متكاملة للجمال</h2>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              "العناية بالشعر",
              "العناية بالبشرة",
              "المكياج والتساريح",
              "الأظافر واليدين",
            ].map((item) => (
              <div
                key={item}
                className="rounded-3xl bg-white p-8 shadow-lg transition hover:-translate-y-2"
              >
                <div className="mb-6 text-5xl text-[#C8A45D]">✦</div>

                <h3 className="text-xl font-bold">{item}</h3>

                <p className="mt-4 text-gray-600">
                  خدمات احترافية مصممة لتمنحك أفضل النتائج.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <p className="tracking-[0.3em] text-[#C8A45D]">من نحن</p>

          <h2 className="mt-4 text-4xl font-bold">
            حيث تلتقي الأناقة بالعناية
          </h2>

          <p className="mt-8 text-lg leading-9 text-gray-600">
            في Viora Beauty نؤمن أن الجمال الحقيقي يبدأ من العناية والاهتمام
            بالتفاصيل. لذلك نقدم تجربة متكاملة تجمع بين الجودة والراحة
            والاحترافية.
          </p>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl bg-[#F8F4EC] p-8">
              <h3 className="text-xl font-bold">فريق محترف</h3>

              <p className="mt-3 text-gray-600">
                خبرات متخصصة في جميع مجالات الجمال.
              </p>
            </div>

            <div className="rounded-3xl bg-[#F8F4EC] p-8">
              <h3 className="text-xl font-bold">منتجات فاخرة</h3>

              <p className="mt-3 text-gray-600">
                نستخدم أفضل المنتجات العالمية.
              </p>
            </div>

            <div className="rounded-3xl bg-[#F8F4EC] p-8">
              <h3 className="text-xl font-bold">راحة وخصوصية</h3>

              <p className="mt-3 text-gray-600">
                بيئة مصممة لتمنحك تجربة استثنائية.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="tracking-[0.3em] text-[#C8A45D]">آراء العميلات</p>

            <h2 className="mt-4 text-4xl font-bold">ثقتكم مصدر فخرنا</h2>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              "تجربة رائعة والخدمة ممتازة.",
              "النتيجة أجمل من المتوقع.",
              "مكان راقٍ وطاقم محترف للغاية.",
            ].map((review) => (
              <div key={review} className="rounded-3xl bg-white p-8 shadow-lg">
                <div className="text-[#C8A45D]">★★★★★</div>

                <p className="mt-4 text-gray-600">{review}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Notice */}
      <section className="bg-[#111111] py-24 text-center text-white">
        <p className="tracking-[0.3em] text-[#C8A45D]">PORTFOLIO PROJECT</p>

        <h2 className="mt-4 text-4xl font-bold">مشروع صالون نسائي فاخر</h2>

        <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-300">
          نموذج لموقع صالون نسائي فاخر تم تصميمه وتطويره كجزء من معرض الأعمال،
          مع التركيز على تجربة المستخدم والتصميم العصري والاستجابة الكاملة لجميع
          الأجهزة.
        </p>

        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <span className="rounded-full border border-[#C8A45D] px-6 py-3 text-[#C8A45D]">
            React
          </span>

          <span className="rounded-full border border-[#C8A45D] px-6 py-3 text-[#C8A45D]">
            Vite
          </span>

          <span className="rounded-full border border-[#C8A45D] px-6 py-3 text-[#C8A45D]">
            Tailwind CSS
          </span>

          <span className="rounded-full border border-[#C8A45D] px-6 py-3 text-[#C8A45D]">
            Responsive Design
          </span>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-8 text-center text-gray-500">
        © 2026 Viora Beauty. All Rights Reserved.
      </footer>
    </div>
  );
}

export default App;
