var now = new Date();
var dayNum = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
document.getElementById('j-day').innerText = 'J' + dayNum;

var userName = localStorage.getItem('app_user') || 'طالب';
var xp = parseInt(localStorage.getItem('app_xp')) || 0;
var weeklyFocusMins = parseInt(localStorage.getItem('app_week_mins')) || 0;
var mondayDate = new Date(now);
mondayDate.setDate(now.getDate() - ((now.getDay() + 6) % 7));
var currentWeekKey = mondayDate.getFullYear() + '-' + (mondayDate.getMonth() + 1) + '-' + mondayDate.getDate();

if (localStorage.getItem('app_week_key') !== currentWeekKey) {
  weeklyFocusMins = 0;
  localStorage.setItem('app_week_key', currentWeekKey);
  localStorage.setItem('app_week_mins', 0);
}
var totalFocusMins = parseInt(localStorage.getItem('app_total_mins')) || 0;
var moods = JSON.parse(localStorage.getItem('app_moods')) || {};
var dailyLog = JSON.parse(localStorage.getItem('app_daily_log')) || {};
var dailyTasksLog = JSON.parse(localStorage.getItem('app_daily_tasks')) || {};
var events = JSON.parse(localStorage.getItem('app_events')) || [];
var tasks = JSON.parse(localStorage.getItem('app_tasks')) || [];

function saveData() {
  localStorage.setItem('app_daily_tasks', JSON.stringify(dailyTasksLog));
  localStorage.setItem('app_user', userName);
  localStorage.setItem('app_xp', xp);
  localStorage.setItem('app_events', JSON.stringify(events));
  localStorage.setItem('app_tasks', JSON.stringify(tasks));
  localStorage.setItem('app_week_mins', weeklyFocusMins);
  localStorage.setItem('app_total_mins', totalFocusMins);
  localStorage.setItem('app_moods', JSON.stringify(moods));
  localStorage.setItem('app_daily_log', JSON.stringify(dailyLog));
}

var filter = 'Tous';
var selectedDay = (now.getDay() + 6) % 7;
var currentTheme = localStorage.getItem('app_theme') || '#6c5ce7';
var THEMES = [
  { name: 'Classique 💜', c1: '#6c5ce7', c2: '#8e44ad', lvl: 1 },
  { name: 'Nature 🌿', c1: '#00b894', c2: '#00cec9', lvl: 2 },
  { name: 'Océan 🌊', c1: '#0984e3', c2: '#74b9ff', lvl: 3 },
  { name: 'Dark Pro 🌙', c1: '#2d3436', c2: '#636e72', lvl: 4 },
  { name: 'Sunset 🌅', c1: '#e17055', c2: '#fdcb6e', lvl: 5 },
  { name: 'Sakura 🌸', c1: '#e84393', c2: '#fd79a8', lvl: 6 },
  { name: 'Émeraude 💎', c1: '#009432', c2: '#A3CB38', lvl: 8 },
  { name: 'Royal Gold 👑', c1: '#f39c12', c2: '#d35400', lvl: 10 }
];
var ANY = "N'importe quand";
var REPS = ['Désactivé', 'Quotidienne', 'Hebdo', 'Week-end', 'Mensuelle', 'Personnalisé'];
var tCustomDays = [];
var REMS = ['Aucun rappel', 'Rappel avant 10 min', 'Rappel avant 15 min', 'Rappel avant 30 min'];
var MONTHS = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];

/* ---------- SYSTÈME MULTI-LANGUES COMPLET (AR, FR, EN, ES, DE) ---------- */
var currentLang = localStorage.getItem('app_lang') || 'fr';

var LANGS = {
  fr: {
    name: '🇫🇷 Français',
    hello: 'Bonjour', lvl: 'Niveau', titles: ['Débutant 🌱', 'Assidu 📚', 'Persévérant 💪', 'Champion 🔥', 'Légende 👑'],
    months: ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'],
    days: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'],
    navAcc: 'Accueil', navFoc: 'Focus', navProf: 'Profil',
    dateImp: '📅 Date importante', myDay: 'Ma journée', addTask: '+ Ajouter une tâche',
    all: 'Tous', studies: 'Études', perso: 'Perso',
    newSess: 'Une nouvelle séance', sessSub: 'Planifiez votre session de révision sur mesure.',
    whatWork: 'Sur quoi allez-vous travailler ?', rhythm: 'RYTHME DE LA SÉANCE', setRhythm: 'Régler le rythme',
    bgLabel: 'Fond d’écran', soundLabel: 'Ambiance sonore 🎧', startSess: '🚀 Commencer la séance',
    myProf: '👤 Mon Profil', profSub: 'Votre espace personnel et paramètres.', settings: '⚙️ Paramètres',
    changePic: '📷 Changer la photo', defFiliere: 'Étudiant motivé',
    lblName: 'Nom et Prénom', lblFiliere: 'Niveau / Filière d’étude', lblEmail: 'Email', lblBio: 'Bio / Mon objectif 🎯',
    saveProf: '💾 Enregistrer mon profil', viewEmail: '📧 Email :', viewLvl: '⭐ Niveau actuel :',
    earnedMed: '🏅 Mes Médailles gagnées :', allMed: '🏅 Mes Médailles (10)',
    moodQ: 'Comment s’est passée ta journée ?', goal15: '🏆 Objectif Semaine : 15h = +20 XP',
    week: 'Semaine', month: 'Mois', year: 'Année', tasksWord: 'Tâches', happyDays: 'Jours 😊',
    editProf: '✏️ Modifier mon profil', darkMode: '🌙 Mode Sombre (Noir)', lightMode: '☀️ Mode Clair (Blanc)',
    langTitle: '🌍 Langue de l’application', switchAcc: '🔄 Changer de compte'
  },
  ar: {
    name: '🇹🇳 العربية',
    hello: 'أهلاً،', lvl: 'المستوى', titles: ['مبتدئ 🌱', 'مجتهد 📚', 'مثابر 💪', 'بطل المراجعة 🔥', 'أسطورة 👑'],
    months: ['جانفي', 'فيفري', 'مارس', 'أفريل', 'ماي', 'جوان', 'جويلية', 'أوت', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
    days: ['إثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت', 'أحد'],
    navAcc: 'الرئيسية', navFoc: 'تركيز', navProf: 'حسابي',
    dateImp: '📅 مواعيد مهمة', myDay: 'برنامجي اليومي', addTask: '+ إضافة مهمة',
    all: 'الكل', studies: 'دراسة', perso: 'شخصي',
    newSess: 'جلسة مراجعة جديدة', sessSub: 'خطّط لوقت مراجعتك بكل تركيز وهدوء.',
    whatWork: 'على شنوة باش تراجع اليوم؟', rhythm: 'إيقاع الجلسة', setRhythm: 'تعديل الوقت والراحة',
    bgLabel: 'خلفية الشاشة', soundLabel: 'الأجواء الصوتية 🎧', startSess: '🚀 ابدأ الجلسة',
    myProf: '👤 ملفي الشخصي', profSub: 'مساحتك الشخصية والإعدادات.', settings: '⚙️ الإعدادات',
    changePic: '📷 تغيير الصورة', defFiliere: 'طالب مجتهد',
    lblName: 'الاسم واللقب', lblFiliere: 'المستوى الدراسي / الشعبة', lblEmail: 'البريد الإلكتروني', lblBio: 'هدفي الدراسي 🎯',
    saveProf: '💾 حفظ الملف الشخصي', viewEmail: '📧 البريد :', viewLvl: '⭐ المستوى الحالي :',
    earnedMed: '🏅 الميداليات المكتسبة :', allMed: '🏅 جميع الميداليات (10)',
    moodQ: 'كيفاش تعدّى نهارك اليوم؟', goal15: '🏆 هدف الأسبوع: 15 ساعة = +20 XP',
    week: 'أسبوع', month: 'شهر', year: 'سنة', tasksWord: 'مهام', happyDays: 'أيام 😊',
    editProf: '✏️ تعديل الملف الشخصي', darkMode: '🌙 الوضع الليلي (أسود)', lightMode: '☀️ الوضع النهاري (أبيض)',
    langTitle: '🌍 لغة التطبيق', switchAcc: '🔄 تغيير الحساب'
  },
  en: {
    name: '🇬🇧 English',
    hello: 'Hello,', lvl: 'Level', titles: ['Beginner 🌱', 'Studious 📚', 'Persistent 💪', 'Study Champ 🔥', 'Legend 👑'],
    months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    navAcc: 'Home', navFoc: 'Focus', navProf: 'Profile',
    dateImp: '📅 Important Dates', myDay: 'My Day', addTask: '+ Add a task',
    all: 'All', studies: 'Studies', perso: 'Personal',
    newSess: 'A new session', sessSub: 'Plan your custom study session to stay focused.',
    whatWork: 'What will you work on?', rhythm: 'SESSION RHYTHM', setRhythm: 'Adjust rhythm',
    bgLabel: 'Wallpaper', soundLabel: 'Ambient Sound 🎧', startSess: '🚀 Start session',
    myProf: '👤 My Profile', profSub: 'Your personal space and settings.', settings: '⚙️ Settings',
    changePic: '📷 Change photo', defFiliere: 'Motivated Student',
    lblName: 'Full Name', lblFiliere: 'Grade / Major', lblEmail: 'Email', lblBio: 'Bio / My Goal 🎯',
    saveProf: '💾 Save profile', viewEmail: '📧 Email:', viewLvl: '⭐ Current Level:',
    earnedMed: '🏅 Earned Medals:', allMed: '🏅 My Medals (10)',
    moodQ: 'How was your day?', goal15: '🏆 Weekly Goal: 15h = +20 XP',
    week: 'Week', month: 'Month', year: 'Year', tasksWord: 'Tasks', happyDays: 'Days 😊',
    editProf: '✏️ Edit profile', darkMode: '🌙 Dark Mode', lightMode: '☀️ Light Mode',
    langTitle: '🌍 App Language', switchAcc: '🔄 Switch account'
  },
  es: {
    name: '🇪🇸 Español',
    hello: 'Hola,', lvl: 'Nivel', titles: ['Principiante 🌱', 'Estudioso 📚', 'Perseverante 💪', 'Campeón 🔥', 'Leyenda 👑'],
    months: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'],
    days: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
    navAcc: 'Inicio', navFoc: 'Enfoque', navProf: 'Perfil',
    dateImp: '📅 Fechas importantes', myDay: 'Mi día', addTask: '+ Añadir tarea',
    all: 'Todos', studies: 'Estudios', perso: 'Personal',
    newSess: 'Una nueva sesión', sessSub: 'Planifica tu sesión de estudio a medida.',
    whatWork: '¿En qué vas a trabajar?', rhythm: 'RITMO DE LA SESIÓN', setRhythm: 'Ajustar ritmo',
    bgLabel: 'Fondo de pantalla', soundLabel: 'Sonido ambiental 🎧', startSess: '🚀 Empezar sesión',
    myProf: '👤 Mi Perfil', profSub: 'Tu espacio personal y ajustes.', settings: '⚙️ Ajustes',
    changePic: '📷 Cambiar foto', defFiliere: 'Estudiante motivado',
    lblName: 'Nombre y Apellido', lblFiliere: 'Nivel / Carrera', lblEmail: 'Correo electrónico', lblBio: 'Bio / Mi objetivo 🎯',
    saveProf: '💾 Guardar perfil', viewEmail: '📧 Correo:', viewLvl: '⭐ Nivel actual:',
    earnedMed: '🏅 Medallas ganadas:', allMed: '🏅 Mis Medallas (10)',
    moodQ: '¿Cómo estuvo tu día?', goal15: '🏆 Meta Semanal: 15h = +20 XP',
    week: 'Semana', month: 'Mes', year: 'Año', tasksWord: 'Tareas', happyDays: 'Días 😊',
    editProf: '✏️ Editar perfil', darkMode: '🌙 Modo Oscuro', lightMode: '☀️ Modo Claro',
    langTitle: '🌍 Idioma de la app', switchAcc: '🔄 Cambiar cuenta'
  },
  de: {
    name: '🇩🇪 Deutsch',
    hello: 'Hallo,', lvl: 'Level', titles: ['Anfänger 🌱', 'Fleißig 📚', 'Ausdauernd 💪', 'Lern-Champion 🔥', 'Legende 👑'],
    months: ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
    days: ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'],
    navAcc: 'Start', navFoc: 'Fokus', navProf: 'Profil',
    dateImp: '📅 Wichtige Termine', myDay: 'Mein Tag', addTask: '+ Aufgabe hinzufügen',
    all: 'Alle', studies: 'Studium', perso: 'Privat',
    newSess: 'Neue Lernsitzung', sessSub: 'Plane deine individuelle Lernsitzung.',
    whatWork: 'Woran möchtest du arbeiten?', rhythm: 'SITZUNGSRHYTHMUS', setRhythm: 'Rhythmus anpassen',
    bgLabel: 'Hintergrundbild', soundLabel: 'Hintergrundklang 🎧', startSess: '🚀 Sitzung starten',
    myProf: '👤 Mein Profil', profSub: 'Dein persönlicher Bereich und Einstellungen.', settings: '⚙️ Einstellungen',
    changePic: '📷 Foto ändern', defFiliere: 'Motivierter Student',
    lblName: 'Vor- und Nachname', lblFiliere: 'Studienfach / Klasse', lblEmail: 'E-Mail', lblBio: 'Bio / Mein Ziel 🎯',
    saveProf: '💾 Profil speichern', viewEmail: '📧 E-Mail:', viewLvl: '⭐ Aktuelles Level:',
    earnedMed: '🏅 Verdiente Medaillen:', allMed: '🏅 Meine Medaillen (10)',
    moodQ: 'Wie war dein Tag?', goal15: '🏆 Wochenziel: 15h = +20 XP',
    week: 'Woche', month: 'Monat', year: 'Jahr', tasksWord: 'Aufgaben', happyDays: 'Tage 😊',
    editProf: '✏️ Profil bearbeiten', darkMode: '🌙 Dunkelmodus', lightMode: '☀️ Hellmodus',
    langTitle: '🌍 App-Sprache', switchAcc: '🔄 Konto wechseln'
  }
};

var tCol = '#e74c3c', tCat = 'Études', tXp = 20, tRep = REPS[0], tTime = ANY, tRem = REMS[0];
var evDate = '', evCol = '#e74c3c', editEvId = null, evName = '';
var calY = now.getFullYear(), calM = now.getMonth();

function pad(n) { return n < 10 ? '0' + n : '' + n; }
function getLevelInfo() {
  var lvl = 1, req = 100, remXp = xp;
  while (remXp >= req) { remXp -= req; lvl++; req += 115; }
  return { lvl: lvl, current: remXp, req: req };
}
function renderWeekDays() {
  var names = (LANGS[currentLang] || LANGS.fr).days;
  var html = '';
  names.forEach(function(n, idx) {
    html += '<div class="day-dot ' + (idx === selectedDay ? 'active' : '') + '" onclick="selectedDay=' + idx + ';renderWeekDays();renderTasks()">' + n + '</div>';
  });
  document.getElementById('week-days').innerHTML = html;
}
function renderProfile() {
  var L = LANGS[currentLang] || LANGS.fr;
  var dateStr = now.getDate() + ' ' + L.months[now.getMonth()] + ' ' + now.getFullYear();
  document.querySelector('.profil h3').innerHTML =
    '<div style="font-size:12px; opacity:0.85; font-weight:normal; margin-bottom:4px;">📅 ' + dateStr + '</div>' +
    L.hello + ' ' + userName + ' 👋 <span style="font-size:14px;cursor:pointer;" onclick="editName()">✏️</span> ' +
    '<span style="font-size:18px;cursor:pointer;margin-left:8px;" onclick="openCadeaux()" title="Cadeaux & Thèmes">🎁</span>';
  var info = getLevelInfo();
  var lvl = info.lvl;
  var indexTitre = Math.min(Math.floor((lvl - 1) / 3), L.titles.length - 1);
  document.getElementById('lvl-txt').innerText = L.lvl + ' ' + lvl + ' • ' + L.titles[indexTitre];
  document.getElementById('xp-fill').style.width = Math.round((info.current / info.req) * 100) + '%';
  document.getElementById('xp-txt').innerText = info.current + ' / ' + info.req + ' XP';
  applyTheme();
}

function editName() {
  var n = prompt('اكتب اسمك:', userName);
  if (n && n.trim() !== '') {
    userName = n.trim();
    saveData();
    renderProfile();
  }
}

function openCadeaux() {
  var myLvl = getLevelInfo().lvl;
  var html = '<h3 style="text-align:center;margin-bottom:12px;">🎁 Mes Cadeaux & Thèmes</h3>';
  THEMES.forEach(function(th) {
    var unlocked = myLvl >= th.lvl;
    html += '<div class="opt" style="display:flex;justify-content:space-between;align-items:center;border-left:6px solid ' + th.c1 + ';" onclick="selectTheme(\'' + th.c1 + '\',' + th.lvl + ')">' +
      '<div><b>' + th.name + '</b><br><small>' + (unlocked ? 'Débloqué ✅' : '🔒 Débloqué au Niveau ' + th.lvl) + '</small></div>' +
      '<span>' + (currentTheme === th.c1 ? 'Actif ⭐' : (unlocked ? 'Choisir' : '🔒')) + '</span></div>';
  });
  html += '<button type="button" class="btn" style="width:100%;margin-top:8px;" onclick="closeSub()">Fermer</button>';
  document.getElementById('box-sub').innerHTML = html;
  document.getElementById('modal-sub').style.display = 'flex';
}

function selectTheme(c1, reqLvl) {
  var myLvl = getLevelInfo().lvl;
  if (myLvl < reqLvl) return alert('🔒 وصل للـ Niveau ' + reqLvl + ' باش تربح الثيم هذا!');
  currentTheme = c1;
  localStorage.setItem('app_theme', currentTheme);
  applyTheme();
  openCadeaux();
}

function applyTheme() {
  var th = THEMES.find(function(x) { return x.c1 === currentTheme; }) || THEMES[0];
  var grad = 'linear-gradient(135deg, ' + th.c1 + ', ' + th.c2 + ')';

  var p1 = document.querySelector('.profil');
  if (p1) p1.style.background = grad;

  document.querySelectorAll('.mood-theme-card').forEach(function(el) {
    el.style.background = grad;
  });

  var p2 = document.getElementById('prof-display-name');
  if (p2 && p2.parentNode) p2.parentNode.style.background = grad;

  var p3 = document.getElementById('week-hours-bar');
  if (p3 && p3.parentNode && p3.parentNode.parentNode) {
    p3.parentNode.parentNode.style.background = grad;
  }

  document.querySelectorAll('.btn').forEach(function(b) {
    if (!b.style.background || (b.style.background.indexOf('rgb(223') === -1 && b.style.background.indexOf('#dfe6e9') === -1 && b.style.background.indexOf('#e74c3c') === -1)) {
      b.style.background = th.c1;
    }
  });
}

var btnEv = document.getElementById('btn-open-ev');
if (btnEv) btnEv.onclick = function() { openEvModal(null); };
var btnTk = document.getElementById('btn-open-task');
if (btnTk) btnTk.onclick = function() { openTaskModal(); };

/* ---------- DATES IMPORTANTES ---------- */

function renderEvents() {
  var html = '';
  events.forEach(function(e) {
    var diff = Math.ceil((new Date(e.date) - new Date().setHours(0, 0, 0, 0)) / 86400000);
    html += '<div class="ev-card" style="border-left-color:' + e.color + '">' +
      '<div><b>' + e.name + '</b><br><small>' + e.date + '</small></div>' +
      '<div><span style="background:' + e.color + ';color:white;padding:4px 10px;border-radius:8px;font-size:12px;margin-right:8px;">- ' + diff + ' Jours</span>' +
      '<button type="button" onclick="openEvModal(' + e.id + ')">✏️</button></div></div>';
  });
  document.getElementById('ev-list').innerHTML = html;
}
function openEvModal(id) {
  editEvId = id;
  evName = '';
  if (id) {
    var ev = events.find(function(x) { return x.id === id; });
    evName = ev.name; evDate = ev.date; evCol = ev.color;
    calY = parseInt(evDate.slice(0, 4)); calM = parseInt(evDate.slice(5, 7)) - 1;
  } else {
    calY = now.getFullYear(); calM = now.getMonth();
    evDate = now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate());
  }

  drawEv();
  document.getElementById('modal-ev').style.display = 'flex';
}
function deleteEv(id) {
  if (confirm('تحب تفسخ الموعد هذا؟')) {
    events = events.filter(function(x) { return x.id !== id; });
    saveData();
    document.getElementById('modal-ev').style.display = 'none';
    renderEvents();
  }
}
function changeMonth(delta) {
  calM += delta;
  if (calM < 0) { calM = 11; calY--; }
  if (calM > 11) { calM = 0; calY++; }
  drawEv();
}

function pickDate(ds) { evDate = ds; drawEv(); }
function pickCol(c) { evCol = c; drawEv(); }

function drawEv() {
  var inp = document.getElementById('ev-inp');
  if (inp) evName = inp.value;
  var first = (new Date(calY, calM, 1).getDay() + 6) % 7;
  var total = new Date(calY, calM + 1, 0).getDate();
  var days = '';
  ['L', 'M', 'M', 'J', 'V', 'S', 'D'].forEach(function(l) { days += '<div><b>' + l + '</b></div>'; });
  for (var i = 0; i < first; i++) days += '<div></div>';
  for (var d = 1; d <= total; d++) {
    var ds = calY + '-' + pad(calM + 1) + '-' + pad(d);
    days += '<div class="cal-day ' + (ds === evDate ? 'sel' : '') + '" onclick="pickDate(\'' + ds + '\')">' + d + '</div>';
  }
  var cols = (['#e74c3c', '#f1c40f', '#2ecc71', '#e67e22'].concat(
    THEMES.filter(function(th) { return th.lvl > 1 && getLevelInfo().lvl >= th.lvl; }).map(function(th) { return th.c1; })
  )).map(function(c) {
    return '<div class="dot ' + (c === evCol ? 'sel' : '') + '" style="background:' + c + '" onclick="pickCol(\'' + c + '\')"></div>';
  }).join('');
  document.getElementById('box-ev').innerHTML =
    '<div style="display:flex;justify-content:space-between;align-items:center">' +
    '<button type="button" class="btn" onclick="changeMonth(-1)">◀</button>' +
    '<h3>' + MONTHS[calM] + ' ' + calY + '</h3>' +
    '<button type="button" class="btn" onclick="changeMonth(1)">▶</button></div>' +
    '<div class="cal-grid">' + days + '</div>' +
    '<input class="inp" id="ev-inp" placeholder="Nom de l\'événement" value="' + evName.replace(/"/g, '&quot;') + '">' +
    '<div class="colors">' + cols + '</div>' +
    '<button type="button" class="btn" onclick="saveEv()">Enregistrer</button> ' +
    '<button type="button" class="btn" style="background:#dfe6e9;color:#2d3436;" onclick="document.getElementById(\'modal-ev\').style.display=\'none\'">Annuler</button>' +
    (editEvId ? ' <button type="button" class="btn" style="background:#e74c3c;" onclick="deleteEv(' + editEvId + ')">Supprimer</button>' : '');
}
function saveEv() {
  var n = document.getElementById('ev-inp').value;
  if (!n) return alert('اكتب الاسم!');
  if (editEvId) {
    var ev = events.find(function(x) { return x.id === editEvId; });
    ev.name = n; ev.date = evDate; ev.color = evCol;
  } else {
    events.push({ id: Date.now(), name: n, date: evDate, color: evCol });
  }
  saveData();
  document.getElementById('modal-ev').style.display = 'none';
  renderEvents();
}

/* ---------- TÂCHES ---------- */

function openTaskModal() {
  tCol = '#e74c3c'; tCat = 'Études'; tXp = 10; tRep = REPS[0]; tTime = ANY; tRem = REMS[0]; tCustomDays = [];
  document.getElementById('box-task').innerHTML =
    '<h3 style="text-align:center">Nouvelle tâche</h3>' +
    '<input class="inp" id="t-inp" placeholder="Titre de la tâche...">' +
    '<small><b>Couleur</b></small><div class="colors">' +
    (['#e74c3c', '#f1c40f', '#2ecc71', '#e67e22'].concat(
      THEMES.filter(function(th) { return th.lvl > 1 && getLevelInfo().lvl >= th.lvl; }).map(function(th) { return th.c1; })
    )).map(function(c) {
      return '<div class="dot ' + (c === tCol ? 'sel' : '') + '" style="background:' + c + '" onclick="tCol=\'' + c + '\';selDot(this)"></div>';
    }).join('') +
    '</div>' +
    '<small><b>Catégorie</b></small><div class="pills">' +
    '<div class="pill sel" onclick="tCat=\'Études\';selPill(this)">📚 Études</div>' +
    '<div class="pill" onclick="tCat=\'Perso\';selPill(this)">🏠 Perso</div>' +
    '</div>' +
    '<small><b>Niveau XP</b></small><div class="pills">' +
    '<div class="pill" onclick="tXp=5;selPill(this)">Facile +5</div>' +
    '<div class="pill sel" onclick="tXp=10;selPill(this)">Moyen +10</div>' +
    '<div class="pill" onclick="tXp=15;selPill(this)">Difficile +15</div>' +
    '</div>' +
    '<div class="row" onclick="openSub(\'rep\')"><b>Répéter</b><span id="r-rep">' + tRep + '</span></div>' +
    '<div class="row" onclick="openSub(\'time\')"><b>Heure</b><span id="r-time">' + tTime + '</span></div>' +
    '<div class="row" onclick="openSub(\'rem\')"><b>Rappel</b><span id="r-rem">' + tRem + '</span></div>' +
    '<button type="button" class="btn" onclick="saveTask()">Ajouter</button> ' +
    '<button type="button" class="btn" style="background:#dfe6e9;color:#2d3436;" onclick="document.getElementById(\'modal-task\').style.display=\'none\'">Annuler</button>';
  document.getElementById('modal-task').style.display = 'flex';
}

function selDot(el) {
  el.parentNode.querySelectorAll('.dot').forEach(function(d) { d.classList.remove('sel'); });
  el.classList.add('sel');
}
function selPill(el) {
  el.parentNode.querySelectorAll('.pill').forEach(function(p) { p.classList.remove('sel'); });
  el.classList.add('sel');
}
function unlockCol(el, c) {
  if (el.innerText === '🔒' && !confirm('🔒 لون مقفول! تحب تفتحو بـ Pub؟')) return;
  el.innerText = ''; tCol = c; selDot(el);
}

function setRep(i) {
  var fullDays = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];
  var todayIdx = (now.getDay() + 6) % 7;
  var targetDate = new Date(now);
  targetDate.setDate(now.getDate() - todayIdx + selectedDay);

  if (i === 5) {
    tCustomDays = [selectedDay];
    var shortDays = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
    document.getElementById('custom-rep-box').innerHTML =
      '<div style="background:#f8f9fa; padding:12px; border-radius:12px; margin-top:8px; text-align:center;">' +
      '<small style="font-weight:bold; display:block; margin-bottom:8px;">Sélectionnez les jours :</small>' +
      '<div style="display:flex; justify-content:space-between; margin-bottom:10px;">' +
      shortDays.map(function(d, idx) {
        return '<div class="day-dot ' + (idx === selectedDay ? 'active' : '') + '" style="width:34px;height:34px;font-size:11px;" onclick="toggleCustomDay(' + idx + ', this)">' + d + '</div>';
      }).join('') +
      '</div><button type="button" class="btn" style="width:100%;" onclick="applyCustomRep()">Valider les jours</button></div>';
    return;
  }

  tCustomDays = [];
  if (i === 0) tRep = 'Désactivé';
  else if (i === 1) tRep = 'Tous les jours';
  else if (i === 2) tRep = 'Toutes les semaines le ' + fullDays[selectedDay];
  else if (i === 3) tRep = 'Tous les week-ends';
  else if (i === 4) tRep = 'Tous les mois le ' + targetDate.getDate();

  document.getElementById('r-rep').innerText = tRep;
  closeSub();
}

function toggleCustomDay(idx, el) {
  var pos = tCustomDays.indexOf(idx);
  if (pos === -1) { tCustomDays.push(idx); el.classList.add('active'); }
  else if (tCustomDays.length > 1) { tCustomDays.splice(pos, 1); el.classList.remove('active'); }
}

function applyCustomRep() {
  var shortDays = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
  tCustomDays.sort();
  tRep = 'Jours : ' + tCustomDays.map(function(i) { return shortDays[i]; }).join(', ');
  document.getElementById('r-rep').innerText = tRep;
  closeSub();
}
function setRem(i) {
  tRem = REMS[i];
  document.getElementById('r-rem').innerText = tRem;
  closeSub();
}
function setTime(v) {
  tTime = v;
  document.getElementById('r-time').innerText = tTime;
  closeSub();
}

function openSub(type) {
  var b = document.getElementById('box-sub');
  if (type === 'rep') {
    var fullDays = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];
    var todayIdx = (now.getDay() + 6) % 7;
    var targetDate = new Date(now);
    targetDate.setDate(now.getDate() - todayIdx + selectedDay);
    var subs = ['Pas de répétition', 'Tous les jours', 'Toutes les semaines le ' + fullDays[selectedDay], 'Tous les week-ends (Sam & Dim)', 'Tous les mois le ' + targetDate.getDate(), 'Choisir des jours précis...'];
    b.innerHTML = '<h3>Répéter</h3>' + REPS.map(function(v, i) {
      return '<div class="opt" onclick="setRep(' + i + ')"><b>' + v + '</b><br><small style="color:#636e72;">' + subs[i] + '</small></div>';
    }).join('') + '<div id="custom-rep-box"></div>';
  } else if (type === 'time') {
    b.innerHTML = '<h3>Heure</h3>' +
      '<div class="opt" onclick="setTime(ANY)">' + ANY + '<br><small>Le faire à tout moment de la journée</small></div>' +
      '<div class="opt" onclick="showSpec()"><b>Heure spécifique</b><br><small>Fixer un moment précis</small></div><div id="spec-box"></div>';
  } else {
    b.innerHTML = '<h3>Rappel</h3>' + REMS.map(function(v, i) { return '<div class="opt" onclick="setRem(' + i + ')">' + v + '</div>'; }).join('');
  }
  document.getElementById('modal-sub').style.display = 'flex';
}
function showSpec() {
  document.getElementById('spec-box').innerHTML =
    '<label><input type="radio" name="st" checked onclick="specMode(1)"> Ponctuelle</label> ' +
    '<label><input type="radio" name="st" onclick="specMode(2)"> Période</label><div id="st-inps" style="margin-top:8px"></div>';
  specMode(1);
}
function specMode(m) {
  var d = document.getElementById('st-inps');
  d.innerHTML = (m === 1)
    ? '<input type="time" id="t1" value="14:00"> <button type="button" class="btn" onclick="applyTime(1)">OK</button>'
    : 'De <input type="time" id="t1" value="14:00"> À <input type="time" id="t2" value="16:00"> <button type="button" class="btn" onclick="applyTime(2)">OK</button>';
}
function applyTime(m) {
  var v = document.getElementById('t1').value;
  if (m === 2) v = 'De ' + v + ' à ' + document.getElementById('t2').value;
  setTime(v);
}
function closeSub() { document.getElementById('modal-sub').style.display = 'none'; }

