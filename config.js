// ตั้งค่าทั้งหมดของเว็บไซต์ในไฟล์นี้เท่านั้น
// ผู้เข้าชมจะไม่มีปุ่มแก้ไขหน้าเว็บ
const SITE_CONFIG = {
  title: "zzmop",
  name: "zzmop",
  bio: "⊹₊˚‧︵‿₊୨ᰔ୧₊‿︵‧˚₊⊹",

  avatar: "assets/avatar.jpg",
  background: "assets/background.jpg",

  tags: [
    { icon: "sparkles", text: "Just being me" },
    { icon: "heart", text: "Anime lover" }
  ],

  music: {
    title: "คิดถึง",
    artist: "Silly Fools",
    file: "assets/favorite-song.mp3"
  },

  // ใส่ลิงก์จริงของคุณแทนตัวอย่างด้านล่างได้ในไฟล์นี้
  socials: [
    { name: "Instagram", icon: "instagram", url: "https://instagram.com/yourname" },
    { name: "Discord", icon: "message-circle", url: "https://discord.com/users/your-id" },
    { name: "Facebook", icon: "facebook", url: "https://facebook.com/yourname" }
  ]
};
