"use client";
import { useState, useEffect, useRef } from "react";

const services = [
  {
    image: "/service1.png",
    title: "ขนส่งหิน–ทราย",
    desc: "ขนส่งหิน ทราย และวัสดุก่อสร้างถึงหน้างานอย่างเป็นระบบ เหมาะสำหรับไซต์ก่อสร้าง โรงงาน โครงการ และลูกค้าประจำที่ต้องการความต่อเนื่อง",
    upload: "service1.png",
  },
  {
    image: "/service2.png",
    title: "งานโครงการ",
    desc: "วางแผนรถสำหรับงานโครงการที่ต้องใช้รถหลายคัน คุมรอบงาน ลดเวลารอหน้างาน และประสานงานให้เดินงานต่อเนื่อง",
    upload: "service2.png",
  },
  {
    image: "/service3.png",
    title: "อู่ซ่อมบำรุง",
    desc: "มีอู่ซ่อมบำรุงภายใน ดูแลความพร้อมของรถก่อนออกงาน ลดความเสี่ยงรถเสียกลางทาง และช่วยให้งานส่งมอบไม่สะดุด",
    upload: "service3.png",
  },
  {
    image: "/service4.png",
    title: "ติดตาม GPS",
    desc: "ติดตามรถด้วย GPS เพื่อดูสถานะ ประสานงานรอบรถ และเพิ่มความมั่นใจให้ลูกค้าเห็นความเคลื่อนไหวของงานได้ชัดเจน",
    upload: "service4.png",
  },
  {
    image: "/service5.png",
    title: "ทีมประสานงาน",
    desc: "ทีมงานประสานงานระหว่างลูกค้า คนขับ และหน้างาน ช่วยแก้ปัญหาเฉพาะหน้า ลดความคลาดเคลื่อน และทำให้งานจบไวขึ้น",
    upload: "service5.png",
  },
  {
    image: "/service6.png",
    title: "ท่าทราย",
    desc: "มีท่าทรายรองรับงานวัสดุ คัดสรรคุณภาพและจัดรอบขนส่งได้สะดวก เหมาะกับงานก่อสร้าง งานถม และงานที่ต้องการวัสดุต่อเนื่อง",
    upload: "service6.png",
  },
];

const vehicleTypes = [
  {
    image: "/truck2.png",
    label: "TRAILER",
    title: "รถเทรลเลอร์",
    desc: "รองรับงานโครงการขนาดใหญ่ งานขนส่งระยะไกล และงานที่ต้องใช้ปริมาณวัสดุสูง เหมาะสำหรับลูกค้าที่ต้องการความต่อเนื่อง ความคุ้มค่า และการควบคุมรอบงานที่แม่นยำ",
    upload: "truck2.png",
    points: ["งานโครงการขนาดใหญ่", "รองรับปริมาณงานสูง", "เหมาะกับงานต่อเนื่อง"],
  },
  {
    image: "/truck3.png",
    label: "TRAILER SET",
    title: "รถพ่วง",
    desc: "เหมาะสำหรับงานขนส่งวัสดุก่อสร้างทั่วไป งานไซต์งาน และงานที่ต้องการความคล่องตัวสูง สามารถวางแผนรอบรถและปรับจำนวนเที่ยวให้เหมาะกับหน้างานได้ดี",
    upload: "truck3.png",
    points: ["คล่องตัวหน้างาน", "วิ่งงานต่อเนื่อง", "ปรับรอบรถได้"],
  },
  {
    image: "/truck4.png",
    label: "SINGLE TRUCK",
    title: "รถตอนเดียว",
    desc: "เหมาะสำหรับพื้นที่จำกัด งานภายในไซต์ งานส่งวัสดุเฉพาะจุด และงานที่ต้องการความยืดหยุ่นในการเข้าถึงหน้างาน ลดข้อจำกัดด้านพื้นที่และช่วยให้งานเดินต่อได้เร็วขึ้น",
    upload: "truck4.png",
    points: ["เหมาะกับพื้นที่จำกัด", "เข้าหน้างานง่าย", "ยืดหยุ่นสูง"],
  },
];

