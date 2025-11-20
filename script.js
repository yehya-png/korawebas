document.addEventListener("DOMContentLoaded", () => {

  // دالة لتوليد معرف فريد لكل لاعب
  function generateId() {
    return 'id-' + Math.random().toString(36).substr(2, 9);
  }

  // إنشاء حساب جديد
  const signupForm = document.getElementById("signupForm");
  const signupMsg = document.getElementById("signupMsg");

  if (signupForm) {
    signupForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const firstName = document.getElementById("firstName").value.trim();
      const lastName = document.getElementById("lastName").value.trim();
      const gameName = document.getElementById("gameName").value.trim();
      const password = document.getElementById("password").value.trim();

      if (!firstName || !lastName || !gameName || !password) {
        signupMsg.textContent = "❌ من فضلك أكمل كل الحقول";
        signupMsg.style.color = "red";
        return;
      }

      const users = JSON.parse(localStorage.getItem("kwb_users") || "[]");
      const exists = users.find(u => u.gameName.toLowerCase() === gameName.toLowerCase());

      if (exists) {
        signupMsg.textContent = "❌ اسم اللعبة مستخدم بالفعل";
        signupMsg.style.color = "red";
        return;
      }

      const newUser = {
        id: generateId(), // ← المعرّف الفريد
        firstName,
        lastName,
        gameName,
        password,
        matches: 0,
        level: "مبتدئ",
        friends: []
      };

      users.push(newUser);
      localStorage.setItem("kwb_users", JSON.stringify(users));
      localStorage.setItem("currentUser", JSON.stringify(newUser));

      // التحويل للصفحة الرئيسية
      window.location.href = "home.html";
    });
  }

  // تسجيل الدخول
  const loginForm = document.getElementById("loginForm");
  const loginMsg = document.getElementById("loginMsg");

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const gameName = document.getElementById("loginGameName").value.trim();
      const password = document.getElementById("loginPassword").value.trim();

      if (!gameName || !password) {
        loginMsg.textContent = "❌ أدخل اسم اللعبة وكلمة المرور";
        loginMsg.style.color = "red";
        return;
      }

      const users = JSON.parse(localStorage.getItem("kwb_users") || "[]");
      const user = users.find(u => u.gameName.toLowerCase() === gameName.toLowerCase() && u.password === password);

      if (!user) {
        loginMsg.textContent = "❌ اسم اللعبة أو كلمة المرور غير صحيحة";
        loginMsg.style.color = "red";
        return;
      }

      localStorage.setItem("currentUser", JSON.stringify(user));

      // التحويل للصفحة الرئيسية
      window.location.href = "home.html";
    });
  }
});



