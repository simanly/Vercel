'use client'

import { useState } from 'react'
import { ArrowUpRight, ChevronDown, Menu, Search, X } from 'lucide-react'

const imageBase = 'https://vsoft.az/wp-content/uploads/'

const services = [
  ['LOGİX ERP-İSTEHSAL UÇOTU', 'Logix İstehsal Uçotunun tətbiq olunması aşağıdakı mərhələlərlə nəzərdə tutulur. 1-ci Mərhələ: Müəssisənin avtomatlaşdırmasına ehtiyacı olduğu bölmələr öncə müəyyənləşdirilir.', '2020/12/istehsal-470x280.png', '480'],
  ['LOGİX İNŞAAT İDARƏETMƏ', 'Logix İnşaat İdarəetmə Sistemi sayəsində tikinti şirkətlərində büdcə, mal-material resursu, maliyyə planlaması, obyektlərin təchizat tələbləri, mərkəzləşmiş anbar idarəetmə, xərclərin və maliyyə vəsaitlərinin faktiki hərəkəti, obyektlər, layihələr,', '2020/12/insaat-470x280.png', '476'],
  ['LOGİX TOPDAN SATIŞ ANBAR VƏ SATIŞIN İDARƏ EDİLMƏSİ', 'Bir çox anbarın mərkəzdən idarə edilməsini təmin edən bu modul bütün barkod cihazları ilə inteqrasiya edilmişdir. Mal-materialın qeydiyyatı, giriş-çıxışından qalıqlara nəzarətə qədər bir çox', '2020/12/anbar-470x280.png', '53'],
  ['LOGİX MARKET ANBAR VƏ SATIŞIN İDARƏ EDİLMƏSİ', 'Logix Market modulu mallar anbara daxil olduğu andan satılana qədər bütün hərəkətlərini təqib edə, mal əsasında qazanc və ya zərərin hesabatını hazırlaya bilər.', '2020/12/market-470x280.png', '52'],
  ['LOGİX GEYİM MAĞAZASI', 'Bu modul vahid mərkəzdən bir çox geyim mağazasının idarə edilməsini həyata keçirir. Malların barkodla və ya RFID ilə mədaxilini və satışını həyata keçirə bilərsiniz.', '2020/12/geyim-470x280.png', '51'],
  ['LOGİX RESTORAN ANBAR VƏ SATIŞIN İDARƏ EDİLMƏSİ', 'Logix Restoran İdarəetmə Sistemi restoranlarla yanaşı kafe, bar, fast food, çay evi və s. kimi iaşə obyektlərinin uçotunu təmin etmək üçün hazırlanmışdır.', '2020/12/rest-470x280.png', '34'],
  ['LOGİX MOBİL SATIŞ SİSTEMİ', 'Sahə satışı olan firmaların satış məlumatlarına nəzarət edə bilmələrini təmin edən avtomatlaşdırılmış sistemdir. Android planşetlər üzərindən həyata keçirilir.', '2020/12/mobilsatis-470x280.png', '27'],
  ['LOGİX FİTNES İDARƏ EDİLMƏSİ', 'Logix Fitness proqram təminatı klassik proqramların qoyduğu çərçivələrin heç birini müştəridən tələb etmir, özü mövcud prosesə uyğunlaşdırılır.', '2020/12/fitnes-470x280.png', '24'],
  ['LOGİX KLİNİKA İDARƏETMƏ SİSTEMİ', 'Logix Klinika İdarəetmə Sistemində icra edilən hər əməliyyat etibarla saxlanır. Müraciət edən xəstəyə aid müayinə, tədqiq, dərman, vəsait və əməliyyat qeydə alınır.', '2020/12/klinika1-470x280.png', '554'],
  ['TƏDRİS MÜƏSSİSƏSİ İDARƏETMƏ', 'Tədris sistemin idarə olunması proqram paketi interfeysi olduqca sadədir. Burada istifadəçilərin rahatlığı üçün hər şey nəzərə alınmışdır.', '2020/12/tedris-470x280.png', '556'],
  ['KƏND TƏSƏRRÜFATI İSTEHSAL UÇOTU', 'Logix artıq Kənd Təsərrüfatında! Logix İstehsalın Uçotu sayəsində Kənd Təsərrüfatı ilə məşğul olan sahibkarlar da öz işlərini asanlaşdıra biləcəklər.', '2020/12/kteserrufat-470x280.png', '622'],
  ['MTK İDARƏETMƏ', 'Mənzil Tikinti Kooperativlərinin İdarəetmə Uçotunun təşkili üçün Logix məxsusi modulunu təqdim edir. Bu proqram sayəsində MTK-da qeydiyyatda olan bütün mənzilləri yerləşmə planına uyğun idarə etmək mümkündür.', '2020/12/mtk-470x280.png', '624'],
]