const galleryItems = [
  { image: "/gallery1.png", title: "ภาพหลักของผลงาน", desc: "ใช้เป็นภาพยาวหลัก เช่น ขบวนรถ หน้างานใหญ่ หรือภาพที่อยากให้เด่นที่สุด", upload: "gallery1.png" },
  { image: "/gallery2.png", title: "ท่าทราย", desc: "เพิ่มภาพท่าทราย พื้นที่โหลด หรือบรรยากาศการจัดการวัสดุ", upload: "gallery2.png" },
  { image: "/gallery3.png", title: "อู่ซ่อมบำรุง", desc: "เพิ่มภาพอู่ ช่าง หรือการดูแลรถภายในบริษัท", upload: "gallery3.png" },
  { image: "/gallery4.png", title: "ทีมงาน / หน้างาน", desc: "เพิ่มภาพทีมงาน คนขับ หรือบรรยากาศการทำงานจริง", upload: "gallery4.png" },
];

const partners = [
  { image: "/partner1.png", upload: "partner1.png" },
  { image: "/partner2.png", upload: "partner2.png" },
  { image: "/partner3.png", upload: "partner3.png" },
  { image: "/partner4.png", upload: "partner4.png" },
  { image: "/partner5.png", upload: "partner5.png" },
  { image: "/partner6.png", upload: "partner6.png" },
  { image: "/partner7.png", upload: "partner7.png" },
  { image: "/partner8.png", upload: "partner8.png" },
];

const strengths = [
  ["100+", "รถสิบล้อในระบบ", "รองรับงานต่อเนื่อง งานโครงการ และงานที่ต้องใช้รถจำนวนมาก"],
  ["GPS", "ติดตามรถทุกคัน", "ช่วยประสานงาน ดูรอบรถ และลดความคลาดเคลื่อนของหน้างาน"],
  ["อู่", "ซ่อมบำรุงภายใน", "ดูแลความพร้อมของรถ ลดความเสี่ยงจากรถเสียระหว่างขนส่ง"],
  ["ทีม", "ประสานงานจริง", "ดูแลลูกค้า คนขับ และรอบรถให้ทำงานเป็นระบบ"],
  ["ไซต์", "เข้าใจงานก่อสร้าง", "เข้าใจรอบโหลด จุดลงงาน และการจัดรถในไซต์งาน"],
  ["ระบบ", "ทำงานเป็นข้อมูล", "ต่อยอดกับ GPS, LINE, Dashboard และการจัดการภายในได้"],
];

