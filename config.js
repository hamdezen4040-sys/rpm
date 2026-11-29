// ===== إعدادات الموقع: عدّل القيم دي بس =====
export const CFG = {
  // 1) الصق هنا إعدادات الويب بتاعة فاير بيس (من Project settings > Your apps)
  firebase: {
    apiKey: "AIzaSyD6liZ-NQSDptviJD-HgeIYs0ZGROJvPUY",
    authDomain: "rpm-2026.firebaseapp.com",
    projectId: "rpm-2026",
    storageBucket: "rpm-2026.firebasestorage.app",
    messagingSenderId: "123490421462",
    appId: "1:123490421462:web:21c8a4f3d307cd0522d777"
  },

  // 2) إيميل الأدمن (نفس اللي هتضيفه في Authentication، بحروف صغيرة)
  adminEmail: "hamdezen4040@gmail.com",

  // 3) رفع الصور (اختار واحد، أو سيبهم فاضيين وهتلصق روابط الصور):
  //    أ) Cloudinary (مجاني وبدون كارت): اكتب cloud name واسم الـ unsigned preset
  cloud: "",
  preset: "",
  //    ب) Firebase Storage (محتاج خطة Blaze): خليها true
  storage: false
};
