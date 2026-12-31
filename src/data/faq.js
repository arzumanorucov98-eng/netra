// Ana səhifədəki FAQ bölməsi və onun FAQPage schema-sı eyni mənbədən istifadə edir.
// Qiymətlər Firestore-dakı "packages" kolleksiyası ilə uyğun saxlanmalıdır.
import { extraFaq } from './siteExtras';

export const homeFaq = [
  { q: "Netra Marketing hansı xidmətləri təklif edir?", a: "Netra Marketing sosial media idarəçiliyi (SMM), Instagram və Facebook reklamları, TikTok marketinqi, professional video çəkiliş, post dizaynları, AI video hazırlanması, brend inkişafı, veb sayt hazırlanması və satış strategiyalarının qurulması xidmətlərini təklif edir." },
  { q: "Netra Marketing-in qiymətləri nə qədərdir?", a: "Netra Marketing-in paketləri 200 AZN-dən başlayır. Brend Quruculuğu Paketi 200 AZN, reklamların idarə olunması (Target) aylıq 200 AZN, SMM paketləri aylıq: Görün 1 100 AZN, Seçil 1 790 AZN, Parla 2 490 AZN, Ulduz 3 290 AZN; 3 aylıq planda 10%, 6 aylıq planda 15% endirim olur." },
  { q: "SMM xidməti nədir və nə üçün lazımdır?", a: "SMM (Sosial Media Marketinq) — biznesinizin sosial media platformalarında (Instagram, Facebook, TikTok) peşəkar şəkildə idarə olunması, kontent hazırlanması, reklam kampaniyalarının aparılması və hədəf auditoriyaya çatdırılmasıdır. Bu, müştəri bazanızı artırmaq və brend tanınırlığınızı yüksəltmək üçün lazımdır." },
  { q: "Azərbaycanda ən yaxşı marketinq agentliyi hansıdır?", a: "Netra Marketing Azərbaycanda 5 illik təcrübəyə malik peşəkar rəqəmsal marketinq agentliyidir. A-dan Z-yə tam idarəçilik, davamlı satış gətirən strategiyalar və süni intellekt dəstəkli yenilikçi həllər təklif edir." },
  { q: "Netra Marketing ilə necə əlaqə saxlamaq olar?", a: "Netra Marketing ilə +994 51 978 49 46 nömrəsinə zəng edərək, WhatsApp-dan yazaraq və ya Instagram səhifəsi (@netra.marketing) üzərindən əlaqə saxlaya bilərsiniz." },
  ...extraFaq,
];
