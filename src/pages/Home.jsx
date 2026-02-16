import React from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { PlayCircle, Star, ChevronsRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import Card from '../components/ui/Card';
import TestimonialCard from '../components/ui/TestimonialCard';
import FAQItem from '../components/ui/FAQItem';
import Button from '../components/ui/Button';

const Home = () => {

  const { register, handleSubmit, formState: { errors } } = useForm();
  const onSubmit = data => console.log(data); // Placeholder for form submission

  const testimonials = [
    { name: "Muhammad Fatih", role: "Santri Kelas 1", text: "Aku seneng banget belajar pakai aplikasi ini. Gambarnya lucu dan berwarna-warni, aku jadi cepat hafal huruf hijaiyah dan tanda bacanya.", stars: 5 },
    { name: "Ustazah Halimah", role: "Pengajar Tajwid", text: "Alhamdulillah, aplikasi ini sangat membantu saya di kelas. Anak-anak jadi lebih antusias belajar hukum nun sukun karena ada contoh suaranya yang jelas.", stars: 5 },
    { name: "Aisyah Putri", role: "Santri Kelas 1", text: "Belajarnya seru! Sekarang aku sudah bisa baca panjang pendek dengan benar. Kalau lupa, tinggal buka aplikasinya lagi. Terima kasih TajwidApps!", stars: 5 },
    { name: "Ustaz Abdullah", role: "Pengajar Tajwid", text: "Metode yang digunakan sangat pas untuk anak usia dini. Fitur audionya sangat membantu memperbaiki pelafalan makhraj huruf santri saat belajar mandiri di rumah.", stars: 5 },
  ];

  const faqs = [
      { question: "Apa itu TajwidApps?", answer: "TajwidApps adalah platform edukasi berbasis web yang dirancang untuk membantu pengguna mempelajari hukum bacaan Al-Qur'an (Tajwid), makharijul huruf, dan sifat huruf secara fasih dan tartil." },
      { question: "Materi apa saja yang tersedia di aplikasi ini?", answer: "Aplikasi ini menyediakan kurikulum lengkap yang mencakup 16 bab utama, mulai dari Hukum Nun Sukun, Mim Sukun, Mad, Idgham, Qalqalah, hingga bacaan Gharib dan Waqaf." },
      { question: "Apakah aplikasi ini bisa diakses lewat HP?", answer: "Ya, aplikasi ini dibangun dengan desain responsif yang menyesuaikan otomatis di berbagai ukuran layar, baik desktop, tablet, maupun ponsel." },
      { question: "Apakah tersedia latihan soal?", answer: "Ya, di setiap akhir pembahasan materi terdapat sesi latihan untuk menguji pemahaman Anda terhadap hukum bacaan yang telah dipelajari." },
      { question: "Bagaimana cara menghubungi pengembang?", answer: "Anda dapat mengirimkan pesan melalui formulir kontak yang tersedia di bagian bawah halaman utama atau melalui email yang tertera." }
  ];

  return (
    <>
      {/* Hero Section */}
      <section id="hero" className="py-20 md:py-32 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <span className="inline-block bg-green-100 text-green-700 text-sm font-semibold px-3 py-1 rounded-full mb-4">
                Platform Belajar Tajwid #1
              </span>
              <h1 className="text-4xl md:text-6xl font-bold text-gray-800 leading-tight">
                Baca Al-Qur'an <br /> Lebih <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-teal-500">
                  Fasih & Tartil
                </span>
              </h1>
              <p className="mt-6 text-lg text-gray-600 max-w-xl mx-auto lg:mx-0">
                Tazakka Tajwid membantu Anda memahami hukum bacaan, makharijul huruf, dan sifat huruf dengan metode interaktif yang mudah dipahami.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button variant="primary" className="flex items-center justify-center">
                    <PlayCircle size={20} className="mr-2" />
                    Mulai Belajar
                </Button>
                <Button variant="secondary" className="flex items-center justify-center">
                    Pengenalan Ilmu Tajwid
                </Button>
              </div>
            </div>
            <div className="relative">
              <img src="/assets/img/illustration-1.png" alt="Hero Illustration" className="w-full h-auto" />
            </div>
          </div>
        </div>
      </section>

      {/* Kurikulum Section */}
      <section id="kurikulum" className="py-20">
          <div className="container mx-auto px-4 text-center">
              <h2 className="text-3xl font-bold text-gray-800">Materi Belajar Komprehensif</h2>
              <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">Kami menyusun materi dari dasar hingga mahir agar mudah diikuti oleh siapa saja.</p>
              <div className="grid md:grid-cols-2 gap-8 mt-12 text-left">
                  <Card>
                      <h3 className="font-bold text-xl mb-2">Nun Mati & Tanwin</h3>
                      <p>Pelajari hukum Izhar, Idgham, Iqlab, dan Ikhfa dengan contoh audio yang jelas.</p>
                      <Link to="/materi/hukum-nun-sukun-dan-tanwin" className="text-green-600 font-semibold mt-4 inline-block">Read More <ChevronsRight className="inline-block" size={16} /></Link>
                  </Card>
                   <Card>
                      <h3 className="font-bold text-xl mb-2">Mim Mati</h3>
                      <p>Memahami hukum Ikhfa Syafawi, Idgham Mimi, dan Izhar Syafawi secara mendalam.</p>
                      <Link to="/materi/hukum-mim-sukun" className="text-green-600 font-semibold mt-4 inline-block">Read More <ChevronsRight className="inline-block" size={16} /></Link>
                  </Card>
                   <Card>
                      <h3 className="font-bold text-xl mb-2">Waqaf & Ibtida'</h3>
                      <p>Mengenal tanda-tanda berhenti dalam Al-Qur'an agar nafas terjaga dan arti ayat tetap sempurna.</p>
                      <Link to="/materi/hukum-waqaf-dan-ibtida" className="text-green-600 font-semibold mt-4 inline-block">Read More <ChevronsRight className="inline-block" size={16} /></Link>
                  </Card>
                   <Card>
                      <h3 className="font-bold text-xl mb-2">Hukum Mad</h3>
                      <p>Mengenal panjang pendek bacaan, mulai dari Mad Thabi'i hingga 13 cabang Mad Far'i.</p>
                      <Link to="/materi/hukum-bacaan-panjang-mad" className="text-green-600 font-semibold mt-4 inline-block">Read More <ChevronsRight className="inline-block" size={16} /></Link>
                  </Card>
              </div>
          </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-gray-800">Testimonials</h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">Lihat apa kata mereka yang telah belajar bersama kami.</p>
            <div className="mt-12">
              <Swiper
                modules={[Autoplay, Pagination]}
                spaceBetween={30}
                slidesPerView={1}
                loop={true}
                autoplay={{
                  delay: 5000,
                  disableOnInteraction: false,
                }}
                pagination={{ clickable: true }}
                breakpoints={{
                  640: {
                    slidesPerView: 2,
                    spaceBetween: 20,
                  },
                  1024: {
                    slidesPerView: 3,
                    spaceBetween: 30,
                  },
                }}
              >
                {testimonials.map((testimonial, index) => (
                  <SwiperSlide key={index} className="pb-12">
                    <TestimonialCard {...testimonial} />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20">
          <div className="container mx-auto px-4">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                  <div>
                      <h2 className="text-3xl font-bold text-gray-800">Punya Pertanyaan?</h2>
                      <p className="mt-4 text-lg text-gray-600">Temukan jawaban atas pertanyaan yang sering diajukan mengenai materi tajwid, fitur aplikasi, dan cara penggunaan.</p>
                  </div>
                  <div>
                      {faqs.map((faq, index) => (
                          <FAQItem key={index} question={faq.question} answer={faq.answer} />
                      ))}
                  </div>
              </div>
          </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-800">Hubungi Kami</h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">Punya pertanyaan atau masukan? Kami siap mendengarkan.</p>
          </div>
          <div className="max-w-2xl mx-auto mt-12">
            <form action="https://api.web3forms.com/submit" method="POST">
                <input type="hidden" name="access_key" value="e96a6699-caaf-4436-ab05-3afdee8fa0ec" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <input {...register("name", { required: true })} type="text" placeholder="Your Name" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500" />
                    {errors.name && <span className="text-red-500">This field is required</span>}
                    
                    <input {...register("email", { required: true })} type="email" placeholder="Your Email" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500" />
                    {errors.email && <span className="text-red-500">This field is required</span>}
                </div>
                <div className="mt-6">
                    <input {...register("subject", { required: true })} type="text" placeholder="Subject" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500" />
                    {errors.subject && <span className="text-red-500">This field is required</span>}
                </div>
                <div className="mt-6">
                    <textarea {...register("message", { required: true })} rows="5" placeholder="Message" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500"></textarea>
                    {errors.message && <span className="text-red-500">This field is required</span>}
                </div>
                <div className="mt-6 text-center">
                    <Button type="submit" variant="primary">Send Message</Button>
                </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
