# Toplama Uygulaması - Android APK

GitHub Actions ile otomatik APK oluşturma projesi.

## Kurulum Adımları

### 1. GitHub Hesabı Oluştur
- https://github.com/signup adresine git
- Ücretsiz hesap oluştur

### 2. Yeni Repository Oluştur
- "New Repository" butonuna tıkla
- İsim: `toplama-app`
- Public seçeneğini işaretle
- "Create repository" de

### 3. Dosyaları Yükle
- "uploading an existing file" linkine tıkla
- Bu projedeki tüm dosyaları seç ve yükle
- Commit message: "Initial commit"
- "Commit changes" de

### 4. GitHub Actions Çalıştır
- Repo sayfasında "Actions" sekmesine git
- "Build Android APK" workflow'unu seç
- "Run workflow" butonuna tıkla
- İşlem tamamlanana kadar bekle (5-10 dk)

### 5. APK İndir
- İşlem tamamlandığında workflow'a tıkla
- En altta "Artifacts" bölümünde
- "app-debug" dosyasını indir
- ZIP içinden APK dosyasını çıkar

### 6. Telefona Kur
- APK dosyasını telefona at
- "Bilinmeyen kaynaklardan kuruluma izin ver" seçeneğini aç
- APK'ya tıkla ve kur

## Dosya Yapısı

```
.
├── .github/
│   └── workflows/
│       └── build-apk.yml    # GitHub Actions yapılandırması
├── src/
│   └── index.html           # Uygulama kaynak kodu
├── capacitor.config.json    # Capacitor yapılandırması
└── package.json             # NPM bağımlılıkları
```

## Sorun Giderme

**Hata: "Permission denied"**
- GitHub Actions sekmesinde yeniden çalıştır

**Hata: "Build failed"**
- Dosyaların doğru yüklendiğinden emin ol
- Actions log'larını kontrol et

## İletişim
Sorularınız için GitHub Issues kullanabilirsiniz.