function saveTask() {
  var tit = document.getElementById('t-inp').value;
  if (!tit) return alert('اكتب العنوان!');
  var todayIdx = (now.getDay() + 6) % 7;
  var targetDate = new Date(now);
  targetDate.setDate(now.getDate() - todayIdx + selectedDay);
  var exactStr = targetDate.getFullYear() + '-' + pad(targetDate.getMonth() + 1) + '-' + pad(targetDate.getDate());
 
  tasks.push({
    id: Date.now(), day: selectedDay, exactDate: exactStr, monthDay: targetDate.getDate(), customDays: tCustomDays.slice(),
    title: tit, cat: tCat, xp: tXp, color: tCol, time: tTime, rep: tRep, rem: tRem, done: false, lastDoneDate: ''
  });
  saveData();
  document.getElementById('modal-task').style.display = 'none';
  renderTasks();
}

function setFilter(f, btn) {
  filter = f;
  document.querySelectorAll('.chip').forEach(function(c) { c.classList.remove('active'); });
  btn.classList.add('active');
  renderTasks();
}
function toggleDone(id) {
  var t = tasks.find(function(x) { return x.id === id; });
  var todayKey = now.toDateString() + '_' + selectedDay;
  var added = false;
  if (t.rep && t.rep !== 'Désactivé') {
    var wasDone = (t.lastDoneDate === todayKey);
    t.lastDoneDate = wasDone ? '' : todayKey;
    added = !wasDone;
    xp += added ? t.xp : -t.xp;
  } else {
    t.done = !t.done;
    added = t.done;
    xp += added ? t.xp : -t.xp;
  }
  var todayIdx = (now.getDay() + 6) % 7;
  var targetDate = new Date(now);
  targetDate.setDate(now.getDate() - todayIdx + selectedDay);
  var dKey = targetDate.getFullYear() + '-' + pad(targetDate.getMonth() + 1) + '-' + pad(targetDate.getDate());
  dailyTasksLog[dKey] = Math.max(0, (dailyTasksLog[dKey] || 0) + (added ? 1 : -1));
  if (xp < 0) xp = 0;
  saveData();
  renderProfile();
  renderTasks();
  if (added) recordDailyActivityForStreak();
}
function deleteTask(id) {
  if (confirm('تحب تفسخ المهمة هذي نهائياً؟')) {
    tasks = tasks.filter(function(t) { return t.id !== id; });
    saveData();
    renderTasks();
  }
}
function renderTasks() {
  var todayKey = now.toDateString() + '_' + selectedDay;
  var todayIdx = (now.getDay() + 6) % 7;
  var targetDate = new Date(now);
  targetDate.setDate(now.getDate() - todayIdx + selectedDay);
  var html = '';
  tasks.filter(function(t) {
    var matchDay = false;
    if (t.rep === 'Tous les jours') matchDay = true;
    else if (t.rep === 'Tous les week-ends') matchDay = (selectedDay === 5 || selectedDay === 6);
    else if (t.rep && t.rep.indexOf('Tous les mois') === 0) matchDay = (t.monthDay === targetDate.getDate());
    else if (t.rep && t.rep.indexOf('Jours :') === 0) matchDay = (t.customDays && t.customDays.indexOf(selectedDay) !== -1);
    else matchDay = (t.day === selectedDay);
    return matchDay && (filter === 'Tous' || t.cat === filter);
  }).forEach(function(t) {
    var isDone = (t.rep && t.rep !== 'Désactivé') ? (t.lastDoneDate === todayKey) : t.done;
        html += '<div class="tache ' + (isDone ? 'done' : '') + '" style="border-left: 6px solid ' + t.color + ' !important;">' +
      '<div><input type="checkbox" ' + (isDone ? 'checked' : '') + ' onclick="toggleDone(' + t.id + ')"> <b>' + t.title + '</b>' +
      '<br><small>' + t.cat + ' • ' + t.time + ' • ' + t.rep + ' • ' + t.rem + '</small></div>' +
      '<div style="display:flex;align-items:center;gap:8px;"><span>+' + t.xp + ' XP</span>' +
      '<button type="button" onclick="deleteTask(' + t.id + ')" style="background:none;border:none;cursor:pointer;font-size:15px;">🗑️</button></div></div>';
  });
  document.getElementById('task-list').innerHTML = html;
}

renderEvents();
renderTasks();
renderProfile();
renderWeekDays();

/* ---------- NAVIGATION & STATS ---------- */
var statCalY = now.getFullYear(), statCalM = now.getMonth(), statPeriod = 'semaine';
function switchPage(page) {
  window.scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
  var appBox = document.querySelector('.app');
  if (appBox) appBox.scrollTop = 0;

  document.querySelector('.profil').style.display = (page === 'accueil') ? 'block' : 'none';
  document.getElementById('page-accueil').style.display = (page === 'accueil') ? 'block' : 'none';
  document.getElementById('page-focus').style.display = (page === 'focus') ? 'block' : 'none';
  document.getElementById('page-biblio').style.display = (page === 'biblio') ? 'block' : 'none';
  document.getElementById('page-profil').style.display = (page === 'profil') ? 'block' : 'none';
  var drw = document.getElementById('settings-drawer');
  if (drw) drw.style.display = 'none';

    ['accueil', 'focus', 'biblio', 'defis', 'profil'].forEach(function(p) {
    var btn = document.getElementById('nav-' + p);
    if (btn) {
      if (p === page) btn.classList.add('active');
      else btn.classList.remove('active');
    }
  });

  if (page === 'biblio') backToBiblioHome();
  if (page === 'profil') renderUserProfilePage();
    var pDefis = document.getElementById('page-defis');
  if (pDefis) pDefis.style.display = (page === 'defis') ? 'block' : 'none';
  var nDefis = document.getElementById('nav-defis');
  if (nDefis) nDefis.style.color = (page === 'defis') ? '#6c5ce7' : '#636e72';
  if (page === 'defis') renderDefisAndHabits();
  var pDefis = document.getElementById('page-defis');
  if (pDefis) pDefis.style.display = (page === 'defis') ? 'block' : 'none';
  var nDefis = document.getElementById('nav-defis');
  if (nDefis) nDefis.style.color = (page === 'defis') ? '#6c5ce7' : '#636e72';

  setTimeout(function() {
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    document.querySelectorAll('*').forEach(function(el) {
      if (el.scrollTop > 0) el.scrollTop = 0;
    });
  }, 20);
}


function changeStatMonth(d) {
  statCalM += d;
  if (statCalM < 0) { statCalM = 11; statCalY--; }
  if (statCalM > 11) { statCalM = 0; statCalY++; }
  renderStatCalendar();
}

var MOOD_FACES = {
  tres_bien: { label: 'Très bien', col: '#fdd835', txtCol: '#222', svg: '<svg viewBox="0 0 60 60" width="100%" height="100%"><circle cx="30" cy="30" r="30" fill="#fdd835"/><circle cx="22" cy="24" r="3" fill="#1e272e"/><path d="M35 22 L41 25 L35 28" fill="none" stroke="#1e272e" stroke-width="2.5" stroke-linecap="round"/><path d="M23 33 Q30 40 37 33" fill="none" stroke="#1e272e" stroke-width="2.5" stroke-linecap="round"/></svg>' },
  bien: { label: 'Bien', col: '#aed581', txtCol: '#222', svg: '<svg viewBox="0 0 60 60" width="100%" height="100%"><circle cx="30" cy="30" r="30" fill="#aed581"/><circle cx="22" cy="25" r="2.8" fill="#1e272e"/><circle cx="38" cy="25" r="2.8" fill="#1e272e"/><path d="M24 33 Q30 39 36 33" fill="none" stroke="#1e272e" stroke-width="2.5" stroke-linecap="round"/></svg>' },
  pas_mal: { label: 'Pas mal', col: '#90caf9', txtCol: '#222', svg: '<svg viewBox="0 0 60 60" width="100%" height="100%"><circle cx="30" cy="30" r="30" fill="#90caf9"/><circle cx="22" cy="25" r="3" fill="#1e272e"/><circle cx="38" cy="25" r="3" fill="#1e272e"/><line x1="25" y1="35" x2="35" y2="35" stroke="#1e272e" stroke-width="2.8" stroke-linecap="round"/></svg>' },
  pas_terrible: { label: 'Pas terrible', col: '#b39ddb', txtCol: '#fff', svg: '<svg viewBox="0 0 60 60" width="100%" height="100%"><circle cx="30" cy="30" r="30" fill="#b39ddb"/><path d="M18 24 Q22 27 26 24" fill="none" stroke="#1e272e" stroke-width="2.5" stroke-linecap="round"/><path d="M34 24 Q38 27 42 24" fill="none" stroke="#1e272e" stroke-width="2.5" stroke-linecap="round"/><path d="M25 36 Q30 31 35 36" fill="none" stroke="#1e272e" stroke-width="2.5" stroke-linecap="round"/></svg>' },
  mal: { label: 'Mal', col: '#e57373', txtCol: '#fff', svg: '<svg viewBox="0 0 60 60" width="100%" height="100%"><circle cx="30" cy="30" r="30" fill="#e57373"/><circle cx="23" cy="26" r="2.5" fill="#1e272e"/><circle cx="37" cy="26" r="2.5" fill="#1e272e"/><path d="M24 37 Q30 30 36 37" fill="none" stroke="#1e272e" stroke-width="2.5" stroke-linecap="round"/></svg>' }
};


function renderStatCalendar() {
  document.getElementById('stat-cal-title').innerText = MONTHS[statCalM] + ' ' + statCalY;
  var first = (new Date(statCalY, statCalM, 1).getDay() + 6) % 7;
  var total = new Date(statCalY, statCalM + 1, 0).getDate();
  var html = '';
  ['L','M','M','J','V','S','D'].forEach(function(l) { html += '<div><small><b>' + l + '</b></small></div>'; });
  for (var i = 0; i < first; i++) html += '<div></div>';
  for (var d = 1; d <= total; d++) {
    var ds = statCalY + '-' + pad(statCalM + 1) + '-' + pad(d);
    var mKey = moods[ds];
    if (mKey === 'happy') mKey = 'bien';
    if (mKey === 'neutral') mKey = 'pas_mal';
    if (mKey === 'sad') mKey = 'pas_terrible';

    if (mKey && MOOD_FACES[mKey]) {
      html += '<div class="cal-day" style="background:transparent; padding:2px; display:flex; align-items:center; justify-content:center;">' +
        '<div style="width:26px; height:26px;">' + MOOD_FACES[mKey].svg + '</div></div>';
    } else {
      html += '<div class="cal-day" style="background:transparent; font-weight:bold;">' + d + '</div>';
    }
  }
  document.getElementById('stat-cal-grid').innerHTML = html;
}

function renderMedals() {
  var lvl = getLevelInfo().lvl;
  var doneCount = tasks.filter(function(t) { return t.done || (t.lastDoneDate && t.lastDoneDate !== ''); }).length;
  var MEDALS = [
    { title: '1ère Tâche', ok: doneCount >= 1 },
    { title: '1h Focus', ok: totalFocusMins >= 60 },
    { title: '5 Tâches', ok: doneCount >= 5 },
    { title: '5h Focus', ok: totalFocusMins >= 300 },
    { title: 'Niveau 3', ok: lvl >= 3 },
    { title: 'Semaine 15h', ok: weeklyFocusMins >= 900 || totalFocusMins >= 900 },
    { title: '20h Focus', ok: totalFocusMins >= 1200 },
    { title: 'Niveau 6', ok: lvl >= 6 },
    { title: '50h Focus', ok: totalFocusMins >= 3000 },
    { title: 'Légende N10', ok: lvl >= 10 }
  ];

  var medalSvg = '<svg viewBox="0 0 36 36" width="28" height="28"><polygon points="11,2 16,14 20,14 25,2" fill="#e74c3c"/><circle cx="18" cy="23" r="10" fill="#f1c40f" stroke="#d35400" stroke-width="2"/><polygon points="18,17 20,21 24,21 21,24 22,28 18,26 14,28 15,24 12,21 16,21" fill="#fff"/></svg>';
  var lockSvg = '<svg viewBox="0 0 36 36" width="24" height="24"><rect x="9" y="16" width="18" height="14" rx="3" fill="#b2bec3"/><path d="M13,16 V11 A5,5 0 0,1 23,11 V16" fill="none" stroke="#636e72" stroke-width="2.5"/></svg>';

  document.getElementById('medals-grid').innerHTML = MEDALS.map(function(m) {
    return '<div style="width:62px; height:62px; background:' + (m.ok ? '#fffdf0' : '#f1f2f6') + '; border:2px solid ' + (m.ok ? '#f1c40f' : '#dfe6e9') + '; border-radius:50%; display:flex; flex-direction:column; justify-content:center; align-items:center; opacity:' + (m.ok ? '1' : '0.55') + '; text-align:center;" title="' + m.title + '">' +
      (m.ok ? medalSvg : lockSvg) +
      '<small style="font-size:8px; font-weight:bold; color:#2d3436; margin-top:2px; line-height:1;">' + m.title + '</small></div>';
  }).join('');
}

function setStatPeriod(p, btn) {
  statPeriod = p;
  btn.parentNode.querySelectorAll('.chip').forEach(function(c) { c.classList.remove('active'); });
  btn.classList.add('active');
  renderStats();
}

function renderStats() {
  renderStatCalendar();
  renderMedals();

  var wh = Math.floor(weeklyFocusMins / 60), wm = weeklyFocusMins % 60;
  document.getElementById('week-hours-badge').innerText = wh + 'h ' + pad(wm) + ' / 15h';
  document.getElementById('week-hours-bar').style.width = Math.min(Math.round((weeklyFocusMins / 900) * 100), 100) + '%';

  var todayIdx = (now.getDay() + 6) % 7;
  var todayStr = now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate());
  var totalDoneNow = tasks.filter(function(t) { return t.done || (t.lastDoneDate && t.lastDoneDate !== ''); }).length;
  if (totalDoneNow > 0 && !dailyTasksLog[todayStr]) {
    dailyTasksLog[todayStr] = totalDoneNow;
  }

  var labels = [], focusVals = [], taskVals = [], focusLbls = [], taskLbls = [];

  if (statPeriod === 'semaine') {
    labels = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
    for (var i = 0; i < 7; i++) {
      var d = new Date(now);
      d.setDate(now.getDate() - todayIdx + i);
      var k = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
      var mF = dailyLog[k] || 0;
      var tK = dailyTasksLog[k] || 0;
      focusVals.push(mF);
      taskVals.push(tK);
      focusLbls.push(mF > 0 ? (mF >= 60 ? Math.floor(mF / 60) + 'h' : mF + 'm') : '');
      taskLbls.push(tK > 0 ? tK + '✓' : '');
    }
  } else if (statPeriod === 'mois') {
    labels = ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4'];
    focusVals = new Array(4).fill(0);
    taskVals = new Array(4).fill(0);
    Object.keys(dailyLog).forEach(function(k) {
      if (parseInt(k.slice(0, 4)) === now.getFullYear() && (parseInt(k.slice(5, 7)) - 1) === now.getMonth()) {
        var wIdx = Math.min(Math.floor((parseInt(k.slice(8, 10)) - 1) / 7), 3);
        focusVals[wIdx] += dailyLog[k] || 0;
      }
    });
    Object.keys(dailyTasksLog).forEach(function(k) {
      if (parseInt(k.slice(0, 4)) === now.getFullYear() && (parseInt(k.slice(5, 7)) - 1) === now.getMonth()) {
        var wIdx = Math.min(Math.floor((parseInt(k.slice(8, 10)) - 1) / 7), 3);
        taskVals[wIdx] += dailyTasksLog[k] || 0;
      }
    });
    focusLbls = focusVals.map(function(m) { return m > 0 ? (m >= 60 ? Math.floor(m / 60) + 'h' : m + 'm') : ''; });
    taskLbls = taskVals.map(function(t) { return t > 0 ? t + '✓' : ''; });
  } else {
    labels = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
    focusVals = new Array(12).fill(0);
    taskVals = new Array(12).fill(0);
    Object.keys(dailyLog).forEach(function(k) {
      if (parseInt(k.slice(0, 4)) === now.getFullYear()) {
        focusVals[parseInt(k.slice(5, 7)) - 1] += dailyLog[k] || 0;
      }
    });
    Object.keys(dailyTasksLog).forEach(function(k) {
      if (parseInt(k.slice(0, 4)) === now.getFullYear()) {
        taskVals[parseInt(k.slice(5, 7)) - 1] += dailyTasksLog[k] || 0;
      }
    });
    focusLbls = focusVals.map(function(m) { return m > 0 ? Math.floor(m / 60) + 'h' : ''; });
    taskLbls = taskVals.map(function(t) { return t > 0 ? t + '✓' : ''; });
  }

  var maxF = Math.max(1, Math.max.apply(null, focusVals));
  var maxT = Math.max(1, Math.max.apply(null, taskVals));

  var legendHtml = '<div style="width:100%; display:flex; justify-content:center; gap:16px; font-size:11px; font-weight:bold; margin-bottom:8px;">' +
    '<span style="color:#0984e3;">■ Focus (Temps)</span>' +
    '<span style="color:#2ecc71;">■ Tâches</span></div>';

  var barsHtml = '<div style="display:flex; align-items:flex-end; justify-content:space-around; width:100%; height:130px;">';
  labels.forEach(function(lbl, idx) {
    var hF = focusVals[idx] > 0 ? Math.max(Math.round((focusVals[idx] / maxF) * 100), 12) : 4;
    var hT = taskVals[idx] > 0 ? Math.max(Math.round((taskVals[idx] / maxT) * 100), 12) : 4;
    var colF = focusVals[idx] > 0 ? '#0984e3' : '#dfe6e9';
    var colT = taskVals[idx] > 0 ? '#2ecc71' : '#dfe6e9';

    barsHtml += '<div style="display:flex; flex-direction:column; align-items:center; flex:1; height:100%; justify-content:flex-end;">' +
      '<div style="display:flex; align-items:flex-end; gap:3px; height:85%; width:100%; justify-content:center;">' +
        '<div style="display:flex; flex-direction:column; align-items:center; height:100%; justify-content:flex-end;">' +
          '<small style="font-size:8px; color:#0984e3; font-weight:bold;">' + focusLbls[idx] + '</small>' +
          '<div style="width:10px; height:' + hF + '%; background:' + colF + '; border-radius:4px 4px 0 0; transition:0.4s;"></div>' +
        '</div>' +
        '<div style="display:flex; flex-direction:column; align-items:center; height:100%; justify-content:flex-end;">' +
          '<small style="font-size:8px; color:#2ecc71; font-weight:bold;">' + taskLbls[idx] + '</small>' +
          '<div style="width:10px; height:' + hT + '%; background:' + colT + '; border-radius:4px 4px 0 0; transition:0.4s;"></div>' +
        '</div>' +
      '</div>' +
      '<small style="font-size:10px; font-weight:bold; color:#2d3436; margin-top:5px;">' + lbl + '</small></div>';
  });
  barsHtml += '</div>';

  var chartEl = document.getElementById('stats-chart');
  chartEl.style.flexDirection = 'column';
  chartEl.style.height = 'auto';
  chartEl.innerHTML = legendHtml + barsHtml;

  var mins = (statPeriod === 'semaine') ? weeklyFocusMins : totalFocusMins;
  document.getElementById('sum-hours').innerText = Math.floor(mins / 60) + 'h ' + pad(mins % 60);
  var doneCount = tasks.filter(function(t) { return t.done || (t.lastDoneDate && t.lastDoneDate !== ''); }).length;
  document.getElementById('sum-tasks').innerText = doneCount;
  document.getElementById('sum-moods').innerText = Object.keys(moods).filter(function(k) { return moods[k] === 'tres_bien' || moods[k] === 'bien' || moods[k] === 'happy'; }).length;
}

/* ---------- FOCUS TIMER & SONS ---------- */
var concMins = 45, pauseMins = 10, repCount = 2, selectedFond = 0, selectedSound = 0;
var FONDS = [
  { name: 'Bibliothèque', svg: '<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" style="position:absolute;top:0;left:0;width:100%;height:100%;z-index:0;"><defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#2c1e16"/><stop offset="100%" stop-color="#5c3d2e"/></linearGradient></defs><rect width="400" height="300" fill="url(#g1)"/><rect x="30" y="70" width="340" height="12" fill="#8c5a3c"/><rect x="30" y="160" width="340" height="12" fill="#8c5a3c"/><rect x="50" y="30" width="22" height="40" fill="#e74c3c"/><rect x="76" y="35" width="18" height="35" fill="#f1c40f"/><rect x="98" y="28" width="25" height="42" fill="#2ecc71"/><rect x="260" y="120" width="20" height="40" fill="#3498db"/><rect x="285" y="115" width="24" height="45" fill="#9b59b6"/><circle cx="200" cy="230" r="40" fill="#f39c12" opacity="0.3"/><rect x="192" y="220" width="16" height="40" rx="3" fill="#fff8e7"/><path d="M200 202 Q206 213 200 219 Q194 213 200 202" fill="#ff9f43"/></svg>' },
  { name: 'Pluie & Nuit', svg: '<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" style="position:absolute;top:0;left:0;width:100%;height:100%;z-index:0;"><defs><linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0f2027"/><stop offset="100%" stop-color="#2c5364"/></linearGradient></defs><rect width="400" height="300" fill="url(#g2)"/><circle cx="310" cy="65" r="28" fill="#f5f6fa" opacity="0.9"/><line x1="60" y1="40" x2="45" y2="85" stroke="#74b9ff" stroke-width="3" opacity="0.6"/><line x1="140" y1="90" x2="125" y2="135" stroke="#74b9ff" stroke-width="3" opacity="0.6"/><line x1="220" y1="30" x2="205" y2="75" stroke="#74b9ff" stroke-width="3" opacity="0.6"/><line x1="90" y1="170" x2="75" y2="215" stroke="#74b9ff" stroke-width="3" opacity="0.6"/><line x1="280" y1="150" x2="265" y2="195" stroke="#74b9ff" stroke-width="3" opacity="0.6"/><line x1="350" y1="200" x2="335" y2="245" stroke="#74b9ff" stroke-width="3" opacity="0.6"/></svg>' },
  { name: 'Forêt Calme', svg: '<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" style="position:absolute;top:0;left:0;width:100%;height:100%;z-index:0;"><defs><linearGradient id="g3" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#134e5e"/><stop offset="100%" stop-color="#71b280"/></linearGradient></defs><rect width="400" height="300" fill="url(#g3)"/><polygon points="80,110 30,240 130,240" fill="#0b3d3b"/><polygon points="80,70 40,180 120,180" fill="#11524f"/><polygon points="210,90 150,250 270,250" fill="#093331"/><polygon points="210,50 165,170 255,170" fill="#0e4744"/><polygon points="330,120 280,240 380,240" fill="#0b3d3b"/><rect y="235" width="400" height="65" fill="#072927"/></svg>' },
  { name: 'Coucher Soleil', svg: '<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" style="position:absolute;top:0;left:0;width:100%;height:100%;z-index:0;"><defs><linearGradient id="g4" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ff512f"/><stop offset="60%" stop-color="#f09819"/><stop offset="100%" stop-color="#2c3e50"/></linearGradient></defs><rect width="400" height="300" fill="url(#g4)"/><circle cx="200" cy="180" r="55" fill="#ffeaa7" opacity="0.95"/><path d="M0 200 Q100 160 200 200 T400 190 L400 300 L0 300 Z" fill="#2d3436" opacity="0.85"/></svg>' }
];
var SOUNDS = [
  { name: 'Silence', icon: '🔇', bg: 'linear-gradient(135deg, #636e72, #b2bec3)' },
  { name: 'Pluie douce', icon: '🌧️', bg: 'linear-gradient(135deg, #2c3e50, #3498db)' },
  { name: 'Cheminée', icon: '🔥', bg: 'linear-gradient(135deg, #d63031, #e17055)' },
  { name: 'Musique Zen', icon: '🎹', bg: 'linear-gradient(135deg, #6c5ce7, #a29bfe)' }
];

function renderFonds() {
  var g = document.getElementById('fond-grid');
  if (!g) return;
  g.innerHTML = FONDS.map(function(f, idx) {
    var border = (idx === selectedFond) ? '3px solid #6c5ce7' : '2px solid transparent';
    return '<div onclick="selectedFond=' + idx + ';renderFonds()" style="position:relative; overflow:hidden; height:85px; border-radius:14px; display:flex; align-items:flex-end; justify-content:center; padding-bottom:8px; color:white; cursor:pointer; border:' + border + ';">' +
      f.svg + '<small style="position:relative; z-index:1; font-size:11px; font-weight:bold; background:rgba(0,0,0,0.45); padding:2px 8px; border-radius:8px;">' + f.name + '</small></div>';
  }).join('');
}

var audioCtx = null, noiseNode = null, musicTimer = null, isSoundMuted = false, chordStep = 0;

function renderSounds() {
  var grid = document.getElementById('sound-grid');
  if (!grid) return;
  grid.innerHTML = SOUNDS.map(function(s, idx) {
    var active = (idx === selectedSound);
    return '<div onclick="selectSound(' + idx + ')" style="background:' + s.bg + '; color:white; padding:12px 4px; border-radius:14px; text-align:center; cursor:pointer; border:' + (active ? '3px solid #ffeaa7' : '2px solid transparent') + ';">' +
      '<div style="font-size:22px;">' + s.icon + '</div><small style="font-size:11px; font-weight:bold;">' + s.name + '</small></div>';
  }).join('');
}

function selectSound(idx) {
  selectedSound = idx;
  renderSounds();
  stopAmbientSound();
  if (idx > 0) {
    startAmbientSound();
    setTimeout(function() { if (!clockInterval) stopAmbientSound(); }, 3000);
  }
}

function startAmbientSound() {
  stopAmbientSound();
  if (selectedSound === 0 || isSoundMuted) return;
  var AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  if (!audioCtx) audioCtx = new AC();
  if (audioCtx.state === 'suspended') audioCtx.resume();

  if (selectedSound === 1 || selectedSound === 2) {
    var len = audioCtx.sampleRate * 3;
    var buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
    var data = buf.getChannelData(0);
    var b0 = 0, b1 = 0, b2 = 0;
    for (var i = 0; i < len; i++) {
      var white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.950 * b2 + white * 0.048;
      var sample = (b0 + b1 + b2 + white * 0.05) * 0.35;
      if (selectedSound === 2 && Math.random() > 0.9992) sample += (Math.random() - 0.5) * 1.4;
      data[i] = sample;
    }
    var src = audioCtx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    var filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = (selectedSound === 1) ? 850 : 600;
    src.connect(filter);
    filter.connect(audioCtx.destination);
    src.start();
    noiseNode = src;
  } else if (selectedSound === 3) {
    var chords = [[261.63, 329.63, 392.00], [220.00, 261.63, 329.63], [174.61, 220.00, 261.63], [196.00, 246.94, 293.66]];
    var playChord = function() {
      if (!audioCtx || isSoundMuted) return;
      var nowT = audioCtx.currentTime;
      var notes = chords[chordStep % chords.length];
      chordStep++;
      notes.forEach(function(freq, i) {
        var osc = audioCtx.createOscillator();
        var gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.001, nowT + i * 0.15);
        gain.gain.linearRampToValueAtTime(0.06, nowT + i * 0.15 + 0.4);
        gain.gain.exponentialRampToValueAtTime(0.0005, nowT + 3.2);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(nowT + i * 0.15);
        osc.stop(nowT + 3.3);
      });
    };
    playChord();
    musicTimer = setInterval(playChord, 3000);
  }
}

function stopAmbientSound() {
  if (noiseNode) { try { noiseNode.stop(); } catch (e) {} noiseNode = null; }
  if (musicTimer) { clearInterval(musicTimer); musicTimer = null; }
}

function toggleRythmePanel() {
  var box = document.getElementById('rythme-sliders');
  box.style.display = (box.style.display === 'none') ? 'block' : 'none';
}
function updateRythme() {
  concMins = parseInt(document.getElementById('range-conc').value);
  pauseMins = parseInt(document.getElementById('range-pause').value);
  repCount = parseInt(document.getElementById('range-rep').value);
  document.getElementById('lbl-conc').innerText = concMins + ' min';
  document.getElementById('lbl-pause').innerText = pauseMins + ' min';
  document.getElementById('lbl-rep').innerText = '× ' + repCount;
  var totalMins = (concMins + pauseMins) * repCount;
  document.getElementById('rythme-summary').innerText = concMins + ' min révision + ' + pauseMins + ' min pause (×' + repCount + ')';
  document.getElementById('rythme-total').innerText = 'Total : ' + Math.floor(totalMins / 60) + 'h ' + (totalMins % 60);
}

var clockSecs = 0, clockInterval = null, isPaused = false, currentCycle = 1, isBreakPhase = false;
function startFocusSession() {
  var topic = document.getElementById('focus-topic').value.trim() || 'Session de révision';
  document.getElementById('active-topic-title').innerText = topic;
  var scr = document.getElementById('focus-active-screen');
  var oldSvg = scr.querySelector('svg');
  if (oldSvg) oldSvg.remove();
  scr.insertAdjacentHTML('afterbegin', FONDS[selectedFond].svg);

  var oldDoua = document.getElementById('focus-doua-banner');
  if (oldDoua) oldDoua.remove();

  var douaHtml =
    '<div id="focus-doua-banner" style="background:rgba(255,255,255,0.16); backdrop-filter:blur(10px); border:1px solid rgba(255,255,255,0.35); color:white; padding:12px 14px; border-radius:18px; margin:0 16px 14px 16px; text-align:right; direction:rtl; max-width:360px; box-shadow:0 6px 20px rgba(0,0,0,0.2);">' +
      '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">' +
        '<b style="font-size:12px; color:#ffeaa7;">🤲 دعاء قبل المذاكرة</b>' +
        '<button type="button" onclick="this.parentNode.parentNode.style.display=\'none\'" style="background:rgba(255,255,255,0.25); border:none; color:white; padding:2px 9px; border-radius:10px; font-size:11px; font-weight:bold; cursor:pointer;">آمين ✓</button>' +
      '</div>' +
      '<div style="font-size:12.5px; line-height:1.6;">اللهم إني أسألك فهم النبيين وحفظ المرسلين والملائكة المقربين، اللهم اجعل ألسنتنا عامرة بذكرك، وقلوبنا بخشيتك، وأسرارنا بطاعتك.</div>' +
    '</div>';

  scr.insertAdjacentHTML('beforeend', douaHtml);

  Array.from(scr.children).forEach(function(el) {
    if (el.tagName !== 'svg') { el.style.position = 'relative'; el.style.zIndex = '2'; }
  });
  currentCycle = 1; isBreakPhase = false; isPaused = false;
  startPhase();
  startAmbientSound();
  scr.style.display = 'flex';
}
var isDevoirMode = false, devoirWarned15 = false;
function startFocusSession() {
  isDevoirMode = false;
  concMins = parseInt(document.getElementById('range-conc').value) || 45;
  pauseMins = parseInt(document.getElementById('range-pause').value) || 10;
  repCount = parseInt(document.getElementById('range-rep').value) || 2;
  var pauseBtn = document.getElementById('btn-pause-clock');
  if (pauseBtn) pauseBtn.style.display = 'inline-block';

  var topic = document.getElementById('focus-topic').value.trim() || 'Session de révision';
  document.getElementById('active-topic-title').innerText = topic;
  var scr = document.getElementById('focus-active-screen');
  var oldSvg = scr.querySelector('svg');
  if (oldSvg) oldSvg.remove();
  scr.insertAdjacentHTML('afterbegin', FONDS[selectedFond].svg);

  var oldDoua = document.getElementById('focus-doua-banner');
  if (oldDoua) oldDoua.remove();

  var douaHtml =
    '<div id="focus-doua-banner" style="background:rgba(255,255,255,0.16); backdrop-filter:blur(10px); border:1px solid rgba(255,255,255,0.35); color:white; padding:12px 14px; border-radius:18px; margin:0 16px 14px 16px; text-align:right; direction:rtl; max-width:360px; box-shadow:0 6px 20px rgba(0,0,0,0.2);">' +
      '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">' +
        '<b style="font-size:12px; color:#ffeaa7;">🤲 دعاء قبل المذاكرة</b>' +
        '<button type="button" onclick="this.parentNode.parentNode.style.display=\'none\'" style="background:rgba(255,255,255,0.25); border:none; color:white; padding:2px 9px; border-radius:10px; font-size:11px; font-weight:bold; cursor:pointer;">آمين ✓</button>' +
      '</div>' +
      '<div style="font-size:12.5px; line-height:1.6;">اللهم إني أسألك فهم النبيين وحفظ المرسلين والملائكة المقربين، اللهم اجعل ألسنتنا عامرة بذكرك، وقلوبنا بخشيتك، وأسرارنا بطاعتك.</div>' +
    '</div>';

  scr.insertAdjacentHTML('beforeend', douaHtml);

  Array.from(scr.children).forEach(function(el) {
    if (el.tagName !== 'svg') { el.style.position = 'relative'; el.style.zIndex = '2'; }
  });
  currentCycle = 1; isBreakPhase = false; isPaused = false;
  startPhase();
  startAmbientSound();
  scr.style.display = 'flex';
}

