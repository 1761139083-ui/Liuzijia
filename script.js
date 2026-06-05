(function () {
  'use strict';

  const i18n = {
    zh: {
      'hero.available': '开放机会',
      'hero.greeting': '您好，我是',
      'hero.desc': '广播电视学专业 · 擅长内容创作与视觉传播 · 具备媒体行业实习与学生会管理经验',
      'hero.tag1': '内容创作',
      'hero.tag2': '视觉设计',
      'hero.tag3': '团队协作',
      'hero.tag4': '数据分析',
      'hero.contact': '联系我',
      'hero.experience': '查看经历',
      'map.location': '江苏 · 淮安',
      'map.huaian': '淮安市 · 江苏省 · 中国',
      'stat.gpa': 'GPA / 4.0',
      'stat.rank': '专业排名前',
      'stat.events': '组织活动',
      'stat.intern': '实习经历',
      'section.about': '基本信息',
      'section.about.sub': 'Personal Information',
      'section.education': '教育背景',
      'section.education.sub': 'Education Background',
      'section.experience': '实践与校园经历',
      'section.experience.sub': 'Experience & Leadership',
      'section.skills': '技能与特长',
      'section.skills.sub': 'Skills & Competencies',
      'info.name': '姓名',
      'info.phone': '电话',
      'info.email': '邮箱',
      'info.birth': '出生年月',
      'info.school': '毕业院校',
      'info.major': '专业',
      'info.graduate': '毕业时间',
      'info.political': '政治面貌',
      'edu.hy.degree': '广播电视学 · 本科',
      'edu.hy.l1': '主修课程：新闻采访与写作、广播电视编导、摄影艺术、数字媒体技术、视觉传达设计、PS 等',
      'edu.hy.l2': 'GPA：3.654/4.0，专业排名前 20%',
      'edu.hy.l3': '获奖情况：校内奖学金、三好学生等荣誉',
      'edu.jh.degree': '高中 · 普通高中',
      'edu.jh.l1': '校内主持多项活动，表现优异，综合素质良好',
      'tab.all': '全部',
      'tab.intern': '实习实践',
      'tab.campus': '校园经历',
      'exp.tv.title': '电视台实习生',
      'exp.tv.l1': '参与新闻采访与编辑工作，协助完成多条新闻报道',
      'exp.tv.l2': '熟悉视觉传达与媒体操作技能，熟悉新闻制作流程',
      'exp.vol.title': '暑期社会实践',
      'exp.vol.company': '社区志愿者',
      'exp.vol.l1': '参与社区服务与公益活动，积极响应社区需求',
      'exp.vol.l2': '协助组织文化活动，提升沟通与协调能力',
      'exp.union.title': '社区管理员 · 部长',
      'exp.union.company': '淮阴师范学院学生会',
      'exp.union.l1': '组织社区活动 10+ 场，服务师生 100 余人',
      'exp.union.l2': '协调部门工作，提升团队执行力',
      'exp.union.l3': '获得师生评价认可',
      'exp.class.title': '班级生活委员',
      'exp.class.company': '2024级广播电视学4班',
      'exp.class.l1': '负责班级日常事务，服务同学 12 名，及时传达通知信息',
      'exp.class.l2': '协助班主任开展班级工作，组织活动 40+ 次',
      'skill.writing': '新闻采访与写作',
      'skill.report': '深度报道写作',
      'skill.edit': '视频剪辑',
      'skill.data': '社会调查与统计分析',
      'skill.eval.title': '自我评价',
      'skill.eval.text': '本人性格开朗，责任心强，具备良好的沟通协调能力与团队合作精神。热爱新闻事业，擅长新闻采访与写作，具有一定的视觉传达与媒体制作能力，期待在媒体与传播领域持续成长与发展。',
      'contact.title': '期待与您交流',
      'contact.desc': '如果您认为我的背景与贵司岗位匹配，欢迎随时联系。我将尽快回复您的消息。',
      'footer.text': '© 2026 张结 · 感谢您的阅读',
      typing: ['广播电视学本科生', '内容创作者', '视觉传播爱好者', '团队协作者']
    },
    en: {
      'hero.available': 'Open to Opportunities',
      'hero.greeting': "Hello, I'm",
      'hero.desc': 'Broadcast Journalism · Content Creation & Visual Communication · Media Internship & Student Leadership',
      'hero.tag1': 'Content Creation',
      'hero.tag2': 'Visual Design',
      'hero.tag3': 'Teamwork',
      'hero.tag4': 'Data Analysis',
      'hero.contact': 'Contact Me',
      'hero.experience': 'View Experience',
      'map.location': 'Jiangsu · Huai\'an',
      'map.huaian': "Huai'an City · Jiangsu · China",
      'stat.gpa': 'GPA / 4.0',
      'stat.rank': 'Major Ranking Top',
      'stat.events': 'Events Organized',
      'stat.intern': 'Internships',
      'section.about': 'Personal Info',
      'section.about.sub': '基本信息',
      'section.education': 'Education',
      'section.education.sub': '教育背景',
      'section.experience': 'Experience',
      'section.experience.sub': '实践与校园经历',
      'section.skills': 'Skills',
      'section.skills.sub': '技能与特长',
      'info.name': 'Name',
      'info.phone': 'Phone',
      'info.email': 'Email',
      'info.birth': 'Birth Date',
      'info.school': 'University',
      'info.major': 'Major',
      'info.graduate': 'Graduation',
      'info.political': 'Political Status',
      'edu.hy.degree': 'Broadcast Journalism · Bachelor',
      'edu.hy.l1': 'Courses: News Writing, Broadcasting, Photography, Digital Media, Visual Design, Photoshop, etc.',
      'edu.hy.l2': 'GPA: 3.654/4.0, Top 20% in major',
      'edu.hy.l3': 'Awards: University Scholarship, Merit Student',
      'edu.jh.degree': 'High School',
      'edu.jh.l1': 'Hosted multiple school events with excellent performance',
      'tab.all': 'All',
      'tab.intern': 'Internship',
      'tab.campus': 'Campus',
      'exp.tv.title': 'TV Station Intern',
      'exp.tv.l1': 'Participated in news interviews and editing, assisted in multiple news reports',
      'exp.tv.l2': 'Proficient in visual communication and media production workflows',
      'exp.vol.title': 'Summer Social Practice',
      'exp.vol.company': 'Community Volunteer',
      'exp.vol.l1': 'Engaged in community service and public welfare activities',
      'exp.vol.l2': 'Organized cultural events, enhanced communication and coordination skills',
      'exp.union.title': 'Community Admin · Director',
      'exp.union.company': 'Huaiyin Normal University Student Union',
      'exp.union.l1': 'Organized 10+ community events, serving 100+ faculty and students',
      'exp.union.l2': 'Coordinated department work, improved team execution',
      'exp.union.l3': 'Recognized by faculty and students',
      'exp.class.title': 'Class Life Committee Member',
      'exp.class.company': 'Class of 2024, Broadcast Journalism',
      'exp.class.l1': 'Managed daily class affairs for 12 classmates, timely notification delivery',
      'exp.class.l2': 'Assisted homeroom teacher, organized 40+ class activities',
      'skill.writing': 'News Interview & Writing',
      'skill.report': 'In-depth Reporting',
      'skill.edit': 'Video Editing',
      'skill.data': 'Social Survey & Statistics',
      'skill.eval.title': 'Self Evaluation',
      'skill.eval.text': 'Outgoing and responsible with strong communication and teamwork skills. Passionate about journalism, skilled in news writing and visual media production. Eager to grow in media and communication fields.',
      'contact.title': 'Let\'s Connect',
      'contact.desc': 'If my background aligns with your position, feel free to reach out. I will respond promptly.',
      'footer.text': '© 2026 Zhang Jie · Thank you for reading',
      typing: ['Broadcast Journalism Student', 'Content Creator', 'Visual Communicator', 'Team Player']
    }
  };

  let currentLang = 'zh';
  let typingIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingTimer = null;

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  function applyLang(lang) {
    currentLang = lang;
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    $$('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (i18n[lang][key]) el.textContent = i18n[lang][key];
    });
    $('.lang-label').textContent = lang === 'zh' ? 'EN' : '中';
    localStorage.setItem('resume-lang', lang);
    restartTyping();
    drawRadar();
  }

  function restartTyping() {
    clearTimeout(typingTimer);
    typingIndex = 0;
    charIndex = 0;
    isDeleting = false;
    typeEffect();
  }

  function typeEffect() {
    const el = $('#typingText');
    if (!el) return;
    const words = i18n[currentLang].typing;
    const word = words[typingIndex];

    if (isDeleting) {
      el.textContent = word.substring(0, charIndex - 1);
      charIndex--;
    } else {
      el.textContent = word.substring(0, charIndex + 1);
      charIndex++;
    }

    let delay = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === word.length) {
      delay = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      typingIndex = (typingIndex + 1) % words.length;
      delay = 400;
    }

    typingTimer = setTimeout(typeEffect, delay);
  }

  function initScrollProgress() {
    const bar = $('#scrollProgress');
    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      bar.style.width = pct + '%';
    }, { passive: true });
  }

  function initNavbar() {
    const navbar = $('#navbar');
    const toggle = $('#navToggle');
    const links = $('#navLinks');

    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
      $('#backTop').classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });

    toggle.addEventListener('click', () => {
      links.classList.toggle('open');
      toggle.classList.toggle('active');
    });

    $$('.nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        links.classList.remove('open');
        toggle.classList.remove('active');
      });
    });
  }

  function initSmoothScroll() {
    $$('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const id = anchor.getAttribute('href');
        if (id === '#') return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        const offset = 72;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      });
    });
  }

  function initActiveNav() {
    const sections = $$('section[id]');
    const navLinks = $$('.nav-link');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === '#' + id);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );

    sections.forEach((s) => observer.observe(s));
  }

  function initReveal() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    $$('.reveal').forEach((el) => observer.observe(el));
  }

  function animateCounter(el) {
    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const duration = 1800;
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = eased * target;
      el.textContent = decimals > 0 ? value.toFixed(decimals) : Math.floor(value);
      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  function initCounters() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !entry.target.dataset.animated) {
            entry.target.dataset.animated = 'true';
            animateCounter(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    $$('.stat-number').forEach((el) => observer.observe(el));
  }

  function initSkillBars() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.skill-fill').forEach((fill) => {
              fill.style.width = fill.dataset.width + '%';
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    const wrap = $('.skill-bars');
    if (wrap) observer.observe(wrap);
  }

  function initTabs() {
    const tabs = $('#expTabs');
    const grid = $('#expGrid');
    if (!tabs || !grid) return;

    tabs.addEventListener('click', (e) => {
      const btn = e.target.closest('.tab-btn');
      if (!btn) return;

      $$('.tab-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.tab;
      $$('.exp-card').forEach((card) => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.style.display = show ? '' : 'none';
        if (show) {
          card.style.animation = 'none';
          card.offsetHeight;
          card.style.animation = 'fadeInUp 0.4s ease forwards';
        }
      });
    });
  }

  function drawRadar() {
    const canvas = $('#skillRadar');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const size = 280;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = size + 'px';
    canvas.style.height = size + 'px';
    ctx.scale(dpr, dpr);

    const cx = size / 2;
    const cy = size / 2;
    const radius = 100;
    const levels = 4;
    const labels = currentLang === 'zh'
      ? ['写作', '报道', '设计', '剪辑', '调研']
      : ['Writing', 'Report', 'Design', 'Edit', 'Survey'];
    const values = [0.85, 0.70, 0.75, 0.75, 0.75];
    const count = values.length;
    const angleStep = (Math.PI * 2) / count;

    const styles = getComputedStyle(document.documentElement);
    const primary = styles.getPropertyValue('--primary').trim() || '#0f2744';
    const accent = styles.getPropertyValue('--accent').trim() || '#c8a951';
    const gridColor = styles.getPropertyValue('--border').trim() || '#dde3ea';
    const textColor = styles.getPropertyValue('--text-muted').trim() || '#64748b';

    ctx.clearRect(0, 0, size, size);

    for (let l = 1; l <= levels; l++) {
      ctx.beginPath();
      const r = (radius / levels) * l;
      for (let i = 0; i <= count; i++) {
        const angle = i * angleStep - Math.PI / 2;
        const x = cx + r * Math.cos(angle);
        const y = cy + r * Math.sin(angle);
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.strokeStyle = gridColor;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    for (let i = 0; i < count; i++) {
      const angle = i * angleStep - Math.PI / 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + radius * Math.cos(angle), cy + radius * Math.sin(angle));
      ctx.strokeStyle = gridColor;
      ctx.stroke();

      const lx = cx + (radius + 22) * Math.cos(angle);
      const ly = cy + (radius + 22) * Math.sin(angle);
      ctx.fillStyle = textColor;
      ctx.font = '500 11px Inter, Noto Sans SC, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(labels[i], lx, ly);
    }

    ctx.beginPath();
    values.forEach((v, i) => {
      const angle = i * angleStep - Math.PI / 2;
      const x = cx + radius * v * Math.cos(angle);
      const y = cy + radius * v * Math.sin(angle);
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fillStyle = accent + '33';
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.stroke();

    values.forEach((v, i) => {
      const angle = i * angleStep - Math.PI / 2;
      const x = cx + radius * v * Math.cos(angle);
      const y = cy + radius * v * Math.sin(angle);
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.fill();
    });
  }

  function initTheme() {
    const saved = localStorage.getItem('resume-theme');
    if (saved === 'dark') document.documentElement.setAttribute('data-theme', 'dark');

    $('#themeToggle').addEventListener('click', () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (isDark) {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('resume-theme', 'light');
      } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('resume-theme', 'dark');
      }
      drawRadar();
    });
  }

  function initLang() {
    const saved = localStorage.getItem('resume-lang');
    if (saved === 'en') applyLang('en');

    $('#langToggle').addEventListener('click', () => {
      applyLang(currentLang === 'zh' ? 'en' : 'zh');
    });
  }

  function initPrint() {
    $('#printBtn').addEventListener('click', () => window.print());
  }

  function initBackTop() {
    $('#backTop').addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function init() {
    initScrollProgress();
    initNavbar();
    initSmoothScroll();
    initActiveNav();
    initReveal();
    initCounters();
    initSkillBars();
    initTabs();
    initTheme();
    initLang();
    initPrint();
    initBackTop();
    typeEffect();
    drawRadar();

    window.addEventListener('resize', drawRadar);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
