document.addEventListener("DOMContentLoaded", () => {
  const user = JSON.parse(localStorage.getItem("currentUser"));
  if (!user) {
    window.location.href = "index.html";
    return;
  }

  // عرض بيانات الحساب
  document.getElementById("fullName").textContent = `${user.firstName} ${user.lastName}`;
  document.getElementById("gameName").textContent = user.gameName;
  document.getElementById("userId").textContent = user.id;
  document.getElementById("matchCount").textContent = user.matches || 0;
  document.getElementById("level").textContent = user.level || "مبتدئ";
  document.getElementById("points").textContent = user.points || 0;
  document.getElementById("pointsBadge").textContent = `${user.points || 0} ⭐`;
  document.getElementById("profileImage").src = user.avatar || "images/default-avatar.jpeg";

  // إظهار نافذة الحساب عند الضغط على الصورة
  const profileIcon = document.getElementById("profileIcon");
  const profilePanel = document.getElementById("profilePanel");
  profileIcon.addEventListener("click", () => {
    profilePanel.style.display = profilePanel.style.display === "block" ? "none" : "block";
  });

  // تسجيل الخروج
  document.getElementById("logoutBtn").addEventListener("click", () => {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
  });
});
function getQuestionsForLevel(level) {
  const usedIdsGlobal = new Set(JSON.parse(localStorage.getItem('kwb_used_questions') || '[]'));

  let pool;
  switch(level) {
    case "مبتدئ":
      pool = [...QUESTION_POOL.easy, ...QUESTION_POOL.medium];
      break;
    case "لاعب":
      pool = [...QUESTION_POOL.easy, ...QUESTION_POOL.medium];
      break;
    case "محترف":
      pool = [...QUESTION_POOL.medium, ...QUESTION_POOL.hard];
      break;
    case "أسطورة":
      pool = [...QUESTION_POOL.hard];
      break;
    case "أسطورة عالمية":
      pool = [...QUESTION_POOL.hard, ...QUESTION_POOL.advanced];
      break;
    default:
      pool = [...QUESTION_POOL.easy];
  }

  // استبعاد الأسئلة المستخدمة
  const available = pool.filter(q => !usedIdsGlobal.has(q.id));

  // اختيار 10 أسئلة عشوائية
  return shuffle(available).slice(0, 10);
}


