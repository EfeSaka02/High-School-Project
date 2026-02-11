# Deployment Guide - Poland Regional High School Website

## ✅ Yapılan Düzeltmeler

### 1. React Router Sorunu Çözüldü
- `react-router-dom` package.json'a eklendi
- Deploy öncesi `npm install` komutu çalıştırılmalı

### 2. Resim Yolları Düzeltildi
- Tüm resim yolları "/" ile başlayacak şekilde güncellendi
- News.jsx'teki resimler artık doğru yüklenir

### 3. Gereksiz Dosyalar Temizlendi
- Boş resim dosyaları silindi
- .DS_Store dosyaları temizlendi
- .git klasörü silindi (yeni git init yapabilirsiniz)

---

## 🚀 Deploy Adımları

### Vercel ile Deploy (Önerilen)

1. **Projeyi GitHub'a Yükle:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Fixed deployment issues"
   git branch -M main
   git remote add origin https://github.com/KULLANICI_ADIN/REPO_ADIN.git
   git push -u origin main
   ```

2. **Vercel'e Deploy:**
   - https://vercel.com adresine git
   - "New Project" tıkla
   - GitHub reposunu seç
   - Framework Preset: **Vite** seçili olacak
   - "Deploy" butonuna bas
   - Otomatik deploy olacak! 🎉

### Netlify ile Deploy

1. **Build Settings:**
   - Build command: `npm run build`
   - Publish directory: `dist`

2. **Deploy:**
   - https://app.netlify.com/drop adresine git
   - `dist` klasörünü sürükle-bırak (önce `npm run build` yap)
   
   VEYA
   
   - GitHub'dan import et (Vercel gibi)

---

## 📦 Kurulum

Projeyi ilk kez çalıştırmadan önce:

```bash
# Bağımlılıkları yükle (ÖNEMLİ!)
npm install

# Geliştirme sunucusunu başlat
npm run dev

# Production build
npm run build

# Build'i önizle
npm run preview
```

---

## 🔧 Sorun Giderme

### "Cannot find module 'react-router-dom'" Hatası
```bash
npm install react-router-dom
```

### Resimler Yüklenmiyor
- Public klasöründeki images klasörünün olduğundan emin ol
- Resim yollarının `/images/...` ile başladığından emin ol

### Deploy Sonrası Sayfa Yüklenmiyor
- Vercel/Netlify'da "Rewrites" ayarını kontrol et
- Tüm route'lar index.html'e yönlendirmeli

---

## 📝 Notlar

- ✅ React Router DOM kurulu ve hazır
- ✅ Tüm resim yolları düzeltildi
- ✅ Boş dosyalar temizlendi
- ✅ Production build için optimize edildi

İyi deploy'lar! 🚀
