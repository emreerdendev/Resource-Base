import type { FaqDoc } from "../types";

export const faqTr: FaqDoc = {
  title: "Sıkça Sorulan Sorular",
  intro: "Dizin, katkıda bulunma ve hesabınla ilgili kısa cevaplar.",
  sections: [
    {
      id: "general",
      title: "Genel",
      items: [
        {
          q: "Resource Base nedir?",
          a: "Resource Base üç bölümden oluşan ücretsiz bir dizindir: yazılım, tasarım ve daha fazlası için kaynaklar; her birine nasıl başvurulacağıyla birlikte şirketler; topluluğun paylaştığı CV’ler.",
        },
        { q: "Resource Base ücretsiz mi?", a: "Evet. Gezinmek, aramak ve katkıda bulunmak ücretsizdir; ücretli bir plan yoktur." },
        {
          q: "Hesap açmam gerekiyor mu?",
          a: "Kaynaklara ve şirketlere göz atmak için gerekmez. CV açmak, favori kaydetmek, başvurularını takip etmek ve öneri göndermek için ücretsiz bir hesap gerekir.",
        },
        {
          q: "Site hangi dillerde kullanılabilir?",
          a: "Arayüz İngilizce, Türkçe, Almanca, Fransızca ve İspanyolca kullanılabilir. Kaynak açıklamaları çoğunlukla İngilizcedir.",
        },
        {
          q: "Siteyi kim yürütüyor?",
          a: "Resource Base’i Emre Erden geliştirdi ve katkıları inceliyor. Kaynak kodu GitHub’da herkese açık.",
        },
      ],
    },
    {
      id: "resources",
      title: "Kaynaklar",
      items: [
        {
          q: "Kaynaklar nasıl seçiliyor?",
          a: "Elle derleniyor ve topluluk tarafından öneriliyor. Her öneri yayınlanmadan önce inceleniyor.",
        },
        {
          q: "Kaynakların hepsi ücretsiz mi?",
          a: "Hayır. Kaynaklar fiyatlandırmaya göre işaretlenebilir; listeyi filtreleyip yalnızca ücretsiz olanları görebilirsin.",
        },
        {
          q: "Bozuk bağlantılara ne oluyor?",
          a: "Otomatik bir denetim bağlantıları her gün kontrol eder. Bir bağlantı ancak art arda iki başarısız denetimden sonra bozuk sayılır; kısa süreli kesintiler onu işaretlemez.",
        },
      ],
    },
    {
      id: "companies",
      title: "Şirketler ve başvurular",
      items: [
        {
          q: "Şirket bilgileri nereden geliyor?",
          a: "Herkese açık kaynaklardan: başvuru e-postaları, kariyer sayfaları ve LinkedIn. Listede yer alması, şirketin şu an işe alım yaptığı ya da Resource Base ile bağlantılı olduğu anlamına gelmez.",
        },
        {
          q: "Bir şirket düzeltilebilir veya kaldırılabilir mi?",
          a: "Evet. Şirketin sayfasındaki öneri düğmesini kullan ya da düzeltme veya kaldırma için emreerden@pm.me adresine yaz.",
        },
        {
          q: "Başvuru takibimi kimler görebilir?",
          a: "Yalnızca sen. Kaydettiğin şirketler, durumları ve notların gizlidir.",
        },
      ],
    },
    {
      id: "cvs",
      title: "CV’ler",
      items: [
        {
          q: "Paylaşılan bir CV’yi kimler açabilir?",
          a: "CV’leri yalnızca giriş yapmış kullanıcılar açabilir. Rolü, alanı ve teknolojileri gösteren listeyi herkes görebilir.",
        },
        {
          q: "CV’mi nasıl paylaşırım?",
          a: "Profil ayarlarından en fazla 2 MB’lık bir PDF yükle. Listelenmeden önce incelenir; istediğin zaman kaldırabilirsin.",
        },
      ],
    },
    {
      id: "contributing",
      title: "Katkıda bulunma",
      items: [
        {
          q: "Nasıl kaynak veya şirket önerebilirim?",
          a: "Giriş yap, gönderim formunu aç ve bilgileri gönder. Bir editör inceler; onaylandığında veya değişiklik gerektiğinde bildirim alırsın.",
        },
        {
          q: "Yanlış bir şeyi düzeltebilir miyim?",
          a: "Evet. Her kaynak ve şirket sayfasında, bilgileri değiştirmeyi ya da artık var olmadığını bildirmeyi sağlayan bir öneri düğmesi var.",
        },
        {
          q: "Katkılarımda adım görünür mü?",
          a: "Evet. Onaylanan kaynak ve şirketlerde kullanıcı adın görünür; Katkılar sayfası da yardım eden herkesi listeler.",
        },
      ],
    },
    {
      id: "privacy",
      title: "Hesap ve gizlilik",
      items: [
        { q: "Nasıl giriş yapabilirim?", a: "Google, GitHub, GitLab ya da e-posta ve şifreyle." },
        {
          q: "Verilerimi dışa aktarabilir veya silebilir miyim?",
          a: "Evet. Profil ayarlarından verilerini JSON olarak dışa aktarabilir ya da hesabını kalıcı olarak silebilirsin.",
        },
        {
          q: "Site çerez kullanıyor mu?",
          a: "Zorunlu çerezler oturumunu açık tutar. Google Analytics yalnızca çerez bildiriminde kabul edersen çerez kaydeder.",
        },
      ],
    },
  ],
};
