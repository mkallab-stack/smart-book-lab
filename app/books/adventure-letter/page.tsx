'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Music, BookOpen, MessageCircle, QrCode, ChevronRight, Star } from 'lucide-react';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import AudioPlayer from '@/app/components/AudioPlayer';
import QRCodeGenerator from '@/app/components/QRCodeGenerator';

export default function AdventureLetterBook() {
  const [showQRModal, setShowQRModal] = useState(false);
  const [showPDFReader, setShowPDFReader] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);

  const book = {
    id: 'adventure-letter',
    title: 'رحلة الحرف المغامر',
    author: 'د. سماتي الطيب',
    description: 'قصة مشوقة وممتعة تتابع مغامرات الحرف الصغير في رحلته عبر عالم اللغة العربية الجميل. يتعلم الطفل من خلالها حروف اللغة العربية بطريقة تفاعلية وممتعة مع شخصيات طريفة وأحداث مثيرة.',
    fullDescription: 'كتاب تعليمي مبتكر موجه للأطفال من سن 4-8 سنوات، يجمع بين التعليم والترفيه. يحتوي الكتاب على قصص قصيرة ممتعة تعرّف الطفل على حروف اللغة العربية وأصواتها، مع رسومات ملونة جميلة وشخصيات محبوبة تساعد في تيسير عملية التعلم.',
    rating: 4.8,
    reviews: 156,
    pages: 48,
    language: 'العربية',
    targetAge: '4-8 سنوات',
    publisher: 'دار النشر الذكية',
    publishDate: '2024',
    price: 49.99,
    whatsappPhone: '+212612345678',
    colors: {
      primary: '#FF6B6B',
      secondary: '#4ECDC4',
      accent: '#FFE66D',
      light: '#FFF5E6'
    }
  };

  const handleWhatsappClick = () => {
    const message = encodeURIComponent(
      `السلام عليكم، أود شراء كتاب "${book.title}" بسعر ${book.price} درهم`
    );
    window.open(
      `https://wa.me/${book.whatsappPhone}?text=${message}`,
      '_blank'
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-purple-50 to-pink-50" dir="rtl">
      <Header />

      {/* Hero Section */}
      <section className="relative py-12 px-4 md:px-0 overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-10 left-5 text-6xl opacity-20 animate-bounce">✨</div>
        <div className="absolute bottom-10 right-5 text-6xl opacity-20 animate-pulse">🌟</div>
        <div className="absolute top-20 right-20 text-5xl opacity-15">🎨</div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Book Cover */}
            <div className="flex justify-center order-2 md:order-1">
              <div className="relative w-64 h-96 md:w-72 md:h-[432px]">
                {/* Shadow Effect */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20 rounded-2xl" />

                {/* Book Cover - Colorful Design for Children */}
                <div
                  style={{
                    backgroundColor: book.colors.primary,
                    backgroundImage: `
                      linear-gradient(135deg, ${book.colors.primary} 0%, ${book.colors.secondary} 100%),
                      repeating-linear-gradient(90deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px)
                    `
                  }}
                  className="w-full h-full rounded-2xl shadow-2xl p-8 flex flex-col justify-between relative overflow-hidden"
                >
                  {/* Decorative Elements on Cover */}
                  <div className="absolute top-4 right-4 text-5xl">📚</div>
                  <div className="absolute bottom-4 left-4 text-5xl">✏️</div>
                  <div className="absolute top-20 left-6 text-4xl">🌈</div>

                  {/* Title Section */}
                  <div className="relative z-10 text-center">
                    <div className="bg-white/90 rounded-lg p-4 shadow-lg">
                      <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 mb-2">
                        {book.title}
                      </h1>
                      <div className="h-1 w-16 mx-auto bg-gradient-to-r from-yellow-400 to-pink-400 rounded-full mb-3" />
                      <p className="text-lg font-semibold" style={{ color: book.colors.secondary }}>
                        {book.author}
                      </p>
                    </div>
                  </div>

                  {/* Info Badge */}
                  <div className="relative z-10 bg-white/95 rounded-lg p-3 text-center shadow-lg">
                    <p className="text-sm font-bold text-gray-800">
                      {book.pages} صفحة | للأطفال {book.targetAge}
                    </p>
                    <div className="flex justify-center gap-1 mt-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={16}
                          className={i < 4 ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                        />
                      ))}
                    </div>
                    <p className="text-xs text-gray-600 mt-1">({book.reviews} تقييم)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Book Information */}
            <div className="order-1 md:order-2 space-y-6">
              {/* Title & Author */}
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">
                  {book.title}
                </h1>
                <p className="text-xl text-gray-600 font-semibold flex items-center gap-2">
                  <span className="inline-block w-2 h-2 rounded-full" style={{ backgroundColor: book.colors.primary }} />
                  {book.author}
                </p>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-4">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={24}
                      className={i < 4 ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                    />
                  ))}
                </div>
                <span className="text-gray-700 font-semibold">
                  {book.rating}/5 ({book.reviews} تقييم)
                </span>
              </div>

              {/* Description */}
              <div className="bg-white/70 backdrop-blur rounded-xl p-6 border-2 border-purple-200">
                <p className="text-gray-700 text-lg leading-relaxed">
                  {book.description}
                </p>
              </div>

              {/* Book Details */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-blue-100 to-blue-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600 mb-1">عدد الصفحات</p>
                  <p className="text-2xl font-bold text-blue-600">{book.pages}</p>
                </div>
                <div className="bg-gradient-to-br from-pink-100 to-pink-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600 mb-1">الفئة العمرية</p>
                  <p className="text-lg font-bold text-pink-600">{book.targetAge}</p>
                </div>
                <div className="bg-gradient-to-br from-green-100 to-green-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600 mb-1">اللغة</p>
                  <p className="text-lg font-bold text-green-600">{book.language}</p>
                </div>
                <div className="bg-gradient-to-br from-purple-100 to-purple-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600 mb-1">السعر</p>
                  <p className="text-2xl font-bold text-purple-600">{book.price} درهم</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-4">
                {/* Read PDF Button */}
                <button
                  onClick={() => setShowPDFReader(true)}
                  className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-3 transition-all transform hover:scale-105 shadow-lg"
                >
                  <BookOpen size={24} />
                  <span className="text-lg">اقرأ الكتاب الآن</span>
                  <ChevronRight size={20} className="mr-auto" />
                </button>

                {/* Audio Player Button */}
                <button
                  onClick={() => setIsAudioPlaying(!isAudioPlaying)}
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-3 transition-all transform hover:scale-105 shadow-lg"
                >
                  <Music size={24} />
                  <span className="text-lg">استمع للكتاب</span>
                  <ChevronRight size={20} className="mr-auto" />
                </button>

                {/* WhatsApp Button */}
                <button
                  onClick={handleWhatsappClick}
                  className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-3 transition-all transform hover:scale-105 shadow-lg"
                >
                  <MessageCircle size={24} />
                  <span className="text-lg">اشتري عبر واتساب</span>
                  <ChevronRight size={20} className="mr-auto" />
                </button>

                {/* QR Code Button */}
                <button
                  onClick={() => setShowQRModal(true)}
                  className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-3 transition-all transform hover:scale-105 shadow-lg"
                >
                  <QrCode size={24} />
                  <span className="text-lg">رمز QR</span>
                  <ChevronRight size={20} className="mr-auto" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Audio Player Section */}
      {isAudioPlaying && (
        <section className="bg-gradient-to-r from-purple-100 to-pink-100 py-8 px-4">
          <div className="max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-center text-gray-800 mb-6">
              🎧 استمع للكتاب
            </h3>
            <AudioPlayer
              title={book.title}
              author={book.author}
              audioUrl="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
              coverColor={book.colors.primary}
            />
          </div>
        </section>
      )}

      {/* Full Description Section */}
      <section className="py-12 px-4 bg-white/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">📖 عن الكتاب</h2>
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 border-2 border-purple-200">
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              {book.fullDescription}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 border-t-2 border-purple-200">
              <div className="text-center">
                <p className="text-4xl mb-2">📚</p>
                <p className="text-gray-700 font-semibold">تعليم تفاعلي</p>
              </div>
              <div className="text-center">
                <p className="text-4xl mb-2">🎨</p>
                <p className="text-gray-700 font-semibold">رسومات ملونة</p>
              </div>
              <div className="text-center">
                <p className="text-4xl mb-2">😊</p>
                <p className="text-gray-700 font-semibold">شخصيات محبوبة</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 px-4 bg-gradient-to-b from-transparent to-purple-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">✨ مميزات الكتاب</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { icon: '📱', title: 'متاح على جميع الأجهزة', desc: 'اقرأ على الهاتف والتابلت والحاسوب' },
              { icon: '🔊', title: 'نسخة صوتية احترافية', desc: 'صوت عالي الجودة من ممثلين محترفين' },
              { icon: '✍️', title: 'حروف واضحة وكبيرة', desc: 'تصميم آمن للعينين وسهل القراءة' },
              { icon: '🎯', title: 'تعليم فعال', desc: 'طريقة مثبتة لتعليم الحروف العربية' },
              { icon: '🌙', title: 'وضع القراءة الليلي', desc: 'حماية الأعين أثناء القراءة بالليل' },
              { icon: '👨‍👧‍👦', title: 'مناسب للعائلة', desc: 'قراءة مشتركة ممتعة للعائلة بأكملها' },
            ].map((feature, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-3">{feature.icon}</div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QR Code Modal */}
      {showQRModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" dir="rtl">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">🔗 رمز QR</h2>
              <button
                onClick={() => setShowQRModal(false)}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ✕
              </button>
            </div>
            <div className="flex justify-center mb-6">
              <QRCodeGenerator value={`https://smartbooklab.com/books/${book.id}`} />
            </div>
            <p className="text-center text-gray-600 mb-4">
              امسح الكود بكاميرا هاتفك للوصول للكتاب مباشرة
            </p>
            <button
              onClick={() => setShowQRModal(false)}
              className="w-full bg-purple-500 hover:bg-purple-600 text-white font-bold py-3 px-4 rounded-lg transition-colors"
            >
              إغلاق
            </button>
          </div>
        </div>
      )}

      {/* PDF Reader Modal */}
      {showPDFReader && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" dir="rtl">
          <div className="bg-white rounded-2xl p-8 max-w-2xl w-full shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">📖 اقرأ الكتاب</h2>
              <button
                onClick={() => setShowPDFReader(false)}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ✕
              </button>
            </div>

            {/* PDF Viewer Placeholder */}
            <div className="bg-gray-100 rounded-lg p-8 text-center mb-6 min-h-[500px] flex items-center justify-center">
              <div>
                <div className="text-6xl mb-4">📄</div>
                <p className="text-gray-600 text-lg mb-4">عارض PDF</p>
                <p className="text-gray-500 mb-6">
                  سيتم عرض الكتاب هنا. في التطبيق الحقيقي، سيتم استخدام مكتبة مثل react-pdf
                </p>
                <div className="flex gap-4 justify-center">
                  <button className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400">
                    ← الصفحة السابقة
                  </button>
                  <span className="text-gray-600 py-2">الصفحة 1 من 48</span>
                  <button className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400">
                    الصفحة التالية →
                  </button>
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowPDFReader(false)}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-4 rounded-lg transition-colors"
            >
              إغلاق
            </button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