function formatClockTime(secs) {
  var h = Math.floor(secs / 3600);
  var m = Math.floor((secs % 3600) / 60);
  var s = secs % 60;
  return (h > 0 ? pad(h) + ':' : '') + pad(m) + ':' + pad(s);
}

function startPhase() {
  clockSecs = (isBreakPhase ? pauseMins : concMins) * 60;
  document.getElementById('active-phase').innerText = isDevoirMode
    ? '📝 EXAMEN BLANC EN COURS'
    : ((isBreakPhase ? '☕ Pause' : '🧠 Concentration') + ' • Cycle ' + currentCycle + '/' + repCount);
  document.getElementById('clock-display').innerText = formatClockTime(clockSecs);
  clearInterval(clockInterval);
  clockInterval = setInterval(function() {
    if (!isPaused) {
      clockSecs--;
      document.getElementById('clock-display').innerText = formatClockTime(clockSecs);
      if (isDevoirMode && !devoirWarned15 && clockSecs === 900) {
        devoirWarned15 = true;
        alert('⏰ تنبيه : مازال 15 دقيقة على نهاية الامتحان ! راجع ورقتك.');
      }
      if (clockSecs <= 0) {
        clearInterval(clockInterval);
        if (isDevoirMode) {
          xp += 30;
          recordFocusMinutes(concMins);
          alert('🎓 انتهى وقت الامتحان التجريبي! ربحت +30 XP 🎉');
          stopFocusSession();
        } else {
          nextPhase();
        }
      }
    }
  }, 1000);
}
function recordFocusMinutes(mins) {
  weeklyFocusMins += mins; totalFocusMins += mins;
  var dKey = now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate());
  dailyLog[dKey] = (dailyLog[dKey] || 0) + mins;
  if (weeklyFocusMins >= 900) { xp += 20; weeklyFocusMins -= 900; }
  saveData(); renderProfile();
if (mins > 0) recordDailyActivityForStreak();
}
function nextPhase() {
  if (!isBreakPhase) { isBreakPhase = true; startPhase(); }
  else if (currentCycle < repCount) { currentCycle++; isBreakPhase = false; startPhase(); }
  else { recordFocusMinutes(concMins * repCount); alert('🎉 Session terminée !'); stopFocusSession(); }
}
function toggleClockPause() {
  isPaused = !isPaused;
  document.getElementById('btn-pause-clock').innerText = isPaused ? '▶️ Reprendre' : '⏸️ Pause';
}
function savePartialFocusSession() {
  var doneMins = (currentCycle - 1) * concMins + (!isBreakPhase ? Math.floor(((concMins * 60) - clockSecs) / 60) : concMins);
  if (doneMins < 1) return alert('⏳ ركّز على الأقل دقيقة وحدة!');
  recordFocusMinutes(doneMins);
  alert('✅ تسجّلت ' + doneMins + ' دقيقة!');
  stopFocusSession();
}
function stopFocusSession() {
  clearInterval(clockInterval);
  stopAmbientSound();
  document.getElementById('focus-active-screen').style.display = 'none';
  isDevoirMode = false;
  concMins = parseInt(document.getElementById('range-conc').value) || 45;
  pauseMins = parseInt(document.getElementById('range-pause').value) || 10;
  repCount = parseInt(document.getElementById('range-rep').value) || 2;
  var pauseBtn = document.getElementById('btn-pause-clock');
  if (pauseBtn) pauseBtn.style.display = 'inline-block';
}

renderFonds();
renderSounds();

/* ---------- PROFIL PERSONNEL & PARAMÈTRES ---------- */
var userProfile = JSON.parse(localStorage.getItem('app_profile_info')) || { filiere: '', email: '', bio: '', avatar: '', completed: false };
var darkMode = localStorage.getItem('app_dark_mode') === 'true';

function applyDarkMode() {
  if (darkMode) document.body.classList.add('dark-mode');
  else document.body.classList.remove('dark-mode');
}
/* ---------- SYSTÈME DE STREAK (SÉRIE DE JOURS) ---------- */
function getTodayDateStr() {
  var d = new Date();
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
}

function getYesterdayDateStr() {
  var d = new Date();
  d.setDate(d.getDate() - 1);
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
}

function getStreakData() {
  var data = JSON.parse(localStorage.getItem('app_streak_data')) || { count: 0, best: 0, lastDate: '', history: [] };
  var today = getTodayDateStr();
  var yesterday = getYesterdayDateStr();
  if (data.lastDate && data.lastDate !== today && data.lastDate !== yesterday) {
    data.count = 0;
    localStorage.setItem('app_streak_data', JSON.stringify(data));
  }
  return data;
}

function recordDailyActivityForStreak() {
  var data = getStreakData();
  var today = getTodayDateStr();
  if (data.lastDate === today) return;

  data.count = (data.lastDate === getYesterdayDateStr()) ? (data.count + 1) : 1;
  data.lastDate = today;
  if (data.count > data.best) data.best = data.count;
  if (!data.history) data.history = [];
  if (data.history.indexOf(today) === -1) data.history.push(today);

  localStorage.setItem('app_streak_data', JSON.stringify(data));
  renderStreakCard();
}

function renderStreakCard() {
  var data = getStreakData();
  var countEl = document.getElementById('streak-count-txt');
  var subEl = document.getElementById('streak-sub-txt');
  var bestEl = document.getElementById('streak-best-txt');
  var dotsEl = document.getElementById('streak-week-dots');
  if (!countEl || !dotsEl) return;

  var today = getTodayDateStr();
  var doneToday = (data.lastDate === today);

  countEl.innerText = data.count + (data.count > 1 ? ' jours de suite' : ' jour de suite');
  subEl.innerText = doneToday ? '✅ Série validée pour aujourd’hui !' : '⏳ Faites une tâche ou un Focus aujourd’hui !';
  bestEl.innerText = data.best + ' j';

  var dNow = new Date();
  var todayIdx = (dNow.getDay() + 6) % 7;
  var letters = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
  var html = '';

  for (var i = 0; i < 7; i++) {
    var d = new Date(dNow);
    d.setDate(dNow.getDate() - todayIdx + i);
    var ds = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
    var active = (data.history && data.history.indexOf(ds) !== -1);

    html += '<div style="flex:1; background:' + (active ? 'rgba(255,255,255,0.95)' : 'rgba(0,0,0,0.18)') + '; color:' + (active ? '#e17055' : 'rgba(255,255,255,0.8)') + '; border-radius:12px; padding:6px 0; text-align:center; font-size:11px; font-weight:bold;">' +
      '<div>' + letters[i] + '</div>' +
      '<div style="font-size:13px; margin-top:2px;">' + (active ? '🔥' : '•') + '</div>' +
    '</div>';
  }
  dotsEl.innerHTML = html;
}
/* ---------- DÉFIS & SUIVI D'HABITUDES ---------- */
var DEFAULT_HABITS = [
  { id: 'h1', icon: '💧', title: 'Boire 2L d’eau' },
  { id: 'h2', icon: '📖', title: 'Réviser au moins 30 min' },
  { id: 'h3', icon: '📵', title: '1h sans téléphone pendant l’étude' },
  { id: 'h4', icon: '😴', title: 'Dormir avant 23h00' }
];
var savedHabitsRaw = JSON.parse(localStorage.getItem('app_user_habits'));
if (savedHabitsRaw) {
  savedHabitsRaw.forEach(function(h) { if (h.id === 'h1') h.title = 'Boire 2L d’eau'; });
  localStorage.setItem('app_user_habits', JSON.stringify(savedHabitsRaw));
}
var userHabits = JSON.parse(localStorage.getItem('app_user_habits')) || DEFAULT_HABITS;
var habitsLog = JSON.parse(localStorage.getItem('app_habits_log')) || {};
var claimedDefis = JSON.parse(localStorage.getItem('app_claimed_defis')) || {};

function toggleAddHabitForm() {
  var box = document.getElementById('add-habit-box');
  box.style.display = (box.style.display === 'none') ? 'block' : 'none';
}

function saveNewHabit() {
  var icon = document.getElementById('hab-inp-icon').value.trim() || '⭐';
  var title = document.getElementById('hab-inp-title').value.trim();
  if (!title) return alert('اكتب اسم العادة!');
  userHabits.push({ id: 'h_' + Date.now(), icon: icon, title: title });
  localStorage.setItem('app_user_habits', JSON.stringify(userHabits));
  document.getElementById('hab-inp-title').value = '';
  document.getElementById('add-habit-box').style.display = 'none';
  renderDefisAndHabits();
}

function deleteHabit(id) {
  if (!confirm('تحب تفسخ العادة هذي؟')) return;
  userHabits = userHabits.filter(function(h) { return h.id !== id; });
  localStorage.setItem('app_user_habits', JSON.stringify(userHabits));
  renderDefisAndHabits();
}

function toggleHabitToday(id) {
  var today = getTodayDateStr();
  if (!habitsLog[today]) habitsLog[today] = [];
  var idx = habitsLog[today].indexOf(id);

  if (idx === -1) {
    habitsLog[today].push(id);
    xp += 5;
    recordDailyActivityForStreak();
  } else {
    habitsLog[today].splice(idx, 1);
    xp = Math.max(0, xp - 5);
  }

  localStorage.setItem('app_habits_log', JSON.stringify(habitsLog));
  saveData();
  renderProfile();
  renderDefisAndHabits();
}

function claimDefiReward(defiKey, rewardXp) {
  if (claimedDefis[defiKey]) return;
  claimedDefis[defiKey] = true;
  localStorage.setItem('app_claimed_defis', JSON.stringify(claimedDefis));
  xp += rewardXp;
  saveData();
  renderProfile();
  renderDefisAndHabits();
  alert('🎉 مبروك! ربحت +' + rewardXp + ' XP !');
}

function renderDefisAndHabits() {
  var today = getTodayDateStr();
  var doneTodayList = habitsLog[today] || [];

  var progTxt = document.getElementById('habits-progress-txt');
  if (progTxt) progTxt.innerText = doneTodayList.length + ' / ' + userHabits.length + ' complétées aujourd’hui (+5 XP / habitude)';
 
 if (typeof renderMedalsGrid === 'function') renderMedalsGrid();
  else if (typeof renderStats === 'function') renderStats();

  var habListEl = document.getElementById('habits-list');
  if (habListEl) {
    habListEl.innerHTML = userHabits.map(function(h) {
      var isDone = doneTodayList.indexOf(h.id) !== -1;
      return '<div onclick="toggleHabitToday(\'' + h.id + '\')" style="background:' + (isDone ? '#e8f8f5' : 'white') + '; border:1px solid ' + (isDone ? '#00b894' : '#eee') + '; padding:11px 14px; border-radius:14px; display:flex; justify-content:space-between; align-items:center; cursor:pointer; transition:0.2s;">' +
        '<div style="display:flex; align-items:center; gap:10px;">' +
          '<span style="font-size:20px;">' + (isDone ? '✅' : '⭕') + '</span>' +
          '<span style="font-size:18px;">' + h.icon + '</span>' +
          '<b style="font-size:13.5px; color:#2d3436; text-decoration:' + (isDone ? 'line-through' : 'none') + '; opacity:' + (isDone ? '0.75' : '1') + ';">' + h.title + '</b>' +
        '</div>' +
        '<div style="display:flex; align-items:center; gap:8px;">' +
          '<small style="color:#00b894; font-weight:bold; font-size:11px;">+5 XP</small>' +
          '<button type="button" onclick="event.stopPropagation(); deleteHabit(\'' + h.id + '\')" style="background:none; border:none; cursor:pointer; font-size:13px; opacity:0.6;">🗑️</button>' +
        '</div></div>';
    }).join('');
  }

  var todayTasksDone = dailyTasksLog[today] || 0;
  var todayFocusMins = dailyLog[today] || 0;
  var streakNow = getStreakData().count;

  var DEFIS = [
    { key: 'd_tasks_' + today, icon: '📋', title: 'Productif du jour', desc: 'Terminer 3 tâches aujourd’hui', cur: Math.min(todayTasksDone, 3), max: 3, xp: 15 },
    { key: 'd_focus_' + today, icon: '⏱️', title: 'Concentration Max', desc: 'Réviser 45 min en mode Focus aujourd’hui', cur: Math.min(todayFocusMins, 45), max: 45, xp: 20 },
    { key: 'd_habits_' + today, icon: '🌟', title: 'Discipline Parfaite', desc: 'Compléter toutes vos habitudes du jour', cur: Math.min(doneTodayList.length, userHabits.length), max: Math.max(1, userHabits.length), xp: 25 },
    { key: 'd_streak_3', icon: '🔥', title: 'Série de 3 Jours', desc: 'Atteindre un Streak de 3 jours de suite', cur: Math.min(streakNow, 3), max: 3, xp: 30 },
    { key: 'd_week_15h', icon: '👑', title: 'Champion de la Semaine', desc: 'Cumuler 15h (900 min) de Focus cette semaine', cur: Math.min(weeklyFocusMins, 900), max: 900, xp: 50 }
  ];

  var defisEl = document.getElementById('defis-list');
  if (defisEl) {
    defisEl.innerHTML = DEFIS.map(function(d) {
      var completed = d.cur >= d.max;
      var claimed = !!claimedDefis[d.key];
      var pct = Math.round((d.cur / d.max) * 100);

      var actionHtml = claimed
        ? '<span style="background:#dfe6e9; color:#636e72; padding:5px 10px; border-radius:10px; font-size:11px; font-weight:bold;">✅ Réclamé</span>'
        : (completed
            ? '<button type="button" onclick="claimDefiReward(\'' + d.key + '\', ' + d.xp + ')" style="background:linear-gradient(135deg, #00b894, #00cec9); color:white; border:none; padding:6px 12px; border-radius:10px; font-size:11px; font-weight:bold; cursor:pointer;">🎁 Réclamer +' + d.xp + ' XP</button>'
            : '<span style="color:#6c5ce7; font-size:11px; font-weight:bold;">+' + d.xp + ' XP</span>');

      return '<div style="background:white; padding:13px 14px; border-radius:16px; border:1px solid #eee;">' +
        '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">' +
          '<div style="display:flex; align-items:center; gap:8px;">' +
            '<span style="font-size:22px;">' + d.icon + '</span>' +
            '<div><b style="font-size:13.5px; color:#2d3436; display:block;">' + d.title + '</b>' +
            '<small style="color:#636e72; font-size:11px;">' + d.desc + '</small></div>' +
          '</div>' +
          actionHtml +
        '</div>' +
        '<div style="display:flex; align-items:center; gap:8px;">' +
          '<div style="flex:1; height:7px; background:#f1f2f6; border-radius:6px; overflow:hidden;">' +
            '<div style="width:' + pct + '%; height:100%; background:' + (completed ? '#00b894' : '#6c5ce7') + '; transition:0.3s;"></div>' +
          '</div>' +
          '<small style="font-size:10px; font-weight:bold; color:#636e72;">' + d.cur + '/' + d.max + '</small>' +
        '</div></div>';
    }).join('');
  }
}

function renderUserProfilePage() {
  document.getElementById('prof-display-name').innerText = userName;
  document.getElementById('prof-display-filiere').innerText = '🎓 ' + (userProfile.filiere || 'Étudiant motivé');
  var mailEl = document.getElementById('prof-display-email');
  if (mailEl) mailEl.innerText = '✉️ ' + (userProfile.email || 'Email non renseigné');
  document.getElementById('prof-display-bio').innerText = userProfile.bio ? '« ' + userProfile.bio + ' »' : '';

  document.getElementById('prof-inp-name').value = userName;
  document.getElementById('prof-inp-filiere').value = userProfile.filiere || '';
  document.getElementById('prof-inp-email').value = userProfile.email || '';
  document.getElementById('prof-inp-bio').value = userProfile.bio || '';

  var imgEl = document.getElementById('prof-avatar-img');
  var iconEl = document.getElementById('prof-avatar-icon');
  if (userProfile.avatar) { imgEl.src = userProfile.avatar; imgEl.style.display = 'block'; iconEl.style.display = 'none'; }
  else { imgEl.style.display = 'none'; iconEl.style.display = 'block'; }

  var formBox = document.getElementById('prof-form-box');
  var viewBox = document.getElementById('prof-view-box');
  var setBtn = document.getElementById('btn-prof-settings');

  renderEarnedMedalsInProfile();
  renderStats();
  renderStreakCard();
  renderWeeklyBilan();

   if (userProfile.completed) {
    if (formBox) formBox.style.display = 'none';
    if (viewBox) viewBox.style.display = 'block';
    if (setBtn) setBtn.style.display = 'block';
  } else {
    if (formBox) formBox.style.display = 'block';
    if (viewBox) viewBox.style.display = 'none';
    if (setBtn) setBtn.style.display = 'none';
  }
}

function renderEarnedMedalsInProfile() {
  var lvl = getLevelInfo().lvl;
  var doneCount = tasks.filter(function(t) { return t.done || (t.lastDoneDate && t.lastDoneDate !== ''); }).length;
  var MEDALS = [
    { title: '1ère Tâche', ok: doneCount >= 1 }, { title: '1h Focus', ok: totalFocusMins >= 60 },
    { title: '5 Tâches', ok: doneCount >= 5 }, { title: '5h Focus', ok: totalFocusMins >= 300 },
    { title: 'Niveau 3', ok: lvl >= 3 }, { title: 'Semaine 15h', ok: weeklyFocusMins >= 900 || totalFocusMins >= 900 },
    { title: '20h Focus', ok: totalFocusMins >= 1200 }, { title: 'Niveau 6', ok: lvl >= 6 },
    { title: '50h Focus', ok: totalFocusMins >= 3000 }, { title: 'Légende N10', ok: lvl >= 10 }
  ];
  var earned = MEDALS.filter(function(m) { return m.ok; });
  var box = document.getElementById('prof-earned-medals');
  if (!box) return;
  if (earned.length === 0) {
    box.innerHTML = '<small style="color:rgba(255,255,255,0.85); font-size:11px;">Aucune médaille débloquée pour le moment. 💪</small>';
    return;
  }
  var medalSvg = '<svg viewBox="0 0 36 36" width="18" height="18"><polygon points="11,2 16,14 20,14 25,2" fill="#ff7675"/><circle cx="18" cy="23" r="10" fill="#ffeaa7" stroke="#f39c12" stroke-width="2.5"/></svg>';
  box.innerHTML = earned.map(function(m) {
    return '<div style="display:flex; align-items:center; gap:5px; background:rgba(255,255,255,0.22); border:1px solid rgba(255,255,255,0.45); padding:4px 10px; border-radius:12px;">' +
      medalSvg + '<small style="font-size:11px; font-weight:bold; color:#ffffff;">' + m.title + '</small></div>';
  }).join('');
}