function ImageBox({
  src,
  alt,
  large = false,
}: {
  src: string;
  alt: string;
  large?: boolean;
}) {
  return (
    <div className={large ? "image-slot image-slot-large image-live-wrap" : "image-slot image-live-wrap"}>
      <img src={src} alt={alt} className="image-live" />
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const heroLightRef = useRef<HTMLDivElement | null>(null);
  const [headlightOn, setHeadlightOn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 450);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const el = heroLightRef.current;
    if (!el) return;

    let headlightTriggered = false;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting && !headlightTriggered) {
          headlightTriggered = true;
          setHeadlightOn(true);

          window.setTimeout(() => {
            setHeadlightOn(false);
          }, 1100);

          observer.disconnect();
        }
      },
      { threshold: 0.45 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <main className="page">
      <nav className="nav">
        <div className="nav-inner">
          <a href="#home" className="logo-wrap" aria-label="SAMAINIYOM KHONSONG">
            <div className="logo-frame">
              <img src="/logo.png" alt="SAMAINIYOM KHONSONG" className="logo-img" />
            </div>
            <div className="logo-text">
              SAMAINIYOM KHONSONG
              <span>สมัยนิยม ขนส่งหิน–ทราย</span>
            </div>
          </a>

          <button
            className="hamburger"
            type="button"
            aria-label="เปิดเมนู"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <div className={menuOpen ? "nav-links open" : "nav-links"}>
            <a href="#services" onClick={() => setMenuOpen(false)}>บริการ</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>เกี่ยวกับเรา</a>
            <a href="#owner" onClick={() => setMenuOpen(false)}>เจ้าของธุรกิจ</a>
            <a href="#why" onClick={() => setMenuOpen(false)}>จุดเด่น</a>
            <a href="#fleet" onClick={() => setMenuOpen(false)}>ประเภทรถ</a>
            <a href="#partners" onClick={() => setMenuOpen(false)}>พาร์ทเนอร์</a>
            <a href="#gallery" onClick={() => setMenuOpen(false)}>แกลลอรี่</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>ติดต่อ</a>
            <a href="#driver" onClick={() => setMenuOpen(false)}>สมัครขับรถ</a>
            <a href="https://line.me/ti/p/" className="nav-quote nav-line-quote" onClick={() => setMenuOpen(false)}><span className="line-logo-nav">LINE</span> ติดต่อกับแอดมิน</a>
          </div>
        </div>
      </nav>

      <section id="home" className="hero motion-fade motion-hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" />ขนส่งหิน–ทรายสำหรับงานจริงหน้างาน</div>
          <h1>
            ขนส่งหิน–ทราย
            <br />
            <span>รวดเร็ว เชื่อถือได้</span>
          </h1>
          <p className="hero-desc">
            SAMAINIYOM KHONSONG ให้บริการขนส่งหิน ทราย และวัสดุก่อสร้างสำหรับงานจริงหน้างาน
            ด้วยรถสิบล้อกว่า 100 คัน วางแผนรอบรถเป็นระบบ ติดตามด้วย GPS ทุกคัน
            พร้อมทีมประสานงานและอู่ซ่อมบำรุงภายใน เพื่อให้งานส่งมอบต่อเนื่อง ตรงเวลา และตรวจสอบได้
          </p>
          <div className="service-area">📍 ให้บริการ: กรุงเทพฯ / ปริมณฑล / ภาคกลาง / ตามพื้นที่ตกลง</div>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#quote">ขอใบเสนอราคาทันที →</a>
            <a className="btn btn-secondary" href="#fleet">ดูประเภทรถ</a>
          </div>
        </div>

        <div className="hero-visual clean-hero-visual" ref={heroLightRef}>
          <div className="upload-hero-card hero-float-card">
            <div className="upload-glow" />
            <div className="upload-card-top"><span>HERO IMAGE</span><b>อัปโหลดเองได้</b></div>
            <div className={headlightOn ? "hero-headlights headlight-play" : "hero-headlights"} aria-hidden="true">
              <span className="headlight-beam headlight-beam-left"></span>
              <span className="headlight-beam headlight-beam-right"></span>
              <span className="headlight-core headlight-core-left"></span>
              <span className="headlight-core headlight-core-right"></span>
            </div>
            <ImageBox large src="/truck1.png" alt="ภาพหลักรถบรรทุกสมัยนิยม ขนส่ง" />
          </div>
        </div>
      </section>

      <section id="services" className="section motion-fade">
        <div className="section-head">
          <div><div className="kicker">OUR SERVICES</div><h2>บริการของเรา</h2></div>
          <p className="section-desc">บริการหลักของบริษัทออกแบบมาเพื่อรองรับงานหน้างานจริง ตั้งแต่วัสดุ รถขนส่ง การประสานงาน ไปจนถึงการติดตามสถานะ เพื่อให้ลูกค้าทำงานต่อได้อย่างมั่นใจ</p>
        </div>
        <div className="service-grid">
          {services.map((item) => (
            <article className="service-card service-card-clean" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="section motion-fade">
        <div className="section-head">
          <div><div className="kicker">ABOUT US</div><h2>เกี่ยวกับเรา</h2></div>
          <p className="section-desc">สมัยนิยม ขนส่ง คือผู้ให้บริการขนส่งหิน–ทรายที่เข้าใจงานก่อสร้างจริง เน้นรถพร้อม ทีมพร้อม และข้อมูลชัดเจน เพื่อให้ลูกค้าคุมต้นทุน เวลา และความต่อเนื่องของงานได้ดีขึ้น</p>
        </div>
        <div className="about-wrap">
          <div className="about-panel">
            <img src="/logo.png" alt="SAMAINIYOM KHONSONG" className="about-logo-large" />
            <h3>SAMAINIYOM KHONSONG</h3>
            <p>เราให้บริการขนส่งหิน ทราย และวัสดุก่อสร้างครบวงจร โดยมีรถสิบล้อในระบบจำนวนมาก ทีมประสานงาน ระบบติดตามรถ และอู่ดูแลรถภายใน เพื่อให้ลูกค้าได้รับบริการที่ต่อเนื่อง ตรวจสอบได้ และพร้อมรองรับงานขนาดใหญ่</p>
          </div>
          <div className="timeline about-history-merged">
            <div className="timeline-item"><strong>1. รับรายละเอียดงาน</strong><span>ลูกค้าแจ้งต้นทาง ปลายทาง ประเภทวัสดุ และจำนวนเที่ยวที่ต้องการ</span></div>
            <div className="timeline-item"><strong>2. วางแผนรถ</strong><span>ทีมงานตรวจสอบรถพร้อมใช้งาน วางรอบรถ และประสานงานคนขับ</span></div>
            <div className="timeline-item"><strong>3. ติดตามการขนส่ง</strong><span>ติดตามรถด้วย GPS และดูแลการสื่อสารระหว่างงาน</span></div>
            <div className="timeline-item"><strong>4. ส่งงานถึงปลายทาง</strong><span>เน้นความตรงเวลา ความเรียบร้อย และลดปัญหาหน้างานสะดุด</span></div>
            <div className="timeline-item history-inline"><strong>ความเป็นมา</strong><span>จากธุรกิจขนส่งหน้างานจริง สู่ระบบขนส่งที่มีรถ ทีมงาน GPS และอู่ซ่อมบำรุง รองรับงานต่อเนื่องได้อย่างเป็นระบบ</span></div>
          </div>
        </div>
      </section>

      <section id="owner" className="section owner-section motion-fade">
        <div className="section-head">
          <div><div className="kicker">OWNER</div><h2>เจ้าของธุรกิจ</h2></div>
          <p className="section-desc">พื้นที่สำหรับเล่าแนวคิด วิสัยทัศน์ และมาตรฐานการทำงานของผู้บริหารสมัยนิยม ขนส่ง</p>
        </div>
        <div className="owner-card">
          <div className="owner-photo-slot owner-photo-live"><img src="/owner.png" alt="คุณอาคม สมัยนิยม เจ้าของธุรกิจ" /></div>
          <div className="owner-content">
            <h3>ขับเคลื่อนธุรกิจด้วยระบบ ความรับผิดชอบ และความตรงเวลา</h3>
            <h4 className="owner-name">คุณอาคม สมัยนิยม</h4>
            <span className="owner-role">Owner / ผู้บริหารสมัยนิยม ขนส่ง</span>
            <p>
              ภายใต้การดูแลของคุณอาคม สมัยนิยม เราให้ความสำคัญกับงานขนส่งที่ตรวจสอบได้ รถพร้อมใช้งาน
              ทีมงานประสานงานชัดเจน และมาตรฐานการส่งมอบที่ลูกค้าไว้วางใจได้ในทุกเที่ยวงาน
            </p>
            <div className="owner-points">
              <span>✓ เน้นความปลอดภัย</span>
              <span>✓ ทำงานเป็นระบบ</span>
              <span>✓ ดูแลลูกค้าและคนขับ</span>
            </div>
          </div>
        </div>
      </section>

      <section id="why" className="why-section">
        <div className="section">
          <div className="section-head">
            <div><div className="kicker">WHY CHOOSE US</div><h2>จุดเด่นของเรา</h2></div>
            <p className="section-desc">ไม่ใช่แค่มีรถ แต่ต้องมีระบบ คนดูแล และความพร้อมในการแก้ปัญหาหน้างานจริง</p>
          </div>
          <div className="why-grid">
            {strengths.map(([no, title, desc]) => (
              <article className="why-card" key={title}><b>{no}</b><h3>{title}</h3><p>{desc}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section id="fleet" className="section premium-fleet motion-fade">
        <div className="premium-fleet-head compact-head">
          <div>
            <div className="kicker">VEHICLE TYPES</div>
            <h2>ประเภทรถที่รองรับงานจริง</h2>
            <p>เลือกรถให้เหมาะกับลักษณะงาน ลดเวลารอหน้างาน คุมรอบขนส่งได้ดีขึ้น และช่วยให้ลูกค้าวางแผนงานได้มั่นใจมากกว่าเดิม</p>
          </div>
          <a className="btn btn-primary" href="#quote">ขอใบเสนอราคา</a>
        </div>

        <div className="vehicle-type-grid">
          {vehicleTypes.map((item) => (
            <article className="vehicle-type-card vehicle-type-card-pro" key={item.title}>
              <ImageBox src={item.image} alt={item.title} />
              <div className="vehicle-content">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <div className="vehicle-points">
                  {item.points.map((point) => (
                    <span key={point}>✓ {point}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="partners" className="section partner-section motion-fade">
        <div className="section-head section-head-simple">
          <div><div className="kicker">PARTNERS</div><h2>พาร์ทเนอร์ที่เคยร่วมงาน</h2></div>
        </div>
        <div className="partner-logo-grid">
          {partners.map((item) => (
            <article className="partner-logo-card" key={item.upload}>
              <div className="partner-image-slot partner-image-live" style={{ backgroundImage: `url(${item.image})` }} />
            </article>
          ))}
        </div>
      </section>

      <section id="gallery" className="section gallery-section motion-fade">
        <div className="section-head">
          <div><div className="kicker">GALLERY</div><h2>แกลลอรี่ผลงาน</h2></div>
          <p className="section-desc">ภาพหลัก 1 ช่องอัตราส่วน 1:2 และภาพย่อย 3 ช่องสี่เหลี่ยมจัตุรัส พร้อมคำอธิบายใต้ภาพ</p>
        </div>

        <div className="gallery-layout">
          <article className="gallery-feature-card">
            <div className="gallery-feature-image gallery-image-live" style={{ backgroundImage: `url(${galleryItems[0].image})` }} />
            <div className="gallery-text">
              <strong>{galleryItems[0].title}</strong>
              <span>{galleryItems[0].desc}</span>
            </div>
          </article>

          <div className="gallery-small-grid">
            {galleryItems.slice(1).map((item) => (
              <article className="gallery-small-card" key={item.upload}>
                <div className="gallery-small-image gallery-image-live" style={{ backgroundImage: `url(${item.image})` }} />
                <div className="gallery-text">
                  <strong>{item.title}</strong>
                  <span>{item.desc}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="driver" className="section">
        <div className="driver-box">
          <div>
            <div className="kicker driver-kicker">JOIN OUR TEAM</div>
            <h2>สมัครขับรถกับสมัยนิยม</h2>
            <p className="driver-desc">เรามองหาคนขับที่มีวินัย ดูแลรถได้ดี สื่อสารชัดเจน และพร้อมเติบโตไปกับระบบขนส่งที่เป็นมืออาชีพ</p>
            <div className="driver-list"><div>✓ มีประสบการณ์ขับรถสิบล้อ</div><div>✓ มีความรับผิดชอบและตรงต่อเวลา</div><div>✓ ดูแลรถและปฏิบัติตามกฎความปลอดภัย</div></div>
          </div>
          <div className="driver-card">
            <h3>เปิดรับสมัครพนักงานขับรถ</h3>
            <p>สนใจสมัครงาน สามารถติดต่อฝ่ายบุคคล หรือส่งข้อมูลเบื้องต้นเพื่อให้ทีมงานติดต่อกลับ</p>
            <a className="btn btn-primary" href="#contact">สมัคร / ติดต่อ HR</a>
          </div>
        </div>
      </section>

      <section id="contact" className="section">
        <div className="section-head">
          <div><div className="kicker">CONTACT</div><h2>ติดต่อเรา</h2></div>
          <p className="section-desc">ติดต่อสอบถามงานขนส่ง พื้นที่ให้บริการ จำนวนรถ หรือขอใบเสนอราคา ทีมงานพร้อมประสานงานให้</p>
        </div>
        <div className="contact-wrap">
          <div className="contact-card">
            <h3>ช่องทางติดต่อ</h3>
            <div className="contact-line contact-line-icon">
              <span className="contact-icon contact-icon-phone" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M6.6 10.8c1.6 3.1 3.5 5 6.6 6.6l2.2-2.2c.3-.3.8-.4 1.2-.3 1.3.4 2.6.6 4 .6.7 0 1.2.5 1.2 1.2v3.5c0 .7-.5 1.2-1.2 1.2C10.6 22 2 13.4 2 2.4 2 1.7 2.5 1.2 3.2 1.2h3.5c.7 0 1.2.5 1.2 1.2 0 1.4.2 2.7.6 4 .1.4 0 .9-.3 1.2l-1.6 3.2Z" /></svg>
              </span>
              โทร: 080-000-0000
            </div>
            <div className="contact-line contact-line-line"><span className="line-logo-mini">LINE</span> LINE OA: @samainiyom</div>
            <div className="contact-line contact-line-icon">
              <span className="contact-icon contact-icon-map" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M12 2C8.1 2 5 5.1 5 9c0 5.3 7 13 7 13s7-7.7 7-13c0-3.9-3.1-7-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5Z" /></svg>
              </span>
              พื้นที่ให้บริการ: กรุงเทพฯ / ปริมณฑล / ภาคกลาง / ตามตกลง
            </div>
            <div className="contact-line contact-line-icon">
              <span className="contact-icon contact-icon-office" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M4 21V3h10v4h6v14h-7v-4H9v4H4Zm3-3h2v-2H7v2Zm0-4h2v-2H7v2Zm0-4h2V8H7v2Zm0-4h2V4H7v2Zm4 8h2v-2h-2v2Zm0-4h2V8h-2v2Zm0-4h2V4h-2v2Zm4 12h2v-2h-2v2Zm0-4h2v-2h-2v2Zm0-4h2V8h-2v2Z" /></svg>
              </span>
              สถานที่ตั้งบริษัท: ต.ทุ่งลูกนก อ.กำแพงแสน จ.นครปฐม
            </div>
            <div className="contact-line contact-line-icon">
              <span className="contact-icon contact-icon-clock" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 .1 0H12Zm1 5v4.4l3.4 2.1-1.1 1.8-4.3-2.6V7h2Z" /></svg>
              </span>
              เวลาทำการ: ติดต่อประสานงานได้ทุกวัน
            </div>
            <div className="hero-actions contact-actions">
              <a className="btn btn-primary" href="tel:0800000000">โทรเลย</a>
              <a className="btn btn-secondary btn-line" href="https://line.me/ti/p/"><span className="line-logo-mini">LINE</span> แอด LINE</a>
            </div>
          </div>

          <div id="quote" className="contact-card quote-card">
            <h3>ขอใบเสนอราคา</h3>
            <form className="quote-form">
              <input className="input" placeholder="ชื่อผู้ติดต่อ / บริษัท" />
              <input className="input" placeholder="เบอร์โทรศัพท์" />
              <input className="input" placeholder="ต้นทาง" />
              <input className="input" placeholder="ปลายทาง" />
              <textarea className="input" placeholder="รายละเอียดงาน เช่น ประเภทวัสดุ จำนวนเที่ยว วันที่ต้องการใช้รถ" />
              <button className="btn btn-primary" type="button">ส่งข้อมูลให้ทีมงาน</button>
            </form>
          </div>
        </div>
      </section>

      <footer className="footer">
        <b>SAMAINIYOM KHONSONG</b>
        <span>สมัยนิยม ขนส่ง | ขนส่งหิน–ทราย | รถสิบล้อ | งานโครงการ | วัสดุก่อสร้าง</span>
      </footer>
      {showTop && (
        <button
          className="scroll-top"
          type="button"
          aria-label="เลื่อนขึ้นบนสุด"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          ↑
        </button>
      )}
    </main>
  );
}
