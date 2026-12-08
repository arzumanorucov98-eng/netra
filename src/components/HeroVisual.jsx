import { motion } from 'framer-motion';
import { MessageCircle, ShoppingBag, Megaphone, Heart, Send, Bookmark } from 'lucide-react';

/**
 * Ana səhifə banneri üçün yüngül vizual (video əvəzinə).
 * Telefon ekranında biznesin reklam postu və ona gələn müraciət bildirişləri:
 * ziyarətçiyə "SMM = mesaj və sifariş" fikrini bir baxışda göstərir.
 * Şəkil faylı yoxdur, ona görə dərhal açılır və trafik sərf etmir.
 */
const notifications = [
  { icon: MessageCircle, color: 'bg-green-500', title: 'Yeni müştəri mesajı', text: '"Salam, qiymət nə qədərdir?"', delay: 0.6, pos: 'top-10 -left-6 md:-left-16' },
  { icon: ShoppingBag, color: 'bg-accent', title: 'Yeni sifariş', text: 'Instagram reklamından', delay: 1.4, pos: 'top-[62%] -right-6 md:-right-14' },
  { icon: Megaphone, color: 'bg-orange-500', title: 'Reklam aktivdir', text: 'Hədəf auditoriya: Bakı', delay: 2.2, pos: 'bottom-12 -left-4 md:-left-12' },
];

const HeroVisual = () => (
  <div className="relative mx-auto w-[240px] sm:w-[270px] md:w-[300px]" aria-hidden="true">
    {/* Telefon */}
    <motion.div
      initial={{ opacity: 0, y: 30, rotate: -2 }}
      animate={{ opacity: 1, y: 0, rotate: -2 }}
      transition={{ duration: 0.8 }}
      className="relative rounded-[2.5rem] border-[10px] border-gray-900 bg-white shadow-[0_30px_80px_rgba(0,0,0,0.55)] overflow-hidden"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-5 bg-gray-900 rounded-b-2xl z-10" />
      {/* Profil sətri */}
      <div className="flex items-center gap-2 px-3 pt-7 pb-2">
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 p-[2px]">
          <div className="w-full h-full rounded-full bg-white flex items-center justify-center text-[10px] font-bold text-primary">SB</div>
        </div>
        <div className="leading-tight">
          <div className="text-[11px] font-semibold text-gray-900">sizin.biznesiniz</div>
          <div className="text-[9px] text-gray-500">Sponsorlu</div>
        </div>
      </div>
      {/* Reklam postu */}
      <div className="aspect-square bg-gradient-to-br from-primary via-accent to-blue-400 flex flex-col items-center justify-center text-center text-white px-4">
        <div className="text-[10px] uppercase tracking-[0.2em] opacity-80 mb-2">Yeni kolleksiya</div>
        <div className="text-3xl md:text-4xl font-extrabold leading-none">-30%</div>
        <div className="text-sm font-semibold mt-2">Yalnız bu həftə</div>
        <div className="mt-4 bg-white text-primary text-[11px] font-bold px-4 py-1.5 rounded-full">İndi sifariş et</div>
      </div>
      {/* Post düymələri */}
      <div className="flex items-center justify-between px-3 py-2 text-gray-800">
        <div className="flex gap-3">
          <Heart size={18} className="fill-red-500 text-red-500" />
          <MessageCircle size={18} />
          <Send size={18} />
        </div>
        <Bookmark size={18} />
      </div>
      <div className="px-3 pb-4 space-y-1.5">
        <div className="h-2 w-3/4 rounded bg-gray-200" />
        <div className="h-2 w-1/2 rounded bg-gray-200" />
      </div>
    </motion.div>

    {/* Bildirişlər */}
    {notifications.map(({ icon: Icon, color, title, text, delay, pos }) => (
      <motion.div
        key={title}
        initial={{ opacity: 0, scale: 0.8, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: [0, -6, 0] }}
        transition={{ opacity: { delay, duration: 0.4 }, scale: { delay, duration: 0.4 }, y: { delay: delay + 0.4, duration: 3, repeat: Infinity, ease: 'easeInOut' } }}
        className={`absolute ${pos} flex items-center gap-2 bg-white/95 backdrop-blur rounded-2xl shadow-xl px-3 py-2 w-[190px] md:w-[210px]`}
      >
        <div className={`${color} text-white rounded-xl p-1.5 shrink-0`}>
          <Icon size={16} />
        </div>
        <div className="leading-tight text-left">
          <div className="text-[11px] font-bold text-gray-900">{title}</div>
          <div className="text-[10px] text-gray-600">{text}</div>
        </div>
      </motion.div>
    ))}
  </div>
);

export default HeroVisual;