function applyLanguage() {
  var FALLBACK_LANGS = {
    fr: { name: '🇫🇷 Français', navAcc: 'Accueil', navFoc: 'Focus', navProf: 'Profil', months: ['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'] },
    ar: { name: '🇹🇳 العربية', navAcc: 'الرئيسية', navFoc: 'تركيز', navProf: 'حسابي', months: ['جانفي','فيفري','مارس','أفريل','ماي','جوان','جويلية','أوت','سبتمبر','أكتوبر','نوفمبر','ديسمبر'] },
    en: { name: '🇬🇧 English', navAcc: 'Home', navFoc: 'Focus', navProf: 'Profile', months: ['January','February','March','April','May','June','July','August','September','October','November','December'] },
    es: { name: '🇪🇸 Español', navAcc: 'Inicio', navFoc: 'Enfoque', navProf: 'Perfil', months: ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'] },
    de: { name: '🇩🇪 Deutsch', navAcc: 'Start', navFoc: 'Fokus', navProf: 'Profil', months: ['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'] }
  };
  var src = (typeof LANGS !== 'undefined') ? LANGS : FALLBACK_LANGS;
  var L = src[currentLang] || src.fr;
  MONTHS = L.months;
   var lblAcc = document.querySelector('#nav-accueil .nav-lbl');
  var lblFoc = document.querySelector('#nav-focus .nav-lbl');
  var lblProf = document.querySelector('#nav-profil .nav-lbl');
  if (lblAcc) lblAcc.innerText = L.navAcc;
  if (lblFoc) lblFoc.innerText = L.navFoc;
  if (lblProf) lblProf.innerText = L.navProf;
  if (typeof renderProfile === 'function') renderProfile();
  if (typeof renderWeekDays === 'function') renderWeekDays();
  if (typeof renderUserProfilePage === 'function') renderUserProfilePage();
  if (typeof updateWheelLanguage === 'function') updateWheelLanguage();
 }
  var drw = document.getElementById('settings-drawer');
  if (drw) drw.style.display = 'none';

function setAppLanguage(code) {
  currentLang = code;
  localStorage.setItem('app_lang', code);
  document.documentElement.dir = (code === 'ar') ? 'rtl' : 'ltr';
  document.cookie = 'googtrans=/fr/' + code + '; path=/';
  document.cookie = 'googtrans=/fr/' + code + '; domain=' + location.hostname + '; path=/';
  location.reload();
}


function closeProfileSettings() {
  var drw = document.getElementById('settings-drawer');
  if (drw) {
    drw.style.display = 'none';
    drw.classList.remove('open');
  }
}

function editUserProfileForm() { closeProfileSettings(); userProfile.completed = false; renderUserProfilePage(); }
function toggleAppDarkMode() { darkMode = !darkMode; localStorage.setItem('app_dark_mode', darkMode); applyDarkMode(); openProfileSettings(); }
function openProfileSettings() {
  var L = (typeof LANGS !== 'undefined' && LANGS[currentLang]) ? LANGS[currentLang] : {
    editProf: '✏️ Modifier mes informations',
    lightMode: '☀️ Mode Clair',
    darkMode: '🌙 Mode Sombre',
    langTitle: '🌍 Langue de l’application',
    switchAcc: '🔄 Changer de compte'
  };
  var notesArr = (typeof biblioNotes !== 'undefined' && Array.isArray(biblioNotes)) ? biblioNotes : (JSON.parse(localStorage.getItem('app_bib_notes')) || []);
  var jourArr = (typeof biblioJournals !== 'undefined' && Array.isArray(biblioJournals)) ? biblioJournals : (JSON.parse(localStorage.getItem('app_bib_journals')) || []);
  var totalFavs = notesArr.filter(function(x) { return x.fav; }).length + jourArr.filter(function(x) { return x.fav; }).length;
  var bodyEl = document.getElementById('settings-drawer-body');
  var favView = document.getElementById('settings-fav-view');
  if (bodyEl) bodyEl.style.display = 'block';
  if (favView) favView.style.display = 'none';
  var gStatsView = document.getElementById('settings-global-stats-view');
  if (gStatsView) gStatsView.style.display = 'none';

  var langBtns = Object.keys(LANGS).map(function(code) {
    var active = (code === currentLang);
    return '<button type="button" onclick="setAppLanguage(\'' + code + '\')" style="padding:7px 10px; border-radius:10px; border:1px solid ' + (active ? '#6c5ce7' : '#ddd') + '; background:' + (active ? '#6c5ce7' : 'transparent') + '; color:' + (active ? 'white' : 'inherit') + '; font-size:12px; font-weight:bold; cursor:pointer;">' + LANGS[code].name + '</button>';
  }).join('');

  bodyEl.innerHTML =
    '<div class="opt" style="padding:14px; margin-bottom:12px;" onclick="editUserProfileForm()"><b>' + L.editProf + '</b></div>' +
    '<div class="opt" style="padding:14px; margin-bottom:12px; display:flex; justify-content:space-between; align-items:center;" onclick="openSettingsFavView()">' +
      '<b>❤️ Notes & Journal Favoris</b>' +
      '<span style="background:#ff7675; color:white; padding:2px 9px; border-radius:10px; font-size:11.5px; font-weight:bold;">' + totalFavs + '</span>' +
    '</div>' +
 '<div class="opt" style="padding:14px; margin-bottom:12px; display:flex; justify-content:space-between; align-items:center;" onclick="openSettingsWaterView()">' +
      '<b>📊 Courbe Hydratation (2L)</b>' +
      '<span style="color:#0984e3; font-size:13px; font-weight:bold;">💧 ➔</span>' +
    '</div>' +
      '<div class="opt" style="padding:14px; margin-bottom:12px; display:flex; justify-content:space-between; align-items:center;" onclick="openSettingsGlobalStats()">' +
        '<b>📊 Mes Statistiques Globales</b>' +
        '<span style="color:#6c5ce7; font-size:13px; font-weight:bold;">🏆 ➔</span>' +
      '</div>' +
      '<div class="opt" style="padding:14px; margin-bottom:12px; display:flex; justify-content:space-between; align-items:center;" onclick="requestAppNotifications()">' +
        '<b>🔔 Notifications Téléphone</b>' +
        '<span id="notif-status-badge" style="color:#00b894; font-size:12px; font-weight:bold;">' + (('Notification' in window && Notification.permission === 'granted') ? 'Activé ✅' : 'Activer ➔') + '</span>' +
      '</div>' +

    '<div class="opt" style="padding:14px; margin-bottom:12px;" onclick="toggleAppDarkMode()"><b>' + (darkMode ? L.lightMode : L.darkMode) + '</b></div>' +
    '<div class="opt" style="padding:14px; margin-bottom:12px; cursor:default;"><b style="display:block; margin-bottom:10px;">' + L.langTitle + '</b><div style="display:flex; flex-wrap:wrap; gap:6px;">' + langBtns + '</div></div>' +
    '<div class="opt" style="padding:14px; border-color:#e74c3c; color:#e74c3c;" onclick="switchUserAccount()"><b>' + L.switchAcc + '</b></div>';
    var drw = document.getElementById('settings-drawer');
  if (drw) {
    drw.style.position = 'fixed';
    drw.style.top = '0';
    drw.style.left = '0';
    drw.style.right = '0';
    drw.style.bottom = '0';
    drw.style.width = '100%';
    drw.style.height = '100vh';
    drw.style.overflowY = 'auto';
    drw.style.zIndex = '99999';
    drw.style.background = darkMode ? '#1e272e' : '#ffffff';
    drw.style.display = 'block';
    drw.classList.add('open');
  }
}

function switchUserAccount() { if (confirm('⚠️ تحب تبدّل الحساب وتبدا بحساب جديد من الصفر؟')) { localStorage.clear(); location.reload(); } }
function pickProfileAvatar() {
  var inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*';
  inp.onchange = function(e) {
    var file = e.target.files[0]; if (!file) return;
    var reader = new FileReader();
    reader.onload = function(ev) { userProfile.avatar = ev.target.result; localStorage.setItem('app_profile_info', JSON.stringify(userProfile)); renderUserProfilePage(); };
    reader.readAsDataURL(file);
  };
  inp.click();
}
function saveUserProfile() {
  var newName = document.getElementById('prof-inp-name').value.trim();
  if (newName) userName = newName;
  userProfile.filiere = document.getElementById('prof-inp-filiere').value.trim();
  userProfile.email = document.getElementById('prof-inp-email').value.trim();
  userProfile.bio = document.getElementById('prof-inp-bio').value.trim();
  userProfile.completed = true;
  saveData(); localStorage.setItem('app_profile_info', JSON.stringify(userProfile));
  renderProfile(); renderUserProfilePage();
  alert('✅ تمّ حفظ البروفايل بنجاح!');
}

applyDarkMode();
applyLanguage();

/* ---------- BIBLIOTHÈQUE : CRÉER (NOTES, JOURNAL & FLASHCARDS) ---------- */
var biblioNotes = JSON.parse(localStorage.getItem('app_bib_notes')) || [];
var biblioJournals = JSON.parse(localStorage.getItem('app_bib_journals')) || [];
var biblioFlashcards = JSON.parse(localStorage.getItem('app_bib_flashcards')) || [];
var currentCreerMode = 'notes';
var selectedBibWeek = Math.min(Math.ceil(now.getDate() / 7), 5);

var NOTE_FONDS = [
  { name: 'Blanc pur', bg: '#ffffff', dark: false },
  { name: 'Crème doux', bg: '#fffdf0', dark: false },
  { name: 'Ciel bleu', bg: 'linear-gradient(180deg, #a1c4fd 0%, #c2e9fb 100%)', dark: false },
  { name: 'Papillon Rose', bg: 'linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)', dark: false },
  { name: 'Pêche & Coeur', bg: 'linear-gradient(180deg, #fad0c4 0%, #ffd1ff 100%)', dark: false },
  { name: 'Forêt Douce', bg: 'linear-gradient(180deg, #d4fc79 0%, #96e6a1 100%)', dark: false },
  { name: 'Coucher Soleil', bg: 'linear-gradient(180deg, #ffecd2 0%, #fcb69f 100%)', dark: false },
  { name: 'Aurore Pastel', bg: 'linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)', dark: false },
  { name: 'Nuit Étoilée', bg: 'linear-gradient(180deg, #0f2027 0%, #203a43 50%, #2c5364 100%)', dark: true },
  { name: 'Noir Élégant', bg: '#1e272e', dark: true }
];

var edBg = '#ffffff', edFont = 'sans-serif', edImg = '', edMood = '🥰', edTxtCol = '#2d3436', edCheckItems = [];
var editingBiblioId = null, edIsFav = false;

function renderBiblioAll() {
  backToBiblioHome();
}

function backToBiblioHome() {
  document.getElementById('biblio-home').style.display = 'block';
  document.getElementById('biblio-creer-view').style.display = 'none';
  ['biblio-cal-view', 'biblio-moy-view', 'biblio-astuces-view', 'biblio-cap-view', 'biblio-inspo-view', 'biblio-budget-view', 'biblio-prog-view'].forEach(function(id) {

  var el = document.getElementById(id);
    if (el) el.style.display = 'none';
  });
}

function openBiblioCal() {
  backToBiblioHome();
  document.getElementById('biblio-home').style.display = 'none';
  document.getElementById('biblio-cal-view').style.display = 'block';
  document.getElementById('bib-cal-today-badge').innerText = now.getDate();
  goTodayBibCal();
}
function openBiblioCreer() {
  backToBiblioHome();
document.documentElement.scrollTop = 0;
  document.getElementById('biblio-home').style.display = 'none';
  document.getElementById('biblio-creer-view').style.display = 'block';
  selectCreerTab(currentCreerMode || 'notes');
}

function selectCreerTab(mode) {
  currentCreerMode = mode;
  var tabs = {
    notes: document.getElementById('tab-card-notes'),
    journal: document.getElementById('tab-card-journal'),
    flash: document.getElementById('tab-card-flash')
  };
  Object.keys(tabs).forEach(function(k) {
    if (!tabs[k]) return;
    tabs[k].style.border = (k === mode) ? '3px solid #ffeaa7' : '3px solid transparent';
    tabs[k].style.opacity = (k === mode) ? '1' : '0.75';
    tabs[k].style.transform = (k === mode) ? 'scale(1.03)' : 'scale(1)';
  });
  renderBiblioWeeks();
  renderBiblioCards();
}

function renderBiblioWeeks() {
  var weeks = ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4', 'Sem 5'];
  document.getElementById('biblio-weeks-bar').innerHTML = weeks.map(function(w, i) {
    var wNum = i + 1;
    var active = (wNum === selectedBibWeek);
    return '<div onclick="selectedBibWeek=' + wNum + ';renderBiblioWeeks();renderBiblioCards()" style="flex:1; text-align:center; padding:8px 4px; border-radius:12px; font-size:12px; font-weight:bold; cursor:pointer; background:' + (active ? '#6c5ce7' : '#f1f2f6') + '; color:' + (active ? 'white' : '#636e72') + ';">' + w + '</div>';
  }).join('');
}

function renderBiblioCards() {
  var grid = document.getElementById('biblio-cards-grid');

  if (currentCreerMode === 'flash') {
  var quizBanner = document.getElementById('fc-quiz-banner');
  if (quizBanner) {
    var hasCards = biblioFlashcards.some(function(item) { return item.week === selectedBibWeek; });
    quizBanner.style.display = (currentCreerMode === 'flash' && hasCards) ? 'block' : 'none';
  }

    var fList = biblioFlashcards.filter(function(item) { return item.week === selectedBibWeek; });
    if (fList.length === 0) {
      grid.style.gridTemplateColumns = '1fr';
      grid.innerHTML = '<div style="text-align:center; padding:30px 10px; color:#636e72; font-size:13px;">Aucune Flashcard dans Sem ' + selectedBibWeek + '. Cliquez sur <b>+</b> en bas pour créer une carte !</div>';
      return;
    }
    grid.style.gridTemplateColumns = '1fr 1fr';
    grid.innerHTML = fList.map(function(fc) {
      return '<div class="fc-card" onclick="this.classList.toggle(\'flipped\')">' +
        '<div class="fc-inner">' +
          '<div class="fc-front">' +
            '<span style="position:absolute; top:8px; left:10px; font-size:9px; background:rgba(255,255,255,0.25); padding:2px 7px; border-radius:6px;">' + fc.mat + '</span>' +
            '<button type="button" onclick="event.stopPropagation(); deleteFlashcard(' + fc.id + ')" style="position:absolute; top:6px; right:8px; background:none; border:none; color:white; cursor:pointer; font-size:12px;">🗑️</button>' +
            '<b style="font-size:13px; line-height:1.35;">' + fc.q + '</b>' +
            '<small style="position:absolute; bottom:8px; font-size:9px; opacity:0.8;">🔄 Appuyez pour voir</small>' +
          '</div>' +
          '<div class="fc-back">' +
            '<small style="color:#00b894; font-weight:bold; font-size:10px; margin-bottom:4px;">✅ Réponse</small>' +
            '<div style="font-size:12.5px; font-weight:bold; line-height:1.35; overflow-y:auto;">' + fc.a + '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
    }).join('');
    return;
  }

  var list = (currentCreerMode === 'notes') ? biblioNotes : biblioJournals;
  var filtered = list.filter(function(item) { return item.week === selectedBibWeek; });

  if (filtered.length === 0) {
    grid.style.gridTemplateColumns = '1fr';
    grid.innerHTML = '<div style="text-align:center; padding:30px 10px; color:#636e72; font-size:13px;">Aucun élément dans Sem ' + selectedBibWeek + '. Cliquez sur <b>+</b> en bas pour écrire !</div>';
    return;
  }

    grid.style.gridTemplateColumns = (currentCreerMode === 'notes') ? '1fr 1fr' : '1fr';
  grid.innerHTML = filtered.map(function(item) {
    var txtCol = item.txtCol || (item.bg === '#2d3436' || item.bg === '#1e272e' ? '#ffffff' : '#2d3436');
    var moodSvg = (typeof MOOD_FACES !== 'undefined' && MOOD_FACES[item.mood])
      ? '<div style="width:24px;height:24px;">' + MOOD_FACES[item.mood].svg + '</div>'
      : '<span style="font-size:20px;">' + (item.mood || '🥰') + '</span>';

    var headerHtml = (currentCreerMode === 'journal')
      ? '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px; border-bottom:1px dashed rgba(0,0,0,0.15); padding-bottom:4px;">' +
          '<small style="font-size:10px; opacity:0.85; color:' + txtCol + ';">🕒 ' + (item.dateStr || '') + '</small>' +
          moodSvg +
        '</div>'
      : '';

    var checksHtml = (item.checks && item.checks.length > 0)
      ? '<div style="margin:4px 0; font-size:11px;">' + item.checks.map(function(c) {
          return '<div>' + (c.done ? '✅' : '⭕') + ' ' + c.txt + '</div>';
        }).join('') + '</div>'
      : '';

       var cardHeightStyle = (currentCreerMode === 'notes')
      ? 'height:115px; max-height:115px; overflow:hidden;'
      : 'height:125px; max-height:125px; overflow:hidden;';

    return '<div onclick="openNoteEditor(' + item.id + ')" style="background:' + item.bg + '; color:' + txtCol + '; font-family:' + (item.font || 'sans-serif') + '; padding:10px 12px; border-radius:16px; border:1px solid rgba(0,0,0,0.08); box-shadow:0 3px 10px rgba(0,0,0,0.06); position:relative; ' + cardHeightStyle + ' display:flex; flex-direction:column; justify-content:space-between; cursor:pointer;">' +
      '<div style="flex:1; overflow:hidden;">' + headerHtml +
(item.title ? '<b style="font-size:13.5px; color:' + (item.titleCol || txtCol) + ' !important; font-family:' + (item.titleFont || item.font || 'sans-serif') + '; display:block; margin-bottom:3px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">' + item.title + '</b>' : '') +
      '<div style="font-size:11.5px; line-height:1.35; overflow:hidden; display:-webkit-box; -webkit-line-clamp:3; -webkit-box-orient:vertical; word-break:break-word;">' + (item.text || '') + '</div>' +
      '</div>' +
      '<div style="display:flex; justify-content:space-between; align-items:center; margin-top:4px; padding-top:2px;">' +
        '<span>' + (item.fav ? '❤️' : '') + '</span>' +
        '<button type="button" onclick="event.stopPropagation(); deleteBiblioItem(' + item.id + ')" style="background:none; border:none; cursor:pointer; font-size:13px; opacity:0.7;">🗑️</button>' +
      '</div></div>';
  }).join('');
}

function toggleEditorFav() {
  edIsFav = !edIsFav;
  document.getElementById('btn-editor-fav').innerText = edIsFav ? '❤️' : '🤍';
}

var edSubCol = '#6c5ce7', edColorTarget = 'body', edFontTarget = 'body';

var STICKERS_SVG = [
  { name: 'Étoile', svg: '<svg viewBox="0 0 40 40" width="32" height="32"><polygon points="20,2 25,14 38,15 28,24 31,37 20,30 9,37 12,24 2,15 15,14" fill="#f1c40f" stroke="#f39c12" stroke-width="2"/></svg>' },
  { name: 'Coeur', svg: '<svg viewBox="0 0 40 40" width="32" height="32"><path d="M20 35 C20 35 4 24 4 13 A8 8 0 0 1 20 10 A8 8 0 0 1 36 13 C36 24 20 35 20 35 Z" fill="#ff7675" stroke="#d63031" stroke-width="2"/></svg>' },
  { name: 'Ampoule', svg: '<svg viewBox="0 0 40 40" width="32" height="32"><circle cx="20" cy="16" r="11" fill="#ffeaa7" stroke="#f39c12" stroke-width="2"/><rect x="15" y="27" width="10" height="6" rx="2" fill="#636e72"/></svg>' },
  { name: 'Couronne', svg: '<svg viewBox="0 0 40 40" width="32" height="32"><polygon points="4,30 8,12 16,20 20,8 24,20 32,12 36,30" fill="#fdcb6e" stroke="#e17055" stroke-width="2"/></svg>' },
  { name: 'Trophée', svg: '<svg viewBox="0 0 40 40" width="32" height="32"><path d="M10,6 H30 V16 A10,10 0 0,1 10,16 Z" fill="#f1c40f" stroke="#d35400" stroke-width="2"/><rect x="17" y="26" width="6" height="6" fill="#d35400"/><rect x="12" y="32" width="16" height="4" rx="2" fill="#2d3436"/></svg>' },
  { name: 'Cible', svg: '<svg viewBox="0 0 40 40" width="32" height="32"><circle cx="20" cy="20" r="16" fill="#ff7675"/><circle cx="20" cy="20" r="10" fill="#ffffff"/><circle cx="20" cy="20" r="5" fill="#d63031"/></svg>' },
  { name: 'Fleur', svg: '<svg viewBox="0 0 40 40" width="32" height="32"><circle cx="20" cy="10" r="6" fill="#fd79a8"/><circle cx="30" cy="20" r="6" fill="#fd79a8"/><circle cx="20" cy="30" r="6" fill="#fd79a8"/><circle cx="10" cy="20" r="6" fill="#fd79a8"/><circle cx="20" cy="20" r="6" fill="#ffeaa7"/></svg>' },
  { name: 'Livre', svg: '<svg viewBox="0 0 40 40" width="32" height="32"><rect x="6" y="8" width="14" height="24" rx="2" fill="#74b9ff" stroke="#0984e3" stroke-width="2"/><rect x="20" y="8" width="14" height="24" rx="2" fill="#a29bfe" stroke="#6c5ce7" stroke-width="2"/></svg>' },
  { name: 'Flamme', svg: '<svg viewBox="0 0 40 40" width="32" height="32"><path d="M20 4 C28 14 32 22 26 32 C22 36 14 36 12 28 C10 22 16 14 20 4 Z" fill="#e17055"/><path d="M20 16 C24 22 25 27 21 32 C19 34 16 33 16 29 C16 25 18 21 20 16 Z" fill="#ffeaa7"/></svg>' },
  { name: 'Nuage', svg: '<svg viewBox="0 0 40 40" width="32" height="32"><path d="M12 28 H29 A7 7 0 0 0 28 14 A9 9 0 0 0 11 16 A6 6 0 0 0 12 28 Z" fill="#81ecec" stroke="#00cec9" stroke-width="2"/></svg>' },
  { name: 'Valide', svg: '<svg viewBox="0 0 40 40" width="32" height="32"><circle cx="20" cy="20" r="16" fill="#00b894"/><polyline points="12,20 18,26 29,14" fill="none" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round"/></svg>' },
  { name: 'Diplôme', svg: '<svg viewBox="0 0 40 40" width="32" height="32"><polygon points="20,8 36,16 20,24 4,16" fill="#2d3436"/><path d="M11,20 V28 Q20,33 29,28 V20" fill="#636e72"/><line x1="34" y1="17" x2="34" y2="28" stroke="#f1c40f" stroke-width="2.5"/></svg>' }
];

function renderJournalMoodStickers() {
  var row = document.getElementById('editor-mood-row');
  if (!row || typeof MOOD_FACES === 'undefined') return;
  var keys = ['tres_bien', 'bien', 'pas_mal', 'pas_terrible', 'mal'];
  row.innerHTML = keys.map(function(k) {
    var f = MOOD_FACES[k];
    var sel = (edMood === k);
    return '<div onclick="pickJournalMoodKey(\'' + k + '\')" style="display:flex; flex-direction:column; align-items:center; cursor:pointer; transform:' + (sel ? 'scale(1.18)' : 'scale(0.95)') + '; opacity:' + (sel ? '1' : '0.65') + '; transition:0.2s;">' +
      '<div style="width:36px; height:36px;">' + f.svg + '</div>' +
      '<small style="font-size:9px; font-weight:bold; margin-top:2px;">' + f.label + '</small></div>';
  }).join('');
}

function pickJournalMoodKey(k) {
  edMood = k;
  renderJournalMoodStickers();
}

function insertSubHeading() {
  var bodyEl = document.getElementById('editor-rich-body');
  bodyEl.focus();
  var count = bodyEl.querySelectorAll('.note-sub-h2').length + 1;
  var html = '<div class="note-sub-h2" style="font-size:16px; font-weight:bold; color:' + edSubCol + '; border-left:3px solid ' + edSubCol + '; padding-left:8px; margin:10px 0 4px 0;">' + count + '. Sous-titre</div><div><br></div>';
  document.execCommand('insertHTML', false, html);
}

function insertBulletList(type) {
  var bodyEl = document.getElementById('editor-rich-body');
  bodyEl.focus();
  document.execCommand(type === 'ol' ? 'insertOrderedList' : 'insertUnorderedList', false, null);
}
var mediaRec = null, audioChunks = [], isRecordingVoice = false;

function toggleVoiceRecording() {
  var btn = document.getElementById('btn-ed-mic');
  var bodyEl = document.getElementById('editor-rich-body');

  if (isRecordingVoice && mediaRec) {
    mediaRec.stop();
    isRecordingVoice = false;
    if (btn) { btn.innerText = '🎙️'; btn.style.color = 'inherit'; }
    return;
  }

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    return alert('⚠️ الميكروفون غير مدعوم في هذا المتصفح.');
  }

  navigator.mediaDevices.getUserMedia({ audio: true }).then(function(stream) {
    audioChunks = [];
    mediaRec = new MediaRecorder(stream);
    mediaRec.ondataavailable = function(e) { if (e.data.size > 0) audioChunks.push(e.data); };
    mediaRec.onstop = function() {
      stream.getTracks().forEach(function(t) { t.stop(); });
      var blob = new Blob(audioChunks, { type: 'audio/webm' });
      var reader = new FileReader();
      reader.onload = function(ev) {
        bodyEl.focus();
        var audioHtml = '<div contenteditable="false" style="margin:8px 0; background:rgba(108,92,231,0.1); padding:8px 10px; border-radius:14px; display:flex; align-items:center; gap:8px;">' +
          '<span>🎧</span><audio controls src="' + ev.target.result + '" style="width:100%; height:34px;"></audio></div><div><br></div>';
        document.execCommand('insertHTML', false, audioHtml);
      };
      reader.readAsDataURL(blob);
    };
    mediaRec.start();
    isRecordingVoice = true;
    if (btn) { btn.innerText = '⏹️'; btn.style.color = '#e74c3c'; }
  }).catch(function() {
    alert('🔒 اسمح للموقع باستعمال الميكروفون (Autoriser le micro).');
  });
}

function openNoteEditor(editId) {
  if (currentCreerMode === 'flash' && !editId) {
    document.getElementById('fc-inp-mat').value = '';
    document.getElementById('fc-inp-q').value = '';
    document.getElementById('fc-inp-a').value = '';
    document.getElementById('fc-modal').style.display = 'flex';
    return;
  }

  editingBiblioId = editId || null;
  var sheet = document.getElementById('note-editor-sheet');
  var list = (currentCreerMode === 'notes') ? biblioNotes : biblioJournals;
  var existing = editingBiblioId ? list.find(function(x) { return x.id === editingBiblioId; }) : null;

  var titEl = document.getElementById('editor-title');
  var bodyEl = document.getElementById('editor-rich-body');

  if (existing) {
    edBg = existing.bg || '#ffffff';
    edFont = existing.font || 'sans-serif';
    edImg = existing.img || '';
    edMood = existing.mood || 'tres_bien';
    edTxtCol = existing.txtCol || '#2d3436';
    edSubCol = existing.subCol || '#6c5ce7';
    edCheckItems = existing.checks ? JSON.parse(JSON.stringify(existing.checks)) : [];
    edIsFav = !!existing.fav;
    titEl.value = existing.title || '';
    titEl.style.color = existing.titleCol || edTxtCol;
    titEl.style.fontFamily = existing.titleFont || edFont;
    bodyEl.innerHTML = existing.html || existing.text || '';
  } else {
    edBg = '#ffffff'; edFont = 'sans-serif'; edImg = ''; edMood = 'tres_bien'; edTxtCol = '#2d3436'; edSubCol = '#6c5ce7'; edCheckItems = []; edIsFav = false;
    titEl.value = ''; titEl.style.color = edTxtCol; titEl.style.fontFamily = edFont;
    bodyEl.innerHTML = '';
   
  }

  sheet.style.background = edBg;
    var isDarkBg = (edBg === '#1e272e' || edBg === '#2d3436' || edBg.indexOf('#0f2027') !== -1);
  var contrastCol = isDarkBg ? '#ffffff' : '#2d3436';

  sheet.style.setProperty('color', contrastCol, 'important');
  var modeLbl = document.getElementById('editor-mode-lbl');
  if (modeLbl) modeLbl.style.setProperty('color', contrastCol, 'important');

  sheet.querySelectorAll('button, span').forEach(function(el) {
    if (!el.closest('#editor-drawer-panel') && el.id !== 'btn-save-biblio') {
      el.style.setProperty('color', contrastCol, 'important');
    }
  });

  titEl.style.setProperty('color', existing && existing.titleCol ? existing.titleCol : contrastCol, 'important');
  bodyEl.style.setProperty('color', edTxtCol, 'important');

  bodyEl.style.color = edTxtCol;
  bodyEl.style.fontFamily = edFont;
  document.getElementById('btn-editor-fav').innerText = edIsFav ? '❤️' : '🤍';

  var imgEl = document.getElementById('editor-img-preview');
  if (edImg) { imgEl.src = edImg; imgEl.style.display = 'block'; }
  else { imgEl.style.display = 'none'; }

  var chkBox = document.getElementById('editor-checklist-box');
  if (edCheckItems.length > 0) { chkBox.style.display = 'flex'; renderEditorChecklist(); }
  else { chkBox.style.display = 'none'; }

  document.getElementById('editor-drawer-panel').style.display = 'none';
  document.getElementById('editor-mode-lbl').innerText = (currentCreerMode === 'notes') ? '📝 Note (Sem ' + selectedBibWeek + ')' : '📔 Journal (Sem ' + selectedBibWeek + ')';

  var moodRow = document.getElementById('editor-mood-row');
  if (currentCreerMode === 'journal') {
    moodRow.style.display = 'flex';
    renderJournalMoodStickers();
  } else {
    moodRow.style.display = 'none';
  }
  
   var isJournal = (currentCreerMode === 'journal');
  ['btn-ed-h2', 'btn-ed-ol', 'btn-ed-ul', 'btn-ed-chk'].forEach(function(id) {
    var b = document.getElementById(id);
    if (b) b.style.display = isJournal ? 'none' : 'inline-block';
  });
  var micBtn = document.getElementById('btn-ed-mic');
  if (micBtn) micBtn.style.display = isJournal ? 'inline-block' : 'none';


  sheet.style.display = 'flex';
}

function openEditorDrawer(type) {
  var panel = document.getElementById('editor-drawer-panel');
  var title = document.getElementById('editor-drawer-title');
  var content = document.getElementById('editor-drawer-content');
  panel.style.display = 'block';

  if (type === 'fond') {
    title.innerText = '🖼️ Fond de la page';
    content.innerHTML = '<div style="display:grid; grid-template-columns: repeat(5, 1fr); gap:8px;">' +
      NOTE_FONDS.map(function(f, idx) {
        return '<div onclick="applyNoteFond(' + idx + ')" style="height:58px; border-radius:12px; background:' + f.bg + '; border:2px solid #dfe6e9; cursor:pointer; display:flex; align-items:flex-end; justify-content:center; padding:4px;">' +
          '<small style="font-size:8px; background:rgba(255,255,255,0.8); color:#222; padding:1px 4px; border-radius:4px;">' + f.name.split(' ')[0] + '</small></div>';
      }).join('') + '</div>';
  } else if (type === 'font') {
    title.innerText = 'T • Police d’écriture';
    var fonts = [
      { name: 'Standard Sans', f: 'sans-serif' },
      { name: 'Classique Serif', f: 'Georgia, serif' },
      { name: 'Manuscrit ✍️', f: '"Comic Sans MS", cursive' },
      { name: 'Machine à écrire', f: '"Courier New", monospace' },
      { name: 'Élégant Palatino', f: '"Palatino Linotype", serif' },
      { name: 'Moderne Trebuchet', f: '"Trebuchet MS", sans-serif' },
      { name: 'Impact Gras', f: 'Impact, sans-serif' },
      { name: 'Minimaliste', f: 'Verdana, sans-serif' }
    ];
    content.innerHTML =
      '<div style="display:flex; gap:6px; margin-bottom:10px;">' +
        '<button type="button" onclick="edFontTarget=\'title\'; openEditorDrawer(\'font\')" style="flex:1; padding:6px; border-radius:8px; border:1px solid #6c5ce7; background:' + (edFontTarget === 'title' ? '#6c5ce7' : 'white') + '; color:' + (edFontTarget === 'title' ? 'white' : '#6c5ce7') + '; font-size:11px; font-weight:bold; cursor:pointer;">Police du Titre</button>' +
        '<button type="button" onclick="edFontTarget=\'body\'; openEditorDrawer(\'font\')" style="flex:1; padding:6px; border-radius:8px; border:1px solid #6c5ce7; background:' + (edFontTarget === 'body' ? '#6c5ce7' : 'white') + '; color:' + (edFontTarget === 'body' ? 'white' : '#6c5ce7') + '; font-size:11px; font-weight:bold; cursor:pointer;">Police du Texte</button>' +
      '</div>' +
      '<div style="display:grid; grid-template-columns: 1fr 1fr; gap:8px;">' +
      fonts.map(function(x) {
        return '<div class="opt" style="text-align:center; font-family:' + x.f + '; margin:0; padding:9px; font-size:13px;" onclick="setEditorTargetFont(\'' + x.f.replace(/"/g, '&quot;') + '\')">' + x.name + '</div>';
      }).join('') + '</div>';
   } else if (type === 'color') {
    title.innerText = '🎨 Couleur du texte';
    var cols = ['#2d3436', '#ffffff', '#6c5ce7', '#0984e3', '#00b894', '#e74c3c', '#e84393', '#f39c12', '#d35400', '#16a085', '#8e44ad', '#34495e'];
    var subBtnHtml = (currentCreerMode === 'journal')
      ? ''
      : '<button type="button" onclick="edColorTarget=\'sub\'; openEditorDrawer(\'color\')" style="flex:1; padding:6px; border-radius:8px; border:1px solid #6c5ce7; background:' + (edColorTarget === 'sub' ? '#6c5ce7' : 'white') + '; color:' + (edColorTarget === 'sub' ? 'white' : '#6c5ce7') + '; font-size:11px; font-weight:bold; cursor:pointer;">Sous-titres (H2)</button>';

    content.innerHTML =
      '<div style="display:flex; gap:6px; margin-bottom:10px;">' +
        '<button type="button" onclick="edColorTarget=\'title\'; openEditorDrawer(\'color\')" style="flex:1; padding:6px; border-radius:8px; border:1px solid #6c5ce7; background:' + (edColorTarget === 'title' ? '#6c5ce7' : 'white') + '; color:' + (edColorTarget === 'title' ? 'white' : '#6c5ce7') + '; font-size:11px; font-weight:bold; cursor:pointer;">Titre</button>' +
        subBtnHtml +
        '<button type="button" onclick="edColorTarget=\'body\'; openEditorDrawer(\'color\')" style="flex:1; padding:6px; border-radius:8px; border:1px solid #6c5ce7; background:' + (edColorTarget === 'body' ? '#6c5ce7' : 'white') + '; color:' + (edColorTarget === 'body' ? 'white' : '#6c5ce7') + '; font-size:11px; font-weight:bold; cursor:pointer;">Texte</button>' +
      '</div>' +
      '<div style="display:grid; grid-template-columns: repeat(6, 1fr); gap:8px; justify-items:center;">' +
      cols.map(function(c) {
        return '<div onclick="setEditorTargetColor(\'' + c + '\')" style="width:30px; height:30px; border-radius:50%; background:' + c + '; border:2px solid #ccc; cursor:pointer;"></div>';
      }).join('') + '</div>';
  } else if (type === 'marker') {
    title.innerText = '🖍️ Markeur (Sélectionnez du texte puis cliquez)';
    var markers = [
      { name: 'Jaune Fluo', bg: '#fff200' },
      { name: 'Vert Fluo', bg: '#7bed9f' },
      { name: 'Rose Fluo', bg: '#ff9ff3' },
      { name: 'Bleu Ciel', bg: '#70a1ff' },
      { name: 'Orange', bg: '#ffbe76' },
      { name: 'Effacer ✖️', bg: 'transparent' }
    ];
    content.innerHTML = '<div style="display:grid; grid-template-columns: repeat(3, 1fr); gap:8px;">' +
      markers.map(function(m) {
        return '<div onmousedown="event.preventDefault(); applyMarkerHighlight(\'' + m.bg + '\')" style="background:' + (m.bg === 'transparent' ? '#f1f2f6' : m.bg) + '; color:#2d3436; padding:9px 6px; border-radius:10px; text-align:center; font-size:12px; font-weight:bold; cursor:pointer; border:1px solid #ddd;">' + m.name + '</div>';
      }).join('') + '</div>';
  } else if (type === 'sticker') {
    title.innerText = '🌟 Stickers Déco (Appuyez pour insérer)';
    content.innerHTML = '<div style="display:grid; grid-template-columns: repeat(6, 1fr); gap:10px; justify-items:center;">' +
      STICKERS_SVG.map(function(st, idx) {
        return '<div onmousedown="event.preventDefault(); insertSvgSticker(' + idx + ')" style="display:flex; flex-direction:column; align-items:center; cursor:pointer; padding:4px; border-radius:10px; background:#f8f9fa;">' +
          st.svg + '<small style="font-size:8px; color:#636e72; margin-top:2px;">' + st.name + '</small></div>';
      }).join('') + '</div>';
  }
}

function setEditorTargetFont(f) {
  if (edFontTarget === 'title') {
    document.getElementById('editor-title').style.fontFamily = f;
  } else {
    edFont = f;
    document.getElementById('editor-rich-body').style.fontFamily = f;
  }
}

function setEditorTargetColor(c) {
  if (edColorTarget === 'title') {
    document.getElementById('editor-title').style.color = c;
  } else if (edColorTarget === 'sub') {
    edSubCol = c;
  } else {
    edTxtCol = c;
    document.getElementById('editor-rich-body').style.color = c;
  }
}

function insertSvgSticker(idx) {
  var bodyEl = document.getElementById('editor-rich-body');
  bodyEl.focus();
  var tag = '<span contenteditable="false" style="display:inline-block; vertical-align:middle; margin:0 3px;">' + STICKERS_SVG[idx].svg + '</span>&nbsp;';
  document.execCommand('insertHTML', false, tag);
}

function toggleEditorChecklist() {
  var box = document.getElementById('editor-checklist-box');
  if (box.style.display === 'none') {
    box.style.display = 'flex';
    if (edCheckItems.length === 0) addChecklistItem();
  } else {
    box.style.display = 'none';
  }
}

function addChecklistItem() {
  edCheckItems.push({ txt: '', done: false });
  renderEditorChecklist();
}

function renderEditorChecklist() {
  document.getElementById('editor-checklist-items').innerHTML = edCheckItems.map(function(item, i) {
    return '<div style="display:flex; align-items:center; gap:8px;">' +
      '<input type="checkbox" ' + (item.done ? 'checked' : '') + ' onchange="edCheckItems[' + i + '].done=this.checked">' +
      '<input type="text" value="' + item.txt.replace(/"/g, '&quot;') + '" oninput="edCheckItems[' + i + '].txt=this.value" placeholder="Élément de liste..." style="flex:1; border:none; border-bottom:1px solid rgba(0,0,0,0.15); background:transparent; outline:none; font-size:14px; color:' + edTxtCol + ';">' +
      '<span onclick="edCheckItems.splice(' + i + ',1);renderEditorChecklist()" style="cursor:pointer; opacity:0.6;">✕</span></div>';
  }).join('');
}
function pickEditorPhoto() {
  var bodyEl = document.getElementById('editor-rich-body');
  var inp = document.createElement('input');
  inp.type = 'file';
  inp.accept = 'image/*';
  inp.onchange = function(e) {
    var file = e.target.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function(ev) {
      bodyEl.focus();
      var imgHtml = '<div style="margin:8px 0;"><img src="' + ev.target.result + '" style="width:100%; max-height:200px; object-fit:cover; border-radius:12px; display:block;"></div><div><br></div>';
      document.execCommand('insertHTML', false, imgHtml);
    };
    reader.readAsDataURL(file);
  };
  inp.click();
}

function closeNoteEditor() {
  document.getElementById('note-editor-sheet').style.display = 'none';
}

function closeEditorDrawer() {
  document.getElementById('editor-drawer-panel').style.display = 'none';
}

function toggleEditorFav() {
  edIsFav = !edIsFav;
  document.getElementById('btn-editor-fav').innerText = edIsFav ? '❤️' : '🤍';
}

function applyNoteFond(idx) {
  var f = NOTE_FONDS[idx];
  if (!f) return;
  edBg = f.bg;
  var sheet = document.getElementById('note-editor-sheet');
  sheet.style.background = f.bg;
  edTxtCol = f.dark ? '#ffffff' : '#2d3436';

  sheet.style.setProperty('color', edTxtCol, 'important');
  var modeLbl = document.getElementById('editor-mode-lbl');
  if (modeLbl) modeLbl.style.setProperty('color', edTxtCol, 'important');

  sheet.querySelectorAll('button, span').forEach(function(el) {
    if (!el.closest('#editor-drawer-panel') && el.id !== 'btn-save-biblio') {
      el.style.setProperty('color', edTxtCol, 'important');
    }
  });

  document.getElementById('editor-title').style.setProperty('color', edTxtCol, 'important');
  document.getElementById('editor-rich-body').style.setProperty('color', edTxtCol, 'important');
}

function applyMarkerHighlight(color) {
  var bodyEl = document.getElementById('editor-rich-body');
  bodyEl.focus();
  document.execCommand('styleWithCSS', false, true);
  document.execCommand('hiliteColor', false, color);
}

function saveBiblioEntry() {
  var titEl = document.getElementById('editor-title');
  var bodyEl = document.getElementById('editor-rich-body');

  var tit = titEl.value.trim();
  var htmlBody = bodyEl.innerHTML.trim();
  var plainTxt = bodyEl.innerText.trim();
  var hasImg = htmlBody.indexOf('<img') !== -1;
  var validChecks = edCheckItems.filter(function(c) { return c.txt.trim() !== ''; });

  if (!tit && !plainTxt && !hasImg && validChecks.length === 0) return alert('اكتب عنوان أو نصّ أو زيد صورة!');

  var list = (currentCreerMode === 'notes') ? biblioNotes : biblioJournals;
 var hasAudio = htmlBody.indexOf('<audio') !== -1; 
  if (editingBiblioId) {
    var item = list.find(function(x) { return x.id === editingBiblioId; });
    if (item) {
      item.title = tit; item.titleCol = titEl.style.color; item.titleFont = titEl.style.fontFamily;
      item.text = plainTxt; item.html = htmlBody;
      item.checks = validChecks; item.bg = edBg; item.txtCol = edTxtCol; item.font = edFont;
      item.mood = edMood; item.fav = edIsFav;
    }
  } else {
    var dNow = new Date();
    var dateStr = pad(dNow.getDate()) + '/' + pad(dNow.getMonth() + 1) + '/' + dNow.getFullYear() + ' • ' + pad(dNow.getHours()) + ':' + pad(dNow.getMinutes());
    list.unshift({
      id: Date.now(), week: selectedBibWeek,
      title: tit, titleCol: titEl.style.color, titleFont: titEl.style.fontFamily,
      text: plainTxt, html: htmlBody, checks: validChecks,
      bg: edBg, txtCol: edTxtCol, font: edFont, mood: edMood, fav: edIsFav, dateStr: dateStr
    });
  }

  localStorage.setItem(currentCreerMode === 'notes' ? 'app_bib_notes' : 'app_bib_journals', JSON.stringify(list));
  closeNoteEditor();
  renderBiblioCards();
}

function deleteBiblioItem(id) {
if (!confirm('تحب تفسخها؟')) return;
if (currentCreerMode === 'notes') {
biblioNotes = biblioNotes.filter(function(x) { return x.id !== id; });
localStorage.setItem('app_bib_notes', JSON.stringify(biblioNotes));
} else {
biblioJournals = biblioJournals.filter(function(x) { return x.id !== id; });
localStorage.setItem('app_bib_journals', JSON.stringify(biblioJournals));
}
renderBiblioCards();
}
function closeFcModal() { document.getElementById('fc-modal').style.display = 'none'; }
function saveFlashcard() {
var mat = document.getElementById('fc-inp-mat').value.trim() || 'Révision';
var q = document.getElementById('fc-inp-q').value.trim();
var a = document.getElementById('fc-inp-a').value.trim();
if (!q || !a) return alert('اكتب السؤال والإجابة!');
biblioFlashcards.unshift({ id: Date.now(), week: selectedBibWeek, mat: mat, q: q, a: a });
localStorage.setItem('app_bib_flashcards', JSON.stringify(biblioFlashcards));
closeFcModal();
renderBiblioCards();
}
function deleteFlashcard(id) {
if (!confirm('تحب تفسخ الكارطة هذي؟')) return;
biblioFlashcards = biblioFlashcards.filter(function(x) { return x.id !== id; });
localStorage.setItem('app_bib_flashcards', JSON.stringify(biblioFlashcards));
renderBiblioCards();
}
/* ---------- MODE QUIZ FLASHCARDS ---------- */
var quizDeck = [], quizIdx = 0, quizCorrect = 0, quizMissed = [];

function startFlashcardQuiz(customList) {
  var list = customList || biblioFlashcards.filter(function(item) { return item.week === selectedBibWeek; });
  if (!list || list.length === 0) return alert('🃏 اصنع على الأقل بطاقة وحدة في الأسبوع هذا باش تبدا الكويز!');

  quizDeck = list.slice().sort(function() { return Math.random() - 0.5; });
  quizIdx = 0;
  quizCorrect = 0;
  quizMissed = [];

  document.getElementById('fc-quiz-play-area').style.display = 'block';
  document.getElementById('fc-quiz-end-area').style.display = 'none';
  document.getElementById('fc-quiz-modal').style.display = 'flex';
  showNextQuizCard();
}

function showNextQuizCard() {
  var card = quizDeck[quizIdx];
  document.getElementById('fc-quiz-mat').innerText = card.mat || 'Révision';
  document.getElementById('fc-quiz-progress').innerText = (quizIdx + 1) + ' / ' + quizDeck.length;
  document.getElementById('fc-quiz-q').innerText = card.q;
  document.getElementById('fc-quiz-a').innerText = card.a;

  document.getElementById('btn-fc-reveal').style.display = 'block';
  document.getElementById('fc-quiz-ans-box').style.display = 'none';
}

function revealFcQuizAnswer() {
  document.getElementById('btn-fc-reveal').style.display = 'none';
  document.getElementById('fc-quiz-ans-box').style.display = 'block';
}

function answerFcQuiz(knewIt) {
  var card = quizDeck[quizIdx];
  if (knewIt) {
    quizCorrect++;
    xp += 5;
    saveData();
    renderProfile();
  } else {
    quizMissed.push(card);
  }

  quizIdx++;
  if (quizIdx < quizDeck.length) {
    showNextQuizCard();
  } else {
    finishFcQuiz();
if (knewIt) recordDailyActivityForStreak();
  }
}

function finishFcQuiz() {
  document.getElementById('fc-quiz-play-area').style.display = 'none';
  document.getElementById('fc-quiz-end-area').style.display = 'block';
  document.getElementById('fc-quiz-score').innerText = quizCorrect + ' / ' + quizDeck.length;
  document.getElementById('fc-quiz-xp-msg').innerText = '+' + (quizCorrect * 5) + ' XP gagnés ! 🎉';

  var retryBtn = document.getElementById('btn-fc-retry-missed');
  if (quizMissed.length > 0) {
    retryBtn.style.display = 'block';
    retryBtn.innerText = '🔄 Réviser les ' + quizMissed.length + ' carte(s) ratée(s)';
  } else {
    retryBtn.style.display = 'none';
  }
}

function retryMissedFcQuiz() {
  if (quizMissed.length > 0) startFlashcardQuiz(quizMissed);
}

function closeFcQuiz() {
  document.getElementById('fc-quiz-modal').style.display = 'none';
}

/* ---------- SÉLECTEUR D'HUMEUR (5 VISAGES DESSINÉS) ---------- */
var tempPickedMood = null;
function openMoodPickerModal() {
  tempPickedMood = null;
  var btn = document.getElementById('btn-confirm-mood');
  btn.style.background = '#cccccc';
  btn.innerText = 'Je me sens...';

  var grid = document.getElementById('mood-faces-grid');
  grid.style.flexWrap = 'nowrap';
  grid.style.gap = '6px';

  var keys = ['tres_bien', 'bien', 'pas_mal', 'pas_terrible', 'mal'];
  grid.innerHTML = keys.map(function(k) {
    var f = MOOD_FACES[k];
    return '<div onclick="selectMoodFace(\'' + k + '\', this)" class="mood-choice" style="flex:1; text-align:center; cursor:pointer; transition:0.2s;">' +
      '<div style="width:46px; height:46px; margin:0 auto 5px; border-radius:50%; box-shadow:0 3px 8px rgba(0,0,0,0.1);">' + f.svg + '</div>' +
      '<b style="font-size:10px; display:block; line-height:1.1;">' + f.label + '</b></div>';
  }).join('');

  document.getElementById('mood-full-modal').style.display = 'flex';
}
function closeMoodModal() { document.getElementById('mood-full-modal').style.display = 'none'; }
function selectMoodFace(k, el) {
tempPickedMood = k;
document.querySelectorAll('.mood-choice').forEach(function(c) { c.style.transform = 'scale(0.92)'; c.style.opacity = '0.6'; });
el.style.transform = 'scale(1.12)';
el.style.opacity = '1';
var btn = document.getElementById('btn-confirm-mood');
btn.style.background = MOOD_FACES[k].col;
btn.style.color = MOOD_FACES[k].txtCol;
btn.innerText = 'Je me sens ' + MOOD_FACES[k].label.toLowerCase();
}
function confirmTodayMood() {
if (!tempPickedMood) return;
var key = now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate());
moods[key] = tempPickedMood;
saveData();
closeMoodModal();
if (document.getElementById('page-profil').style.display === 'block') renderStats();
alert('✅ Humeur enregistrée dans votre calendrier : ' + MOOD_FACES[tempPickedMood].label);
}
/* ---------- CALENDRIER COMPLET DANS BIBLIOTHÈQUE ---------- */
var bibCalY = now.getFullYear(), bibCalM = now.getMonth();
var bibSelectedDateStr = now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate());