const clients = [
  ['HİDROTHERM-MARQUİS','marquis-400x350.png'],['AGROVET MMC','agro1-400x350.png'],['HƏSƏNOĞLU MEBEL FABRİKİ','hesenoglu-400x350.png'],['ÖNDER TƏMİZLİK','onder-400x350.png'],['FERMER İVANOVKA','fermer2-400x350.png'],['GANTE AZƏRBAYCAN','gante-400x350.png'],['SİNA MEDİCA','sina-400x350.png'],['YOSHI SUSHI RESTORAN','yoshisushi-400x350.png'],['FAIRYTALE RESTORAN','fairytale-400x350.png'],['TOY STOP OYUNCAQ MAĞAZASI','toystop-400x350.png'],['ELM DƏFTƏRXANA MAĞAZASI','elm-400x350.png'],['LINCENZO DORO','lincenzo-400x350.png'],['BEYAZ BUTİK GEYİM MAĞAZASI','beyaz-400x350.png'],['AVOCADO QADIN GEYİM MAĞAZASI','avocado-400x350.png'],['BABYCHICK UŞAQ ALƏMİ','babycik-400x350.png'],['XIAOMI AZƏRBAYCAN','mi-400x350.png'],['BİR TELEKOM','birtelekom-400x350.png'],['EVİNİZ MAĞAZASI','eviniz-400x350.png'],['KODİ KOSMETİKA MƏHSULLARI','kodi1-400x350.png'],['FƏRMANOĞLU MMC','fermnoglu-400x350.png'],['PAPA PİVƏ PUB','papapub-400x350.png'],['DÜRMƏK AL-APAR RESTORAN','durmek-400x350.png'],['«CAN» MARKET','canmarket-400x350.png'],['NAHİD MARKET','nahidmarket-400x350.png'],['BUTAMART MARKET','butamart-400x350.png'],['EXTRA STORE SUPERMARKET','extramarket-400x350.png'],['PROSHINE MMC','proshine-400x350.png'],['XƏTAİ PARK MTK','xetaipark-400x350.png'],['AZESTETİK','Azestetik2-400x350.jpg'],['MEDİLAND HOSPİTAL','Mediland1-400x350.jpg'],['ŞİRVAN AQRO','Sirvanaqro1-1-400x350.jpg'],['INVILLA / VEFA COLLECTIONS','invilla-400x350.jpg'],['MAİSTER FLOOR','Maisterfloor-400x350.jpg'],['INCITY','incity1-400x350.jpg'],['NUR SAC','Nursac-400x350.jpg'],['LADY ELİTE','Ladyelite-400x350.jpg'],['HƏSƏN İNŞAAT','Heseninsaat-400x350.jpg'],['VENCHI BAKU','Venchi-400x350.jpg'],['SƏHƏR MEHİ RESTORAN','Sehermehi-400x350.jpg'],['DÜRMƏK RESTORAN','DurmekRes-400x350.jpg']
]

