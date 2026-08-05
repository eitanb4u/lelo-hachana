// Unprompted Hebrew - Educational & Scientific Topic Repository (300+ Real Learning Topics)

export const CATEGORIES = [
  { id: 'general', label: 'כללי ומדע', icon: '✨' },
  { id: 'math', label: 'מתמטיקה ולוגיקה', icon: '🧮' },
  { id: 'cs', label: 'מדעי המחשב', icon: '💻' },
  { id: 'physics', label: 'פיזיקה ואסטרונומיה', icon: '⚛️' },
  { id: 'chemistry', label: 'כימיה ומדע החומרים', icon: '🧪' },
  { id: 'biology', label: 'ביולוגיה ומדעי החיים', icon: '🧬' },
  { id: 'economics', label: 'כלכלה ופיננסים', icon: '💰' },
  { id: 'psychology', label: 'פסיכולוגיה ומדעי המוח', icon: '🧠' },
  { id: 'philosophy', label: 'פילוסופיה ואתיקה', icon: '🏛️' },
  { id: 'history', label: 'היסטוריה וציוויליזציות', icon: '📜' },
  { id: 'earth', label: 'מדעי כדור הארץ', icon: '🌍' }
];

export const TOPICS = [
  // ==========================================
  // 🧮 מתמטיקה ולוגיקה (Mathematics & Logic)
  // ==========================================
  { id: 'm1', title: 'הפרדוקס של ראסל', category: 'math', mode: 'deep_research' },
  { id: 'm2', title: 'תורת הקבוצות (Set Theory)', category: 'math', mode: 'off_the_cuff' },
  { id: 'm3', title: 'משפטי אי-השלמות של גדל', category: 'math', mode: 'deep_research' },
  { id: 'm4', title: 'תורת המשחקים ושיווי משקל נאש', category: 'math', mode: 'deep_research' },
  { id: 'm5', title: 'חוק המספרים הגדולים', category: 'math', mode: 'off_the_cuff' },
  { id: 'm6', title: 'משפט פיתגורס והשלכותיו', category: 'math', mode: 'off_the_cuff' },
  { id: 'm7', title: 'חשבון אינפיניטסימלי (נגזרות ואינטגרלים)', category: 'math', mode: 'deep_research' },
  { id: 'm8', title: 'תורת הגרפים (Graph Theory)', category: 'math', mode: 'deep_research' },
  { id: 'm9', title: 'השערת רימן ומספרים ראשוניים', category: 'math', mode: 'deep_research' },
  { id: 'm10', title: 'פרדוקסים של זינון (אכילס והצב)', category: 'math', mode: 'off_the_cuff' },
  { id: 'm11', title: 'אלגברה לינארית ומטריצות', category: 'math', mode: 'deep_research' },
  { id: 'm12', title: 'תורת ההסתברות ומכפלת מאורעות', category: 'math', mode: 'off_the_cuff' },
  { id: 'm13', title: 'משפט בייס (Bayes Theorem)', category: 'math', mode: 'deep_research' },
  { id: 'm14', title: 'הערך הפרופורציונלי וחתך הזהב', category: 'math', mode: 'off_the_cuff' },
  { id: 'm15', title: 'סדרת פיבונאצ\'י בטבע ובאמנות', category: 'math', mode: 'off_the_cuff' },
  { id: 'm16', title: 'גיאומטריה לא-אוקלידית', category: 'math', mode: 'deep_research' },
  { id: 'm17', title: 'המשפט האחרון של פרמה', category: 'math', mode: 'deep_research' },
  { id: 'm18', title: 'פרדוקס יום ההולדת', category: 'math', mode: 'off_the_cuff' },
  { id: 'm19', title: 'פרדוקס מונטי הול (בעיית 3 הדלתות)', category: 'math', mode: 'off_the_cuff' },
  { id: 'm20', title: 'תורת הכאוס ואפקט הפרפר', category: 'math', mode: 'deep_research' },
  { id: 'm21', title: 'פרקטלים ומימדים שברים', category: 'math', mode: 'deep_research' },
  { id: 'm22', title: 'התפלגות נורמלית (עקומת פעמון)', category: 'math', mode: 'off_the_cuff' },
  { id: 'm23', title: 'לוגיקה פורמלית וטבלאות אמת', category: 'math', mode: 'off_the_cuff' },
  { id: 'm24', title: 'משפט ארדש-רמזי', category: 'math', mode: 'deep_research' },
  { id: 'm25', title: 'פרדוקס בנך-טרסקי', category: 'math', mode: 'deep_research' },
  { id: 'm26', title: 'בעיית הסוכן הנוסע (TSP)', category: 'math', mode: 'deep_research' },
  { id: 'm27', title: 'מספרים מרוכבים והמישור המרוכב', category: 'math', mode: 'deep_research' },
  { id: 'm28', title: 'משפט השרידים הסיני', category: 'math', mode: 'deep_research' },
  { id: 'm29', title: 'תורת הקודים ותיקון שגיאות', category: 'math', mode: 'deep_research' },
  { id: 'm30', title: 'השערת קולץ (בעיית 3n+1)', category: 'math', mode: 'off_the_cuff' },
  { id: 'm31', title: 'תורת החבורות (Group Theory)', category: 'math', mode: 'deep_research' },
  { id: 'm32', title: 'טופולוגיה וטבעת מביוס', category: 'math', mode: 'off_the_cuff' },
  { id: 'm33', title: 'אלגוריתם יוקלידס למחלק משותף מירבי', category: 'math', mode: 'off_the_cuff' },
  { id: 'm34', title: 'משפט הערך הממוצע של לגראנז\'', category: 'math', mode: 'deep_research' },
  { id: 'm35', title: 'משפט קיילי-המילטון', category: 'math', mode: 'deep_research' },
  { id: 'm36', title: 'פרדוקס ניוקום', category: 'math', mode: 'off_the_cuff' },
  { id: 'm37', title: 'פרדוקס בירטראנד בהסתברות', category: 'math', mode: 'deep_research' },

  // ==========================================
  // 💻 מדעי המחשב וטכנולוגיה (Computer Science)
  // ==========================================
  { id: 'cs1', title: 'שערים לוגיים (AND, OR, NOT, NAND, NOR)', category: 'cs', mode: 'off_the_cuff' },
  { id: 'cs2', title: 'מכונת טורינג ובעיית העצירה', category: 'cs', mode: 'deep_research' },
  { id: 'cs3', title: 'אלגוריתמי מיון (QuickSort, MergeSort)', category: 'cs', mode: 'deep_research' },
  { id: 'cs4', title: 'סיבוכיות חישובית (בעיית P מול NP)', category: 'cs', mode: 'deep_research' },
  { id: 'cs5', title: 'מבני נתונים: עצים, גרפים ומפות גיבוב', category: 'cs', mode: 'deep_research' },
  { id: 'cs6', title: 'רשתות תקשורת ומודל OSI / TCP-IP', category: 'cs', mode: 'deep_research' },
  { id: 'cs7', title: 'קריפטוגרפיה ומפתח ציבורי (RSA)', category: 'cs', mode: 'deep_research' },
  { id: 'cs8', title: 'רשתות נוירונים מלאכותיות (Deep Learning)', category: 'cs', mode: 'deep_research' },
  { id: 'cs9', title: 'מערכות הפעלה וניהול זיכרון וירטואלי', category: 'cs', mode: 'deep_research' },
  { id: 'cs10', title: 'קומפילטורים ומפרשים (Compilers & Interpreters)', category: 'cs', mode: 'deep_research' },
  { id: 'cs11', title: 'ארכיטקטורת מעבדים (RISC vs CISC)', category: 'cs', mode: 'deep_research' },
  { id: 'cs12', title: 'טכנולוגיית בלוקצ\'יין וחוזה חכם', category: 'cs', mode: 'off_the_cuff' },
  { id: 'cs13', title: 'מחשוב קוונטי ואלגוריתם שור', category: 'cs', mode: 'deep_research' },
  { id: 'cs14', title: 'מערכות מבוזרות וקונסנזוס (Raft, Paxos)', category: 'cs', mode: 'deep_research' },
  { id: 'cs15', title: 'אלגוריתם דייקסטרה למציאת מסלול קצר', category: 'cs', mode: 'off_the_cuff' },
  { id: 'cs16', title: 'איסוף זבל בזיכרון (Garbage Collection)', category: 'cs', mode: 'deep_research' },
  { id: 'cs17', title: 'עיבוד שפה טבעית (NLP) ומודלי שפה (LLM)', category: 'cs', mode: 'deep_research' },
  { id: 'cs18', title: 'רשתות אסימטריות ומתקפות מניעת שירות (DDoS)', category: 'cs', mode: 'off_the_cuff' },
  { id: 'cs19', title: 'תכנות דינמי (Dynamic Programming)', category: 'cs', mode: 'deep_research' },
  { id: 'cs20', title: 'בסיסי נתונים יחסים (SQL) מול NoSQL', category: 'cs', mode: 'off_the_cuff' },
  { id: 'cs21', title: 'עצי B ו-B+ בבסיסי נתונים', category: 'cs', mode: 'deep_research' },
  { id: 'cs22', title: 'רשתות נוירונים קונבולוציוניות (CNN)', category: 'cs', mode: 'deep_research' },
  { id: 'cs23', title: 'אלגוריתם A* לחיפוש מסלולים', category: 'cs', mode: 'off_the_cuff' },
  { id: 'cs24', title: 'ארכיטקטורת פון נוימן (Von Neumann Architecture)', category: 'cs', mode: 'deep_research' },
  { id: 'cs25', title: 'מודל השחקן (Actor Model) בתכנות מקבילי', category: 'cs', mode: 'deep_research' },
  { id: 'cs26', title: 'קוד האפמן (Huffman Coding) לדחיסת נתונים', category: 'cs', mode: 'off_the_cuff' },
  { id: 'cs27', title: 'אלגוריתם פורד-פאלקרסון לזרימה מרבית', category: 'cs', mode: 'deep_research' },
  { id: 'cs28', title: 'דגלונים ומנעולים (Mutex & Semaphore)', category: 'cs', mode: 'off_the_cuff' },
  { id: 'cs29', title: 'שפות פורמליות ואוטומטים סופיים (DFA / NFA)', category: 'cs', mode: 'deep_research' },
  { id: 'cs30', title: 'אלגוריתם PageRank של גוגל', category: 'cs', mode: 'deep_research' },

  // ==========================================
  // ⚛️ פיזיקה ואסטרונומיה (Physics & Astronomy)
  // ==========================================
  { id: 'ph1', title: 'תורת היחסות הפרטית של איינשטיין', category: 'physics', mode: 'deep_research' },
  { id: 'ph2', title: 'תורת היחסות הכללית ועקמומיות המרחב-זמן', category: 'physics', mode: 'deep_research' },
  { id: 'ph3', title: 'מכניקת הקוונטים ועקרון האי-ודאות של הייזנברג', category: 'physics', mode: 'deep_research' },
  { id: 'ph4', title: 'שזירה קוונטית (Quantum Entanglement)', category: 'physics', mode: 'deep_research' },
  { id: 'ph5', title: 'שלושת חוקי התנועה של ניוטון', category: 'physics', mode: 'off_the_cuff' },
  { id: 'ph6', title: 'חוקי התרמודינמיקה ואנטרופיה', category: 'physics', mode: 'deep_research' },
  { id: 'ph7', title: 'חורים שחורים וקרינת הוקינג', category: 'physics', mode: 'deep_research' },
  { id: 'ph8', title: 'אפקט דופלר והסחה לאדום', category: 'physics', mode: 'off_the_cuff' },
  { id: 'ph9', title: 'חלקיק היגס ומודל החלקיקים היסודיים', category: 'physics', mode: 'deep_research' },
  { id: 'ph10', title: 'קרינת הרקע הקוסמית והמפץ הגדול', category: 'physics', mode: 'deep_research' },
  { id: 'ph11', title: 'חומר אפל ואנרגיה אפלה', category: 'physics', mode: 'deep_research' },
  { id: 'ph12', title: 'תורת המיתרים וממדים נוספים', category: 'physics', mode: 'deep_research' },
  { id: 'ph13', title: 'אפקט פוטואלקטרי ואור כחלקיקים', category: 'physics', mode: 'deep_research' },
  { id: 'ph14', title: 'הניסוי של יאנג (ניסוי הסדק הכפול)', category: 'physics', mode: 'off_the_cuff' },
  { id: 'ph15', title: 'החתול של שרדינגר והרכבה קוונטית', category: 'physics', mode: 'off_the_cuff' },
  { id: 'ph16', title: 'פרדוקס פרמי ("איפה כולם?")', category: 'physics', mode: 'off_the_cuff' },
  { id: 'ph17', title: 'סופר-מוליכות ואפקט מייסנר', category: 'physics', mode: 'deep_research' },
  { id: 'ph18', title: 'מעברי פאזה ומצב צבירה רביעי (פלזמה)', category: 'physics', mode: 'off_the_cuff' },
  { id: 'ph19', title: 'קרינת גוף שחור וחוק פלאנק', category: 'physics', mode: 'deep_research' },
  { id: 'ph20', title: 'חור תולעת (גשר איינשטיין-רוזן)', category: 'physics', mode: 'off_the_cuff' },
  { id: 'ph21', title: 'גלי כבידה וגילויים ע"י LIGO', category: 'physics', mode: 'deep_research' },
  { id: 'ph22', title: 'גבול צ\'נדראסקאר וננסים לבנים', category: 'physics', mode: 'deep_research' },
  { id: 'ph23', title: 'מנוע קרנו ונצילות תרמית', category: 'physics', mode: 'deep_research' },
  { id: 'ph24', title: 'אפקט הול (Hall Effect)', category: 'physics', mode: 'deep_research' },

  // ==========================================
  // 🧪 כימיה ומדע החומרים (Chemistry)
  // ==========================================
  { id: 'ch1', title: 'הטבלה המחזורית וקשרים כימיים (קוולנטי, יוני)', category: 'chemistry', mode: 'off_the_cuff' },
  { id: 'ch2', title: 'חוק הס ואנתלפיה של תגובה', category: 'chemistry', mode: 'deep_research' },
  { id: 'ch3', title: 'אנרגיית שפעול וזרזים (קתליזה)', category: 'chemistry', mode: 'off_the_cuff' },
  { id: 'ch4', title: 'חומצות, בסיסים וסולם pH', category: 'chemistry', mode: 'off_the_cuff' },
  { id: 'ch5', title: 'תגובות חמצון-חיזור (חיזור וחמצון)', category: 'chemistry', mode: 'deep_research' },
  { id: 'ch6', title: 'פולימרים ופלסטיקה סינתטית', category: 'chemistry', mode: 'off_the_cuff' },
  { id: 'ch7', title: 'ספקטרוסקופיה של תהודה מגנטית גרעינית (NMR)', category: 'chemistry', mode: 'deep_research' },
  { id: 'ch8', title: 'גבישים ומבנים קריסטלוגרפיים', category: 'chemistry', mode: 'deep_research' },
  { id: 'ch9', title: 'אזוטרופים וזיקוק תעשייתי', category: 'chemistry', mode: 'deep_research' },
  { id: 'ch10', title: 'ננו-טכנולוגיה וצינוריות פחמן (Carbon Nanotubes)', category: 'chemistry', mode: 'deep_research' },

  // ==========================================
  // 🧬 ביולוגיה ומדעי החיים (Biology & Life Sciences)
  // ==========================================
  { id: 'b1', title: 'מבנה ה-DNA ושכפול גנטי', category: 'biology', mode: 'deep_research' },
  { id: 'b2', title: 'ברירה טבעית ואבולוציה של דרווין', category: 'biology', mode: 'deep_research' },
  { id: 'b3', title: 'תהליך הפוטוסינתזה בצמחים', category: 'biology', mode: 'off_the_cuff' },
  { id: 'b4', title: 'מערכת החיסון: נוגדנים, תאי T וחיסונים', category: 'biology', mode: 'deep_research' },
  { id: 'b5', title: 'טכנולוגיית עריכה גנטית CRISPR-Cas9', category: 'biology', mode: 'deep_research' },
  { id: 'b6', title: 'מערכת העצבים וסינפסות במוח', category: 'biology', mode: 'deep_research' },
  { id: 'b7', title: 'מחזור התא: מיטוזה ומיוזה', category: 'biology', mode: 'off_the_cuff' },
  { id: 'b8', title: 'אפיגנטיקה ותורשה סביבתית', category: 'biology', mode: 'deep_research' },
  { id: 'b9', title: 'הומאוסטזיס וויסות מערכות הגוף', category: 'biology', mode: 'off_the_cuff' },
  { id: 'b10', title: 'אנזימים וזרוז תהליכים ביולוגיים', category: 'biology', mode: 'off_the_cuff' },
  { id: 'b11', title: 'המיקרוביום והחיידקים במערכת העיכול', category: 'biology', mode: 'deep_research' },
  { id: 'b12', title: 'תאי גזע והתמיינות תאית', category: 'biology', mode: 'deep_research' },
  { id: 'b13', title: 'שרשרת המזון ומאזן אקולוגי', category: 'biology', mode: 'off_the_cuff' },
  { id: 'b14', title: 'הורמונים ומערכת האנדוקרינית', category: 'biology', mode: 'off_the_cuff' },
  { id: 'b15', title: 'נשימה תאית ויצירת ATP (מעגל קרבס)', category: 'biology', mode: 'deep_research' },

  // ==========================================
  // 💰 כלכלה ופיננסים (Economics & Finance)
  // ==========================================
  { id: 'ec1', title: 'חוק ההיצע והביקוש', category: 'economics', mode: 'off_the_cuff' },
  { id: 'ec2', title: 'אינפלציה ומדיניות מוניטרית של בנקים מרכזיים', category: 'economics', mode: 'deep_research' },
  { id: 'ec3', title: 'עקרון היתרון היחסי בסחר בינלאומי', category: 'economics', mode: 'deep_research' },
  { id: 'ec4', title: 'תוצר מקומי גולמי (תל"ג) וצמיחה כלכלית', category: 'economics', mode: 'off_the_cuff' },
  { id: 'ec5', title: 'כשל שוק והחצרות חיצוניות (Externalities)', category: 'economics', mode: 'deep_research' },
  { id: 'ec6', title: 'תיאוריית התיק המודרנית ופיזור סיכונים', category: 'economics', mode: 'deep_research' },
  { id: 'ec7', title: 'אפקט הריבית דריבית', category: 'economics', mode: 'off_the_cuff' },
  { id: 'ec8', title: 'בנקאות ברזרבה חלקית ויצירת כסף', category: 'economics', mode: 'deep_research' },
  { id: 'ec9', title: 'בועות פיננסיות (בועת הצבעונים, 2008)', category: 'economics', mode: 'deep_research' },
  { id: 'ec10', title: 'כלכלה התנהגותית והטטיות קבלת החלטות', category: 'economics', mode: 'off_the_cuff' },
  { id: 'ec11', title: 'עקרון השוליים (Marginalism)', category: 'economics', mode: 'deep_research' },
  { id: 'ec12', title: 'יתרון לגודל (Economies of Scale)', category: 'economics', mode: 'off_the_cuff' },
  { id: 'ec13', title: 'תיאוריית המשחקים ושיווי משקל סטאקלברג', category: 'economics', mode: 'deep_research' },
  { id: 'ec14', title: 'תיאוריית הברבור השחור של נסים טאלב', category: 'economics', mode: 'off_the_cuff' },
  { id: 'ec15', title: 'אג"ח ותשואות לפדיון', category: 'economics', mode: 'deep_research' },

  // ==========================================
  // 🧠 פסיכולוגיה ומדעי המוח (Psychology & Brain)
  // ==========================================
  { id: 'ps1', title: 'הטיית האישור (Confirmation Bias)', category: 'psychology', mode: 'off_the_cuff' },
  { id: 'ps2', title: 'אפקט דאנינג-קרוגר', category: 'psychology', mode: 'off_the_cuff' },
  { id: 'ps3', title: 'התניה קלאסית (הכלבים של פבלוב)', category: 'psychology', mode: 'off_the_cuff' },
  { id: 'ps4', title: 'התניה אופרנטית של סקינר והתנהגות', category: 'psychology', mode: 'deep_research' },
  { id: 'ps5', title: 'דיסוננס קוגניטיבי והרגעת מתחים פנימיים', category: 'psychology', mode: 'off_the_cuff' },
  { id: 'ps6', title: 'פלאסטיות מוחית (Neuroplasticity)', category: 'psychology', mode: 'deep_research' },
  { id: 'ps7', title: 'זיכרון עבודה מול זיכרון לטווח ארוך', category: 'psychology', mode: 'off_the_cuff' },
  { id: 'ps8', title: 'תיאוריית ההטרמה (Priming Effect)', category: 'psychology', mode: 'off_the_cuff' },
  { id: 'ps9', title: 'ניסוי הציות של מילגרם', category: 'psychology', mode: 'deep_research' },
  { id: 'ps10', title: 'היררכיית הצרכים של מאסלו', category: 'psychology', mode: 'off_the_cuff' },
  { id: 'ps11', title: 'אפקט סטרופ (Stroop Effect)', category: 'psychology', mode: 'off_the_cuff' },
  { id: 'ps12', title: 'תיאוריית המוח המשולש', category: 'psychology', mode: 'deep_research' },
  { id: 'ps13', title: 'פלסטיות סינפטית ותהליך LTP', category: 'psychology', mode: 'deep_research' },
  { id: 'ps14', title: 'אפקט הילה (Halo Effect)', category: 'psychology', mode: 'off_the_cuff' },
  { id: 'ps15', title: 'תיאוריית ההגדרה העצמית (Self-Determination Theory)', category: 'psychology', mode: 'deep_research' },

  // ==========================================
  // 🏛️ פילוסופיה ואתיקה (Philosophy & Ethics)
  // ==========================================
  { id: 'pl1', title: 'משל המערה של אפלטון', category: 'philosophy', mode: 'off_the_cuff' },
  { id: 'pl2', title: 'הקוגיטו של דקארט ("אני חושב, משמע אני קיים")', category: 'philosophy', mode: 'off_the_cuff' },
  { id: 'pl3', title: 'תועלתנות (Utilitarianism) של ג’רמי בנתהאם', category: 'philosophy', mode: 'deep_research' },
  { id: 'pl4', title: 'הציווי הקטגורי של עמנואל קאנט', category: 'philosophy', mode: 'deep_research' },
  { id: 'pl5', title: 'ניהיליזם מול אקזיסטנציאליזם (סארטר וקאמי)', category: 'philosophy', mode: 'deep_research' },
  { id: 'pl6', title: 'הדילמה של הקרון (Trolley Problem)', category: 'philosophy', mode: 'off_the_cuff' },
  { id: 'pl7', title: 'בעיית הגוף והנפש (Dualism vs Materialism)', category: 'philosophy', mode: 'deep_research' },
  { id: 'pl8', title: 'מסך הבורות של ג\'ון רולס', category: 'philosophy', mode: 'deep_research' },
  { id: 'pl9', title: 'פילוסופיה סטואית (מרקוס אורליוס, אפקטטוס)', category: 'philosophy', mode: 'off_the_cuff' },
  { id: 'pl10', title: 'פרדוקס הספינה של תסאוס', category: 'philosophy', mode: 'off_the_cuff' },
  { id: 'pl11', title: 'תורת ההכרה (אפיסטמולוגיה)', category: 'philosophy', mode: 'deep_research' },
  { id: 'pl12', title: 'תער הנלון (Hanlon\'s Razor)', category: 'philosophy', mode: 'off_the_cuff' },
  { id: 'pl13', title: 'בעיית האינדוקציה של דיוויד יום', category: 'philosophy', mode: 'deep_research' },
  { id: 'pl14', title: 'סוליפסיזם וספקנות מוחלטת', category: 'philosophy', mode: 'off_the_cuff' },
  { id: 'pl15', title: 'תפיסת המדינה של הובס (לביאתן)', category: 'philosophy', mode: 'deep_research' },
  { id: 'pl16', title: 'הדיאלקטיקה ההגליאנית (תזה, אנטי-תזה, סינתזה)', category: 'philosophy', mode: 'deep_research' },
  { id: 'pl17', title: 'בעיית הגטייה (Gettier Problem)', category: 'philosophy', mode: 'deep_research' },

  // ==========================================
  // 📜 היסטוריה וציוויליזציות (History)
  // ==========================================
  { id: 'h1', title: 'המהפכה החקלאית ומעבר מציד ליושב קבע', category: 'history', mode: 'deep_research' },
  { id: 'h2', title: 'המהפכה התעשייתית והשפעתה על החברה', category: 'history', mode: 'deep_research' },
  { id: 'h3', title: 'המהפכה הצרפתית: חירות, שוויון ואחווה', category: 'history', mode: 'deep_research' },
  { id: 'h4', title: 'המלחמה הקרה ומרוץ החלל בין המעצמות', category: 'history', mode: 'deep_research' },
  { id: 'h5', title: 'המהפכה המדעית של המאה ה-17', category: 'history', mode: 'deep_research' },
  { id: 'h6', title: 'נפילת האימפריה הרומית והסיבות לה', category: 'history', mode: 'deep_research' },
  { id: 'h7', title: 'תקופת הרנסאנס והולדת ההומניזם', category: 'history', mode: 'off_the_cuff' },
  { id: 'h8', title: 'תוכנית מרשל ושיקום אירופה לאחר מלחמת העולם', category: 'history', mode: 'deep_research' },
  { id: 'h9', title: 'דרך המשי והמסחר הבינלאומי הקדום', category: 'history', mode: 'off_the_cuff' },
  { id: 'h10', title: 'הסכם ורסאי ותוצאותיו ההרסניות', category: 'history', mode: 'deep_research' },
  { id: 'h11', title: 'המצאת הדפוס על ידי גוטנברג', category: 'history', mode: 'off_the_cuff' },
  { id: 'h12', title: 'מסעי הצלב והמפגש בין מזרח למערב', category: 'history', mode: 'deep_research' },

  // ==========================================
  // 🌍 מדעי כדור הארץ (Earth Sciences)
  // ==========================================
  { id: 'e1', title: 'טקטוניקת הלוחות ונדודי היבשות', category: 'earth', mode: 'deep_research' },
  { id: 'e2', title: 'אפקט החממה ושינויי אקלים עולמיים', category: 'earth', mode: 'deep_research' },
  { id: 'e3', title: 'מחזור המים בטבע והתאיידות', category: 'earth', mode: 'off_the_cuff' },
  { id: 'e4', title: 'זרמי אוקיינוס (כמו זרם המפרץ) והשפעתם', category: 'earth', mode: 'deep_research' },
  { id: 'e5', title: 'השדה המגנטי של כדור הארץ וחגורות ואן אלן', category: 'earth', mode: 'deep_research' },
  { id: 'e6', title: 'אטמוספירת כדור הארץ ושכבת האוזון', category: 'earth', mode: 'off_the_cuff' },
  { id: 'e7', title: 'הרי געש, מגמה וטבעת האש', category: 'earth', mode: 'off_the_cuff' },
  { id: 'e8', title: 'סחף אדמה ומדבור', category: 'earth', mode: 'deep_research' },
  { id: 'e9', title: 'עידני קרח ומחזורי מילנקוביץ\'', category: 'earth', mode: 'deep_research' },
  { id: 'e10', title: 'אבן גיר ומערות נטיפים (קרסט)', category: 'earth', mode: 'off_the_cuff' }
];