function openBiblioCal() {
  document.getElementById('biblio-home').style.display = 'none';
  document.getElementById('biblio-creer-view').style.display = 'none';
  document.getElementById('biblio-cal-view').style.display = 'block';
  document.getElementById('bib-cal-today-badge').innerText = now.getDate();
  renderBibFullCalendar();
}

function changeBibCalMonth(delta) {
  bibCalM += delta;
  if (bibCalM < 0) { bibCalM = 11; bibCalY--; }
  if (bibCalM > 11) { bibCalM = 0; bibCalY++; }
  renderBibFullCalendar();
}

function goTodayBibCal() {
  bibCalY = now.getFullYear();
  bibCalM = now.getMonth();
  bibSelectedDateStr = now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate());
  renderBibFullCalendar();
}

function getTasksForDate(dateObj) {
  var dayOfWeek = (dateObj.getDay() + 6) % 7;
  var dayOfMonth = dateObj.getDate();
  var ds = dateObj.getFullYear() + '-' + pad(dateObj.getMonth() + 1) + '-' + pad(dateObj.getDate());

  return tasks.filter(function(t) {
    if (t.rep === 'Tous les jours') return true;
    if (t.rep === 'Tous les week-ends') return (dayOfWeek === 5 || dayOfWeek === 6);
    if (t.rep && t.rep.indexOf('Tous les mois') === 0) return (t.monthDay === dayOfMonth);
    if (t.rep && t.rep.indexOf('Jours :') === 0) return (t.customDays && t.customDays.indexOf(dayOfWeek) !== -1);
    if (t.rep && t.rep.indexOf('Toutes les semaines') === 0) return (t.day === dayOfWeek);
    
    // Ken Désactivé (ma tet3awedch) : tethat ken fel nhar el mou7added barka !
    if (t.exactDate) return (t.exactDate === ds);
    
    // Lel tâches el 9dom elli 3ammarthom 9bal el ta3dil hedha :
    var todayIdx = (now.getDay() + 6) % 7;
    var oldDate = new Date(now);
    oldDate.setDate(now.getDate() - todayIdx + t.day);
    var oldDs = oldDate.getFullYear() + '-' + pad(oldDate.getMonth() + 1) + '-' + pad(oldDate.getDate());
    return (oldDs === ds);
  });
}

function renderBibFullCalendar() {
  var L = LANGS[currentLang] || LANGS.fr;
  document.getElementById('bib-cal-month-title').innerText = L.months[bibCalM] + ' ' + bibCalY;

  var firstDay = (new Date(bibCalY, bibCalM, 1).getDay() + 6) % 7;
  var totalDays = new Date(bibCalY, bibCalM + 1, 0).getDate();
  var prevMonthDays = new Date(bibCalY, bibCalM, 0).getDate();

  var headers = ['LUN', 'MAR', 'MER', 'JEU', 'VEN', 'SAM', 'DIM'];
  var html = headers.map(function(h) {
    return '<div style="text-align:center; font-weight:bold; font-size:11px; padding:8px 0; border-right:1px solid #dfe6e9; border-bottom:1px solid #dfe6e9; background:rgba(255,255,255,0.6); color:#2d3436;">' + h + '</div>';
  }).join('');

  // أيام الشهر اللي فات (رمادية)
  for (var i = firstDay - 1; i >= 0; i--) {
    html += '<div style="min-height:76px; padding:4px; border-right:1px solid #dfe6e9; border-bottom:1px solid #dfe6e9; color:#b2bec3; font-size:12px;">' + (prevMonthDays - i) + '</div>';
  }

  var todayStr = now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate());

  // أيام الشهر الحالي + المهام بالداخل
  for (var d = 1; d <= totalDays; d++) {
    var dObj = new Date(bibCalY, bibCalM, d);
    var ds = bibCalY + '-' + pad(bibCalM + 1) + '-' + pad(d);
    var isToday = (ds === todayStr);
    var isSel = (ds === bibSelectedDateStr);

    var dayTasks = getTasksForDate(dObj);
    var badgesHtml = dayTasks.slice(0, 3).map(function(t) {
      return '<div style="background:' + t.color + '; color:white; font-size:9px; font-weight:bold; padding:1px 4px; border-radius:4px; margin-top:2px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">' + t.title + '</div>';
    }).join('');
    if (dayTasks.length > 3) {
      badgesHtml += '<div style="font-size:8px; color:#636e72; font-weight:bold; margin-top:1px;">+' + (dayTasks.length - 3) + '</div>';
    }

    var borderStyle = isSel ? 'border:2px solid #00b894; background:rgba(85,239,196,0.18);' : 'border-right:1px solid #dfe6e9; border-bottom:1px solid #dfe6e9;';
    var numStyle = isToday ? 'background:#00b894; color:white; border-radius:50%; width:20px; height:20px; display:inline-flex; align-items:center; justify-content:center;' : 'color:#2d3436;';

    html += '<div onclick="selectBibCalDay(\'' + ds + '\')" style="min-height:76px; padding:3px; cursor:pointer; overflow:hidden; ' + borderStyle + '">' +
      '<div style="font-size:12px; font-weight:bold; ' + numStyle + '">' + d + '</div>' +
      badgesHtml +
    '</div>';
  }

  document.getElementById('bib-full-cal-grid').innerHTML = html;
  renderBibCalSelectedDetails();
}

function selectBibCalDay(ds) {
  bibSelectedDateStr = ds;
  renderBibFullCalendar();
}

function renderBibCalSelectedDetails() {
  var parts = bibSelectedDateStr.split('-');
  var dObj = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
  var dayTasks = getTasksForDate(dObj);

  var box = document.getElementById('bib-cal-day-details');
  var html = '<h4 style="font-size:14px; margin-bottom:8px; color:#2d3436;">📅 Programme du ' + parts[2] + '/' + parts[1] + '/' + parts[0] + '</h4>';

  if (dayTasks.length === 0) {
    html += '<div style="background:#f8f9fa; padding:12px; border-radius:12px; font-size:12px; color:#636e72; text-align:center;">Aucune tâche prévue ce jour-là.</div>';
  } else {
    html += dayTasks.map(function(t) {
      return '<div style="background:#f8f9fa; border-left:5px solid ' + t.color + '; padding:10px 12px; border-radius:10px; margin-bottom:6px; display:flex; justify-content:space-between; align-items:center;">' +
        '<div><b>' + t.title + '</b><br><small style="color:#636e72;">' + t.cat + ' • ' + t.time + '</small></div>' +
        '<span style="font-size:11px; font-weight:bold; color:#6c5ce7;">+' + t.xp + ' XP</span>' +
      '</div>';
    }).join('');
  }
  box.innerHTML = html;
}

/* ---------- CALCULATEUR MOYENNE TOUTES SECTIONS BAC ---------- */
var BAC_SECTIONS = {
  eco: {
    name: '📊 Économie & Gestion',
    subjects: [
      { id: 'eco', name: 'Économie', coeff: 3 },
      { id: 'ges', name: 'Gestion', coeff: 3 },
      { id: 'math', name: 'Mathématiques', coeff: 2 },
      { id: 'hg', name: 'Histoire-Géo', coeff: 2 },
      { id: 'fr', name: 'Français', coeff: 1 },
      { id: 'en', name: 'Anglais', coeff: 1 },
      { id: 'ar', name: 'Arabe', coeff: 1 },
      { id: 'philo', name: 'Philosophie', coeff: 1 },
      { id: 'info', name: 'Informatique', coeff: 1 },
      { id: 'sport', name: 'Sport (Éd. Physique)', coeff: 1 },
      { id: 'opt', name: 'Matière Optionnelle (>10)', coeff: 1, bonusOnly: true }
    ]
  },
  sciences: {
    name: '🧬 Sciences Exp.',
    subjects: [
      { id: 'svt', name: 'SVT (Sciences)', coeff: 4 },
      { id: 'phy', name: 'Sciences Physiques', coeff: 4 },
      { id: 'math', name: 'Mathématiques', coeff: 3 },
      { id: 'fr', name: 'Français', coeff: 1 },
      { id: 'en', name: 'Anglais', coeff: 1 },
      { id: 'ar', name: 'Arabe', coeff: 1 },
      { id: 'philo', name: 'Philosophie', coeff: 1 },
      { id: 'info', name: 'Informatique', coeff: 1 },
      { id: 'sport', name: 'Sport (Éd. Physique)', coeff: 1 },
      { id: 'opt', name: 'Matière Optionnelle (>10)', coeff: 1, bonusOnly: true }
    ]
  },
  maths: {
    name: '📐 Mathématiques',
    subjects: [
      { id: 'math', name: 'Mathématiques', coeff: 4 },
      { id: 'phy', name: 'Sciences Physiques', coeff: 4 },
      { id: 'svt', name: 'SVT (Sciences)', coeff: 1 },
      { id: 'fr', name: 'Français', coeff: 1 },
      { id: 'en', name: 'Anglais', coeff: 1 },
      { id: 'ar', name: 'Arabe', coeff: 1 },
      { id: 'philo', name: 'Philosophie', coeff: 1 },
      { id: 'info', name: 'Informatique', coeff: 1 },
      { id: 'sport', name: 'Sport (Éd. Physique)', coeff: 1 },
      { id: 'opt', name: 'Matière Optionnelle (>10)', coeff: 1, bonusOnly: true }
    ]
  },
  info: {
    name: '💻 Informatique',
    subjects: [
      { id: 'algo', name: 'Algo & Programmation', coeff: 3 },
      { id: 'sti', name: 'Systèmes & Tech. Web (STI)', coeff: 3 },
      { id: 'math', name: 'Mathématiques', coeff: 3 },
      { id: 'phy', name: 'Sciences Physiques', coeff: 2 },
      { id: 'fr', name: 'Français', coeff: 1 },
      { id: 'en', name: 'Anglais', coeff: 1 },
      { id: 'ar', name: 'Arabe', coeff: 1 },
      { id: 'philo', name: 'Philosophie', coeff: 1 },
      { id: 'sport', name: 'Sport (Éd. Physique)', coeff: 1 },
      { id: 'opt', name: 'Matière Optionnelle (>10)', coeff: 1, bonusOnly: true }
    ]
  },
  tech: {
    name: '⚙️ Technique',
    subjects: [
      { id: 'tech', name: 'Technologie', coeff: 4 },
      { id: 'math', name: 'Mathématiques', coeff: 3 },
      { id: 'phy', name: 'Sciences Physiques', coeff: 3 },
      { id: 'fr', name: 'Français', coeff: 1 },
      { id: 'en', name: 'Anglais', coeff: 1 },
      { id: 'ar', name: 'Arabe', coeff: 1 },
      { id: 'philo', name: 'Philosophie', coeff: 1 },
      { id: 'info', name: 'Informatique', coeff: 1 },
      { id: 'sport', name: 'Sport (Éd. Physique)', coeff: 1 },
      { id: 'opt', name: 'Matière Optionnelle (>10)', coeff: 1, bonusOnly: true }
    ]
  },
  lettres: {
    name: '📖 Lettres',
    subjects: [
      { id: 'ar', name: 'Arabe', coeff: 4 },
      { id: 'philo', name: 'Philosophie', coeff: 4 },
      { id: 'hg', name: 'Histoire-Géo', coeff: 3 },
      { id: 'fr', name: 'Français', coeff: 2 },
      { id: 'en', name: 'Anglais', coeff: 2 },
      { id: 'info', name: 'Informatique', coeff: 1 },
      { id: 'sport', name: 'Sport (Éd. Physique)', coeff: 1 },
      { id: 'opt', name: 'Matière Optionnelle (>10)', coeff: 1, bonusOnly: true }
    ]
  },
  sport: {
    name: '🏅 Sport',
    subjects: [
      { id: 'bio', name: 'Sciences Biologiques', coeff: 3 },
      { id: 'sp_prat', name: 'Sport Pratique', coeff: 2.5 },
      { id: 'fr', name: 'Français', coeff: 1.5 },
      { id: 'philo', name: 'Philosophie', coeff: 1.5 },
      { id: 'en', name: 'Anglais', coeff: 1.5 },
      { id: 'math', name: 'Mathématiques', coeff: 1 },
      { id: 'phy', name: 'Sciences Physiques', coeff: 1 },
      { id: 'ar', name: 'Arabe', coeff: 1 },
      { id: 'ep', name: 'Éducation Physique', coeff: 1 },
      { id: 'sp_th', name: 'Sport Théorique', coeff: 0.5 },
      { id: 'opt', name: 'Matière Optionnelle (>10)', coeff: 1, bonusOnly: true }
    ]
  }
};

var selectedBacSec = localStorage.getItem('app_bac_section') || '';
var savedBacNotes = JSON.parse(localStorage.getItem('app_bac_notes_v2')) || {};

function openBiblioMoy() {
  backToBiblioHome();
  document.getElementById('biblio-home').style.display = 'none';
  document.getElementById('biblio-moy-view').style.display = 'block';
  var savedSec = localStorage.getItem('app_bac_section');
  if (savedSec && BAC_SECTIONS[savedSec]) {
    selectBacSection(savedSec);
  } else {
    showSectionPicker();
  }
}

function showSectionPicker() {
  document.getElementById('moy-section-picker').style.display = 'block';
  document.getElementById('moy-calc-area').style.display = 'none';
  document.getElementById('btn-change-sec').style.display = 'none';
}
window.BAC_SECTIONS = {
  eco: { name: '📊 Économie & Gestion', subjects: [{ id: 'eco', name: 'Économie', coeff: 3 }, { id: 'ges', name: 'Gestion', coeff: 3 }, { id: 'math', name: 'Mathématiques', coeff: 2 }, { id: 'hg', name: 'Histoire-Géo', coeff: 2 }, { id: 'fr', name: 'Français', coeff: 1 }, { id: 'en', name: 'Anglais', coeff: 1 }, { id: 'ar', name: 'Arabe', coeff: 1 }, { id: 'philo', name: 'Philosophie', coeff: 1 }, { id: 'info', name: 'Informatique', coeff: 1 }, { id: 'sport', name: 'Sport (Éd. Physique)', coeff: 1 }, { id: 'opt', name: 'Matière Optionnelle (>10)', coeff: 1, bonusOnly: true }] },
  sciences: { name: '🧬 Sciences Exp.', subjects: [{ id: 'svt', name: 'SVT (Sciences)', coeff: 4 }, { id: 'phy', name: 'Sciences Physiques', coeff: 4 }, { id: 'math', name: 'Mathématiques', coeff: 3 }, { id: 'fr', name: 'Français', coeff: 1 }, { id: 'en', name: 'Anglais', coeff: 1 }, { id: 'ar', name: 'Arabe', coeff: 1 }, { id: 'philo', name: 'Philosophie', coeff: 1 }, { id: 'info', name: 'Informatique', coeff: 1 }, { id: 'sport', name: 'Sport (Éd. Physique)', coeff: 1 }, { id: 'opt', name: 'Matière Optionnelle (>10)', coeff: 1, bonusOnly: true }] },
  maths: { name: '📐 Mathématiques', subjects: [{ id: 'math', name: 'Mathématiques', coeff: 4 }, { id: 'phy', name: 'Sciences Physiques', coeff: 4 }, { id: 'svt', name: 'SVT (Sciences)', coeff: 1 }, { id: 'fr', name: 'Français', coeff: 1 }, { id: 'en', name: 'Anglais', coeff: 1 }, { id: 'ar', name: 'Arabe', coeff: 1 }, { id: 'philo', name: 'Philosophie', coeff: 1 }, { id: 'info', name: 'Informatique', coeff: 1 }, { id: 'sport', name: 'Sport (Éd. Physique)', coeff: 1 }, { id: 'opt', name: 'Matière Optionnelle (>10)', coeff: 1, bonusOnly: true }] },
  info: { name: '💻 Informatique', subjects: [{ id: 'algo', name: 'Algo & Programmation', coeff: 3 }, { id: 'sti', name: 'Systèmes & Tech. Web (STI)', coeff: 3 }, { id: 'math', name: 'Mathématiques', coeff: 3 }, { id: 'phy', name: 'Sciences Physiques', coeff: 2 }, { id: 'fr', name: 'Français', coeff: 1 }, { id: 'en', name: 'Anglais', coeff: 1 }, { id: 'ar', name: 'Arabe', coeff: 1 }, { id: 'philo', name: 'Philosophie', coeff: 1 }, { id: 'sport', name: 'Sport (Éd. Physique)', coeff: 1 }, { id: 'opt', name: 'Matière Optionnelle (>10)', coeff: 1, bonusOnly: true }] },
  tech: { name: '⚙️ Technique', subjects: [{ id: 'tech', name: 'Technologie', coeff: 4 }, { id: 'math', name: 'Mathématiques', coeff: 3 }, { id: 'phy', name: 'Sciences Physiques', coeff: 3 }, { id: 'fr', name: 'Français', coeff: 1 }, { id: 'en', name: 'Anglais', coeff: 1 }, { id: 'ar', name: 'Arabe', coeff: 1 }, { id: 'philo', name: 'Philosophie', coeff: 1 }, { id: 'info', name: 'Informatique', coeff: 1 }, { id: 'sport', name: 'Sport (Éd. Physique)', coeff: 1 }, { id: 'opt', name: 'Matière Optionnelle (>10)', coeff: 1, bonusOnly: true }] },
  lettres: { name: '📖 Lettres', subjects: [{ id: 'ar', name: 'Arabe', coeff: 4 }, { id: 'philo', name: 'Philosophie', coeff: 4 }, { id: 'hg', name: 'Histoire-Géo', coeff: 3 }, { id: 'fr', name: 'Français', coeff: 2 }, { id: 'en', name: 'Anglais', coeff: 2 }, { id: 'info', name: 'Informatique', coeff: 1 }, { id: 'sport', name: 'Sport (Éd. Physique)', coeff: 1 }, { id: 'opt', name: 'Matière Optionnelle (>10)', coeff: 1, bonusOnly: true }] },
  sport: { name: '🏅 Sport', subjects: [{ id: 'bio', name: 'Sciences Biologiques', coeff: 3 }, { id: 'sp_prat', name: 'Sport Pratique', coeff: 2.5 }, { id: 'fr', name: 'Français', coeff: 1.5 }, { id: 'philo', name: 'Philosophie', coeff: 1.5 }, { id: 'en', name: 'Anglais', coeff: 1.5 }, { id: 'math', name: 'Mathématiques', coeff: 1 }, { id: 'phy', name: 'Sciences Physiques', coeff: 1 }, { id: 'ar', name: 'Arabe', coeff: 1 }, { id: 'ep', name: 'Éducation Physique', coeff: 1 }, { id: 'sp_th', name: 'Sport Théorique', coeff: 0.5 }, { id: 'opt', name: 'Matière Optionnelle (>10)', coeff: 1, bonusOnly: true }] }
};

function selectBacSection(secKey) {
  selectedBacSec = secKey;
  localStorage.setItem('app_bac_section', secKey);

  var picker = document.getElementById('moy-section-picker');
  var area = document.getElementById('moy-calc-area');
  var btnSec = document.getElementById('btn-change-sec');
  var lblSec = document.getElementById('moy-active-sec-lbl');
  var listEl = document.getElementById('moy-subjects-list');

  if (picker) picker.style.display = 'none';
  if (area) area.style.display = 'block';
  if (btnSec) btnSec.style.display = 'inline-block';
  if (lblSec) lblSec.innerText = 'Bac ' + window.BAC_SECTIONS[secKey].name;

  if (listEl && window.BAC_SECTIONS[secKey]) {
    var subjects = window.BAC_SECTIONS[secKey].subjects;
    var secNotes = savedBacNotes[secKey] || {};

    listEl.innerHTML = subjects.map(function(s) {
      var val = (secNotes[s.id] !== undefined) ? secNotes[s.id] : '';
      var badgeTxt = s.bonusOnly ? 'Option (Bonus >10)' : 'Coeff ' + s.coeff;
      return '<div style="background:#f8f9fa; padding:12px 14px; border-radius:14px; border:1px solid #eee; display:flex; justify-content:space-between; align-items:center;">' +
        '<div><b style="font-size:14px; color:inherit; display:block;">' + s.name + '</b>' +
        '<small style="color:#a29bfe; font-weight:bold; font-size:12px;">' + badgeTxt + '</small></div>' +
        '<input type="number" min="0" max="20" step="0.25" value="' + val + '" placeholder="/ 20" ' +
        'oninput="updateBacNote(\'' + s.id + '\', this.value)" ' +
        'style="width:76px; padding:8px; border-radius:10px; border:1px solid #ccc; text-align:center; font-weight:bold; font-size:15px;">' +
      '</div>';
    }).join('');
  }

  calcBacMoyenne();
}

function updateBacNote(subId, rawVal) {
  if (!savedBacNotes[selectedBacSec]) savedBacNotes[selectedBacSec] = {};
  if (rawVal === '') delete savedBacNotes[selectedBacSec][subId];
  else {
    var num = parseFloat(rawVal);
    if (num > 20) num = 20;
    if (num < 0) num = 0;
    savedBacNotes[selectedBacSec][subId] = num;
  }
  localStorage.setItem('app_bac_notes_v2', JSON.stringify(savedBacNotes));
  calcBacMoyenne();
}

function calcBacMoyenne() {
  var subjects = BAC_SECTIONS[selectedBacSec].subjects;
  var secNotes = savedBacNotes[selectedBacSec] || {};
  var totalPoints = 0, totalCoeffs = 0;

  subjects.forEach(function(s) {
    var note = secNotes[s.id];
    if (note !== undefined && !isNaN(note)) {
      if (s.bonusOnly) { if (note > 10) totalPoints += (note - 10) * s.coeff; }
      else { totalPoints += note * s.coeff; totalCoeffs += s.coeff; }
    }
  });

  var moy = totalCoeffs > 0 ? (totalPoints / totalCoeffs) : 0;
  document.getElementById('moy-big-score').innerText = moy.toFixed(2) + ' / 20';

  var card = document.getElementById('moy-result-card');
  var badge = document.getElementById('moy-mention-badge');
  var adviceBox = document.getElementById('moy-advice-box');

  if (totalCoeffs === 0) {
    card.style.background = 'linear-gradient(135deg, #6c5ce7, #8e44ad)';
    badge.innerText = 'Entrez vos notes ci-dessous';
    if (adviceBox) adviceBox.style.display = 'none';
    return;
  }

  if (moy >= 16) {
    card.style.background = 'linear-gradient(135deg, #00b894, #00cec9)';
    badge.innerText = '🏆 Mention Très Bien !';
    if (adviceBox) adviceBox.style.display = 'none';
  } else if (moy >= 14) {
    card.style.background = 'linear-gradient(135deg, #0984e3, #74b9ff)';
    badge.innerText = '🌟 Mention Bien !';
    if (adviceBox) adviceBox.style.display = 'none';
  } else if (moy >= 12) {
    card.style.background = 'linear-gradient(135deg, #6c5ce7, #a29bfe)';
    badge.innerText = '✨ Mention Assez Bien !';
    if (adviceBox) adviceBox.style.display = 'none';
  } else if (moy >= 10) {
    card.style.background = 'linear-gradient(135deg, #2ecc71, #55efc4)';
    badge.innerText = '✅ Admis (Passable) !';
    if (adviceBox) adviceBox.style.display = 'none';
  } else {
    card.style.background = 'linear-gradient(135deg, #e17055, #d63031)';
    badge.innerText = '⚠️ Ajourné (Moins de 10)';

    if (adviceBox) {
      var missingPts = (10 * totalCoeffs) - totalPoints;
      var tips = [];
      subjects.forEach(function(s) {
        if (!s.bonusOnly && secNotes[s.id] !== undefined && !isNaN(secNotes[s.id])) {
          var curNote = secNotes[s.id];
          var neededNote = curNote + (missingPts / s.coeff);
          if (neededNote <= 20) {
            tips.push('• <b>' + s.name + '</b> (Coeff ' + s.coeff + ') : ' + curNote + ' ➔ <b>' + neededNote.toFixed(2) + '/20</b>');
          }
        }
      });
         var adviceHtml = '<b>🎯 Objectif 10/20 :</b> Il vous manque <b>' + missingPts.toFixed(2) + ' points</b>.<br>';
      if (tips.length > 0) adviceHtml += 'Pour réussir, il suffit par exemple de :<br>' + tips.slice(0, 3).join('<br>');
      else adviceHtml += '💡 Augmentez plusieurs matières principales (+' + (missingPts / totalCoeffs).toFixed(2) + ' pts en moyenne).';
      adviceBox.innerHTML = adviceHtml;
      adviceBox.style.display = 'block';
    }
  }
}