const articles = [
  ['BİLİRSİNİZMİ???','Ticarətdə bir köhnə qayda vardır. Ticarətçi satanda yox, alanda qazanar. Bəs Restoran sahibləri nə zaman qazanır?','2020/12/restoran-319x142.jpg'],
  ['ƏDV GERİ AL','Azərbaycan Respublikası Prezidentinin 2020-ci il 21 mart tarixli Fərmanı ilə “Fiziki şəxs olan istehlakçılar tərəfindən Azərbaycan Respublikasının ərazisində pərakəndə ticarət və ya ictimai iaşə fəaliyyəti','2020/12/edv-319x142.jpg'],
  ['SİSTEM TƏHLÜKƏSİZLİYİ','Sistemlərin təhlükəsizliyi, Məlumatların qorunması necə təmin edilməlidir??? ERP həllərin yazılması üçün informasiya kommunikasiya texnologiyaları infrastrukturu olduqca əhəmiyyətlidir.','2015/07/cloud-319x142.jpg'],
  ['LOGİX BEYNƏLXALQ BAZARDA','Logix olaraq Özbəkistanda başladığımız layihələrimiz davam edir. Hazırda Orta Asiyanın ən böyük çini qab istehsalı zavodu olan “Toshkent Chinni Zavodi”-da layihələrimiz var.','2015/07/uzbekistan-319x142.png'],
  ['LOGİX WEB POS SİSTEMLƏRİ','Logix Pos sistemləri müştərilərinə öz məhsullarını vahid “web” portal üzərindən “online” satış imkanı verir.. Ətraflı məlumat üçün bizimlə əlaqə saxlayın.','2015/07/logixvebpos-319x142.png'],
]

