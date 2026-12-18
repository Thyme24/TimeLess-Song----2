# 🎵 Apple Music ByThyme

โปรเจกต์เครื่องเล่นเพลงบนเว็บ (Web Music Player) ที่ได้รับแรงบันดาลใจในการออกแบบจาก **Apple Music** มาพร้อมกับดีไซน์แบบ **Glassmorphism** ที่ทันสมัย และพื้นหลังวิดีโอแบบไดนามิก (Dynamic Video Background) ที่เปลี่ยนไปตามเพลงที่กำลังเล่นอยู่

---

## ✨ ฟีเจอร์เด่น (Features)

- **Glassmorphism UI:** การ์ดเครื่องเล่นเพลงโปร่งแสงพร้อมเอฟเฟกต์เบลอพื้นหลัง (`backdrop-filter`) และแอนิเมชันที่นุ่มนวล
- **Dynamic Video Background:** วิดีโอพื้นหลัง (MV/Lyric Video) จะเล่นและเปลี่ยนตามเพลงที่เลือกโดยอัตโนมัติพร้อมเอฟเฟกต์ Fade
- **Interactive Controls:**
  - ปุ่ม Play / Pause, Next / Previous (กด Previous หลังเพลงเล่นเกิน 3 วินาทีจะเริ่มเพลงเดิมใหม่)
  - แถบ Progress Bar ที่สามารถคลิกเพื่อเลื่อนไปยังช่วงเวลาที่ต้องการได้
  - จุดบอกสถานะเพลย์ลิสต์ (Playlist Dots) ด้านล่างที่คลิกเพื่อสลับเพลงได้ทันที
- **Keyboard Shortcuts:**
  - `Spacebar` : เล่น / หยุดเพลง (Play / Pause)
  - `←` (Arrow Left) : ย้อนกลับ 5 วินาที
  - `→` (Arrow Right) : กรอไปข้างหน้า 5 วินาที

---

## 🎧 รายชื่อเพลงในเพลย์ลิสต์ (Playlist)

| # | ชื่อเพลง (Title) | ศิลปิน (Artist) | อัลบั้ม (Album) |
| :-: | :--- | :--- | :--- |
| 1 | **Timeless** | The Weeknd & Playboi Carti | Hurry Up Tomorrow |
| 2 | **Rockstar** | Post Malone ft. 21 Savage | beerbongs & bentleys |
| 3 | **One Of The Girls** | The Weeknd, JENNIE, Lily-Rose Depp | The Idol Episode 4 |
| 4 | **SICKO MODE** | Travis Scott ft. Drake | ASTROWORLD |
| 5 | **MIST** | Mist · EsDeeKid · Rico Ace | Rebel |
| 6 | **Taste** | Tyga ft. Offset | Legendary |
| 7 | **Price Tag** | 1MILL | NGU2 |
| 8 | **CAN'T TELL ME NUTTIN'** | FIIXD X 1MILL | 1000 CHASER |

---

## 📂 โครงสร้างโปรเจกต์ (Project Structure)

```text
TimeLess Song/
├── index.html          # หน้าเว็บหลัก (รวม HTML, CSS และ JS สำหรับรันโปรแกรม)
├── main.css            # ไฟล์สไตล์สำรอง / แยกส่วน
├── script.js           # ไฟล์สคริปต์สำรอง / แยกส่วน
├── favicon.ico         # ไอคอนเว็บไซต์
├── *.mp3               # ไฟล์เสียงเพลงทั้งหมด
├── *.mp4               # ไฟล์วิดีโอพื้นหลัง (MV / Lyric Video)
└── *.PNG / *.jpg / *.jfif # ไฟล์รูปภาพหน้าปกอัลบั้ม
```

---

## 🚀 วิธีใช้งาน (Getting Started)

1. **โคลนโปรเจกต์** หรือดาวน์โหลดไฟล์ทั้งหมดไปไว้ในโฟลเดอร์เดียวกัน
   ```bash
   git clone https://github.com/your-username/your-repo-name.git
   ```
2. **เปิดใช้งาน:** สามารถดับเบิลคลิกเปิดไฟล์ `index.html` ด้วยเว็บเบราว์เซอร์ (เช่น Chrome, Edge, Safari) ได้ทันที หรือใช้งานผ่าน **Live Server** บน VS Code เพื่อประสิทธิภาพที่ดีที่สุด

---

## ➕ วิธีเพิ่มหรือลบเพลง

คุณสามารถแก้ไขรายการเพลงได้โดยตรงที่ตัวแปร `playlist` ภายในแท็ก `<script>` ของไฟล์ `index.html`:

```javascript
const playlist = [
  {
    title:  "ชื่อเพลง",
    artist: "ชื่อศิลปิน",
    album:  "ชื่ออัลบั้ม",
    src:    "ชื่อไฟล์เสียง.mp3",
    art:    "ชื่อไฟล์รูปปก.png",
    video:  "ชื่อไฟล์วิดีโอพื้นหลัง.mp4",
  },
  // เพิ่มเพลงถัดไปตรงนี้...
];
```

---

## 🛠️ เทคโนโลยีที่ใช้ (Built With)

- **HTML5** (Audio & Video API)
- **CSS3** (Glassmorphism, Flexbox, Animations)
- **Vanilla JavaScript** (DOM Manipulation & Event Handling)
- **Google Fonts:** [Outfit](https://fonts.google.com/specimen/Outfit)

---

## 📝 หมายเหตุ (Notes)

- ในการอัปโหลดขึ้น GitHub หากไฟล์ `.mp4` หรือ `.mp3` มีขนาดใหญ่เกิน 100MB อาจต้องใช้งาน **Git LFS** หรือลดขนาดไฟล์ก่อน Push
- ไฟล์เสียง, วิดีโอ และรูปภาพหน้าปกที่ใช้ในโปรเจกต์นี้เป็นเพียงการสาธิตเพื่อการศึกษาและการออกแบบ UI เท่านั้น ลิขสิทธิ์ทั้งหมดเป็นของศิลปินและค่ายเพลงเจ้าของผลงาน

---

Made with ❤️ by **Thyme**