function resetMoyNotes() {
  if (confirm('تحب تفسخ النقاط الكل وتبدا من جديد؟')) {
    savedBacNotes[selectedBacSec] = {};
    localStorage.setItem('app_bac_notes_v2', JSON.stringify(savedBacNotes));
    selectBacSection(selectedBacSec);
  }
}
   
/* ---------- ASTUCES, FORMULES & RÈGLES PAR SECTION BAC ---------- */
var SECTION_FORMULES = {
  eco: [
    { cat: 'Gestion', title: 'Ch.1 : Approvisionnement & Stocks', body: '• Stock Moyen = (Stock Initial + Stock Final) / 2\n• Rotation des stocks = Coût d\'achat des marchandises vendues / Stock Moyen\n• Coût d\'acquisition = Prix d\'achat net + Frais sur achats\n• Coût de stockage = Coût de passation + Coût de possession' },
    { cat: 'Gestion', title: 'Ch.2 : Coût de Production & CUMP', body: '• Coût de production = Coût d\'achat matières consommées + MOD + Frais d\'atelier\n• CUMP = (Valeur Stock Initial + Valeur Entrées) / (Quantité SI + Quantité Entrées)\n• Coût de revient = Coût de production produits vendus + Frais de distribution\n• Résultat Analytique = Chiffre d\'Affaires (CA) - Coût de revient' },
    { cat: 'Gestion', title: 'Ch.3 : Bilan Fonctionnel & Trésorerie', body: '• FDR = Ressources Stables - Emplois Stables\n• BFR = Actifs Courants (hors trésorerie) - Passifs Courants (hors trésorerie)\n• Trésorerie Nette (TN) = FDR - BFR = Trésorerie Actif - Trésorerie Passif\n• Ratio d\'autonomie financière = Capitaux Propres / Ressources Stables (> 0.5)' },
    { cat: 'Gestion', title: 'Ch.4 : Rentabilité & Seuil de Rentabilité', body: '• Marge sur Coût Variable (MCV) = CA - Charges Variables\n• Taux de MCV = (MCV / CA) × 100\n• Seuil de Rentabilité (SR) = Charges Fixes / Taux de MCV\n• Point Mort (en jours) = (SR / CA) × 360' },
    { cat: 'Économie', title: 'Ch.1 : Croissance Économique & PIB', body: '• PIB = Somme des Valeurs Ajoutées + TVA + Droits de douane\n• Taux de croissance (%) = [(PIB n - PIB n-1) / PIB n-1] × 100\n• Croissance extensive (augmentation des facteurs) vs intensive (gains de productivité)' },
    { cat: 'Économie', title: 'Ch.2 : Emploi, Chômage & Inflation', body: '• Taux d\'activité = (Population active / Population en âge de travailler) × 100\n• Taux de chômage = (Chômeurs / Population active) × 100\n• Taux d\'inflation = [(IPC n - IPC n-1) / IPC n-1] × 100\n• Salaire réel = Salaire nominal / Indice des prix' },
    { cat: 'Économie', title: 'Ch.3 : Échanges Extérieurs & Balance', body: '• Solde Commercial = Exportations (X) - Importations (M)\n• Taux de couverture = (X / M) × 100\n• Termes de l\'échange = (Indice prix X / Indice prix M) × 100' },
    { cat: 'Économie', title: 'Méthode : Dissertation Économique', body: '1. Intro : Accroche + Définitions + Problématique + Annonce du plan (I / II).\n2. Développement : 2 parties équilibrées (A et B). Chaque paragraphe = Idée + Mécanisme économique + Exemple.\n3. Conclusion : Synthèse + Ouverture.' },
    { cat: 'Math', title: 'Ch.1 : Limites, Continuité & Dérivées', body: '• (xⁿ)\' = n·xⁿ⁻¹  |  (√x)\' = 1/(2√x)  |  (1/x)\' = -1/x²\n• (u·v)\' = u\'v + uv\'  |  (u/v)\' = (u\'v - uv\') / v²\n• Équation tangente en a : y = f\'(a)(x - a) + f(a)' },
    { cat: 'Math', title: 'Ch.2 : Logarithme (ln) & Exponentielle (eˣ)', body: '• ln(ab) = ln(a) + ln(b)  |  ln(a/b) = ln(a) - ln(b)  |  (ln u)\' = u\'/u\n• eᵃ⁺ᵇ = eᵃ·eᵇ  |  (eᵘ)\' = u\'·eᵘ\n• Limites : lim(x→+∞) eˣ/xⁿ = +∞  |  lim(x→+∞) ln(x)/xⁿ = 0' },
    { cat: 'Math', title: 'Ch.3 : Probabilités & Statistiques', body: '• P(A ∪ B) = P(A) + P(B) - P(A ∩ B)\n• Probabilité conditionnelle : P_A(B) = P(A ∩ B) / P(A)\n• Espérance E(X) = Σ xᵢ·pᵢ  |  Variance V(X) = E(X²) - [E(X)]²' },
    { cat: 'Philo', title: 'Méthode : Essai Philosophique', body: '1. Intro : Amener le sujet (paradoxe) -> Problématique -> Plan.\n2. Développement : Thèse (Oui...) -> Antithèse (Mais, limites...) -> Synthèse (Dépassement).\n3. Conclusion : Bilan clair répondant à la question.' }
  ],
  sciences: [
    { cat: 'SVT', title: 'Ch.1 : Reproduction Humaine & Régulation', body: '• GnRH (Hypothalamus) stimule Hypophyse -> sécrétion FSH et LH.\n• Chez l\'homme : LH -> Cellules de Leydig (Testostérone) | FSH -> Cellules de Sertoli (Spermatogenèse).\n• Chez la femme : Pic de LH déclenche l\'ovulation (J14). Progestérone maintient la muqueuse utérine.' },
    { cat: 'SVT', title: 'Ch.2 : Génétique & Brassage', body: '• Brassage interchromosomique (Anaphase I) : migration indépendante des chromosomes homologues.\n• Brassage intrachromosomique (Prophase I) : Crossing-over entre chromatides homologues.\n• Test-cross : individu testé × double récessif.' },
    { cat: 'SVT', title: 'Ch.3 : Neurophysiologie & Immunité', body: '• Potentiel de repos = -70 mV (pompe Na⁺/K⁺). Seuil de dépolarisation = -50 mV.\n• Immunité humorale : LB -> Plasmocytes -> Anticorps.\n• Immunité cellulaire : LT8 -> LTc (lyse des cellules infectées).' },
    { cat: 'Physique', title: 'Ch.1 : Dipôles RC, RL & RLC', body: '• Condensateur : q = C·u_c  |  i = dq/dt = C·(du_c/dt)  |  Constante de temps τ = R·C.\n• Bobine : u_b = L·(di/dt) + r·i  |  τ = L / R_totale.\n• Énergie : E_c = ½ C·u_c²  |  E_L = ½ L·i²  |  Période propre T₀ = 2π√(LC).' },
    { cat: 'Physique', title: 'Ch.2 : Ondes & Physique Nucléaire', body: '• Célérité : v = λ / T = λ·N.\n• Décroissance radioactive : N(t) = N₀·e⁻λᵗ  |  Demi-vie t₁/₂ = ln(2) / λ.\n• Énergie de liaison : E_l = Δm·c² = [Z·m_p + (A-Z)·m_n - m_noyau]·c².' },
    { cat: 'Chimie', title: 'Ch.1 : Cinétique & Équilibre Chimique', body: '• Vitesse volumique : v = (1/V)·(dx/dt).\n• Quotient de réaction Q_r = [C]ᶜ·[D]ᵈ / ([A]ᵃ·[B]ᵇ). À l\'équilibre : Q_r,éq = K.\n• Acide faible : pH = ½(pKa - log C)  |  Solution tampon : pH = pKa + log([Base]/[Acide]).' },
    { cat: 'Math', title: 'Analyse : Dérivées, Primitives & Intégrales', body: '• ∫ u\'·eᵘ dx = eᵘ  |  ∫ (u\'/u) dx = ln|u|  |  ∫ u\'·uⁿ dx = uⁿ⁺¹/(n+1).\n• Intégration par parties : ∫ u·v\' = [u·v] - ∫ u\'·v.\n• Théorème des Valeurs Intermédiaires (TVI) : f continue et strictement monotone.' }
  ],
  maths: [
    { cat: 'Math', title: 'Ch.1 : Nombres Complexes', body: '• z = a + ib = |z|·eⁱᶿ  |  |z| = √(a² + b²).\n• Formules d\'Euler : cos θ = (eⁱᶿ + e⁻ⁱᶿ)/2  |  sin θ = (eⁱᶿ - e⁻ⁱᶿ)/(2i).\n• Formule de Moivre : (cos θ + i sin θ)ⁿ = cos(nθ) + i sin(nθ).' },
    { cat: 'Math', title: 'Ch.2 : Suites, Intégrales & Équations Diff.', body: '• Équation y\' = ay + b -> Solutions : y(x) = C·eᵃˣ - b/a.\n• Équation y\'\' + ω²y = 0 -> y(x) = A cos(ωx) + B sin(ωx).\n• Volume de révolution : V = π ∫ [f(x)]² dx.' },
    { cat: 'Math', title: 'Ch.3 : Géométrie dans l\'Espace & Arithmétique', body: '• Distance point M à plan (P) : d = |ax₀ + by₀ + cz₀ + d| / √(a² + b² + c²).\n• Théorème de Bézout : a et b premiers entre eux ⇔ ∃(u,v), au + bv = 1.\n• Petit théorème de Fermat : p premier ne divisant pas a ⇒ aᵖ⁻¹ ≡ 1 [p].' },
    { cat: 'Physique', title: 'Ch.1 : Mécanique (Lois de Newton)', body: '• 2ème loi de Newton : Σ F_ext = m·a_G.\n• Mouvement circulaire uniforme : a_n = v² / R  |  Vitesse satellite : v = √(G·M / r).\n• Oscillateur mécanique : T₀ = 2π√(m/k).' },
    { cat: 'Physique', title: 'Ch.2 : Électricité (RLC Forcé) & Nucléaire', body: '• Impédance Z = √[R² + (Lω - 1/(Cω))²]  |  Résonance d\'intensité : L·C·ω₀² = 1.\n• Décroissance radioactive : N(t) = N₀·e⁻λᵗ  |  Activité A(t) = λ·N(t).' },
    { cat: 'Chimie', title: 'Ch.1 : pH, Piles & Électrolyse', body: '• F.e.m d\'une pile : E = E°(cathode) - E°(anode) - (0.06/n) log Q_r.\n• Loi de Faraday : Q = I·Δt = n(e⁻)·F (F = 96500 C/mol).' }
  ],
  info: [
    { cat: 'Algo & Prog', title: 'Ch.1 : Structures & Sous-programmes (Python)', body: '• Fonction : def nom(params): return res  |  Procédure : action sans return.\n• Fichiers texte : f = open("nom.txt", "r"/"w"/"a") ... f.close().\n• Fichiers typés (pickle) : pickle.dump(obj, f) / pickle.load(f).' },
    { cat: 'Algo & Prog', title: 'Ch.2 : Tris, Recherche & Récursivité', body: '• Tri à bulles / Sélection / Insertion : complexité O(n²).\n• Recherche dichotomique (tableau trié) : complexité O(log₂ n).\n• Récursivité : Condition d\'arrêt obligatoire + appel récursif vers le cas de base.' },
    { cat: 'STI (Web & BD)', title: 'Ch.1 : SQL & Bases de Données', body: '• SELECT col FROM table WHERE cond GROUP BY col HAVING cond ORDER BY col ASC/DESC;\n• INSERT INTO table VALUES (...);  |  UPDATE table SET col=val WHERE cond;\n• Contraintes : PRIMARY KEY, FOREIGN KEY REFERENCES, NOT NULL, CHECK.' },
    { cat: 'STI (Web & BD)', title: 'Ch.2 : PHP, HTML/JS & Sécurité', body: '• Récupération formulaire : $_POST[\'champ\'] ou $_GET[\'champ\'].\n• Connexion MySQLi : mysqli_connect("localhost", "root", "", "db").\n• JS DOM : document.getElementById("id").value / innerHTML.' },
    { cat: 'Math', title: 'Ch.1 : Matrices, Graphes & Probabilités', body: '• Matrice inverse A⁻¹ : A × A⁻¹ = Iₙ.\n• Graphe orienté / non orienté : Matrice d\'adjacence M (Mⁿ donne les chaînes de longueur n).\n• Loi Binomiale B(n, p) : P(X=k) = Cₙᵏ·pᵏ·(1-p)ⁿ⁻ᵏ  |  E(X) = np.' }
  ],
  tech: [
    { cat: 'Technologie', title: 'Ch.1 : Analyse Fonctionnelle & GRAFCET', body: '• Diagramme FAST : Fonction de service -> Fonctions techniques -> Solutions constructives.\n• GRAFCET : Étape initiale (double carré), Transition (barre), Réceptivité.\n• Règles d\'évolution : franchissement si étape précédente active ET réceptivité vraie.' },
    { cat: 'Technologie', title: 'Ch.2 : Mécanique & Transmission de Puissance', body: '• Rapport de transmission : r = ω_sortie / ω_entrée = Z_menante / Z_menée = D_menante / D_menée.\n• Puissance : P = C·ω (en Watts)  |  Rendement η = P_utile / P_absorbée.\n• Système vis-écrou : V = N · pas.' },
    { cat: 'Technologie', title: 'Ch.3 : Électronique & Logique Combinatoire', body: '• Théorèmes de De Morgan : /(A·B) = /A + /B  |  /(A+B) = /A · /B.\n• Amplificateur Opérationnel (ALI) : régime linéaire ε = 0 (V⁺ = V⁻).\n• Moteur à courant continu : E = k·Φ·Ω  |  U = E + R·I.' },
    { cat: 'Math & Phy', title: 'Formules Essentielles Math & Physique', body: '• Nombres complexes : z = |z|eⁱᶿ  |  Intégrales & Équations différentielles.\n• Dipôle RLC : Z = √[R² + (Lω - 1/(Cω))²]  |  Puissance moyenne P = U·I·cos φ.' }
  ],
   lettres: [
    { cat: 'Arabe', title: 'المحور 1 : الأدب القديم (الحماسة والشعر)', body: '• خصائص شعر الحماسة (المتنبي، أبو تمام) : الفخر، الإيقاع القوي، الصور البيانية، المعجم الحربي.\n• منهجية تحليل نص شعري : التقديم (المؤلف، الإطار، الموضوع) -> التفكيك (البنية) -> التحليل (المعجم، الإيقاع، الصور) -> التأليف.' },
    { cat: 'Arabe', title: 'المحور 2 : الأدب الحديث والرواية', body: '• الرواية العربية الحديثة (نجيب محفوظ، الطيب صالح) : البنية السردية، الزمن، المكان، الشخصيات، الرؤية السردية.\n• المسرحية : الصراع الدرامي، الحوار، الإرشادات الركحية.' },
    { cat: 'Philo', title: 'المحور 1 : الإنية والغيرية / التواصل', body: '• الإنية (الوعي، الجسد، التاريخ) vs الغيرية (الآخر كشرط لوجود الأنا - سارتر / هيغل).\n• التواصل والأنظمة الرمزية : اللغة أداة تواصل أم عائق؟' },
    { cat: 'Philo', title: 'المحور 2 : الدولة / العلم والحقيقة', body: '• الدولة : السيادة والمواطنة (العقد الاجتماعي : روسو، هوبز) vs العنف المشروع (ماكس فيبر).\n• الحقيقة : الحقيقة العلمية (نسبية، قابلة للدحض - بوبر) vs الحقيقة المطلقة.' },
    { cat: 'Histoire-Géo', title: 'Repères Clés Histoire & Géographie', body: '• Histoire : Guerre froide (1947-1991), Décolonisation et mouvement national tunisien, Nouvel ordre mondial.\n• Géographie : Mondialisation, Triade (Amérique du Nord, Europe occidentale, Asie-Pacifique), Pays émergents (BRICS).' }
  ],
  sport: [
    { cat: 'Sc. Biologiques', title: 'Ch.1 : Contraction Musculaire & Filières Énergétiques', body: '• Filière Anaérobie Alactique (0-10s) : ATP + Créatine Phosphate (CP), sans O₂, sans acide lactique.\n• Filière Anaérobie Lactique (15s-2min) : Glycolyse anaérobie -> production d’acide lactique.\n• Filière Aérobie (> 2min) : Dégradation complète du glucose/lipides en présence d’O₂ (VO₂ max).' },
    { cat: 'Sc. Biologiques', title: 'Ch.2 : Adaptation Cardiovasculaire & Respiratoire', body: '• Débit Cardiaque (Qc) = Fréquence Cardiaque (FC) × Volume d’Éjection Systolique (VES).\n• FC max théorique = 220 - âge.\n• Débit Ventilatoire (VE) = Fréquence Respiratoire (FR) × Volume Courant (VC).' },
    { cat: 'Sport Théorique', title: 'Ch.1 : Entraînement Sportif & Récupération', body: '• Principes d’entraînement : Progressivité, Surcharge, Spécificité, Alternance travail/repos.\n• Surcompensation : phase d’amélioration des capacités après récupération complète.\n• Qualités physiques : Force, Vitesse, Endurance, Souplesse, Coordination.' },
    { cat: 'Philo & Français', title: 'Méthodologie Dissertation & Essai', body: '• Plan dialectique : Thèse (Oui) -> Antithèse (Mais) -> Synthèse.\n• Connecteurs logiques : En premier lieu, Toutefois, Par conséquent, En définitive.' }
  ]
};

var userAstuces = JSON.parse(localStorage.getItem('app_user_astuces')) || [];
var activeAstuceCat = 'Tous';

function openBiblioAstuces() {
  document.getElementById('biblio-home').style.display = 'none';
  document.getElementById('biblio-creer-view').style.display = 'none';
  var calV = document.getElementById('biblio-cal-view');
  if (calV) calV.style.display = 'none';
  var moyV = document.getElementById('biblio-moy-view');
  if (moyV) moyV.style.display = 'none';
  document.getElementById('biblio-astuces-view').style.display = 'block';

  if (selectedBacSec && SECTION_FORMULES[selectedBacSec]) {
    selectAstuceSection(selectedBacSec);
  } else {
    showAstuceSectionPicker();
  }
}

function showAstuceSectionPicker() {
  document.getElementById('ast-section-picker').style.display = 'block';
  document.getElementById('ast-main-content').style.display = 'none';
  document.getElementById('btn-ast-sec').style.display = 'none';

  var secColors = {
    eco: 'linear-gradient(135deg, #6c5ce7, #8e44ad)',
    sciences: 'linear-gradient(135deg, #00b894, #00cec9)',
    maths: 'linear-gradient(135deg, #0984e3, #74b9ff)',
    info: 'linear-gradient(135deg, #2d3436, #636e72)',
    tech: 'linear-gradient(135deg, #e17055, #d63031)',
    lettres: 'linear-gradient(135deg, #e84393, #fd79a8)',
    sport: 'linear-gradient(135deg, #f39c12, #e67e22)'
  };

  var grid = document.getElementById('ast-sections-grid');
  grid.innerHTML = Object.keys(window.BAC_SECTIONS).map(function(key) {
    var sec = window.BAC_SECTIONS[key];
    var bg = secColors[key] || 'linear-gradient(135deg, #6c5ce7, #8e44ad)';
    return '<div onclick="selectAstuceSection(\'' + key + '\')" style="background:' + bg + '; color:#ffffff; padding:16px 10px; border-radius:16px; text-align:center; font-weight:bold; font-size:13px; cursor:pointer; box-shadow:0 4px 12px rgba(0,0,0,0.15); text-shadow:0 1px 2px rgba(0,0,0,0.3);">' +
      sec.name +
    '</div>';
  }).join('');
}

function selectAstuceSection(secKey) {
  selectedBacSec = secKey;
  localStorage.setItem('app_bac_section', secKey);
  activeAstuceCat = 'Tous';

  document.getElementById('ast-section-picker').style.display = 'none';
  document.getElementById('ast-main-content').style.display = 'block';
  document.getElementById('btn-ast-sec').style.display = 'inline-block';
  document.getElementById('ast-active-sec-banner').innerText = '📚 Programme & Règles : Bac ' + window.BAC_SECTIONS[secKey].name;
  renderAstuces();
}

function toggleAddAstuceForm() {
  var box = document.getElementById('add-astuce-box');
  box.style.display = (box.style.display === 'none') ? 'block' : 'none';
}

function saveNewAstuce() {
  var cat = document.getElementById('ast-inp-cat').value.trim() || 'Perso';
  var title = document.getElementById('ast-inp-title').value.trim();
  var body = document.getElementById('ast-inp-body').value.trim();
  if (!title || !body) return alert('اكتب العنوان والمحتوى!');

  userAstuces.unshift({ id: Date.now(), sec: selectedBacSec, cat: cat, title: title, body: body, custom: true });
  localStorage.setItem('app_user_astuces', JSON.stringify(userAstuces));

  document.getElementById('ast-inp-cat').value = '';
  document.getElementById('ast-inp-title').value = '';
  document.getElementById('ast-inp-body').value = '';
  document.getElementById('add-astuce-box').style.display = 'none';
  renderAstuces();
}

function deleteUserAstuce(id) {
  if (!confirm('تحب تفسخ البطاقة هذي؟')) return;
  userAstuces = userAstuces.filter(function(a) { return a.id !== id; });
  localStorage.setItem('app_user_astuces', JSON.stringify(userAstuces));
  renderAstuces();
}