const team = [
  ['İMMİ ƏMRAHOVA','', 'Qafqaz Universitetinin Komyuter Mühəndisliyi fakültəsindən məzundur. MsSQL, Oracle, DB Proqramlama ilə yanaşı C#, Python ilə də işləyir. ERP tətbiqlər üzrə bilik və bacarıqlarını inkisaf etdirir.','placeholder-team.jpg'],
  ['NAHİD HƏSƏNZADƏ','LAYİHƏLƏR DİREKTORU','Qafqaz Universitetinin Komyuter Mühəndisliyi fakültəsindən məzundur. MsSQL, Oracle, DB DB Proqramlama ilə yanaşı C#, Python ilə də işləyir. ERP tətbiqlər üzrə bilik və bacarıqlarını inkisaf','2023/01/Nahid1.jpg'],
  ['DAĞLAR RƏŞİDOV','LAYİHƏ MENECERİ','Qafqaz Universitetinin Komyuter Mühəndisliyi fakültəsindən məzundur. Logix Proqramının bütün modullarının tətbiqini peşəkarlıqla icra edir. MySQL ve Agile management üzrə bilik və bacarıqları inkişaf etdirir.','2020/12/Daglar.png'],
  ['FARİZ ƏLİYEV','LAYİHƏ MENECERİ','Azərbaycan Mühəndislik Universitetinin Sənayenin Təşkili və İdarə Olunması fakültəsindən məzundur. Logix ERP ni və digər modulları rahatlıqla tətbiq edir.','2020/12/Farizesas.png'],
  ['RƏŞİD TAĞIZADƏ','BAŞ PROQRAMÇI','Qafqaz Universitetinin Komyuter Mühəndisliyi fakültəsindən məzundur. MsSQL, Oracle, DB DB Proqramlama ilə yanaşı C#, Python ilə də işləyir. Həmçinin, PLSQL, TSQL, C#, Mobil proqramlaşdırma üzrə','2021/02/Resid-400x350.jpg'],
  ['ELMİR İMANLI','DİREKTOR','V SOFT MMC-nin təsisçisi və direktorudur. 2012-ci ildən Logix Proqram Təminatının tətbiq edilməsi ilə məşğuldur. İndiyə kimi 100-dən çox böyük istehsal müəssisələrində, ticarət mağaza şəbəkələrinin','2020/12/elmir.png'],
]

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return <div className="section-heading"><span>{eyebrow}</span><h2>{title}</h2></div>
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [queryOpen, setQueryOpen] = useState(false)
  const [sent, setSent] = useState(false)
  return <main>
    <header className="site-header">
      <a href="#home" className="brand"><img src={imageBase+'2020/12/vv.png'} alt="V Soft" /><span><b>V SOFT</b><small>V SOFT MMC</small></span></a>
      <button className="mobile-trigger" aria-label="Menyu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? 'nav open' : 'nav'}>
        {['ƏSAS SƏHİFƏ','HAQQIMIZDA','XİDMƏTLƏRİMİZ','REFERANSLAR','MARAQLI','KOMANDAMIZ','ƏLAQƏ'].map((item, i) => <a key={item} href={['#home','#about','#services','#portfolio','#featured','#team','#contact'][i]} onClick={() => setMenuOpen(false)}>{item}</a>)}
        <span className="languages">AZ <i>|</i> EN <i>|</i> RU</span>
      </nav>
      <button className="search-trigger" aria-label="Axtarış" onClick={() => setQueryOpen(!queryOpen)}><Search size={19}/></button>
      {queryOpen && <div className="search-box"><input autoFocus placeholder="Axtarış..." aria-label="Axtarış"/><button onClick={() => setQueryOpen(false)}><X size={18}/></button></div>}
    </header>

    <section id="home" className="hero">
      <div className="hero-copy"><p className="kicker">V SOFT MMC</p><h1>BİZNESİNİZİ<br/><em>LOGİXLƏ</em> ASANLAŞDIRIN…</h1><p>Logixlə biznesinizi inkişaf etdirmək daha asandır. Çünki proqramda tələbinizə uyğun dəyişiklik etmə imkanı sərhədsizdir. Bu da sisteminizin daha optimal olması deməkdir.</p><a className="button" href="#services">Read more <ArrowUpRight size={16}/></a></div>
      <div className="hero-image"><img src={imageBase+'2020/12/fon-1536x802.png'} alt="Logix proqram təminatı"/></div>
      <div className="hero-rail"><span>01</span><span className="active"></span><span>02</span></div>
    </section>

    <section id="about" className="about section-shell"><SectionHeading eyebrow="01 / HAQQIMIZDA" title="Biznes həllərində etibarlı tərəfdaşıq.!"/><div className="about-grid"><div className="about-image"><img src={imageBase+'2020/12/vs1-1536x768.png'} alt="V SOFT ŞİRKƏTİ LOGİX TƏTBİQÇİSİDİR.!"/></div><div className="about-copy"><p className="label">V SOFT ŞİRKƏTİ LOGİX TƏTBİQÇİSİDİR.!</p><h3>V SOFT ŞİRKƏTİ LOGİX TƏTBİQÇİSİDİR.!</h3><p>Logix Tətbiqi Proqramlar Paketi 2006-cı ildən müştərilərinə xidmət göstərməyə başlamışdır. Həmin vaxtlarda Logixin sadəcə Anbar Uçotu üçün modulu var idi və ancaq kiçik ölçülü satış</p><a href="https://vsoft.az/?page_id=7" className="text-link">Read more <ArrowUpRight size={16}/></a></div></div></section>

    <section id="services" className="services section-shell"><SectionHeading eyebrow="02 / XİDMƏTLƏRİMİZ" title="Logix Proqramlar paketinin modulları kiçik və orta müəssisələrdə hər-növ satış,xidmət fəaliyyətinə uyğunlaşdırılmışdır..."/><div className="service-grid">{services.map(([title, desc, img, id], i) => <article className="service-card" key={title}><div className="service-image"><img src={imageBase+img} alt={title}/><span>{String(i+1).padStart(2,'0')}</span></div><div className="service-content"><h3>{title}</h3><p>{desc}</p><a href={`https://vsoft.az/?page_id=${id}`} className="text-link">Read More <ArrowUpRight size={15}/></a></div></article>)}</div></section>

    <section id="portfolio" className="clients section-shell"><SectionHeading eyebrow="03 / REFERANSLAR" title="BİZİ SEÇDİLƏR"/><p className="intro">V SOFT Şirkəti Logix Proqram Təminatını uğurla tətbiq etməkdədir. Hal-hazırda Şirkətimiz istər Topdansatış mərkəzləri, istər pərakəndə mağazalarda Ticarət və Anbar uçotunu qurmuşdur. Bunlardan əlavə, Bir neçə İnşaat və İstehsal Müəssisəsinin İdarəetmə Uçotunu uğurla qurub təhvil vermişdir.</p><div className="client-grid">{clients.map(([name, file]) => <a href="#contact" className="client-logo" key={name}><img src={imageBase+`2020/12/${file}`} alt={name}/></a>)}</div></section>

    <section id="featured" className="insights section-shell"><SectionHeading eyebrow="04 / MARAQLI" title="FAYDALI MƏLUMATLAR"/><p className="insight-intro">Sizinlə təcrübəmizi bölüşməyə hazırıq...</p><div className="article-grid">{articles.map(([title, desc, img]) => <article className="article-card" key={title}><img src={imageBase+img} alt={title}/><div><span className="article-tag">MƏQALƏ</span><h3>{title}</h3><p>{desc}</p><a href="#featured" className="text-link">Read more <ArrowUpRight size={15}/></a></div></article>)}</div></section>

    <section id="contact" className="contact section-shell"><div><SectionHeading eyebrow="05 / ƏLAQƏ" title="BİZİMLƏ ƏLAQƏ"/><p className="contact-lead">Biznesiniz etibarlı əllardə...</p><div className="contact-details"><div><span>Ünvan</span><p>Bakı şəhəri, Ə.Rəcəbli 186, Black Pearl Plaza</p></div><div><span>Əlaqə nömrəsi</span><p>+994 50 515 25 85</p></div><div><span>Email</span><p>info@vsoft.az</p></div></div></div><form onSubmit={(e) => {e.preventDefault(); setSent(true)}}><label>Name <b>*</b><input required /></label><label>Email <b>*</b><input required type="email" /></label><label>Subject <b>*</b><input required /></label><label>Message<textarea /></label><button className="button" type="submit">{sent ? 'Göndərildi' : 'Submit'} <ArrowUpRight size={16}/></button></form></section>

    <section id="team" className="team section-shell"><SectionHeading eyebrow="06 / KOMANDA" title="KOMANDAMIZ"/><p className="team-intro">Komandamız Satış və Marketinq meneceri, Proqramçı, Layihə meneceri və Xidmət menecerlərindən ibarətdir. Qafqaz Universitetinin "Komyuter mühəndisliyi və proqramlaşdırma" fakültəsi, Azərbaycan Texniki Universitetinin "Sənayenin Təşkili və İdarə olunması" , Azərbaycan Neft və Sənaye Universitetinin "İstehsal Proseslərinin Avtomatlaşdırılması" fakültələrindən məzun olmuş komandamız oxuduqları ixtisas üzrə artıq illərdir ki çalışmaqdadırlar. Hədəfimiz bu sektorun ən peşəkar komandası olmaqdır.!</p><div className="team-grid">{team.map(([name, role, desc, img]) => <article className="person" key={name}><div className="person-image"><img src={img === 'placeholder-team.jpg' ? imageBase+'themes/himalayas/images/placeholder-team.jpg' : imageBase+img} alt={name}/></div><div className="person-copy"><h3>{name}</h3><span>{role}</span><p>{desc}</p></div></article>)}</div></section>

    <footer><a href="#home" className="footer-brand"><img src={imageBase+'2020/12/vv.png'} alt="V Soft"/> V SOFT</a><p>Copyright © 2026 V Soft. Theme: Himalayas by ThemeGrill. Powered by WordPress.</p><div className="socials"><a href="#">Facebook</a><a href="#">Instagram</a><a href="#">YouTube</a></div></footer>
  </main>
}
