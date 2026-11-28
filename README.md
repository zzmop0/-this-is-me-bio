# zzmop — Bio Website

เว็บไซต์ Bio แบบ Static สไตล์ Anime / Kawaii ไม่มีปุ่มแก้ไขให้ผู้เข้าชม ทุกอย่างตั้งค่าจากโค้ด

## ไฟล์ในโปรเจกต์
- `index.html` — โครงหน้าเว็บ
- `style.css` — รูปแบบและธีม
- `config.js` — ชื่อ Bio รูป เพลง และลิงก์โซเชียล
- `app.js` — การทำงานของเพลงและไอคอน
- `assets/avatar.jpg` — รูปโปรไฟล์ที่ส่งมา
- `assets/background.jpg` — รูปพื้นหลังที่ส่งมา
- `assets/favorite-song.mp3` — เพลงที่ส่งมา

## แก้ข้อมูล
เปิด `config.js` แล้วแก้ `socials` ให้เป็นลิงก์ Instagram, Discord และ Facebook จริงของคุณ ส่วนชื่อ รูปพื้นหลัง และเพลงตั้งค่าไว้ตามที่ส่งมาแล้ว

## อัปโหลดขึ้น GitHub Pages ฟรี
1. แตกไฟล์ ZIP
2. เข้า Repository ของคุณบน GitHub
3. ลบไฟล์เว็บเวอร์ชันเก่าใน Repository หรือแทนที่ด้วยไฟล์ในโฟลเดอร์นี้
4. อัปโหลดไฟล์และโฟลเดอร์ `assets` ทั้งหมดไว้ที่หน้าแรกของ Repository (root)
5. เข้า Settings → Pages
6. เลือก Deploy from a branch, Branch `main`, Folder `/(root)` แล้วกด Save
7. รอ GitHub Pages เผยแพร่เว็บ

## เปิดทดสอบบน Android
แตก ZIP แล้วเปิดโฟลเดอร์ด้วย Acode จากนั้นเปิด `index.html` ผ่าน Preview หรือ Local Server

หมายเหตุ: ควรใช้ไฟล์เพลงที่คุณมีสิทธิ์ใช้งาน และเพลงจะเริ่มเล่นเมื่อกดปุ่ม Play เท่านั้น