function renderAstuces() {
  var secList = SECTION_FORMULES[selectedBacSec] || [];
  var myCustom = userAstuces.filter(function(a) { return !a.sec || a.sec === selectedBacSec; });
  var all = myCustom.concat(secList);

  var cats = ['Tous'];
  all.forEach(function(a) { if (cats.indexOf(a.cat) === -1) cats.push(a.cat); });

  document.getElementById('astuces-filters').innerHTML = cats.map(function(c) {
    var active = (c === activeAstuceCat);
    return '<button type="button" class="chip ' + (active ? 'active' : '') + '" style="white-space:nowrap;" onclick="activeAstuceCat=\'' + c.replace(/'/g, "\\'") + '\';renderAstuces()">' + c + '</button>';
  }).join('');

  var filtered = (activeAstuceCat === 'Tous') ? all : all.filter(function(a) { return a.cat === activeAstuceCat; });

  document.getElementById('astuces-list').innerHTML = filtered.map(function(a) {
    return '<div class="astuce-card" style="background:#f8f9fa; padding:14px; border-radius:16px; border:1px solid #eee; border-left:5px solid #f39c12;">' +
      '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">' +
        '<div><span style="background:#ffeaa7; color:#2d3436; font-size:10px; font-weight:bold; padding:2px 8px; border-radius:8px; margin-right:6px;">' + a.cat + '</span>' +
        '<b style="font-size:14px; color:inherit;">' + a.title + '</b></div>' +
        (a.custom ? '<button type="button" onclick="deleteUserAstuce(' + a.id + ')" style="background:none; border:none; cursor:pointer; font-size:14px;">🗑️</button>' : '') +
      '</div>' +
      '<pre style="white-space:pre-wrap; font-family:sans-serif; font-size:12.5px; line-height:1.55; background:white; padding:10px; border-radius:10px; color:#2d3436; margin:0;">' + a.body + '</pre>' +
    '</div>';
  }).join('');
}
/* ---------- CAPSULE TEMPORELLE ---------- */
var userCapsules = JSON.parse(localStorage.getItem('app_user_capsules')) || [];
function openBiblioCapsule() {
backToBiblioHome();
document.getElementById('biblio-home').style.display = 'none';
document.getElementById('biblio-cap-view').style.display = 'block';
renderCapsules();
}
function toggleCapForm() {
var box = document.getElementById('cap-form-box');
box.style.display = (box.style.display === 'none') ? 'block' : 'none';
}
function saveNewCapsule() {
var title = document.getElementById('cap-inp-title').value.trim();
var openDate = document.getElementById('cap-inp-date').value;
var msg = document.getElementById('cap-inp-msg').value.trim();
if (!title || !openDate || !msg) return alert('عمر العنوان والتاريخ والرسالة!');
userCapsules.unshift({ id: Date.now(), title: title, openDate: openDate, createdDate: pad(now.getDate()) + '/' + pad(now.getMonth() + 1) + '/' + now.getFullYear(), msg: msg });
localStorage.setItem('app_user_capsules', JSON.stringify(userCapsules));
document.getElementById('cap-inp-title').value = '';
document.getElementById('cap-inp-date').value = '';
document.getElementById('cap-inp-msg').value = '';
document.getElementById('cap-form-box').style.display = 'none';
renderCapsules();
}
function openCapsuleItem(id) {
var cap = userCapsules.find(function(c) { return c.id === id; });
if (!cap) return;
var diffDays = Math.ceil((new Date(cap.openDate).setHours(0, 0, 0, 0) - new Date().setHours(0, 0, 0, 0)) / 86400000);
if (diffDays > 0) return alert('🔒 الكبسولة هذي مازالت مقفولة! تتفتح بعد ' + diffDays + ' يوم.');
document.getElementById('cap-read-title').innerText = cap.title;
document.getElementById('cap-read-meta').innerText = 'Écrite le ' + cap.createdDate;
document.getElementById('cap-read-body').innerText = cap.msg;
document.getElementById('cap-read-modal').style.display = 'flex';
}
function deleteCapsule(id) {
if (!confirm('تحب تفسخ الكبسولة هذي؟')) return;
userCapsules = userCapsules.filter(function(c) { return c.id !== id; });
localStorage.setItem('app_user_capsules', JSON.stringify(userCapsules));
renderCapsules();
}
function renderCapsules() {
  var listEl = document.getElementById('cap-list');
  if (userCapsules.length === 0) {
    listEl.innerHTML = '<div style="text-align:center; padding:30px 10px; color:#636e72; font-size:13px;">Aucune capsule pour le moment. Cliquez sur <b>+ Écrire</b> !</div>';
    return;
  }
  var todayZero = new Date().setHours(0, 0, 0, 0);
  listEl.innerHTML = userCapsules.map(function(c) {
    var diffDays = Math.ceil((new Date(c.openDate).setHours(0, 0, 0, 0) - todayZero) / 86400000);
    var isLocked = diffDays > 0;
    var statusBadge = isLocked
      ? '<span style="background:#ffeaa7; color:inherit; padding:3px 9px; border-radius:10px; font-size:11px; font-weight:bold;">🔒 Dans ' + diffDays + ' j</span>'
      : '<span style="background:#55efc4; color:inherit; padding:3px 9px; border-radius:10px; font-size:11px; font-weight:bold;">🔓 Prête à lire !</span>';
    return '<div class="cap-card" onclick="openCapsuleItem(' + c.id + ')" style="background:#f8f9fa; padding:14px; border-radius:16px; border:1px solid #eee; border-left:5px solid ' + (isLocked ? '#fd79a8' : '#00b894') + '; display:flex; justify-content:space-between; align-items:center; cursor:pointer;"><div><b>' + (isLocked ? '🔒 ' : '💌 ') + c.title + '</b><br><small style="color:#636e72;">Ouverture : ' + c.openDate + '</small></div><div style="display:flex; align-items:center; gap:8px;">' + statusBadge + '<button type="button" onclick="event.stopPropagation(); deleteCapsule(' + c.id + ')" style="background:none; border:none; cursor:pointer;">🗑️</button></div></div>';
  }).join('');
}
function checkUnlockedCapsules() {
var todayZero = new Date().setHours(0, 0, 0, 0);
var changed = false;
userCapsules.forEach(function(c) {
var targetZero = new Date(c.openDate).setHours(0, 0, 0, 0);
if (targetZero <= todayZero && !c.notified) {
c.notified = true;
changed = true;
setTimeout(function() {
alert('💌 مفاجأة اليوم! عندك رسالة في الكبسولة الزمنية تحلّت: "' + c.title + '"');
openCapsuleItem(c.id);
}, 1200);
}
});
if (changed) localStorage.setItem('app_user_capsules', JSON.stringify(userCapsules));
}
checkUnlockedCapsules();
/* ---------- ROULETTE ANTI-FLEMME (2 ROUES MULTI-LANGUES) ---------- */
var wheelRotation = 0, wheelSpinning = false, wheelMode = 'etudes', lastWheelChoice = '';
var WHEEL_COLORS = ['#6c5ce7', '#00b894', '#0984e3', '#e17055', '#e84393', '#f39c12', '#00cec9', '#fd79a8', '#2ecc71', '#d63031', '#a29bfe', '#fdcb6e'];

var WHEEL_LANGS = {
  fr: {
    title: '🎡 Roulette Anti-Flemme',
    sub: 'Révision 📚 ou Détente 🎧 ? Appuyez pour tourner',
    tabEt: '📚 Révision',
    tabDt: '🎧 Détente',
    resLbl: 'Résultat :',
    spinBtn: '🎲 Tourner la roue',
    actEt: '🚀 Lancer Focus (25 min)',
    actDt: '✅ C’est parti ! (+10 XP)',
    etudes: ['Gestion', 'Économie', 'Programmation', 'Informatique', 'Physique', 'Histoire-Géo', 'Mathématiques', 'Philosophie', 'Sciences', 'Arabe', 'Français', 'Anglais'],
    detente: ['🧹 Ranger ma chambre', '🏃‍♂️ Faire du sport', '🎧 Écouter de la musique', '☕ Pause café / thé', '🚶‍♂️ Marche 15 min', '🧘‍♂️ Respiration Zen', '💧 Boire de l’eau', '📖 Lire 10 pages']
  },
  ar: {
    title: '🎡 عجلة كسر الملل',
    sub: 'مراجعة 📚 أو تفرهيد 🎧 ؟ اضغط لتدوير العجلة',
    tabEt: '📚 مراجعة',
    tabDt: '🎧 تفرهيد',
    resLbl: 'النتيجة :',
    spinBtn: '🎲 دوّر العجلة',
    actEt: '🚀 ابدأ التركيز (25 دق)',
    actDt: '✅ هيّا بينا ! (+10 XP)',
    etudes: ['تصرف (Gestion)', 'اقتصاد (Éco)', 'برمجة (Prog)', 'إعلامية (Info)', 'فيزياء', 'تاريخ وجغرافيا', 'رياضيات', 'فلسفة', 'علوم (Sciences)', 'عربية', 'فرنسية', 'أنقليزية'],
    detente: ['🧹 ترتيب الغرفة', '🏃‍♂️ ممارسة الرياضة', '🎧 سماع موسيقى', '☕ استراحة قهوة', '🚶‍♂️ مشي 15 دقيقة', '🧘‍♂️ استرخاء وتنفس', '💧 شرب الماء', '📖 قراءة 10 صفحات']
  },
  en: {
    title: '🎡 Anti-Laziness Wheel',
    sub: 'Study 📚 or Relax 🎧? Tap to spin',
    tabEt: '📚 Study',
    tabDt: '🎧 Relax',
    resLbl: 'Result:',
    spinBtn: '🎲 Spin the wheel',
    actEt: '🚀 Start Focus (25 min)',
    actDt: '✅ Let’s go! (+10 XP)',
    etudes: ['Management', 'Economics', 'Programming', 'Computer Sc.', 'Physics', 'History-Geo', 'Mathematics', 'Philosophy', 'Science', 'Arabic', 'French', 'English'],
    detente: ['🧹 Tidy my room', '🏃‍♂️ Do some sport', '🎧 Listen to music', '☕ Coffee / Tea break', '🚶‍♂️ 15 min walk', '🧘‍♂️ Zen breathing', '💧 Drink water', '📖 Read 10 pages']
  },
  es: {
    title: '🎡 Ruleta Anti-Pereza',
    sub: '¿Estudio 📚 o Descanso 🎧? Toca para girar',
    tabEt: '📚 Estudio',
    tabDt: '🎧 Descanso',
    resLbl: 'Resultado:',
    spinBtn: '🎲 Girar la ruleta',
    actEt: '🚀 Iniciar Focus (25 min)',
    actDt: '✅ ¡Vamos! (+10 XP)',
    etudes: ['Gestión', 'Economía', 'Programación', 'Informática', 'Física', 'Historia-Geo', 'Matemáticas', 'Filosofía', 'Ciencias', 'Árabe', 'Francés', 'Inglés'],
    detente: ['🧹 Ordenar mi cuarto', '🏃‍♂️ Hacer deporte', '🎧 Escuchar música', '☕ Pausa café / té', '🚶‍♂️ Caminar 15 min', '🧘‍♂️ Respiración Zen', '💧 Beber agua', '📖 Leer 10 páginas']
  },
  de: {
    title: '🎡 Anti-Faulheits-Rad',
    sub: 'Lernen 📚 oder Pause 🎧? Tippen zum Drehen',
    tabEt: '📚 Lernen',
    tabDt: '🎧 Pause',
    resLbl: 'Ergebnis:',
    spinBtn: '🎲 Rad drehen',
    actEt: '🚀 Fokus starten (25 Min)',
    actDt: '✅ Los geht’s! (+10 XP)',
    etudes: ['Management', 'Wirtschaft', 'Programmierung', 'Informatik', 'Physik', 'Geschichte-Geo', 'Mathematik', 'Philosophie', 'Biologie', 'Arabisch', 'Französisch', 'Englisch'],
    detente: ['🧹 Zimmer aufräumen', '🏃‍♂️ Sport machen', '🎧 Musik hören', '☕ Kaffee- / Teepause', '🚶‍♂️ 15 Min spazieren', '🧘‍♂️ Zen-Atmung', '💧 Wasser trinken', '📖 10 Seiten lesen']
  }
};

function getWheelDailySpins() {
  var dNow = new Date();
  var todayKey = dNow.getFullYear() + '-' + pad(dNow.getMonth() + 1) + '-' + pad(dNow.getDate());
  var saved = JSON.parse(localStorage.getItem('app_wheel_spins')) || { date: todayKey, count: 0 };
  if (saved.date !== todayKey) {
    saved = { date: todayKey, count: 0 };
    localStorage.setItem('app_wheel_spins', JSON.stringify(saved));
  }
  return saved;
}

function updateWheelLanguage() {
  if (typeof WHEEL_LANGS === 'undefined') return;
  var W = WHEEL_LANGS[currentLang] || WHEEL_LANGS.fr;
  var spinsLeft = Math.max(0, 3 - getWheelDailySpins().count);

  if (document.getElementById('wheel-card-title')) document.getElementById('wheel-card-title').innerText = W.title;
  if (document.getElementById('wheel-card-sub')) document.getElementById('wheel-card-sub').innerText = W.sub;
  if (document.getElementById('wheel-modal-title')) document.getElementById('wheel-modal-title').innerText = W.title;
  if (document.getElementById('btn-wheel-etudes')) document.getElementById('btn-wheel-etudes').innerText = W.tabEt;
  if (document.getElementById('btn-wheel-detente')) document.getElementById('btn-wheel-detente').innerText = W.tabDt;
  if (document.getElementById('wheel-res-lbl')) document.getElementById('wheel-res-lbl').innerText = W.resLbl;

  var spinBtn = document.getElementById('btn-spin-wheel');
  if (spinBtn) {
    spinBtn.innerText = W.spinBtn + ' (' + spinsLeft + '/3)';
    spinBtn.style.opacity = spinsLeft > 0 ? '1' : '0.55';
  }
}

function openRouletteModal() {
  updateWheelLanguage();
  document.getElementById('roulette-result').style.display = 'none';
  document.getElementById('roulette-modal').style.display = 'flex';
  switchWheelMode(wheelMode);
}

function closeRouletteModal() {
  document.getElementById('roulette-modal').style.display = 'none';
}

function switchWheelMode(mode) {
  if (wheelSpinning) return;
  wheelMode = mode;
  document.getElementById('roulette-result').style.display = 'none';
  var btnEt = document.getElementById('btn-wheel-etudes'), btnDt = document.getElementById('btn-wheel-detente');
  if (mode === 'etudes') {
    btnEt.style.background = '#6c5ce7'; btnEt.style.color = 'white';
    btnDt.style.background = '#f1f2f6'; btnDt.style.color = '#636e72';
    document.getElementById('wheel-center-icon').innerText = '📚';
  } else {
    btnDt.style.background = '#e84393'; btnDt.style.color = 'white';
    btnEt.style.background = '#f1f2f6'; btnEt.style.color = '#636e72';
    document.getElementById('wheel-center-icon').innerText = '🎧';
  }
  renderRouletteWheel();
}

function renderRouletteWheel() {
  var wheel = document.getElementById('roulette-wheel');
  if (!wheel) return;
  var W = WHEEL_LANGS[currentLang] || WHEEL_LANGS.fr;
  var items = (wheelMode === 'detente') ? W.detente : W.etudes;
  var sliceDeg = 360 / items.length, gradParts = [], labelsHtml = '';
  items.forEach(function(label, i) {
    var startDeg = i * sliceDeg, endDeg = (i + 1) * sliceDeg;
    gradParts.push(WHEEL_COLORS[i % WHEEL_COLORS.length] + ' ' + startDeg + 'deg ' + endDeg + 'deg');
    labelsHtml += '<div style="position:absolute; top:50%; left:50%; width:92px; transform-origin:0 0; transform:rotate(' + (startDeg + sliceDeg / 2 - 90) + 'deg) translate(24px, -50%); color:white; font-size:9px; font-weight:bold; text-shadow:0 1px 2px rgba(0,0,0,0.75); white-space:nowrap; overflow:hidden;">' + label + '</div>';
  });
  wheel.style.background = 'conic-gradient(' + gradParts.join(', ') + ')';
  wheel.innerHTML = labelsHtml;
}

function spinRouletteWheel() {
  if (wheelSpinning) return;
  var spinData = getWheelDailySpins();
  if (spinData.count >= 3) {
    return alert('⏳ استعملت الـ 3 محاولات متاعك لليوم! ارجع غدوة باش تدوّر العجلة من جديد.');
  }

  spinData.count += 1;
  localStorage.setItem('app_wheel_spins', JSON.stringify(spinData));
  updateWheelLanguage();

  wheelSpinning = true;
  var W = WHEEL_LANGS[currentLang] || WHEEL_LANGS.fr;
  var items = (wheelMode === 'detente') ? W.detente : W.etudes;
  var sliceDeg = 360 / items.length;
  wheelRotation += 1800 + Math.floor(Math.random() * 360);
  document.getElementById('roulette-wheel').style.transform = 'rotate(' + wheelRotation + 'deg)';
  document.getElementById('roulette-result').style.display = 'none';

  setTimeout(function() {
    wheelSpinning = false;
    var winIndex = Math.floor(((360 - (wheelRotation % 360)) % 360) / sliceDeg) % items.length;
    lastWheelChoice = items[winIndex];
    var resBox = document.getElementById('roulette-result');
    if (wheelMode === 'etudes') {
      resBox.style.background = 'linear-gradient(135deg, #00b894, #00cec9)';
      document.getElementById('roulette-win-txt').innerText = '📚 ' + lastWheelChoice;
    } else {
      resBox.style.background = 'linear-gradient(135deg, #e84393, #fd79a8)';
      document.getElementById('roulette-win-txt').innerText = lastWheelChoice;
    }
    resBox.style.display = 'block';
  }, 3600);
}

function saveWheelToTasks(isAlreadyDone) {
  var dNow = new Date();
  var todayIdx = (dNow.getDay() + 6) % 7;
  var exactStr = dNow.getFullYear() + '-' + pad(dNow.getMonth() + 1) + '-' + pad(dNow.getDate());
  var cat = (wheelMode === 'etudes') ? 'Études' : 'Perso';
  var col = (wheelMode === 'etudes') ? '#6c5ce7' : '#e84393';
  var taskTitle = (wheelMode === 'etudes' ? '🎡 Réviser : ' : '🎡 ') + lastWheelChoice;

  tasks.push({
    id: Date.now(),
    day: todayIdx,
    exactDate: exactStr,
    monthDay: dNow.getDate(),
    customDays: [],
    title: taskTitle,
    cat: cat,
    xp: 10,
    color: col,
    time: ANY,
    rep: 'Désactivé',
    rem: 'Aucun rappel',
    done: isAlreadyDone,
    lastDoneDate: ''
  });

  if (isAlreadyDone) {
    xp += 10;
    dailyTasksLog[exactStr] = (dailyTasksLog[exactStr] || 0) + 1;
    renderProfile();
  }

  saveData();
  renderTasks();
  closeRouletteModal();
  alert(isAlreadyDone ? '✅ تمّت إضافتها في المهام كـ منجزة (+10 XP)!' : '📌 تمّت إضافتها في مهام اليوم باش تعملها!');
}

updateWheelLanguage();
/* ---------- AD3IYA (ÉTUDE + VIE/TRAVAIL) & MOTIVATION ---------- */
var inspoTab = 'etude';
var inspoIdx = 0;

var INSPO_DATA = {
  etude: [
    { title: '🤲 دعاء قبل المذاكرة', text: 'اللهم إني أسألك فهم النبيين وحفظ المرسلين والملائكة المقربين، اللهم اجعل ألسنتنا عامرة بذكرك، وقلوبنا بخشيتك، وأسرارنا بطاعتك.' },
    { title: '📖 دعاء بعد المذاكرة (لتثبيت الحفظ)', text: 'اللهم إني أستودعك ما قرأت وما حفظت وما تعلّمت، فردّه إليّ عند حاجتي إليه، إنك على كل شيء قدير.' },
    { title: '🎓 دعاء التوفيق والنجاح في الباكالوريا', text: 'اللهم وفقني في دراستي، وبارك لي في وقتي وجهدي، وارزقني أعلى الدرجات، وافتح عليّ فتوح العارفين، وفرّح قلبي وقلب والديّ بالنجاح.' },
    { title: '🧠 دعاء عند النسيان أو صعوبة الفهم', text: 'اللهم يا جامع الناس ليوم لا ريب فيه اجمع عليّ ضالّتي، اللهم لا سهل إلا ما جعلته سهلاً وأنت تجعل الحزن إذا شئت سهلاً.' },
    { title: '✍️ دعاء دخول الامتحان', text: 'ربّ أدخلني مدخل صدق وأخرجني مخرج صدق واجعل لي من لدنك سلطاناً نصيراً، ربّ اشرح لي صدري ويسّر لي أمري واحلل عقدة من لساني.' }
  ],
  vie: [
    { title: '🌅 دعاء الصباح والبركة في الوقت', text: 'اللهم بارك لي في وقتي وجهدي وعملي، وافتح لي أبواب الخير والتوفيق، ويسّر لي أمري كله.' },
    { title: '💼 دعاء التوفيق في العمل والرزق', text: 'اللهم إني أسألك علماً نافعاً، ورزقاً طيباً، وعملاً متقبلاً، اللهم وفقني لما تحب وترضى.' },
    { title: '🤲 دعاء تيسير الأمور الصعبة', text: 'اللهم لا سهل إلا ما جعلته سهلاً، وأنت تجعل الحزن والصعب إذا شئت سهلاً، اللهم أعنّي ولا تعن عليّ.' },
    { title: '✨ دعاء السكينة والتوفيق', text: 'ربّ أدخلني مدخل صدق وأخرجني مخرج صدق واجعل لي من لدنك سلطاناً نصيراً، وبارك لي في خطواتي.' }
  ],
  motiv: [
    { title: '🔥 رسالة تحفيزية للنجاح', text: 'التعب يزول، أما فرحة النجاح والوصول لهدفك فتبقى معك طوال العمر. واصل، لم يبقَ الكثير!' },
    { title: '⏳ قيمة الوقت', text: 'إدارة وقتك هي إدارة حياتك؛ ساعة منظمة اليوم توفّر عليك ساعات من التوتر غداً.' },
    { title: '🚀 ابدأ الآن', text: 'لا تنتظر اللحظة المثالية لتبدأ؛ ابدأ بما لديك الآن، فالإنجاز الصغير كل يوم يصنع فرقاً كبيراً.' },
    { title: '💪 الاستمرارية سرّ النجاح', text: 'النجاح في العمل أو الدراسة لا يأتي صدفة، بل هو نتيجة التزامك وانضباطك حتى في الأيام الصعبة.' },
    { title: '🎯 ركّز على الأولويات', text: 'ليس المهم أن تكون مشغولاً طوال اليوم، بل المهم أن تنجز ما يقرّبك فعلاً من أهدافك.' }
  ]
};

function openBiblioInspo() {
  backToBiblioHome();
  document.documentElement.scrollTop = 0;
  document.getElementById('biblio-home').style.display = 'none';
  var v = document.getElementById('biblio-inspo-view');
  if (v) v.style.display = 'block';
  switchInspoTab(inspoTab || 'etude');
}

function switchInspoTab(tab) {
  inspoTab = tab;
  ['etude', 'vie', 'motiv'].forEach(function(k) {
    var b = document.getElementById('btn-inspo-' + k);
    if (!b) return;
    b.style.background = (k === tab) ? '#6c5ce7' : '#f1f2f6';
    b.style.color = (k === tab) ? 'white' : '#636e72';
  });
  renderInspoList();
}

function renderInspoList() {
  var listEl = document.getElementById('inspo-full-list');
  if (!listEl) return;
  var items = INSPO_DATA[inspoTab] || [];
  var accent = (inspoTab === 'etude') ? '#6c5ce7' : (inspoTab === 'vie' ? '#00b894' : '#f39c12');

  listEl.innerHTML = items.map(function(item) {
    return '<div style="background:#f8f9fa; padding:15px 16px; border-radius:18px; border:1px solid #eee; border-right:5px solid ' + accent + '; text-align:right; direction:rtl; box-shadow:0 3px 10px rgba(0,0,0,0.04);">' +
      '<b style="font-size:13px; color:' + accent + '; display:block; margin-bottom:6px;">' + item.title + '</b>' +
      '<div style="font-size:14.5px; line-height:1.75; font-weight:500;">' + item.text + '</div>' +
    '</div>';
  }).join('');
}
/* ---------- HYDRATATION 1.5L (VERRE 250ML OU DEMI-LITRE 0.5L) ---------- */
var waterUnitMl = parseInt(localStorage.getItem('app_water_unit')) || 250;

function getWaterDataToday() {
  var today = getTodayDateStr();
  var saved = JSON.parse(localStorage.getItem('app_water_log_ml')) || { date: today, ml: 0 };
  if (saved.date !== today) {
    saved = { date: today, ml: 0 };
    localStorage.setItem('app_water_log_ml', JSON.stringify(saved));
  }
  return saved;
}

function setWaterUnit(unitMl) {
  waterUnitMl = unitMl;
  localStorage.setItem('app_water_unit', unitMl);
  renderWaterCard();
}

function renderWaterCard() {
  var data = getWaterDataToday();
  var ml = data.ml;
  var liters = (ml / 1000).toFixed(2);

  var b250 = document.getElementById('btn-water-250');
  var b500 = document.getElementById('btn-water-500');
  if (b250 && b500) {
    b250.style.background = (waterUnitMl === 250) ? 'white' : 'transparent';
    b250.style.color = (waterUnitMl === 250) ? '#0984e3' : 'white';
    b500.style.background = (waterUnitMl === 500) ? 'white' : 'transparent';
    b500.style.color = (waterUnitMl === 500) ? '#0984e3' : 'white';
  }

  var litEl = document.getElementById('water-liters-txt');
  var glsEl = document.getElementById('water-glasses-txt');
  var rectEl = document.getElementById('water-fill-rect');
  var barEl = document.getElementById('water-bottom-bar');

  if (litEl) litEl.innerText = liters + 'L / 2L';
  if (glsEl) {
    if (ml >= 2000) {
      glsEl.innerText = '✅ Objectif 2L atteint !';
    } else if (waterUnitMl === 500) {
      glsEl.innerText = Math.floor(ml / 500) + ' / 4 × 0.5L • +0.5L 🍶';
    } else {
      glsEl.innerText = Math.floor(ml / 250) + ' / 8 verres • +250ml 🥤';
    }
  }
  if (rectEl) {
    var pct = Math.min(1, ml / 2000);
    var newY = 89 - (pct * 71);
    rectEl.setAttribute('y', newY);
  }
  if (barEl) {
    barEl.style.background = (ml >= 2000) ? '#00b894' : 'rgba(0,0,0,0.35)';
    barEl.innerText = (ml >= 2000) ? '🎉 2L Validé !' : '💧 Hydratation';
  }
}

function drinkWaterUnit() {
  var data = getWaterDataToday();
  var prevMl = data.ml;
  data.ml += waterUnitMl;
  localStorage.setItem('app_water_log_ml', JSON.stringify(data));
  var wHist = JSON.parse(localStorage.getItem('app_water_history')) || {};
  wHist[data.date] = data.ml;
  localStorage.setItem('app_water_history', JSON.stringify(wHist));

  xp += (waterUnitMl === 500) ? 4 : 2;
  saveData();
  renderProfile();
  renderWaterCard();

  if (prevMl < 2000 && data.ml >= 2000) {
    var today = getTodayDateStr();
    if (!habitsLog[today]) habitsLog[today] = [];
    var waterHabit = userHabits.find(function(h) {
      return h.id === 'h1' || (h.title && (h.title.indexOf('2L') !== -1 || h.title.indexOf('1.5L') !== -1));
    });
    var targetId = waterHabit ? waterHabit.id : 'h1';

    if (habitsLog[today].indexOf(targetId) === -1) {
      habitsLog[today].push(targetId);
      localStorage.setItem('app_habits_log', JSON.stringify(habitsLog));
      xp += 5;
      recordDailyActivityForStreak();
      saveData();
      renderProfile();
      if (typeof renderDefisAndHabits === 'function') renderDefisAndHabits();
    }
    alert('🎉 مبروك! كمّلت 2L ماء اليوم وتعملت عليها علامة ✅ أوتوماتيكياً في التحديات!');
  }
}
function resetWaterToday() {
  var today = getTodayDateStr();
  localStorage.setItem('app_water_log_ml', JSON.stringify({ date: today, ml: 0 }));
  var wHist = JSON.parse(localStorage.getItem('app_water_history')) || {};
  wHist[today] = 0;
  localStorage.setItem('app_water_history', JSON.stringify(wHist));
  renderWaterCard();
}

renderWaterCard();

/* ---------- GESTIONNAIRE DE BUDGET & DÉPENSES (DT) ---------- */
var totalBudgetLimit = parseFloat(localStorage.getItem('app_budget_limit')) || 100;
var budgetExpenses = JSON.parse(localStorage.getItem('app_budget_expenses')) || [];

function openBiblioBudget() {
  backToBiblioHome();
  document.getElementById('biblio-home').style.display = 'none';
  document.getElementById('biblio-budget-view').style.display = 'block';
  renderBudgetView();
}

function editTotalBudget() {
  var val = prompt('حدد الميزانية الجملية متاعك بالدينار (DT) :', totalBudgetLimit);
  if (val === null) return;
  var num = parseFloat(val);
  if (isNaN(num) || num <= 0) return alert('⚠️ اكتب مبلغ صحيح أكبر من 0!');
  totalBudgetLimit = num;
  localStorage.setItem('app_budget_limit', totalBudgetLimit);
  renderBudgetView();
}

function addNewExpense() {
  var amtInp = document.getElementById('bud-inp-amount');
  var catInp = document.getElementById('bud-inp-cat');
  var noteInp = document.getElementById('bud-inp-note');

  var amount = parseFloat(amtInp.value);
  if (isNaN(amount) || amount <= 0) return alert('⚠️ اكتب مبلغ المصروف بالدينار!');

  var dNow = new Date();
  var dateStr = pad(dNow.getDate()) + '/' + pad(dNow.getMonth() + 1) + ' • ' + pad(dNow.getHours()) + ':' + pad(dNow.getMinutes());

  budgetExpenses.unshift({
    id: Date.now(),
    amount: amount,
    cat: catInp.value,
    note: noteInp.value.trim() || catInp.value.split(' ').slice(1).join(' '),
    dateStr: dateStr
  });

  localStorage.setItem('app_budget_expenses', JSON.stringify(budgetExpenses));
  amtInp.value = '';
  noteInp.value = '';
  renderBudgetView();
}

function deleteExpense(id) {
  budgetExpenses = budgetExpenses.filter(function(e) { return e.id !== id; });
  localStorage.setItem('app_budget_expenses', JSON.stringify(budgetExpenses));
  renderBudgetView();
}

function clearAllExpenses() {
  if (budgetExpenses.length === 0) return;
  if (!confirm('تحب تفسخ قائمة المصاريف الكل؟')) return;
  budgetExpenses = [];
  localStorage.setItem('app_budget_expenses', JSON.stringify(budgetExpenses));
  renderBudgetView();
}

function renderBudgetView() {
  var totalSpent = budgetExpenses.reduce(function(sum, e) { return sum + e.amount; }, 0);
  var reste = totalBudgetLimit - totalSpent;
  var pct = totalBudgetLimit > 0 ? Math.min(100, Math.round((totalSpent / totalBudgetLimit) * 100)) : 0;

  var card = document.getElementById('budget-summary-card');
  var totLbl = document.getElementById('budget-total-lbl');
  var resteTxt = document.getElementById('budget-reste-txt');
  var barFill = document.getElementById('budget-bar-fill');
  var spentLbl = document.getElementById('budget-spent-lbl');
  var pctLbl = document.getElementById('budget-pct-lbl');

  if (totLbl) totLbl.innerText = 'Budget : ' + totalBudgetLimit.toFixed(2) + ' DT';
  if (resteTxt) resteTxt.innerText = reste.toFixed(2) + ' DT';
  if (spentLbl) spentLbl.innerText = '💸 Dépensé : ' + totalSpent.toFixed(2) + ' DT';
  if (pctLbl) pctLbl.innerText = pct + '% utilisé';
  if (barFill) barFill.style.width = pct + '%';

  if (card) {
    if (reste < 0) {
      card.style.background = 'linear-gradient(135deg, #d63031, #e17055)';
    } else if (pct >= 80) {
      card.style.background = 'linear-gradient(135deg, #f39c12, #e67e22)';
    } else {
      card.style.background = 'linear-gradient(135deg, #00b894, #0984e3)';
    }
  }

  var listEl = document.getElementById('budget-expenses-list');
  if (!listEl) return;

  if (budgetExpenses.length === 0) {
    listEl.innerHTML = '<div style="text-align:center; padding:26px 10px; color:#636e72; font-size:13px;">Aucune dépense enregistrée. Ajoutez votre premier achat ci-dessus ! 💸</div>';
    return;
  }

  listEl.innerHTML = budgetExpenses.map(function(e) {
    var icon = e.cat.split(' ')[0] || '💸';
    return '<div style="background:#f8f9fa; padding:12px 14px; border-radius:14px; border:1px solid #eee; display:flex; justify-content:space-between; align-items:center;">' +
      '<div style="display:flex; align-items:center; gap:10px;">' +
        '<span style="font-size:22px;">' + icon + '</span>' +
        '<div><b style="font-size:13.5px; color:#2d3436; display:block;">' + e.note + '</b>' +
        '<small style="font-size:11px; color:#636e72;">' + e.cat + ' • ' + e.dateStr + '</small></div>' +
      '</div>' +
      '<div style="display:flex; align-items:center; gap:10px;">' +
        '<b style="color:#e74c3c; font-size:14px;">-' + e.amount.toFixed(2) + ' DT</b>' +
        '<button type="button" onclick="deleteExpense(' + e.id + ')" style="background:none; border:none; cursor:pointer; font-size:13px; opacity:0.65;">🗑️</button>' +
      '</div></div>';
  }).join('');
}

/* ---------- BILAN HEBDOMADAIRE INTELLIGENT (PROFIL) ---------- */
function renderWeeklyBilan() {
  var card = document.getElementById('prof-bilan-card');
  if (!card) return;

  var dNow = new Date();
  var todayIdx = (dNow.getDay() + 6) % 7;
  var dayNames = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];

  var weekTasksTotal = 0;
  var weekFocusTotal = 0;
  var weekHabitsDone = 0;
  var maxHabitsPossible = Math.max(1, userHabits.length * (todayIdx + 1));

  var bestDayName = '—';
  var bestDayScore = 0;

  var startD = new Date(dNow);
  startD.setDate(dNow.getDate() - todayIdx);
  var endD = new Date(startD);
  endD.setDate(startD.getDate() + 6);

  var rangeEl = document.getElementById('bilan-week-range');
  if (rangeEl) {
    rangeEl.innerText = 'Semaine du ' + pad(startD.getDate()) + '/' + pad(startD.getMonth() + 1) + ' au ' + pad(endD.getDate()) + '/' + pad(endD.getMonth() + 1);
  }

  for (var i = 0; i <= todayIdx; i++) {
    var d = new Date(startD);
    d.setDate(startD.getDate() + i);
    var ds = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());

    var tCount = (typeof dailyTasksLog !== 'undefined' && dailyTasksLog[ds]) ? dailyTasksLog[ds] : 0;
    var fMins = (typeof dailyLog !== 'undefined' && dailyLog[ds]) ? dailyLog[ds] : 0;
    var hCount = (typeof habitsLog !== 'undefined' && habitsLog[ds]) ? habitsLog[ds].length : 0;

    weekTasksTotal += tCount;
    weekFocusTotal += fMins;
    weekHabitsDone += hCount;

    var dayPoints = (tCount * 15) + fMins + (hCount * 10);
    if (dayPoints > bestDayScore) {
      bestDayScore = dayPoints;
      bestDayName = dayNames[i];
    }
  }

  var habitsPct = Math.min(100, Math.round((weekHabitsDone / maxHabitsPossible) * 100));
  var hrs = Math.floor(weekFocusTotal / 60);
  var mins = weekFocusTotal % 60;

  var scoreTasks = Math.min(40, weekTasksTotal * 4);
  var scoreFocus = Math.min(35, Math.round((weekFocusTotal / 300) * 35));
  var scoreHabits = Math.round((habitsPct / 100) * 25);
  var globalScore = Math.min(100, scoreTasks + scoreFocus + scoreHabits);

  document.getElementById('bilan-tasks-val').innerText = weekTasksTotal + (weekTasksTotal > 1 ? ' tâches' : ' tâche');
  document.getElementById('bilan-focus-val').innerText = hrs + 'h ' + pad(mins) + 'm';
  document.getElementById('bilan-habits-val').innerText = habitsPct + '%';
  document.getElementById('bilan-bestday-val').innerText = bestDayName;

  var badge = document.getElementById('bilan-grade-badge');
  var advice = document.getElementById('bilan-advice-txt');

  if (globalScore >= 80) {
    badge.style.background = '#00b894';
    badge.innerText = '👑 Excellent • ' + globalScore + '%';
    advice.innerText = '🔥 Semaine exceptionnelle ! Votre régularité est au top, continuez sur cette lancée !';
  } else if (globalScore >= 50) {
    badge.style.background = '#0984e3';
    badge.innerText = '🌟 Très Bien • ' + globalScore + '%';
    advice.innerText = '👏 Bon rythme cette semaine ! Ajoutez encore 1 séance Focus par jour pour viser le 100%.';
  } else if (globalScore > 0) {
    badge.style.background = '#f39c12';
    badge.innerText = '👍 En progrès • ' + globalScore + '%';
    advice.innerText = '💪 Bon début ! Essayez de cocher vos habitudes chaque matin pour booster votre score.';
  } else {
    badge.style.background = '#6c5ce7';
    badge.innerText = '🚀 Nouvelle semaine';
    advice.innerText = '💡 Terminez une tâche ou lancez un Focus aujourd’hui pour démarrer votre bilan !';
  }
}
/* ---------- FAVORIS (NOTES & JOURNAL) DANS PARAMÈTRES ---------- */
var currentFavTab = 'notes';

function openSettingsFavView() {
  document.getElementById('settings-drawer-body').style.display = 'none';
  document.getElementById('settings-fav-view').style.display = 'block';
  switchFavTab(currentFavTab || 'notes');
}

function closeSettingsFavView() {
  document.getElementById('settings-fav-view').style.display = 'none';
  document.getElementById('settings-drawer-body').style.display = 'block';
  openProfileSettings();
}

function switchFavTab(tab) {
  currentFavTab = tab;
  var favNotesCount = biblioNotes.filter(function(x) { return x.fav; }).length;
  var favJourCount = biblioJournals.filter(function(x) { return x.fav; }).length;

  var bNotes = document.getElementById('btn-fav-tab-notes');
  var bJour = document.getElementById('btn-fav-tab-journal');
  if (bNotes && bJour) {
    bNotes.innerText = '📝 Notes (' + favNotesCount + ')';
    bJour.innerText = '📔 Journal (' + favJourCount + ')';
    bNotes.style.background = (tab === 'notes') ? '#6c5ce7' : '#f1f2f6';
    bNotes.style.color = (tab === 'notes') ? 'white' : '#636e72';
    bJour.style.background = (tab === 'journal') ? '#6c5ce7' : '#f1f2f6';
    bJour.style.color = (tab === 'journal') ? 'white' : '#636e72';
  }
  renderSettingsFavList();
}

function toggleFavFromSettings(mode, id) {
  var list = (mode === 'notes') ? biblioNotes : biblioJournals;
  var item = list.find(function(x) { return x.id === id; });
  if (!item) return;
  item.fav = false;
  localStorage.setItem(mode === 'notes' ? 'app_bib_notes' : 'app_bib_journals', JSON.stringify(list));
  switchFavTab(mode);
  if (typeof renderBiblioCards === 'function') renderBiblioCards();
}

function openFavItemEditor(mode, id) {
  currentCreerMode = mode;
  closeProfileSettings();
  openNoteEditor(id);
}

function renderSettingsFavList() {
  var listEl = document.getElementById('settings-fav-list');
  if (!listEl) return;

  var sourceList = (currentFavTab === 'notes') ? biblioNotes : biblioJournals;
  var favs = sourceList.filter(function(x) { return !!x.fav; });

  if (favs.length === 0) {
    listEl.innerHTML = '<div style="text-align:center; padding:30px 10px; color:#636e72; font-size:13px;">Aucun ' + (currentFavTab === 'notes' ? 'Note' : 'Journal') + ' en favoris.<br><small>Appuyez sur le cœur ❤️ dans une note pour l’ajouter ici !</small></div>';
    return;
  }

  listEl.innerHTML = favs.map(function(item) {
    var txtCol = item.txtCol || (item.bg === '#2d3436' || item.bg === '#1e272e' ? '#ffffff' : '#2d3436');
    return '<div onclick="openFavItemEditor(\'' + currentFavTab + '\', ' + item.id + ')" style="background:' + (item.bg || '#f8f9fa') + '; color:' + txtCol + '; font-family:' + (item.font || 'sans-serif') + '; padding:13px 15px; border-radius:16px; border:1px solid rgba(0,0,0,0.08); box-shadow:0 3px 10px rgba(0,0,0,0.06); cursor:pointer;">' +
      '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">' +
        '<small style="font-size:10px; opacity:0.8;">📅 Sem ' + (item.week || 1) + (item.dateStr ? ' • ' + item.dateStr : '') + '</small>' +
        '<button type="button" onclick="event.stopPropagation(); toggleFavFromSettings(\'' + currentFavTab + '\', ' + item.id + ')" style="background:none; border:none; font-size:16px; cursor:pointer;" title="Retirer des favoris">❤️</button>' +
      '</div>' +
      (item.title ? '<b style="font-size:14px; color:' + (item.titleCol || txtCol) + '; display:block; margin-bottom:4px;">' + item.title + '</b>' : '') +
      '<div style="font-size:12px; line-height:1.4; overflow:hidden; display:-webkit-box; -webkit-line-clamp:3; -webkit-box-orient:vertical;">' + (item.text || '') + '</div>' +
    '</div>';
  }).join('');
}
/* ---------- COURBE STATISTIQUE HYDRATATION (OBJECTIF 2L) ---------- */

