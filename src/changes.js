// What's new, shown once in the control panel after an update (and from Settings → Version).
// Newest first. Keep each line short; the full notes are on GitHub. Languages other than tr fall back to en.
const CHANGES = [
  { v: '1.2.0',
    tr: ['İki ekran artık birbirinin değişikliğini ezmiyor: her kayıt yalnız değişen odayı ya da ayarı gönderir; Geri al yalnız kendi değişikliğini geri alır. Kayıt başarısız olursa bildirim çıkar.',
      'Home Assistant yeniden başlarken açılan ya da açık kalan ekranlarda kartlar ve panel kendiliğinden geliyor; kartın dosyası inemezse yeniden deneniyor.',
      'Yönetici olmayan hesaplar (duvar tableti) efekt yıldızlayıp gizleyebilir ve oda ışıklarını seçebilir; sekme silemez, yeniden adlandıramaz, düzeni sıfırlayamaz.',
      'Önizleme sırasında Home Assistant yeniden başlarsa ışıklar eski haline döner. Kurulum dosyası küçüldü (Marketplace\'ten indirme zaman aşımına uğramaz).',
      'Güvenlik ve sağlamlık: simge süzgeci sıkılaştı, bozuk ya da çok büyük yedek dosyası kartı durduramaz; dokunmatikte küçük düğmelerin dokunma alanı büyüdü.'],
    en: ['Two screens no longer overwrite each other: a save sends only the room or setting that changed; Undo takes back only its own change. A failed save shows a message.',
      'Cards and the panel appear by themselves on screens opened or left open while Home Assistant restarts; the card file is retried if it cannot be downloaded.',
      'Non-admin accounts (a wall tablet) can star and hide effects and pick a room\'s lights; they cannot delete or rename tabs or reset the layout.',
      'If Home Assistant restarts during a preview, the lights go back. The install file is smaller (no timeouts when downloading from the Marketplace).',
      'Security and robustness: stricter icon filter, a broken or oversized backup file cannot stop the card; small buttons have a larger touch area on touch screens.'] },
  { v: '1.1.0',
    tr: ['Home Assistant 2026.11 ile HACS\'ın yerini alan Marketplace desteklendi: Ayarlar → Sürüm ve güncelleme yeni sürümü Marketplace üzerinden de denetliyor ve indiriyor.'],
    en: ['Support for Marketplace, which replaced HACS in Home Assistant 2026.11: Settings → Version and updates checks for and downloads new versions through Marketplace too.'],
    de: ['Unterstützung für Marketplace (ersetzt HACS ab Home Assistant 2026.11): Einstellungen → Version und Updates prüft und lädt neue Versionen auch über Marketplace.'],
    es: ['Compatibilidad con Marketplace, que sustituye a HACS desde Home Assistant 2026.11: Ajustes → Versión y actualizaciones busca e instala nuevas versiones también desde Marketplace.'],
    fr: ['Prise en charge de Marketplace, qui remplace HACS depuis Home Assistant 2026.11 : Réglages → Version et mises à jour vérifie et télécharge aussi les nouvelles versions via Marketplace.'] }
];