function openSettingsWaterView() {
  var b = document.getElementById('settings-drawer-body');
  var f = document.getElementById('settings-fav-view');
  var w = document.getElementById('settings-water-view');
  if (b) b.style.display = 'none';
  if (f) f.style.display = 'none';
  if (w) w.style.display = 'block';
  renderWaterCurveChart();
}

function closeSettingsWaterView() {
  var w = document.getElementById('settings-water-view');
  var b = document.getElementById('settings-drawer-body');
  if (w) w.style.display = 'none';
  if (b) b.style.display = 'block';
  openProfileSettings();
}

function renderWaterCurveChart() {
  var box = document.getElementById('water-curve-box');
  if (!box) return;

  var wHist = JSON.parse(localStorage.getItem('app_water_history')) || {};
  var todayData = getWaterDataToday();
  wHist[todayData.date] = todayData.ml;

  var dNow = new Date();
  var todayIdx = (dNow.getDay() + 6) % 7;
  var startD = new Date(dNow);
  startD.setDate(dNow.getDate() - todayIdx);

  var labels = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
  var litersArr = [];
  var sumLiters = 0;
  var daysReached = 0;

  for (var i = 0; i < 7; i++) {
    var d = new Date(startD);
    d.setDate(startD.getDate() + i);
    var ds = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
    var l = (wHist[ds] || 0) / 1000;
    litersArr.push(l);
    if (i <= todayIdx) sumLiters += l;
    if (l >= 2.0) daysReached++;
  }

  var avgL = (sumLiters / (todayIdx + 1)).toFixed(2);
  var avgEl = document.getElementById('water-stat-avg');
  var daysEl = document.getElementById('water-stat-days');
  if (avgEl) avgEl.innerText = avgL + ' L';
  if (daysEl) daysEl.innerText = daysReached + ' / 7 j';

  var W = 310, H = 175, padL = 28, padR = 14, padT = 20, padB = 28;
  var maxL = Math.max(3.0, Math.max.apply(null, litersArr) + 0.3);
  var chartW = W - padL - padR;
  var chartH = H - padT - padB;

  function getY(val) {
    return padT + chartH - ((val / maxL) * chartH);
  }

  var y2L = getY(2.0);
  var y1L = getY(1.0);
  var y0L = getY(0);

  var pts = litersArr.map(function(val, idx) {
    var x = padL + (idx * (chartW / 6));
    var y = getY(val);
    return { x: x, y: y, val: val, lbl: labels[idx] };
  });

  var polylinePts = pts.map(function(p) { return p.x + ',' + p.y; }).join(' ');
  var areaPts = padL + ',' + y0L + ' ' + polylinePts + ' ' + (padL + chartW) + ',' + y0L;

  var svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" style="overflow:visible; display:block;">' +
    '<defs><linearGradient id="waterAreaGrad" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="#0984e3" stop-opacity="0.35"/>' +
      '<stop offset="100%" stop-color="#0984e3" stop-opacity="0.02"/>' +
    '</linearGradient></defs>' +
    '<line x1="' + padL + '" y1="' + y0L + '" x2="' + (W - padR) + '" y2="' + y0L + '" stroke="#dfe6e9" stroke-width="1"/>' +
    '<line x1="' + padL + '" y1="' + y1L + '" x2="' + (W - padR) + '" y2="' + y1L + '" stroke="#dfe6e9" stroke-width="1" stroke-dasharray="3,3"/>' +
    '<text x="0" y="' + (y0L + 3) + '" font-size="9" fill="#636e72">0L</text>' +
    '<text x="0" y="' + (y1L + 3) + '" font-size="9" fill="#636e72">1L</text>' +
    '<line x1="' + padL + '" y1="' + y2L + '" x2="' + (W - padR) + '" y2="' + y2L + '" stroke="#00b894" stroke-width="2" stroke-dasharray="5,4"/>' +
    '<text x="0" y="' + (y2L + 3) + '" font-size="9.5" font-weight="bold" fill="#00b894">2L</text>' +
    '<polygon points="' + areaPts + '" fill="url(#waterAreaGrad)"/>' +
    '<polyline fill="none" stroke="#0984e3" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" points="' + polylinePts + '"/>';

  pts.forEach(function(p) {
    var aboveGoal = (p.val >= 2.0);
    var dotCol = aboveGoal ? '#00b894' : '#0984e3';
    svg += '<circle cx="' + p.x + '" cy="' + p.y + '" r="4.5" fill="' + dotCol + '" stroke="#ffffff" stroke-width="2"/>';
    if (p.val > 0) {
      svg += '<text x="' + p.x + '" y="' + (p.y - 8) + '" font-size="8.5" font-weight="bold" fill="' + dotCol + '" text-anchor="middle">' + p.val.toFixed(1) + 'L</text>';
    }
    svg += '<text x="' + p.x + '" y="' + (H - 6) + '" font-size="10" font-weight="bold" fill="#636e72" text-anchor="middle">' + p.lbl + '</text>';
  });

  svg += '</svg>';
  box.innerHTML = svg;
}
/* ---------- GOOGLE TRANSLATE AUTOMATIQUE (TOUTES LANGUES 100%) ---------- */
(function() {
  var lang = localStorage.getItem('app_lang') || 'fr';
  document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';
  if (lang === 'fr') return;

  var gtDiv = document.createElement('div');
  gtDiv.id = 'google_translate_element';
  gtDiv.style.display = 'none';
  document.body.appendChild(gtDiv);

  window.googleTranslateElementInit = function() {
    new google.translate.TranslateElement({
      pageLanguage: 'fr',
      includedLanguages: 'ar,en,es,de,fr',
      autoDisplay: false
    }, 'google_translate_element');
  };

  var st = document.createElement('style');
  st.innerHTML = '.goog-te-banner-frame, .skiptranslate, #goog-gt-tt, .VIpgJd-ZVi9od-ORHb-OEVmcd { display: none !important; } body { top: 0 !important; }';
  document.head.appendChild(st);

  var sc = document.createElement('script');
    sc.src = 'https://google.com';
  document.body.appendChild(sc);
})();
/* ---------- PROGRAMME & AVANCEMENT PAR SECTION ---------- */
var progCustomLessons = JSON.parse(localStorage.getItem('app_prog_custom')) || [];
var progProgressMap = JSON.parse(localStorage.getItem('app_prog_status')) || {};
var activeProgMat = 'Tous';
var PROG_OFFICIAL_ECO = [
  /* --- GESTION (5 Chapitres) --- */
  { cat: 'Gestion', title: 'Ch.1 : Gestion de l’approvisionnement' },
  { cat: 'Gestion', title: 'Ch.2 : Gestion de la production' },
  { cat: 'Gestion', title: 'Ch.3 : Gestion commerciale' },
  { cat: 'Gestion', title: 'Ch.4 : Gestion de Ressources Humaines' },
  { cat: 'Gestion', title: 'Ch.5 : Gestion financière' },

  /* --- ÉCONOMIE (8 Chapitres & Sections) --- */
  { cat: 'Économie', title: 'Ch.1 : Le comportement du consommateur (Préférences & Contrainte)' },
  { cat: 'Économie', title: 'Ch.2 : Le choix du consommateur (Économique & Citoyen)' },
  { cat: 'Économie', title: 'Ch.3 : Le comportement du producteur (Fonction & Contrainte)' },
  { cat: 'Économie', title: 'Ch.4 : Le choix du producteur (Équilibre & Choix citoyen)' },
  { cat: 'Économie', title: 'Ch.5 : La croissance économique (Définition & Sources)' },
  { cat: 'Économie', title: 'Ch.6 : Le développement durable (Humain & Durable)' },
  { cat: 'Économie', title: 'Ch.7 : L’inflation (Définition, Effets & Rôle de l’État)' },
  { cat: 'Économie', title: 'Ch.8 : Le chômage (Définition, Conséquences & Rôle de l’État)' },

  /* --- MATHÉMATIQUES (11 Chapitres) --- */
  { cat: 'Math', title: 'Ch.1 : Matrices et systèmes' },
  { cat: 'Math', title: 'Ch.2 : Limites et continuité' },
  { cat: 'Math', title: 'Ch.3 : Dérivation - Primitives' },
  { cat: 'Math', title: 'Ch.4 : Étude de fonction' },
  { cat: 'Math', title: 'Ch.5 : Statistiques' },
  { cat: 'Math', title: 'Ch.6 : Probabilités' },
  { cat: 'Math', title: 'Ch.7 : Intégrale d’une fonction continue' },
  { cat: 'Math', title: 'Ch.8 : Exponentielle' },
  { cat: 'Math', title: 'Ch.9 : Fonction logarithme népérien' },
  { cat: 'Math', title: 'Ch.10 : Graphe' },
  { cat: 'Math', title: 'Ch.11 : Suites réelles' }
];

function openBiblioProg() {
  backToBiblioHome();
  document.getElementById('biblio-home').style.display = 'none';
  document.getElementById('biblio-prog-view').style.display = 'block';
  if (selectedBacSec && SECTION_FORMULES[selectedBacSec]) {
    selectProgSection(selectedBacSec);
  } else {
    showProgSectionPicker();
  }
}

function showProgSectionPicker() {
  document.getElementById('prog-section-picker').style.display = 'block';
  document.getElementById('prog-main-content').style.display = 'none';
  var grid = document.getElementById('prog-sections-grid');
  grid.innerHTML = Object.keys(window.BAC_SECTIONS).map(function(key) {
    return '<div onclick="selectProgSection(\'' + key + '\')" style="background:linear-gradient(135deg, #00b894, #0984e3); color:white; padding:14px 8px; border-radius:14px; text-align:center; font-weight:bold; font-size:12.5px; cursor:pointer;">' +
      window.BAC_SECTIONS[key].name +
    '</div>';
  }).join('');
}

function selectProgSection(secKey) {
  selectedBacSec = secKey;
  localStorage.setItem('app_bac_section', secKey);
  activeProgMat = 'Tous';
  document.getElementById('prog-section-picker').style.display = 'none';
  document.getElementById('prog-main-content').style.display = 'block';
  document.getElementById('prog-sec-title').innerText = 'Bac ' + window.BAC_SECTIONS[secKey].name;
  renderProgLessons();
}

function toggleAddLessonForm() {
  var b = document.getElementById('add-lesson-box');
  b.style.display = (b.style.display === 'none') ? 'block' : 'none';
}

function saveNewProgLesson() {
  var mat = document.getElementById('prog-inp-mat').value.trim() || 'Autre';
  var title = document.getElementById('prog-inp-title').value.trim();
  if (!title) return alert('اكتب عنوان الدرس!');
  progCustomLessons.unshift({ id: 'cp_' + Date.now(), sec: selectedBacSec, cat: mat, title: title, custom: true });
  localStorage.setItem('app_prog_custom', JSON.stringify(progCustomLessons));
  document.getElementById('prog-inp-mat').value = '';
  document.getElementById('prog-inp-title').value = '';
  document.getElementById('add-lesson-box').style.display = 'none';
  renderProgLessons();
}

function deleteCustomProgLesson(id) {
  if (!confirm('تحب تفسخ الدرس هذا؟')) return;
  progCustomLessons = progCustomLessons.filter(function(x) { return x.id !== id; });
  localStorage.setItem('app_prog_custom', JSON.stringify(progCustomLessons));
  renderProgLessons();
}

function toggleProgStep(lessonKey, step) {
  if (!progProgressMap[lessonKey]) progProgressMap[lessonKey] = { c: false, r: false, e: false };
  var wasDone = progProgressMap[lessonKey][step];
  progProgressMap[lessonKey][step] = !wasDone;
  localStorage.setItem('app_prog_status', JSON.stringify(progProgressMap));

  xp += !wasDone ? 5 : -5;
  if (xp < 0) xp = 0;
  saveData();
  renderProfile();
  if (!wasDone) recordDailyActivityForStreak();
  renderProgLessons();
}

function renderProgLessons() {
   var rawSource = (selectedBacSec === 'eco') ? PROG_OFFICIAL_ECO : (SECTION_FORMULES[selectedBacSec] || []);
  var baseList = rawSource.map(function(item, idx) {
    return { id: selectedBacSec + '_' + idx, cat: item.cat, title: item.title, custom: false };
  });
  var customList = progCustomLessons.filter(function(x) { return x.sec === selectedBacSec; });
  var allLessons = customList.concat(baseList);

  var totalSteps = allLessons.length * 3;
  var doneSteps = 0;
  allLessons.forEach(function(l) {
    var st = progProgressMap[l.id] || {};
    if (st.c) doneSteps++;
    if (st.r) doneSteps++;
    if (st.e) doneSteps++;
  });
  var globalPct = totalSteps > 0 ? Math.round((doneSteps / totalSteps) * 100) : 0;
  document.getElementById('prog-global-pct').innerText = globalPct + '%';
  document.getElementById('prog-global-bar').style.width = globalPct + '%';

  var cats = ['Tous'];
  allLessons.forEach(function(l) { if (cats.indexOf(l.cat) === -1) cats.push(l.cat); });
  document.getElementById('prog-filters').innerHTML = cats.map(function(c) {
    return '<button type="button" class="chip ' + (c === activeProgMat ? 'active' : '') + '" style="white-space:nowrap;" onclick="activeProgMat=\'' + c.replace(/'/g, "\\'") + '\';renderProgLessons()">' + c + '</button>';
  }).join('');

  var filtered = (activeProgMat === 'Tous') ? allLessons : allLessons.filter(function(l) { return l.cat === activeProgMat; });
  var cardBg = darkMode ? '#2d3436' : '#f8f9fa';
  var cardBorder = darkMode ? '#3d4548' : '#eee';
  var titleCol = darkMode ? '#ffffff' : '#2d3436';
  var btnOffBg = darkMode ? '#1e272e' : '#ffffff';
  var btnOffCol = darkMode ? '#dfe6e9' : '#636e72';

  document.getElementById('prog-lessons-list').innerHTML = filtered.map(function(l) {
    var st = progProgressMap[l.id] || { c: false, r: false, e: false };
    var count = (st.c ? 1 : 0) + (st.r ? 1 : 0) + (st.e ? 1 : 0);
    var borderCol = (count === 3) ? '#00b894' : (count > 0 ? '#0984e3' : '#636e72');

    var btnStyle = function(active) {
      return 'flex:1; padding:7px 4px; border-radius:10px; border:1px solid ' + (active ? '#00b894' : '#555') + '; background:' + (active ? '#00b894' : btnOffBg) + '; color:' + (active ? '#ffffff' : btnOffCol) + '; font-size:11px; font-weight:bold; cursor:pointer;';
    };

    return '<div style="background:' + cardBg + '; padding:13px 14px; border-radius:16px; border:1px solid ' + cardBorder + '; border-left:5px solid ' + borderCol + ';">' +
      '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">' +
        '<div><span style="background:#6c5ce7; color:#ffffff; font-size:10px; font-weight:bold; padding:2px 7px; border-radius:6px; margin-right:6px;">' + l.cat + '</span>' +
        '<b style="font-size:13.5px; color:' + titleCol + ' !important;">' + l.title + '</b></div>' +
        (l.custom ? '<button type="button" onclick="deleteCustomProgLesson(\'' + l.id + '\')" style="background:none; border:none; cursor:pointer;">🗑️</button>' : '<small style="font-weight:bold; color:' + borderCol + ';">' + count + '/3</small>') +
      '</div>' +
      '<div style="display:flex; gap:6px;">' +
        '<button type="button" onclick="toggleProgStep(\'' + l.id + '\', \'c\')" style="' + btnStyle(st.c) + '">' + (st.c ? '📖 Compris ✓' : '📖 Compris') + '</button>' +
        '<button type="button" onclick="toggleProgStep(\'' + l.id + '\', \'r\')" style="' + btnStyle(st.r) + '">' + (st.r ? '✍️ Résumé ✓' : '✍️ Résumé') + '</button>' +
        '<button type="button" onclick="toggleProgStep(\'' + l.id + '\', \'e\')" style="' + btnStyle(st.e) + '">' + (st.e ? '✅ Exos ✓' : '✅ Exos') + '</button>' +
      '</div></div>';
  }).join('');
}
function startDevoirSimulation() {
  var mat = document.getElementById('devoir-mat-inp').value.trim() || 'Examen Blanc';
  var dur = parseInt(document.getElementById('devoir-dur-sel').value);
  isDevoirMode = true;
  devoirWarned15 = false;
  concMins = dur;
  pauseMins = 0;
  repCount = 1;

  document.getElementById('active-topic-title').innerText = '📝 ' + mat;
  var pauseBtn = document.getElementById('btn-pause-clock');
  if (pauseBtn) pauseBtn.style.display = 'none';

  var scr = document.getElementById('focus-active-screen');
  var oldSvg = scr.querySelector('svg');
  if (oldSvg) oldSvg.remove();
  scr.insertAdjacentHTML('afterbegin', FONDS[selectedFond].svg);

  var oldDoua = document.getElementById('focus-doua-banner');
  if (oldDoua) oldDoua.remove();

  var douaDevoirHtml =
    '<div id="focus-doua-banner" style="background:rgba(255,255,255,0.16); backdrop-filter:blur(10px); border:1px solid rgba(255,255,255,0.35); color:white; padding:12px 14px; border-radius:18px; margin:0 16px 14px 16px; text-align:right; direction:rtl; max-width:360px; box-shadow:0 6px 20px rgba(0,0,0,0.2);">' +
      '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">' +
        '<b style="font-size:12px; color:#ffeaa7;">🤲 دعاء دخول الامتحان</b>' +
        '<button type="button" onclick="this.parentNode.parentNode.style.display=\'none\'" style="background:rgba(255,255,255,0.25); border:none; color:white; padding:2px 9px; border-radius:10px; font-size:11px; font-weight:bold; cursor:pointer;">آمين ✓</button>' +
      '</div>' +
      '<div style="font-size:12.5px; line-height:1.6;">ربّ أدخلني مدخل صدق وأخرجني مخرج صدق واجعل لي من لدنك سلطاناً نصيراً، ربّ اشرح لي صدري ويسّر لي أمري واحلل عقدة من لساني يفقهوا قولي.</div>' +
    '</div>';

  scr.insertAdjacentHTML('beforeend', douaDevoirHtml);

  Array.from(scr.children).forEach(function(el) {
    if (el.tagName !== 'svg') { el.style.position = 'relative'; el.style.zIndex = '2'; }
  });

  currentCycle = 1; isBreakPhase = false; isPaused = false;
  startPhase();
  scr.style.display = 'flex';
}
/* ---------- TABLEAU EMPLOI DU TEMPS HEURE PAR HEURE + FUSION ---------- */
var DEFAULT_EMP_ROWS = [
  '08h - 09h', '09h - 10h', '10h - 11h', '11h - 12h',
  '12h - 13h', '13h - 14h', '14h - 15h', '15h - 16h',
  '16h - 17h', '17h - 18h', '18h - 19h', '19h - 20h',
  '20h - 21h', '21h - 22h'
];

var empTableData = JSON.parse(localStorage.getItem('app_emp_table_v3')) || {
  rows: DEFAULT_EMP_ROWS.slice(),
  cells: {}
};
var activeEmpR = 0, activeEmpD = 0, activeEmpCol = '#6c5ce7';

function openEmploiModal() {
  var mod = document.getElementById('emploi-modal');
  var ed = document.getElementById('emp-cell-editor');
  if (mod) {
    mod.style.background = darkMode ? '#1e272e' : '#ffffff';
    mod.style.color = darkMode ? '#ffffff' : '#2d3436';
    mod.style.display = 'flex';
  }
  if (ed) {
    ed.style.background = darkMode ? '#2d3436' : '#f8f9fa';
    ed.style.display = 'none';
  }
  renderEmploiTable();
}

function closeEmploiModal() {
  document.getElementById('emploi-modal').style.display = 'none';
}

function addEmploiRow() {
  var h = prompt('اكتب التوقيت متاع الساعة الجديدة (مثلاً: 22h - 23h) :', '22h - 23h');
  if (!h || !h.trim()) return;
  empTableData.rows.push(h.trim());
  localStorage.setItem('app_emp_table_v3', JSON.stringify(empTableData));
  renderEmploiTable();
}

function editEmploiRowTime(rIdx) {
  var cur = empTableData.rows[rIdx];
  var n = prompt('بدّل التوقيت :', cur);
  if (n && n.trim()) {
    empTableData.rows[rIdx] = n.trim();
    localStorage.setItem('app_emp_table_v3', JSON.stringify(empTableData));
    renderEmploiTable();
  }
}

function clearEmploiTable() {
  if (!confirm('تحب تفرّغ الجدول الكل؟')) return;
  empTableData.cells = {};
  localStorage.setItem('app_emp_table_v3', JSON.stringify(empTableData));
  renderEmploiTable();
}

function openEmpCellEditor(rIdx, dIdx) {
  var daysFull = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];
  activeEmpR = rIdx;
  activeEmpD = dIdx;
  var existing = empTableData.cells[rIdx + '_' + dIdx] || { txt: '', col: '#6c5ce7', span: 1 };
  activeEmpCol = existing.col || '#6c5ce7';

  document.getElementById('emp-cell-lbl').innerText = '📅 ' + daysFull[dIdx] + ' • Début : ' + empTableData.rows[rIdx];
  document.getElementById('emp-cell-inp').value = existing.txt || '';
  document.getElementById('emp-cell-span').value = existing.span || 1;
  document.getElementById('emp-cell-editor').style.display = 'block';
  document.getElementById('emp-cell-inp').focus();
}

function pickEmpCellCol(c) {
  activeEmpCol = c;
}

function saveEmpCell() {
  var txt = document.getElementById('emp-cell-inp').value.trim();
  var maxSpan = empTableData.rows.length - activeEmpR;
  var span = Math.min(parseInt(document.getElementById('emp-cell-span').value) || 1, maxSpan);

  // تنظيف أي حصص متداخلة في الساعات المدمجة
  for (var k = 0; k < span; k++) {
    delete empTableData.cells[(activeEmpR + k) + '_' + activeEmpD];
  }

  if (txt) {
    empTableData.cells[activeEmpR + '_' + activeEmpD] = { txt: txt, col: activeEmpCol, span: span };
  }

  localStorage.setItem('app_emp_table_v3', JSON.stringify(empTableData));
  document.getElementById('emp-cell-editor').style.display = 'none';
  renderEmploiTable();
}

function deleteEmpCell() {
  delete empTableData.cells[activeEmpR + '_' + activeEmpD];
  localStorage.setItem('app_emp_table_v3', JSON.stringify(empTableData));
  document.getElementById('emp-cell-editor').style.display = 'none';
  renderEmploiTable();
}

function renderEmploiTable() {
  var tbl = document.getElementById('emploi-grid-table');
  if (!tbl) return;

  var days = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
  var borderCol = darkMode ? '#3d4548' : '#dfe6e9';
  var headerBg = darkMode ? '#2d3436' : '#f1f2f6';
  var cellBg = darkMode ? '#1e272e' : '#ffffff';

  // تتبع الخانات المدمجة باش ما تتعاودش
  var skipMap = {};

  var html = '<thead><tr>' +
    '<th style="padding:9px 5px; border:1px solid ' + borderCol + '; background:' + headerBg + '; position:sticky; left:0; z-index:2; min-width:74px;">⏰ Heure</th>';
  days.forEach(function(d) {
    html += '<th style="padding:9px 5px; border:1px solid ' + borderCol + '; background:' + headerBg + '; min-width:74px;">' + d + '</th>';
  });
  html += '</tr></thead><tbody>';

  empTableData.rows.forEach(function(rowTime, rIdx) {
    html += '<tr>' +
      '<td onclick="editEmploiRowTime(' + rIdx + ')" style="padding:8px 4px; border:1px solid ' + borderCol + '; background:' + headerBg + '; font-weight:bold; font-size:10.5px; position:sticky; left:0; z-index:1; cursor:pointer;">' + rowTime + '</td>';

    for (var dIdx = 0; dIdx < 7; dIdx++) {
      if (skipMap[rIdx + '_' + dIdx]) continue;

      var cell = empTableData.cells[rIdx + '_' + dIdx];
      if (cell && cell.txt) {
        var sp = cell.span || 1;
        for (var s = 1; s < sp; s++) {
          skipMap[(rIdx + s) + '_' + dIdx] = true;
        }
        var timeBadge = (sp > 1) ? '<br><small style="font-size:9px; opacity:0.9;">(' + sp + 'h)</small>' : '';
        html += '<td rowspan="' + sp + '" onclick="openEmpCellEditor(' + rIdx + ',' + dIdx + ')" style="padding:6px 4px; border:1px solid ' + borderCol + '; background:' + cell.col + '; color:#ffffff; font-weight:bold; font-size:11px; cursor:pointer; vertical-align:middle;">' + cell.txt + timeBadge + '</td>';
      } else {
        html += '<td onclick="openEmpCellEditor(' + rIdx + ',' + dIdx + ')" style="padding:8px 4px; border:1px solid ' + borderCol + '; background:' + cellBg + '; color:#b2bec3; cursor:pointer;">+</td>';
      }
    }
    html += '</tr>';
  });

  html += '</tbody>';
  tbl.innerHTML = html;
}
/* ---------- STATISTIQUES GLOBALES DANS PARAMÈTRES ---------- */
function openSettingsGlobalStats() {
  var b = document.getElementById('settings-drawer-body');
  var f = document.getElementById('settings-fav-view');
  var w = document.getElementById('settings-water-view');
  var g = document.getElementById('settings-global-stats-view');
  if (b) b.style.display = 'none';
  if (f) f.style.display = 'none';
  if (w) w.style.display = 'none';
  if (g) g.style.display = 'block';
  renderGlobalStatsView();
}

function closeSettingsGlobalStats() {
  var g = document.getElementById('settings-global-stats-view');
  var b = document.getElementById('settings-drawer-body');
  if (g) g.style.display = 'none';
  if (b) b.style.display = 'block';
  openProfileSettings();
}

function renderGlobalStatsView() {
  var grid = document.getElementById('global-stats-grid');
  if (!grid) return;

  var totalHrs = Math.floor(totalFocusMins / 60);
  var remMins = totalFocusMins % 60;
  var doneTasksTotal = Object.keys(dailyTasksLog).reduce(function(sum, k) { return sum + (dailyTasksLog[k] || 0); }, 0);
  var streakInfo = getStreakData();
  var infoLvl = getLevelInfo();

  var cardBg = darkMode ? '#2d3436' : '#f8f9fa';
  var cardBorder = darkMode ? '#3d4548' : '#eee';
  var txtCol = darkMode ? '#ffffff' : '#2d3436';

  var items = [
    { icon: '⏱️', label: 'Temps Focus Total', val: totalHrs + 'h ' + pad(remMins) + 'm', col: '#0984e3' },
    { icon: '⭐', label: 'Niveau & XP', val: 'Niv ' + infoLvl.lvl + ' (' + xp + ' XP)', col: '#6c5ce7' },
    { icon: '🔥', label: 'Record Streak', val: streakInfo.best + ' jours', col: '#e17055' },
    { icon: '✅', label: 'Tâches Accomplies', val: doneTasksTotal, col: '#00b894' },
    { icon: '📝', label: 'Notes Créées', val: biblioNotes.length, col: '#f39c12' },
    { icon: '📔', label: 'Pages Journal', val: biblioJournals.length, col: '#e84393' },
    { icon: '🃏', label: 'Flashcards', val: biblioFlashcards.length, col: '#00cec9' },
    { icon: '😊', label: 'Jours Humeur Notée', val: Object.keys(moods).length, col: '#fdcb6e' }
  ];

  grid.innerHTML = items.map(function(it) {
    return '<div style="background:' + cardBg + '; border:1px solid ' + cardBorder + '; border-top:4px solid ' + it.col + '; padding:14px 10px; border-radius:16px; text-align:center;">' +
      '<div style="font-size:22px; margin-bottom:4px;">' + it.icon + '</div>' +
      '<b style="font-size:16px; color:' + txtCol + '; display:block;">' + it.val + '</b>' +
      '<small style="font-size:11px; color:#636e72;">' + it.label + '</small>' +
    '</div>';
  }).join('');
}
/* ---------- SYSTÈME DE NOTIFICATIONS TÉLÉPHONE (PWA) ---------- */
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(function() {});
}

function requestAppNotifications() {
  if (!('Notification' in window)) {
    return alert('⚠️ هذا المتصفح ما يدعمش الإشعارات، صبّ التطبيق على الشاشة الرئيسية (Ajouter à l’écran d’accueil) أولاً.');
  }
  Notification.requestPermission().then(function(perm) {
    if (perm === 'granted') {
      sendPhoneNotification('🎉 StudyMate', 'الإشعارات تفعّلت بنجاح! باش نذكّروك بمهامك ومراجعتك.');
      openProfileSettings();
    } else {
      alert('🔒 رفضت الإشعارات! فعّلها من إعدادات المتصفح أو التليفون.');
    }
  });
}

function sendPhoneNotification(title, bodyText) {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
    navigator.serviceWorker.ready.then(function(reg) {
      reg.showNotification(title, {
        body: bodyText,
        icon: 'icon.svg',
        vibrate: [200, 100, 200]
      });
    });
  } else {
    new Notification(title, { body: bodyText, icon: 'icon.svg' });
  }
}

var notifiedTasksMap = {};
setInterval(function() {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  var dNow = new Date();
  var todayIdx = (dNow.getDay() + 6) % 7;
  var todayKey = dNow.toDateString() + '_' + todayIdx;
  var curMins = dNow.getHours() * 60 + dNow.getMinutes();

  tasks.forEach(function(t) {
    var isDone = (t.rep && t.rep !== 'Désactivé') ? (t.lastDoneDate === todayKey) : t.done;
    if (isDone || !t.time || t.time === ANY) return;

    var match = t.time.match(/(\d{2}):(\d{2})/);
    if (!match) return;
    var taskMins = parseInt(match[1]) * 60 + parseInt(match[2]);

    var offset = 0;
    if (t.rem === 'Rappel avant 10 min') offset = 10;
    else if (t.rem === 'Rappel avant 15 min') offset = 15;
    else if (t.rem === 'Rappel avant 30 min') offset = 30;

    var triggerMins = taskMins - offset;
    var notifKey = todayKey + '_' + t.id + '_' + triggerMins;

    if (curMins === triggerMins && !notifiedTasksMap[notifKey]) {
      notifiedTasksMap[notifKey] = true;
      var msg = (offset > 0) ? ('تذكير : تبدأ بعد ' + offset + ' دقيقة (' + t.time + ')') : ('حان وقت المهمة الآن (' + t.time + ')');
      sendPhoneNotification('⏰ ' + t.title, msg);
    }
  });
}, 30000);
