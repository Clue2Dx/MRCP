'use strict';
/* ================= setup ================= */
const DEMO=!!(window.DEMO_ONLY||new URLSearchParams(location.search).has('demo')),CF=window.CFG||{bucket:'question-images'};
const sb=DEMO?makeDemoClient():supabase.createClient(CF.url,CF.key,{auth:{persistSession:true,autoRefreshToken:true}});
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const LS={get:(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const uid=()=>crypto.randomUUID?crypto.randomUUID():'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,c=>{const r=Math.random()*16|0;return(c=='x'?r:r&3|8).toString(16)});
const DEV=LS.get('dev')||(()=>{const d=uid();LS.set('dev',d);return d})();
const sha=async t=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',typeof t==='string'?new TextEncoder().encode(t):t))].map(b=>b.toString(16).padStart(2,'0')).join('');
function dl(name,obj){const b=new Blob([typeof obj==='string'?obj:JSON.stringify(obj,null,1)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),8000)}
async function fetchAll(mk){let out=[],f=0;for(;;){const{data,error}=await mk().range(f,f+999);if(error)throw error;out.push(...data);if(data.length<1000)break;f+=1000}return out}
const top0=()=>{scrollTo(0,0);const m=document.querySelector('#app');if(m)m.scrollTop=0};
const day=()=>new Date().toISOString().slice(0,10);
/* ================= i18n ================= */
const T={en:{study:'Study',progress:'Progress',library:'Library',settings:'Settings',part:'Part',allSources:'All sources',source:'Source',branch:'Branch',chapter:'Chapter',branches:'Branches',chapters:'Chapters',allChapters:'All chapters (mixed)',unclassified:'No chapter',cont:'Continue where you left off',start:'Start',all:'All',unanswered:'Unanswered',incorrect:'Incorrect',marked:'Marked',correct:'Correct',qs:'questions',answered:'answered',accuracy:'accuracy',overall:'Overall progress',question:'Question',check:'Check answer',next:'Next',prev:'Previous',finish:'Finish',reattempt:'Reattempt',mark:'Mark for review',unmark:'Marked for review',pickFirst:'Choose an answer first',attempts:'Attempts',history:'Attempt history',noKey:'No answer key set',answerIs:'Correct answer',back:'Back',jump:'Jump to question',empty:'No questions here yet.',emptyHint:'Open Library to add questions.',done:'Done',left:'Left',recent:'Recent attempts',wrongList:'Incorrect questions',markedList:'Marked for review',none:'None',open:'Open',retry:'Retry',branchWord:'Branch',search:'Search by number, branch, chapter or source…',tabQ:'Questions',tabTrash:'Trash',tabTax:'Divisions',tabDl:'Downloads',tabLog:'Activity',add:'Add',importQ:'Import',edit:'Edit',del:'Delete',restore:'Restore',moveSel:'Move',selected:'selected',selectAll:'Select all',clear:'Clear',noMatch:'No matching questions',showMore:'Show more',any:'Any',state:'State',trashEmpty:'Trash is empty.',trashNote:'Deleted questions stay here and keep their answer history. Nothing is erased permanently.',cancel:'Cancel',confirm:'Confirm',save:'Save',close:'Close',delTitle:'Move to Trash?',delBody:'{n} question(s) will be moved to Trash. Answer history is never deleted ({h} with history).',moveTrash:'Move to Trash',pinNeeded:'Deletion PIN',enterPin:'Enter your PIN',newPin:'New PIN (4+ digits)',confirmPin:'Repeat PIN',createPinMsg:'Create a PIN to protect deletions. You can change it in Settings.',wrongPin:'Incorrect PIN',pinShort:'PIN must be at least 4 characters',pinMismatch:'PINs do not match',backupAuto:'A safety snapshot is saved in the app, and the items stay recoverable.',taxDelTitle:'Delete this item?',taxDelBody:'“{n}” is used by {c} question(s). They will be hidden from study, but their answers and history are kept. You can restore the item later.',taxRename:'Rename',ord:'Reorder',ordHint:'Drag ≡ to reorder',ordDone:'Done',ordPickBr:'Pick a branch first to reorder its chapters',xRev:'Review',xRevSub:'Due today',xRevNone:'All caught up',xExam:'Quick test',xExamSub:'Random questions, then see where you slipped',xWrongT:'Your mistakes',xDrillWrong:'Practice my mistakes',xWhereCh:'Chapters to focus on',xNoTimer:'No timer',yTest:'Test',yTrend:'Questions solved, last 14 days',yAcc:'Accuracy',yAns:'Answered',yWrong:'Mistakes',y7d:'7 days',y30d:'30 days',yAll:'All time',yOrderMine:'My order',yWeakFirst:'Weakest first',yNoAns:'Not answered yet',yTests:'Quick test history',yNotesTab:'My notes',yNoNotes:'No notes yet. Add one from any question.',yHasNote:'Has a note',yOpenBr:'Open branch',yDrillBr:'Practice branch mistakes',yMastered:'Mastered',yFirst:'First try',yLearning:'Learning',yNew:'New',yMastHint:'Mastered = answered right and still right after 3+ days',yDetails:'Details',yFilter:'Filters',yPick:'Select',yMore:'More',yOverallS:'Overall',yTodayT:'Today',yLater:'Add to review',yLaterOn:'In review list',yLaterAdd:'Added to review',yRevAll:'All days',yRevSub:'questions waiting for a correct answer',yStartAll:'Start all days',yByDay:'By day',yYesterday:'Yesterday',xPoolWrong:'Ever answered wrong',xPoolSolved:'Solved before',xEwOff:'Offline: used local history only',yLaterOff:'Removed from review',yLaterQs:'to review',yLaterSub:'Today\'s mistakes and flagged questions, shuffled',yTodaySolved:'solved today',yTodayNone:'No questions solved yet today',xExamQs:'Questions',xExamMin:'Minutes',xAllBr:'All branches',xPool:'Pick from',xPoolNew:'Unanswered first',xPoolAll:'Everything',xStart:'Start exam',xFinish:'Finish exam',xDone:'Exam finished',xScore:'Score',xByBr:'By branch',xRevAns:'Review answers',xTimeUp:"Time's up",xMin:'min',xGoal:'Daily goal',xGoalSet:'Questions per day',xToday:'today',xStreak:'day streak',xNote:'My note',xNoteEdit:'Edit',xNotePh:'Write a reminder for yourself…',xWeak:'My weak points',xWeakNone:'Answer at least 3 questions in a chapter to see it here',xDrill:'Practice',xSkin:'Style',xSkinClassic:'Classic',xMid:'Midnight is always dark',taxHidden:'Hidden',addQ:'Add question',fromText:'From text',fromImages:'From images',stem:'Question text',optionN:'Option',addOpt:'+ Option',answerKey:'Correct answer',explanation:'Explanation',qImage:'Question image',aImage:'Answer / explanation image',preview:'Preview',saved:'Saved',saveFail:'Could not save',impTitle:'Import questions',impFile:'Spreadsheet or JSON',impPack:'Image pack',impPick:'Choose a file (CSV, JSON or Excel)',impCols:'Columns: question, a, b, c, d, e, answer, explanation — optional: part, source, year, branch, chapter',defaults:'Used when a row has no value:',valid:'Valid',dup:'Duplicate',err:'Error',rows:'rows',willCreate:'will be created',confirmImp:'Import {n} questions',summary:'Import summary',added:'Added',skipped:'Skipped',errorsN:'With errors',dlErrors:'Download errors',fileInvalid:'Could not read this file',editQ:'Edit question',changeImg:'Replace image (optional)',classif:'Classification',nOpts:'Options',noLog:'No activity yet.',logLocal:'Activity is stored on this device only. Run the optional activity-log SQL to sync it.',lang:'Language',appearance:'Appearance',auto:'Auto',light:'Light',dark:'Dark',pageSize:'Page size',defaults2:'Study defaults',defPart:'Default part',defSrc:'Default source',pin:'Deletion PIN',pinSet:'PIN is set',pinUnset:'No PIN yet',setPin:'Set PIN',changePin:'Change PIN',removePin:'Remove PIN',offline:'Offline — download by branch',download:'Download',remove:'Remove',notDl:'Not downloaded',onDevice:'On device ✓',partial:'Partial',offNote:'Images are stored on this device only when you press Download. Remove deletes them from this device only.',backup:'Backup & recovery',expP:'Export my progress',impP:'Import progress (merge)',expB:'Export question bank (metadata)',syncNow:'Retry sync',account:'Account',signOut:'Sign out',refresh:'Refresh data',demoBanner:'Demo mode — sample data, nothing is saved',signIn:'Sign in',email:'Email',password:'Password',forgot:'Forgot password',tryDemo:'Try the demo',resetSent:'Reset link sent',offlineMode:'Offline — using saved data',pending:'pending',synced:'Synced',syncing:'Syncing',offlineS:'Offline',num:'#',files:'files',pairs:'questions',newQ:'New',dupQ:'Already in library',noAns:'No answer image',startImp:'Import now',picked:'Selected',movedOk:'Updated',trashed:'Moved to Trash',restored:'Restored',impBlocked:'Nothing valid to import',classWhere:'Classification for new questions',apply:'Apply',moveTitle:'Move selected questions',keep:'Keep as is',weakest:'Needs attention',streak:'Today',todayN:'answered today',snaps:'Safety snapshots',snapNote:'Saved automatically before bulk deletes and moves (last 5). Undo puts the questions back.',undo:'Undo',sources:'Sources',trashQ:'Questions',trashT:'Divisions',addTax:'Add division',whereAdd:'Where to add',namesHint:'one name per line',name:'Name',year:'Year (optional)',dlAll:'Download all',taxEmpty:'Nothing here yet.',taxSearch:'Search…',default:'Default',defBr:'Default branch',defNote:'Used in Study, Progress, Library and when adding questions.',exists:'Already exists',addedN:'Added {n}',taxTrashNote:'Deleted divisions keep their questions and history. Restore anytime.',purge:'Delete forever',purgeTitle:'Delete permanently?',purgeBody:'{n} question(s) will be erased for good, with their images and answer history ({h} with history). This cannot be undone.',purged:'Deleted permanently',snapEmpty:'No snapshots yet.',purgeAllT:'Delete all forever',purgeTBody:'{n} division(s) will be erased for good. This cannot be undone.',purgeTBody2:'{n} division(s) will be erased for good, together with the {q} question(s) attached to them (images and answer history included). This cannot be undone.',purgedTX:'Deleted {n}, kept {s}',whyQ:'{n} division(s) still have {q} question(s) attached. Delete those questions forever first (Trash > Questions), or restore them.',whyCh:'{n} branch(es) still have chapters.',whyRls:'{n} were refused by the database (no delete permission). Run the delete-policy SQL.',whyErr:'Database message: {m}'},
ar:{study:'الدراسة',progress:'التقدم',library:'المكتبة',settings:'الإعدادات',part:'الجزء',allSources:'كل المصادر',source:'المصدر',branch:'التخصص',chapter:'الموضوع',branches:'التخصصات',chapters:'المواضيع',allChapters:'كل المواضيع (مختلطة)',unclassified:'بدون موضوع',cont:'تابع من حيث توقفت',start:'ابدأ',all:'الكل',unanswered:'لم تُحل',incorrect:'الخاطئة',marked:'المعلّمة',correct:'صحيح',qs:'سؤال',answered:'تمت الإجابة',accuracy:'الدقة',overall:'التقدم العام',question:'السؤال',check:'تحقق من الإجابة',next:'التالي',prev:'السابق',finish:'إنهاء',reattempt:'أعد المحاولة',mark:'علّم للمراجعة',unmark:'معلّم للمراجعة',pickFirst:'اختر إجابة أولاً',attempts:'المحاولات',history:'سجل المحاولات',noKey:'لم تُحدد الإجابة الصحيحة',answerIs:'الإجابة الصحيحة',back:'رجوع',jump:'انتقل إلى سؤال',empty:'لا توجد أسئلة هنا بعد.',emptyHint:'افتح المكتبة لإضافة الأسئلة.',done:'المنجز',left:'المتبقي',recent:'آخر المحاولات',wrongList:'الأسئلة الخاطئة',markedList:'المعلّمة للمراجعة',none:'لا يوجد',open:'فتح',retry:'إعادة',branchWord:'التخصص',search:'ابحث برقم السؤال أو التخصص أو الموضوع أو المصدر…',tabQ:'الأسئلة',tabTrash:'المحذوفات',tabTax:'التقسيمات',tabDl:'التحميلات',tabLog:'السجل',add:'إضافة',importQ:'استيراد',edit:'تعديل',del:'حذف',restore:'استعادة',moveSel:'نقل',selected:'محدد',selectAll:'تحديد الكل',clear:'مسح',noMatch:'لا توجد أسئلة مطابقة',showMore:'عرض المزيد',any:'الكل',state:'الحالة',trashEmpty:'سلة المحذوفات فارغة.',trashNote:'تبقى الأسئلة المحذوفة هنا مع سجل إجاباتها، ولا يُمحى شيء نهائياً.',cancel:'إلغاء',confirm:'تأكيد',save:'حفظ',close:'إغلاق',delTitle:'نقل إلى المحذوفات؟',delBody:'سيتم نقل {n} سؤال إلى سلة المحذوفات. لا يُحذف سجل الإجابات أبداً (منها {h} لها سجل).',moveTrash:'نقل إلى المحذوفات',pinNeeded:'رمز الحذف',enterPin:'أدخل الرمز السري',newPin:'رمز جديد (٤ خانات فأكثر)',confirmPin:'أعد إدخال الرمز',createPinMsg:'أنشئ رمزاً سرياً لحماية عمليات الحذف، ويمكنك تغييره من الإعدادات.',wrongPin:'الرمز غير صحيح',pinShort:'يجب ألا يقل الرمز عن ٤ خانات',pinMismatch:'الرمزان غير متطابقين',backupAuto:'تُحفظ نسخة أمان داخل التطبيق، وتبقى العناصر قابلة للاسترجاع.',taxDelTitle:'حذف هذا العنصر؟',taxDelBody:'«{n}» مرتبط بـ {c} سؤال. ستختفي من الدراسة لكن إجاباتك وسجلك يبقيان محفوظين، ويمكن استعادة العنصر لاحقاً.',taxRename:'إعادة تسمية',ord:'ترتيب',ordHint:'اسحب ≡ لإعادة الترتيب',ordDone:'تم',ordPickBr:'اختر تخصصاً أولاً لترتيب مواضيعه',xRev:'المراجعة',xRevSub:'مستحقة اليوم',xRevNone:'ما عندك مراجعة اليوم',xExam:'اختبار سريع',xExamSub:'أسئلة عشوائية، وبعدها تشوف وين أخطأت',xWrongT:'أخطائي',xDrillWrong:'ذاكر أخطائي',xWhereCh:'مواضيع تحتاج تركيز',xNoTimer:'بدون وقت',yTest:'اختبار',yTrend:'الأسئلة المحلولة آخر 14 يوماً',yAcc:'الدقة',yAns:'أُجيب عليها',yWrong:'الأخطاء',y7d:'7 أيام',y30d:'30 يوماً',yAll:'الكل',yOrderMine:'ترتيبي',yWeakFirst:'الأضعف أولاً',yNoAns:'لم تُحل بعد',yTests:'سجل الاختبارات السريعة',yNotesTab:'ملاحظاتي',yNoNotes:'ما عندك ملاحظات. أضف ملاحظة من أي سؤال.',yHasNote:'فيه ملاحظة',yOpenBr:'افتح التخصص',yDrillBr:'ذاكر أخطاء التخصص',yMastered:'المتقن',yFirst:'أول محاولة',yLearning:'قيد التعلم',yNew:'جديد',yMastHint:'المتقن = أجبته صح وبقي صح بعد 3 أيام أو أكثر',yDetails:'التفاصيل',yFilter:'تصفية',yPick:'تحديد',yMore:'المزيد',yOverallS:'الإجمالي',yTodayT:'اليوم',yLater:'أضفه للمراجعة',yLaterOn:'ضمن المراجعة',yLaterAdd:'انضاف للمراجعة',yRevAll:'كل الأيام',yRevSub:'سؤال ينتظر إجابة صحيحة',yStartAll:'ابدأ كل الأيام',yByDay:'حسب اليوم',yYesterday:'أمس',xPoolWrong:'غلطت فيها قبل (حتى لو انحلت صح)',xPoolSolved:'المحلولة فقط',xEwOff:'بدون إنترنت: استخدمت السجل المحلي فقط',yLaterOff:'انحذف من المراجعة',yLaterQs:'سؤال للمراجعة',yLaterSub:'أخطاء اليوم والمعلّمة، بترتيب عشوائي',yTodaySolved:'محلولة اليوم',yTodayNone:'ما حليت أي سؤال اليوم',xExamQs:'عدد الأسئلة',xExamMin:'الدقائق',xAllBr:'كل التخصصات',xPool:'الاختيار من',xPoolNew:'غير المحلولة أولاً',xPoolAll:'كل الأسئلة',xStart:'ابدأ الاختبار',xFinish:'إنهاء الاختبار',xDone:'انتهى الاختبار',xScore:'النتيجة',xByBr:'حسب التخصص',xRevAns:'مراجعة الإجابات',xTimeUp:'انتهى الوقت',xMin:'دقيقة',xGoal:'الهدف اليومي',xGoalSet:'عدد الأسئلة يومياً',xToday:'اليوم',xStreak:'أيام متتالية',xNote:'ملاحظتي',xNoteEdit:'تعديل',xNotePh:'اكتب تذكيراً لنفسك…',xWeak:'نقاط ضعفي',xWeakNone:'جاوب على 3 أسئلة على الأقل من الموضوع ليظهر هنا',xDrill:'ذاكر',xSkin:'المظهر',xSkinClassic:'كلاسيك',xMid:'Midnight داكن دائماً',taxHidden:'مخفي',addQ:'إضافة سؤال',fromText:'من نص',fromImages:'من صور',stem:'نص السؤال',optionN:'الخيار',addOpt:'+ خيار',answerKey:'الإجابة الصحيحة',explanation:'التفسير',qImage:'صورة السؤال',aImage:'صورة الإجابة / التفسير',preview:'معاينة',saved:'تم الحفظ',saveFail:'تعذر الحفظ',impTitle:'استيراد الأسئلة',impFile:'جدول أو JSON',impPack:'حزمة صور',impPick:'اختر ملفاً (CSV أو JSON أو Excel)',impCols:'الأعمدة: question، a، b، c، d، e، answer، explanation — واختيارياً: part، source، year، branch، chapter',defaults:'تُستخدم عند غياب القيمة في الصف:',valid:'صالح',dup:'مكرر',err:'خطأ',rows:'صف',willCreate:'سيُنشأ',confirmImp:'استيراد {n} سؤال',summary:'ملخص الاستيراد',added:'أُضيف',skipped:'تم تخطيه',errorsN:'فيه أخطاء',dlErrors:'تنزيل الأخطاء',fileInvalid:'تعذرت قراءة هذا الملف',editQ:'تعديل السؤال',changeImg:'استبدال الصورة (اختياري)',classif:'التصنيف',nOpts:'عدد الخيارات',noLog:'لا يوجد نشاط بعد.',logLocal:'السجل محفوظ على هذا الجهاز فقط. شغّل ملف SQL الاختياري لمزامنته.',lang:'اللغة',appearance:'المظهر',auto:'تلقائي',light:'فاتح',dark:'داكن',pageSize:'حجم الصفحة',defaults2:'الإعدادات الافتراضية',defPart:'الجزء الافتراضي',defSrc:'المصدر الافتراضي',pin:'رمز الحذف',pinSet:'الرمز مُفعّل',pinUnset:'لم يُعيَّن رمز بعد',setPin:'تعيين رمز',changePin:'تغيير الرمز',removePin:'إزالة الرمز',offline:'بدون إنترنت — تنزيل حسب التخصص',download:'تنزيل',remove:'إزالة',notDl:'غير منزّل',onDevice:'على الجهاز ✓',partial:'جزئي',offNote:'لا تُحفظ الصور على هذا الجهاز إلا عند الضغط على تنزيل، والإزالة تحذفها من الجهاز فقط.',backup:'النسخ الاحتياطي والاستعادة',expP:'تصدير تقدمي',impP:'استيراد التقدم (دمج)',expB:'تصدير بنك الأسئلة (بيانات وصفية)',syncNow:'أعد المزامنة',account:'الحساب',signOut:'تسجيل الخروج',refresh:'تحديث البيانات',demoBanner:'وضع تجريبي — بيانات نموذجية ولا يُحفظ شيء',signIn:'تسجيل الدخول',email:'البريد الإلكتروني',password:'كلمة المرور',forgot:'نسيت كلمة المرور',tryDemo:'جرّب النسخة التجريبية',resetSent:'أُرسل رابط الاستعادة',offlineMode:'بدون إنترنت — نعرض البيانات المحفوظة',pending:'معلّق',synced:'تمت المزامنة',syncing:'جارٍ المزامنة',offlineS:'بدون إنترنت',num:'رقم',files:'ملف',pairs:'سؤال',newQ:'جديد',dupQ:'موجود في المكتبة',noAns:'بدون صورة إجابة',startImp:'ابدأ الاستيراد',picked:'المحدد',movedOk:'تم التحديث',trashed:'نُقل إلى المحذوفات',restored:'تمت الاستعادة',impBlocked:'لا يوجد ما يمكن استيراده',classWhere:'تصنيف الأسئلة الجديدة',apply:'تطبيق',moveTitle:'نقل الأسئلة المحددة',keep:'بدون تغيير',weakest:'يحتاج اهتماماً',streak:'اليوم',todayN:'سؤال اليوم',snaps:'نسخ الأمان',snapNote:'تُحفظ تلقائياً قبل الحذف والنقل الجماعي (آخر ٥). التراجع يعيد الأسئلة كما كانت.',undo:'تراجع',sources:'المصادر',trashQ:'الأسئلة',trashT:'التقسيمات',addTax:'إضافة تقسيم',whereAdd:'مكان الإضافة',namesHint:'اسم واحد في كل سطر',name:'الاسم',year:'السنة (اختياري)',dlAll:'تنزيل الكل',taxEmpty:'لا يوجد شيء هنا بعد.',taxSearch:'ابحث…',default:'افتراضي',defBr:'التخصص الافتراضي',defNote:'يُطبَّق في الدراسة والتقدم والمكتبة وعند إضافة الأسئلة.',exists:'موجود مسبقاً',addedN:'أُضيف {n}',taxTrashNote:'تبقى أسئلة وسجل التقسيمات المحذوفة محفوظة، ويمكن استعادتها في أي وقت.',purge:'حذف نهائي',purgeTitle:'حذف نهائي؟',purgeBody:'سيتم حذف {n} سؤال نهائياً مع صورها وسجل إجاباتها (منها {h} لها سجل). لا يمكن التراجع عن هذا.',purged:'تم الحذف نهائياً',snapEmpty:'لا توجد نسخ بعد.',purgeAllT:'حذف الكل نهائيًا',purgeTBody:'سيتم حذف {n} تقسيم نهائيًا. لا يمكن التراجع عن هذا.',purgeTBody2:'سيتم حذف {n} تقسيم نهائيًا، مع {q} سؤال مرتبط بها (بصورها وسجل إجاباتها). لا يمكن التراجع عن هذا.',purgedTX:'تم حذف {n}، وبقي {s}',whyQ:'{n} تقسيم ما زال مرتبطًا بـ {q} سؤال. احذف هذي الأسئلة نهائيًا أولًا (المحذوفات ← الأسئلة)، أو استعدها.',whyCh:'{n} تخصص ما زال فيه مواضيع.',whyRls:'{n} رفضتها قاعدة البيانات (لا توجد صلاحية حذف). شغّل ملف SQL الخاص بصلاحية الحذف.',whyErr:'رسالة قاعدة البيانات: {m}'}};
const t=k=>(T[S.lang]&&T[S.lang][k])||T.en[k]||k,tf=(k,o)=>t(k).replace(/\{(\w+)\}/g,(_,x)=>o[x]);
/* ================= state ================= */
let R={sources:[],branches:[],chapters:[]},Q=[],QA=[],A={},M=new Set(),ME={},cur={},QU=LS.get('queue2',[]),urlc={},hist={},qMap={},ACT=true,actLog=[],NOTES=LS.get('notes2',{});
let S={lang:LS.get('lang')||((navigator.language||'').startsWith('ar')?'ar':'en'),theme:LS.get('theme2','auto'),skin:'calm',goal:20,zoom:+LS.get('zoom',100)||100,dpart:1,dsrc:'',dbr:'',pin:null,page:'study',part:1,src:'all',br:null,kind:'all',sess:LS.get('sess2',null),nav:false,rail:false===null?innerWidth<1200:!!LS.get('rail',null),
 lib:{tab:'q',q:'',src:'',br:'',ch:'',st:'',sel:new Set(),n:60,tt:'q',tk:'src',tq:''},sheet:null,dlg:null,prog:{tab:'wrong'}};
const toast=m=>{const e=$('#toast');e.innerHTML=`<div class=tt>${esc(m)}</div>`;clearTimeout(toast.t);toast.t=setTimeout(()=>e.innerHTML='',3200)};
const label=s=>s?s.name+(s.year?' '+s.year:''):'';
const byId=(a,id)=>a.find(x=>x.id===id),bn=id=>(byId(R.branches,id)||{}).name||'',cn=id=>(byId(R.chapters,id)||{}).name||'',sn=id=>label(byId(R.sources,id));
const srcs=()=>[...R.sources].sort((a,b)=>(b.year??-1)-(a.year??-1)||a.sort_order-b.sort_order);
const sOrder=()=>{const m={};srcs().forEach((s,i)=>m[s.id]=i);return m};
/* one-time migration: unsynced answers/marks queued by the previous version are kept, never lost */
(()=>{const o=LS.get('queue',[]);if(Array.isArray(o)&&o.length){QU=[...QU,...o.filter(x=>x.k==='att'||x.k==='mark')];LS.set('queue2',QU);LS.set('queue',[])}})();
/* ================= sync queue ================= */
const saveQ=()=>{LS.set('queue2',QU);badge()};
function enqueue(o){if(o.k==='pos'||o.k==='set')QU=QU.filter(x=>x.k!==o.k);QU.push(o);saveQ();flush()}
let flushing=false;
async function flush(){if(flushing||!QU.length||!navigator.onLine)return;flushing=true;
try{while(QU.length){const o=QU[0];let r;
if(o.k==='att')r=await sb.from('attempts').upsert(o.row,{onConflict:'id',ignoreDuplicates:true});
else if(o.k==='mark')r=await sb.rpc('set_mark',{p_question:o.q,p_marked:o.m,p_at:o.at});
else if(o.k==='set')r=await sb.rpc('save_settings',{p_settings:o.s,p_at:o.at});
else if(o.k==='pos')r=await sb.rpc('save_position',{p_position:o.p,p_at:o.at});
else if(o.k==='note'){r=await sb.from('question_notes').upsert(o.row,{onConflict:'user_id,question_id'});if(r.error&&/^(PGRST|42|23)/.test(String(r.error.code||'')))r={error:{code:'23'}}}
if(r.error){if(String(r.error.code||'').startsWith('23'))QU.shift();else break}else QU.shift();LS.set('queue2',QU)}}catch(e){}finally{flushing=false;saveQ()}}
const badge=()=>{const b=$('#sy');if(b){b.textContent=!navigator.onLine?t('offlineS')+(QU.length?` · ${QU.length} ${t('pending')}`:''):QU.length?`${t('syncing')} ${QU.length}…`:t('synced')+' ✓';b.className='sy'+(!navigator.onLine||QU.length?' w':'')}};
addEventListener('online',()=>{flush();badge()});addEventListener('offline',badge);
const savePos=()=>{LS.set('sess2',S.sess);clearTimeout(savePos.t);savePos.t=setTimeout(()=>{if(S.sess&&!['exam','review','later'].includes(S.sess.kind))enqueue({k:'pos',p:{part:S.sess.part,src:S.sess.src,br:S.sess.br,ch:S.sess.ch,kind:S.sess.kind,idx:S.sess.idx},at:new Date().toISOString()})},1500)};
const saveSet=()=>{const base={...(ME.settings||{})};delete base.dark;delete base.theme;delete base.skin;delete base.zoom;LS.set('zoom',S.zoom);Object.assign(base,{default_part:S.dpart,default_source:S.dsrc||null,default_branch:S.dbr||null,lang:S.lang,pin:S.pin,goal:S.goal});ME.settings=base;LS.set('sx',{sr:base.sr,daily:base.daily});LS.set('lang',S.lang);enqueue({k:'set',s:base,at:new Date().toISOString()})};
/* ================= activity log ================= */
function log(action,entity,details){const e={action,entity,details:details||{},at:new Date().toISOString()};const l=LS.get('log2',[]);l.unshift(e);LS.set('log2',l.slice(0,300));
 if(ACT)sb.from('activity_log').insert({action,entity,details:details||{}}).then(r=>{if(r&&r.error)ACT=false})}
/* ================= auth & data ================= */
function loginView(msg){$('#nav').innerHTML='';$('#app').innerHTML=`<div class=lg><div class=brand>MRCP <span>Prep</span></div><h1>${t('signIn')}</h1><input type=email id=em placeholder="${t('email')}" autocomplete=username><input type=password id=pw placeholder="${t('password')}" autocomplete=current-password><button class="btn p" data-a=login>${t('signIn')}</button><button class="btn g" data-a=forgot>${t('forgot')}</button><button class="btn g" data-a=demo>${t('tryDemo')}</button><p class=t>${esc(msg||'')}</p><p class=t><button class=lk data-a=lang data-v=${S.lang==='ar'?'en':'ar'}>${S.lang==='ar'?'English':'العربية'}</button></p></div>`}
async function boot(){applyUI();let session;try{const r=await Promise.race([sb.auth.getSession(),new Promise((_,no)=>setTimeout(()=>no(Error('auth timeout')),6000))]);session=r.data.session}catch(e){const d=LS.get('cache2');if(d){apply(d);render();return toast(t('offlineMode'))}return loginView(String(e.message||e))}
if(!session){const d=LS.get('cache2');if(!navigator.onLine&&d){apply(d);render();return toast(t('offlineMode'))}return loginView()}
const cached=LS.get('cache2');
if(cached){apply(cached);render();flush();load().then(ch=>{if(ch)render()}).catch(()=>{})}
else{try{await load()}catch(e){return loginView('Could not load data: '+(e.message||e))}render();flush()}}
sb.auth.onAuthStateChange(ev=>{if(ev==='SIGNED_OUT')loginView()});
function apply(d){R=d.R;QA=d.QA;A={};d.A.forEach(a=>A[a.question_id]={sel:a.selected,ok:a.is_correct,at:a.answered_at});M=new Set(d.M);ME=d.ME||{};{const qs=QU.filter(o=>o.k==='set').pop();if(qs)ME.settings=qs.s;ME.settings=ME.settings||{};const sx=LS.get('sx');if(sx){if(!ME.settings.sr&&sx.sr)ME.settings.sr=sx.sr;if(!ME.settings.daily&&sx.daily)ME.settings.daily=sx.daily}}
const ok=q=>R.sources.some(x=>x.id===q.source_id)&&R.branches.some(x=>x.id===q.branch_id);Q=QA.filter(q=>q.status==='published'&&ok(q));qMap={};QA.forEach(q=>qMap[q.id]=q);
QU.forEach(o=>{if(o.k==='att'){const q=qMap[o.row.question_id];A[o.row.question_id]={sel:o.row.selected,ok:q&&q.correct_option?o.row.selected===q.correct_option:null,at:o.row.answered_at}}if(o.k==='mark')o.m?M.add(o.q):M.delete(o.q)});
const st=ME.settings||{};if(!QU.some(o=>o.k==='set')){S.dpart=st.default_part||1;S.dsrc=st.default_source||'';S.dbr=st.default_branch||'';S.pin=st.pin||null;S.goal=st.goal||20;if(st.lang)S.lang=st.lang}
if(!apply.done){S.part=S.dpart;S.src=S.dsrc||'all';S.br=S.dbr||null;S.lib.src=S.dsrc;S.lib.br=S.dbr;if(!S.dsrc&&S.sess&&S.sess.part){S.part=S.sess.part;S.src=S.sess.src}apply.done=1}fixSel();applyUI()}
function fixSel(){const hs=id=>R.sources.some(x=>x.id===id),hb=id=>R.branches.some(x=>x.id===id);if(S.dsrc&&!hs(S.dsrc))S.dsrc='';if(S.dbr&&!hb(S.dbr))S.dbr='';if(S.src!=='all'&&!hs(S.src))S.src=S.dsrc||'all';if(S.br&&!hb(S.br))S.br=null;if(S.lib.src&&!hs(S.lib.src))S.lib.src=S.dsrc;if(S.lib.br&&!hb(S.lib.br))S.lib.br=S.dbr;if(S.lib.ch&&S.lib.ch!=='-'&&!R.chapters.some(x=>x.id===S.lib.ch))S.lib.ch=''}
async function load(){try{
const[s,b,c,qs,at,mk,pf]=await Promise.all([sb.from('sources').select('*').is('deleted_at',null),sb.from('branches').select('*').is('deleted_at',null).order('sort_order'),sb.from('chapters').select('*').is('deleted_at',null).order('sort_order'),
fetchAll(()=>sb.from('questions').select('id,part,source_id,branch_id,chapter_id,position,n_options,correct_option,question_img,answer_img,status').order('position').order('id')),
fetchAll(()=>sb.from('latest_attempts').select('question_id,selected,is_correct,answered_at').order('question_id')),
fetchAll(()=>sb.from('question_state').select('question_id').eq('marked',true).order('question_id')),sb.from('profiles').select('*').single()]);
for(const x of[s,b,c,pf])if(x.error)throw x.error;
const d={R:{sources:s.data,branches:b.data,chapters:c.data},QA:qs,A:at,M:mk.map(x=>x.question_id),ME:pf.data},str=JSON.stringify(d),changed=str!==localStorage.getItem('cache2');try{localStorage.setItem('cache2',str)}catch(e){}loadNotes();loadHS();apply(d);return changed}
catch(e){const d=LS.get('cache2');if(!d)throw e;apply(d);toast(t('offlineMode'));return true}}
function applyUI(){document.body.classList.toggle('rail',S.rail);S.skin='calm';const dk=S.theme==='dark'||(S.theme==='auto'&&matchMedia('(prefers-color-scheme: dark)').matches);document.body.dataset.skin=S.skin;LS.set('skin',S.skin);document.body.classList.toggle('dark',dk);LS.set('theme2',S.theme);const bg0=(getComputedStyle(document.body).getPropertyValue('--bg')||'').trim()||(dk?'#0b0b0d':'#ffffff');const mc=document.querySelector('meta[name=theme-color]');if(mc)mc.content=bg0;document.documentElement.style.background=bg0;document.documentElement.lang=S.lang;document.documentElement.dir=S.lang==='ar'?'rtl':'ltr'}
let HASH=null;async function hashes(force){if(force||!HASH){const r=await fetchAll(()=>sb.from('questions').select('id,content_hash').order('id'));HASH=new Set(r.map(x=>x.content_hash).filter(Boolean))}return HASH}
/* ================= helpers ================= */
const stat=L=>{const a=L.filter(q=>A[q.id]&&A[q.id].ok!=null),c=a.filter(q=>A[q.id].ok).length;return{n:a.length,c,w:a.length-c,pct:a.length?Math.round(c/a.length*100):0,tot:L.length,prog:L.length?Math.round(a.length/L.length*100):0}};
const base=()=>Q.filter(q=>q.part===S.part&&(S.src==='all'||q.source_id===S.src));
const kindOf=(q,k)=>k==='all'||(k==='unanswered'&&!A[q.id])||(k==='wrong'&&A[q.id]&&A[q.id].ok===false)||(k==='marked'&&M.has(q.id));
const letters=q=>'ABCDEFGH'.slice(0,q.n_options||5).split('');
const IC={home:'M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',chart:'M4 20V10M10 20V4M16 20v-7M22 20H2',lib:'M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5M3 17.5l9 5 9-5',cog:'M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0M14 4v4M8 10v4M16 16v4',flag:'M5 21V4h11l-1.5 4L16 12H5',check:'M5 12l5 5 9-10',x:'M6 6l12 12M18 6L6 18',plus:'M12 5v14M5 12h14',trash:'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13',search:'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4',chev:'M9 6l6 6-6 6',grip:'M5 9h14M5 15h14',totop:'M6 5h12M12 19V9M7 14l5-5 5 5',note:'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5',timer:'M12 8v5l3 2M9 2h6M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16',repeat:'M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3',minus:'M5 12h14',play:'M7 4l13 8-13 8z',filter:'M4 6h16M7 12h10M10 18h4',more:'M2.7 12a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0-4.6 0M9.7 12a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0-4.6 0M16.7 12a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0-4.6 0',flame:'M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-6 1-9z',back:'M15 6l-6 6 6 6',grid:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',edit:'M4 20h4L19 9l-4-4L4 16zM13 7l4 4',up:'M12 16V4M7 9l5-5 5 5M4 20h16',undo:'M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3',moon:'M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10z',menu:'M4 6h16M4 12h16M4 18h16',down:'M12 4v12M7 11l5 5 5-5M4 20h16'};
const ic=(n,s=20)=>`<svg width=${s} height=${s} viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=1.9 stroke-linecap=round stroke-linejoin=round aria-hidden=true><path d="${IC[n]}"/></svg>`;
const ring=(p,sz=84)=>{const r=sz/2-7,c=2*Math.PI*r;return`<svg width=${sz} height=${sz} viewBox="0 0 ${sz} ${sz}" class=ring><circle cx=${sz/2} cy=${sz/2} r=${r} fill=none stroke="var(--ln)" stroke-width=7 /><circle cx=${sz/2} cy=${sz/2} r=${r} fill=none stroke="var(--ac)" stroke-width=7 stroke-linecap=round stroke-dasharray="${c*p/100} ${c}" transform="rotate(-90 ${sz/2} ${sz/2})"/><text x=50% y=50% text-anchor=middle dominant-baseline=central font-size=${sz/4.2} font-weight=700 fill="var(--tx)">${p}%</text></svg>`};
const sig={};
function primeUrls(paths,warm){const need=[...new Set(paths.filter(p=>p&&!sig[p]&&!urlc[p]))].slice(0,40);if(need.length&&navigator.onLine){const pr=sb.storage.from(CF.bucket).createSignedUrls(need,21600).then(r=>{const m={};((r&&r.data)||[]).forEach(d=>{if(d.signedUrl)m[d.path]=d.signedUrl});return m}).catch(()=>({}));need.forEach(x=>{sig[x]=pr.then(m=>m[x]||'')})}
 (warm||[]).forEach(p=>{if(sig[p])sig[p].then(u=>{if(u){const i=new Image();i.src=u}})})}
function img(path){if(!path)return Promise.resolve('');if(urlc[path])return urlc[path];
return urlc[path]=(async()=>{try{const r=await(await caches.open('mrcp-img-v1')).match('https://img.cache/'+path);if(r)return URL.createObjectURL(await r.blob())}catch(e){}
if(!navigator.onLine)return'';if(sig[path]){const u=await sig[path];if(u)return u}const{data}=await sb.storage.from(CF.bucket).createSignedUrl(path,21600);return data?data.signedUrl:''})().then(u=>{if(!u)delete urlc[path];return u})}
async function hydrate(){const L=[...document.querySelectorAll('img[data-p]')];let k=0;const w=async()=>{for(;;){const el=L[k++];if(!el)return;try{const u=await img(el.dataset.p);el.decoding='async';if(u)el.src=u;else el.alt='…'}catch(_){el.alt='…'}}};await Promise.all([w(),w(),w(),w(),w(),w()])}
/* ================= nav / shell ================= */
const flip=n=>`<span class=flip>${ic(n)}</span>`;
function navHtml(){const it=[['study','home'],['progress','chart'],['library','lib'],['settings','cog']];
return`<div class=brand>MRCP <span>Prep</span></div>`+it.map(([k,i])=>`<button class="ni ${S.page===k||(k==='study'&&S.page==='practice')?'on':''}" data-a=page data-v=${k}>${ic(i,22)}<span>${t(k)}</span></button>`).join('')+`<span class=sp></span><span class=sy id=sy></span>`}
const demoChip=()=>DEMO?`<span class=chip>${t('demoBanner')}</span>`:'';
const ctl=()=>`<div class=ctl><div class=seg>${[1,2].map(p=>`<button class="${S.part===p?'on':''}" data-a=part data-v=${p}>${t('part')} ${p}</button>`).join('')}</div><select data-c=src aria-label="${t('source')}"><option value=all ${S.src==='all'?'selected':''}>${t('allSources')}</option>${srcs().map(s=>`<option value="${s.id}" ${S.src===s.id?'selected':''}>${esc(label(s))}</option>`).join('')}</select></div>`;
const bar_=(p,c)=>`<div class=bar2><i style="width:${p}%;${c?'background:'+c:''}"></i></div>`;
const accC=p=>p>=70?'var(--ok)':p>=50?'var(--am)':'var(--no)';
/* ================= study ================= */
const sessIds=()=>S.sess?S.sess.ids.filter(id=>qMap[id]&&qMap[id].status==='published'):[];
const sessTitle=()=>{const s=S.sess;if(!s)return'';if(s.title)return s.title;const c=s.ch&&s.ch!=='*'&&s.ch!=='-'?cn(s.ch):bn(s.br);return c+(s.kind!=='all'?' · '+t({unanswered:'unanswered',wrong:'incorrect',marked:'marked'}[s.kind]):'')};
function vStudy(){const b=base(),st=stat(b);if(!S.br&&b.length)return calmHome(st,b);let h=`<header class=ph>${S.br?`<button class=ib data-a=brback aria-label="${t('back')}">${flip('back')}</button>`:''}<h1>${S.br?esc(bn(S.br)):t('study')}</h1>${demoChip()}</header>`+ctl();
if(!S.br){const ids=sessIds();
 if(ids.length&&S.sess.idx<ids.length)h+=`<button class="card cont" data-a=resume><div><small>${t('cont')}</small><b>${esc(sessTitle())}</b><span>${t('question')} ${S.sess.idx+1} / ${ids.length}</span></div>${flip('chev')}</button>`;
 if(!b.length)return h+`<div class=em><b>${t('empty')}</b><br>${t('emptyHint')}</div>`;
 h+=dashHtml(st);h+=`<h2>${t('branches')}</h2><div class=grid>`;
 R.branches.forEach(br=>{const l=b.filter(q=>q.branch_id===br.id);if(!l.length)return;const s=stat(l);h+=`<button class="card bc" data-a=br data-v=${br.id}><b>${esc(br.name)}</b><span class=t>${s.n} / ${s.tot} ${t('qs')}</span>${bar_(s.prog)}<span class=acc style="color:${s.n?accC(s.pct):'var(--mu)'}">${s.n?s.pct+'% '+t('accuracy'):'—'}</span></button>`});
 return h+'</div>'}
{const ids=sessIds();if(ids.length&&S.sess.idx<ids.length)h+=`<button class="card cont" data-a=resume><div><small>${t('cont')}</small><b>${esc(sessTitle())}</b><span>${t('question')} ${S.sess.idx+1} / ${ids.length}</span></div>${flip('chev')}</button>`}
const L=b.filter(q=>q.branch_id===S.br),cnt=k=>L.filter(q=>kindOf(q,k)).length;
h+=`<div class=chips>${['all','unanswered','wrong','marked'].map(k=>`<button class="chp ${S.kind===k?'on':''}" data-a=kind data-v=${k}>${t({all:'all',unanswered:'unanswered',wrong:'incorrect',marked:'marked'}[k])} <b>${cnt(k)}</b></button>`).join('')}</div><div class=list>`;
const row=(title,l,ch)=>{const s=stat(l),n=l.filter(q=>kindOf(q,S.kind)).length;return`<button class="row card" data-a=start data-v="${ch}" ${n?'':'disabled'}><div class=rt><b>${esc(title)}</b><span class=t>${s.n} / ${s.tot} · ${n} ${t('qs')}</span>${bar_(s.prog)}</div>${flip('chev')}</button>`};
h+=row(t('allChapters'),L,'*');
R.chapters.filter(c=>c.branch_id===S.br).forEach(c=>{const l=L.filter(q=>q.chapter_id===c.id);if(l.length)h+=row(c.name,l,c.id)});
const nc=L.filter(q=>!q.chapter_id);if(nc.length&&nc.length<L.length)h+=row(t('unclassified'),nc,'-');
return h+'</div>'}
function startSession(ch){const o=sOrder();let l=base().filter(q=>q.branch_id===S.br&&kindOf(q,S.kind));if(ch==='-')l=l.filter(q=>!q.chapter_id);else if(ch!=='*')l=l.filter(q=>q.chapter_id===ch);
if(!l.length)return toast(t('none'));l.sort((a,b)=>o[a.source_id]-o[b.source_id]||a.position-b.position);S.sess={part:S.part,src:S.src,br:S.br,ch,kind:S.kind,ids:l.map(q=>q.id),idx:S.kind==='all'?Math.max(0,l.findIndex(q=>!A[q.id])):0};S.page='practice';savePos()}
function openFrom(ids,id){S.sess={part:S.part,src:S.src,br:(qMap[id]||{}).branch_id,ch:'*',kind:'all',ids,idx:Math.max(0,ids.indexOf(id))};S.page='practice';savePos()}
/* ================= practice ================= */
const stOf=q=>{const c=cur[q.id],a=A[q.id];return c?{sel:c.sel,rev:false}:a?{sel:a.sel,rev:true}:{sel:null,rev:false}};
const when=d=>new Date(d).toLocaleDateString(S.lang==='ar'?'ar':'en-GB',{day:'numeric',month:'short'});
function loadHist(id){sb.from('attempts').select('selected,is_correct,answered_at').eq('question_id',id).order('answered_at',{ascending:false}).limit(8).then(r=>{if(r&&!r.error){hist[id]=r.data;if(S.page==='practice')render()}})}
function vPractice(){const ids=sessIds();if(!ids.length){S.page='study';return vStudy()}const se=S.sess;if(se.idx>=ids.length)se.idx=ids.length-1;
if(se.exam){if(se.exam.stage==='run'&&se.exam.end&&Date.now()>=se.exam.end)finishExam();if(se.exam.stage==='run')return vExam(ids,se);if(se.exam.stage==='result')return vExamResult(ids,se)}
const q=qMap[ids[se.idx]],s=stOf(q),a=A[q.id],last=se.idx===ids.length-1,chapMode=se.ch&&se.ch!=='*'&&se.ch!=='-';
let h=`<div class=ph2><button class=ib data-a=exit aria-label="${t('back')}">${flip('back')}</button><div class=ttl><b>${esc(se.title||(chapMode?cn(se.ch):bn(se.br)))}</b><small>${t('question')} ${se.idx+1} / ${ids.length}</small></div><button class="ib ${(NOTES[q.id]||M.has(q.id)||LATER()[q.id])?'has':''}" data-a=pmenu aria-label="${t('yMore')}">${ic('more',24)}</button><button class=ib data-a=navsheet aria-label="${t('jump')}">${ic('grid')}</button></div>${bar_(Math.round((se.idx+1)/ids.length*100))}`;
h+=`<div class=qcard><img class=qi data-p="${esc(q.question_img)}" alt=""></div><div class=ops>${letters(q).map(l=>{const gd=s.rev&&q.correct_option===l,bd=s.rev&&s.sel===l&&q.correct_option&&q.correct_option!==l;return`<button class="op ${s.sel===l&&!s.rev?'sel':''} ${gd?'good':''} ${bd?'bad':''} ${s.rev&&!gd&&!bd?'dim':''}" data-a=sel data-v=${l} ${s.rev?'disabled':''}>${l}${gd?ic('check',14):bd?ic('x',14):''}</button>`}).join('')}</div>`;
if(NOTES[q.id])h+=noteCard(q.id);
if(s.rev){h+=`<div class="res ${a.ok?'g':a.ok===false?'r':''}">${a.ok?ic('check',20)+' '+t('correct'):a.ok===false?ic('x',20)+' '+t('incorrect'):t('noKey')}${q.correct_option?` <span>· ${t('answerIs')}: <b>${q.correct_option}</b></span>`:''}</div>`;
 if(q.answer_img)h+=`<div class=qcard><img class=qi data-p="${esc(q.answer_img)}" alt=""></div>`;
 if(!hist[q.id])loadHist(q.id);const hh=hist[q.id]||[];
 h+=`<div class=card><div class=row2><b>${t('history')}</b><button class="btn s g" data-a=retry data-v=${q.id}>${ic('undo',16)} ${t('reattempt')}</button></div><div class=hist>${hh.length?hh.map(x=>`<span class="hp ${x.is_correct?'ok':x.is_correct===false?'no':''}">${x.is_correct?'✓':x.is_correct===false?'✗':'•'} ${x.selected} <small>${when(x.answered_at)}</small></span>`).join(''):`<span class=t>${t('attempts')}: 1</span>`}</div></div>`}
return h}
/* ================= progress ================= */
function vProgress(){const b=base(),st=stat(b);let h=`<header class=ph><h1>${t('progress')}</h1>${demoChip()}</header>`+ctl();
h+=`<div class="card ovw">${ring(st.prog)}<div class=ovt><b>${t('overall')}</b><span>${st.n} / ${st.tot} ${t('answered')}</span><span style="color:${st.n?accC(st.pct):'var(--mu)'}">${st.n?st.pct+'% '+t('accuracy'):'—'}</span></div></div>`;
h+=progTop(b)+progBranches(b);
h+=testsHtml();
return h}
function openList(tab,id){const b=base(),ids=(tab==='wrong'?b.filter(q=>A[q.id]&&A[q.id].ok===false):tab==='marked'?b.filter(q=>M.has(q.id)):[qMap[id]]).map(q=>q.id);openFrom(ids,id)}
function bottomBar(){if(S.page==='practice'){const ids=sessIds();if(!ids.length)return'';const se=S.sess,q=qMap[ids[se.idx]];if(!q)return'';if(se.exam&&se.exam.stage==='result')return'';if(se.exam&&se.exam.stage==='run'){const le=se.idx===ids.length-1;return`<div class="abar"><button class="btn g ic" data-a=prev ${se.idx?'':'disabled'} aria-label="${t('prev')}">${flip('back')}</button><button class="btn p grow" data-a=xnext ${le?'disabled':''}>${t('next')}</button><button class="btn a" data-a=xfin>${ic('check',18)} ${t('xFinish')}</button></div>`}const s=stOf(q),last=se.idx===ids.length-1;
 return`<div class=abar><button class="btn g ic" data-a=prev ${se.idx?'':'disabled'} aria-label="${t('prev')}">${flip('back')}</button><button class="btn p grow" data-a=${s.rev?'next':'ans'}>${s.rev?(last?t('finish'):t('next')):t('check')}</button><button class="btn g ic" data-a=skip ${last?'disabled':''} aria-label="${t('next')}">${flip('chev')}</button></div>`}
 if(S.page==='library'&&S.lib.sel.size&&(S.lib.tab==='q'||S.lib.tab==='trash')){const trash=S.lib.tab==='trash';return`<div class=abar><div class=selbar><b>${S.lib.sel.size} ${t('selected')}</b>${trash?`<button class="btn s a" data-a=lresel>${t('restore')}</button><button class="btn s d" data-a=lpurgesel>${t('purge')}</button>`:`<button class="btn s g" data-a=lmove>${t('moveSel')}</button><button class="btn s d" data-a=ldelsel>${t('del')}</button>`}<button class="btn s g" data-a=lclear>${t('clear')}</button></div></div>`}return''}
/* ================= extras: review, exam, notes, goal, weak points, skins ================= */
const dk2=x=>x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0'),dayK=()=>dk2(new Date());
const saveSetSoon=()=>{clearTimeout(saveSetSoon.t);saveSetSoon.t=setTimeout(()=>{if(ME&&ME.id)saveSet()},900)};
function tickDaily(){const s=(ME.settings=ME.settings||{}),m=s.daily=s.daily||{},k=dayK();m[k]=(m[k]||0)+1;const ks=Object.keys(m).sort();while(ks.length>120)delete m[ks.shift()]}
function streak(){const m=(ME.settings||{}).daily||{},x=new Date();if(!m[dayK()])x.setDate(x.getDate()-1);let n=0;while(m[dk2(x)]>0){n++;x.setDate(x.getDate()-1)}return n}
function recordAnswer(q,sel,at){at=at||new Date().toISOString();const row={id:uid(),question_id:q.id,selected:sel,answered_at:at,device_id:DEV},ok=q.correct_option?sel===q.correct_option:null;
 A[q.id]={sel,ok,at};delete cur[q.id];hist[q.id]=[{selected:sel,is_correct:ok,answered_at:at},...(hist[q.id]||[])].slice(0,8);enqueue({k:'att',row});if(ok!=null){hsAdd(HS.m,q.id,ok?1:0,Date.parse(at));hsSave()}{const L=LATER();if(ok===true)delete L[q.id];else if(ok===false&&!L[q.id])L[q.id]=dayK()}tickDaily();saveSetSoon()}
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function startExam(o){let l=base().filter(q=>q.correct_option&&(!o.br||q.branch_id===o.br));
 if(o.pool==='wrong')l=l.filter(q=>o.ew&&o.ew.has(q.id));else if(o.pool==='solved')l=l.filter(q=>A[q.id]);
 if(o.pool==='new')l=[...shuf(l.filter(q=>!A[q.id])),...shuf(l.filter(q=>A[q.id]))];else l=shuf(l);l=l.slice(0,o.n);if(!l.length)return toast(t('none'));
 const now=Date.now();S.sess={part:S.part,src:S.src,br:o.br||null,ch:'*',kind:'exam',title:t('xExam'),ids:l.map(q=>q.id),idx:0,exam:{start:now,end:o.min?now+o.min*6e4:0,ans:{},stage:'run'}};S.page='practice';savePos()}
function finishExam(){const se=S.sess,ex=se&&se.exam;if(!ex||ex.stage!=='run')return;se.ids.forEach(id=>{const q=qMap[id],a=ex.ans[id];if(q&&a)recordAnswer(q,a)});{let cc=0;se.ids.forEach(id=>{const q=qMap[id];if(q&&ex.ans[id]&&ex.ans[id]===q.correct_option)cc++});const st=(ME.settings=ME.settings||{});st.tests=[...(st.tests||[]),{at:new Date().toISOString(),n:se.ids.length,c:cc,br:se.br||null}].slice(-30);saveSetSoon()}ex.stage='result';ex.endAt=ex.end?Math.min(Date.now(),ex.end):Date.now();savePos()}
const fmtT=ms=>{ms=Math.max(0,Math.ceil(ms/1000));const h=Math.floor(ms/3600),m=Math.floor(ms%3600/60),s=ms%60;return(h?h+':'+String(m).padStart(2,'0'):m)+':'+String(s).padStart(2,'0')};
function vExam(ids,se){const q=qMap[ids[se.idx]],ex=se.exam,cs=ex.ans[q.id],an=Object.keys(ex.ans).length,left=ex.end-Date.now();
 return`<div class=ph2><button class=ib data-a=exit aria-label="${t('back')}">${flip('back')}</button><div class=ttl><b>${t('xExam')}</b><small>${t('question')} ${se.idx+1} / ${ids.length} · ${an} ${t('answered')}</small></div>${ex.end?`<span class="xt ${left<3e5?'low':''}" id=xt>${fmtT(left)}</span>`:''}<button class="ib ${M.has(q.id)?'has':''}" data-a=mark aria-label="${t('mark')}">${ic('flag')}</button><button class=ib data-a=navsheet aria-label="${t('jump')}">${ic('grid')}</button></div>${bar_(Math.round(an/ids.length*100))}<div class=qcard><img class=qi data-p="${esc(q.question_img)}" alt=""></div><div class=ops>${letters(q).map(l=>`<button class="op ${cs===l?'sel':''}" data-a=xsel data-v=${l}>${l}</button>`).join('')}</div>`}
function vExamResult(ids,se){const ex=se.exam,B={},C={};let c=0,u=0,w=0;ids.forEach(id=>{const q=qMap[id];if(!q)return;const b=B[q.branch_id]=B[q.branch_id]||{n:0,c:0},a=ex.ans[id],ck=q.chapter_id||'-',cc=C[ck]=C[ck]||{n:0,c:0,br:q.branch_id};b.n++;cc.n++;if(!a)u++;else if(a===q.correct_option){b.c++;cc.c++;c++}else w++});
 const n=c+w+u,pct=n?Math.round(c/n*100):0,used=Math.max(1,Math.round(((ex.endAt||Date.now())-ex.start)/6e4)),rows=Object.entries(B).map(([id,b])=>({id,...b,p:Math.round(b.c/b.n*100)})).sort((x,y)=>x.p-y.p),chr=Object.entries(C).filter(([k,v])=>v.c<v.n).map(([k,v])=>({k,...v,p:Math.round(v.c/v.n*100)})).sort((x,y)=>x.p-y.p||(y.n-y.c)-(x.n-x.c)).slice(0,8);
 return`<header class=ph><h1>${t('xDone')}</h1></header><div class="card ovw">${ring(pct,96)}<div class=ovt><b>${t('xScore')}: ${c} / ${n}</b><span style="color:var(--no)">${w} ${t('incorrect')}</span><span>${u} ${t('unanswered')}</span><span>${used} ${t('xMin')}</span></div></div><h2>${t('xByBr')}</h2><div class=card>${rows.map(r=>`<div class=prow><span>${esc(bn(r.id))}</span>${bar_(r.p,accC(r.p))}<b>${r.p}%</b><small>${r.c}/${r.n}</small></div>`).join('')}</div>${chr.length?`<h2>${t('xWhereCh')}</h2><div class=card>${chr.map(r=>`<div class=rw><span><b>${esc(r.k==='-'?t('unclassified'):cn(r.k))}</b><small>${esc(bn(r.br))} · ${r.c}/${r.n} · <span style="color:${accC(r.p)}">${r.p}%</span></small></span></div>`).join('')}</div>`:''}<div class=f2>${w+u?`<button class="btn a" data-a=exwrong>${t('xDrillWrong')}</button>`:''}<button class="btn g" data-a=exrev>${t('xRevAns')}</button><button class="btn g" data-a=exit>${t('close')}</button></div>`}
function dashHtml(st){const m=(ME.settings||{}).daily||{},td=m[dayK()]||0,g=S.goal||20,pc=Math.min(100,Math.round(td/g*100)),sk=streak();
 const ln=reviewIds().length;
 return`<div class=dash><button class="card ovw goalbtn" data-a=today>${ring(pc,84)}<div class=ovt><b>${t('xGoal')}</b><span>${td} / ${g} ${t('xToday')}</span><span class=stkc>${ic('flame',16)} ${sk} ${t('xStreak')}</span></div></button><div class="card ovw">${ring(st.prog,84)}<div class=ovt><b>${t('overall')}</b><span>${st.n} / ${st.tot} ${t('answered')}</span><span style="color:${st.n?accC(st.pct):'var(--mu)'}">${st.n?st.pct+'% '+t('accuracy'):'—'}</span></div></div>${ln?`<button class="card dv x w on" data-a=laterstart><span class=dic>${ic('repeat',22)}</span><div><b>${ln} ${t('yLaterQs')}</b><small>${t('yLaterSub')}</small></div></button>`:''}<button class="card dv x w" data-a=examnew><span class=dic>${ic('timer',22)}</span><div><b>${t('xExam')}</b><small>${t('xExamSub')}</small></div></button></div>`}
const noteCard=id=>`<div class="card note"><div class=row2><b>${ic('note',16)} ${t('xNote')}</b><button class="btn s g" data-a=note>${t('xNoteEdit')}</button></div><p>${esc(NOTES[id]||'').replace(/\n/g,'<br>')}</p></div>`;
function shNote(s){return{title:t('xNote'),html:`<textarea id=nt_txt class=ntx rows=8 placeholder="${t('xNotePh')}">${esc(NOTES[s.id]||'')}</textarea><div class=dac><button class="btn g" data-a=sclose>${t('cancel')}</button><button class="btn a" data-a=notesave data-v=${s.id}>${t('save')}</button></div>`}}
function shExam(){const o=(a,d)=>a.map(x=>`<option value=${x} ${x===d?'selected':''}>${x}</option>`).join('');
 return{title:t('xExam'),html:`<div class=fg><label>${t('xExamQs')}<select id=ex_n>${o([10,20,30,50,100],20)}</select></label><label>${t('xExamMin')}<select id=ex_m>${[0,15,30,45,60,90,120].map(x=>`<option value=${x} ${x===0?'selected':''}>${x||t('xNoTimer')}</option>`).join('')}</select></label><label>${t('branch')}<select id=ex_b><option value="">${t('xAllBr')}</option>${opts_(R.branches,'',x=>x.name)}</select></label><label>${t('xPool')}<select id=ex_p><option value=all>${t('xPoolAll')}</option><option value=new>${t('xPoolNew')}</option><option value=wrong>${t('xPoolWrong')}</option><option value=solved>${t('xPoolSolved')}</option></select></label></div><div class=dac><button class="btn g" data-a=sclose>${t('cancel')}</button><button class="btn a" data-a=examgo>${t('xStart')}</button></div>`}}
function skinCard(){
 return`<div class=card><h3>${t('xGoal')}</h3><label class=fl>${t('xGoalSet')}<input type=number inputmode=numeric min=1 max=1000 step=1 data-c=goal value=${S.goal}></label></div>`}
async function loadNotes(){try{const r=await fetchAll(()=>sb.from('question_notes').select('question_id,note').order('question_id')),L=LS.get('notes2',{}),pend=new Set(QU.filter(o=>o.k==='note').map(o=>o.row.question_id));r.forEach(x=>{if(pend.has(x.question_id))return;if(x.note)L[x.question_id]=x.note;else delete L[x.question_id]});NOTES=L;LS.set('notes2',L);if(S.page==='practice')render()}catch(e){}}
setInterval(()=>{const se=S.sess;if(S.page!=='practice'||!se||!se.exam||se.exam.stage!=='run')return;if(!se.exam.end)return;const left=se.exam.end-Date.now();if(left<=0){finishExam();toast(t('xTimeUp'));render();return}const e=$('#xt');if(e){e.textContent=fmtT(left);e.classList.toggle('low',left<3e5)}},1000);

/* ================= progress & library extras ================= */
function statR(L){const D=S.prog.days||0,since=D?Date.now()-D*864e5:0,a=L.filter(q=>{const x=A[q.id];return x&&x.ok!=null&&(!D||Date.parse(x.at)>=since)}),c=a.filter(q=>A[q.id].ok).length;return{n:a.length,c,w:a.length-c,pct:a.length?Math.round(c/a.length*100):0,tot:L.length,prog:L.length?Math.round(a.length/L.length*100):0}}
function histRows(){const h=S.hx;if((!h||Date.now()-h.at>6e4)&&!S.hxLoading){S.hxLoading=1;const since=new Date(Date.now()-14*864e5).toISOString();fetchAll(()=>sb.from('attempts').select('id,question_id,is_correct,answered_at').gte('answered_at',since).order('answered_at').order('id')).then(r=>{S.hx={at:Date.now(),rows:r}}).catch(()=>{S.hx={at:Date.now(),rows:[]}}).finally(()=>{S.hxLoading=0;if(S.page==='progress')render()})}return h?h.rows:null}
function trendHtml(){const rows=histRows(),days=[],m={};for(let i=13;i>=0;i--){const x=new Date();x.setDate(x.getDate()-i);const d={k:dk2(x),n:0,d:x};days.push(d);m[d.k]=d}
 if(rows){const ids=new Set(rows.map(r=>r.id)),all=[...rows,...QU.filter(o=>o.k==='att'&&!ids.has(o.row.id)).map(o=>({answered_at:o.row.answered_at}))];all.forEach(r=>{const d=m[dk2(new Date(r.answered_at))];if(d)d.n++})}
 const tot=days.reduce((a,d)=>a+d.n,0),mx=Math.max(1,...days.map(d=>d.n));
 return`<div class=card><div class=row2><b>${t('yTrend')}</b><span class=t>${rows?tot+' '+t('qs'):'…'}</span></div><div class=trend>${days.map(d=>`<div class=tb>${d.n?`<em>${d.n}</em>`:''}<i style="height:${d.n?Math.max(6,Math.round(d.n/mx*72)):3}%;background:${d.n?'var(--ac)':'var(--ln)'}"></i><small>${d.d.getDate()}</small></div>`).join('')}</div></div>`}
function progTop(b){const ms=mstat(b);
 return`<div class=tiles style="margin-top:14px"><div class=tl><span>${t('yMastered')}</span><b style="color:var(--ac)">${ms.mp}%</b></div><div class=tl><span>${t('yFirst')}</span><b>${ms.fp==null?'—':ms.fp+'%'}</b></div><div class=tl><span>${t('yLearning')}</span><b>${ms.l}</b></div></div><p class=hint>${t('yMastHint')}</p>`+trendHtml()}
function progBranches(b){const O=S.prog.open,W=S.prog.sort==='weak',det=S.prog.det,key=x=>x.s.seen?x.s.mp:101;
 const brs=R.branches.map(br=>({br,l:b.filter(q=>q.branch_id===br.id)})).filter(x=>x.l.length).map(x=>({...x,s:mstat(x.l)}));if(W)brs.sort((x,y)=>key(x)-key(y)||y.s.l-x.s.l);
 return`<div class=row2><h2>${t('branches')}</h2><div class=seg>${[['','yOrderMine'],['weak','yWeakFirst']].map(([v,l])=>`<button class="${(S.prog.sort||'')===v?'on':''}" data-a=psort data-v="${v}">${t(l)}</button>`).join('')}</div></div><div class=card>`+brs.map(({br,l,s})=>{
  let r=`<button class="prow ${O===br.id?'open':''}" data-a=pbr data-v=${br.id}><span>${esc(br.name)}</span>${stackBar(s)}<b>${s.mp}%</b><small>${s.seen}/${s.tot}</small></button>`;
  if(O===br.id){const cs=R.chapters.filter(c=>c.branch_id===br.id).map(c=>{const cl=l.filter(q=>q.chapter_id===c.id);return{c,cl,s:mstat(cl)}}).filter(x=>x.cl.length);if(W)cs.sort((x,y)=>key(x)-key(y)||y.s.l-x.s.l);
   r+=`<div class=sub><div class=leg><span><i style="background:var(--ac)"></i>${t('yMastered')} ${s.m}</span><span><i style="background:#f0b44c"></i>${t('yLearning')} ${s.l}</span><span><i style="background:var(--ln)"></i>${t('yNew')} ${s.tot-s.m-s.l}</span></div>`+cs.map(x=>`<div class=rw><span><b>${esc(x.c.name)}</b><small>${det?`${t('yFirst')} ${x.s.fp==null?'—':x.s.fp+'%'} · `:''}${x.s.seen}/${x.s.tot}</small></span><span class=f2>${stackBar(x.s,52)}<b class=cpct>${x.s.mp}%</b>${x.s.l?`<button class="btn s g" data-a=weak data-v=${br.id} data-ch=${x.c.id}>${t('xDrill')}</button>`:''}</span></div>`).join('')+`<div class=f2 style="padding:10px 0 4px 10px"><button class="btn s g" data-a=br data-v=${br.id}>${t('yOpenBr')}</button>${s.l?`<button class="btn s a" data-a=weak data-v=${br.id} data-ch="*">${t('yDrillBr')}</button>`:''}<button class=lk data-a=pdet>${t('yDetails')}</button></div></div>`}
  return r}).join('')+`</div>`}
function testsHtml(){const T=((ME.settings||{}).tests||[]).slice(-8).reverse();if(!T.length)return'';return`<h2>${t('yTests')}</h2><div class=card>${T.map(x=>{const p=Math.round(x.c/x.n*100);return`<div class=rw><span><b>${x.c} / ${x.n}</b><small>${when(x.at)}${x.br?' · '+esc(bn(x.br)):''}</small></span><b style="color:${accC(p)}">${p}%</b></div>`}).join('')}</div>`}

/* ================= later-review, today list, zoom ================= */
const LATER=()=>{const st=(ME.settings=ME.settings||{}),L=st.later=st.later||{};if(!st.revSeed&&Object.keys(A).length){st.revSeed=1;Object.keys(A).forEach(id=>{const a=A[id];if(a&&a.ok===false&&!L[id])L[id]=dk2(new Date(a.at))});saveSetSoon()}return L};
const todayList=()=>{const k=dayK();return Q.filter(q=>A[q.id]&&dk2(new Date(A[q.id].at))===k).sort((a,b)=>Date.parse(A[b.id].at)-Date.parse(A[a.id].at))};
function shToday(){const l=todayList(),c=l.filter(q=>A[q.id].ok).length,w=l.filter(q=>A[q.id].ok===false).length;
 return{title:t('xGoal'),html:`<p class=t>${l.length} ${t('yTodaySolved')} · ${c} ${t('correct')} · ${w} ${t('incorrect')}</p>`+(l.length?`<div class=tlist>${l.map(q=>`<button class=lrow data-a=opentoday data-v=${q.id}><span class="dot ${A[q.id].ok===false?'no':A[q.id].ok?'ok':''}"></span><div class=lb><b>#${q.position} · ${esc(bn(q.branch_id))}</b><small>${esc(cn(q.chapter_id)||'')} · ${new Date(A[q.id].at).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}</small></div>${flip('chev')}</button>`).join('')}</div>`:`<div class=em>${t('yTodayNone')}</div>`)+`<div class=dac><button class="btn g" data-a=sclose>${t('close')}</button></div>`}}

/* ================= review = one shuffled test of today's mistakes + flagged ================= */
const reviewIds=()=>Object.keys(LATER()).filter(id=>qMap[id]&&qMap[id].correct_option);
function startReviewExam(day){const L=LATER(),all=reviewIds(),ids=day&&day!=='*'?all.filter(id=>L[id]===day):all;if(!ids.length)return toast(t('none'));const l=shuf(ids);l.forEach(id=>cur[id]={sel:null});S.sess={part:S.part,src:S.src,br:null,ch:'*',kind:'later',title:t('xRev'),ids:l,idx:0};S.page='practice';savePos()}

/* ================= Calm Focus home (compact, as in the approved mockup) ================= */
function calmHome(st,b){const ms=mstat(b);const m=(ME.settings||{}).daily||{},td=m[dayK()]||0,g=S.goal||20,pc=Math.min(100,Math.round(td/g*100)),sk=streak(),rn=reviewIds().filter(id=>LATER()[id]===dayK()).length,ids=sessIds(),has=ids.length&&S.sess.idx<ids.length;
 let h=`<header class=ph><h1>${t('study')}</h1>${demoChip()}</header>`+ctl();
 if(has)h+=`<button class="card cont slim" data-a=resume><div><small>${t('cont')}</small><b>${esc(sessTitle())}</b><span>${t('question')} ${S.sess.idx+1} / ${ids.length}</span></div>${flip('chev')}</button>`;
 h+=`<button class=pcard data-a=today><div class=pr1><b>${t('xGoal')}</b><span>${td} / ${g} · <i class=fl2>${ic('flame',14)}</i> ${sk}</span></div><div class=pbar><i style="width:${pc}%"></i></div><div class=pr2><span>${t('yMastered')} <b>${ms.mp}%</b></span><span>${t('yFirst')} <b>${ms.fp==null?'—':ms.fp+'%'}</b></span><span class=end>${ms.seen} / ${ms.tot}</span></div></button>`;
 h+=`<div class="pact two"><button data-a=examnew>${ic('timer',20)}<span>${t('xExam')}</span></button><button class=rv data-a=laterstart>${ic('repeat',20)}<span>${t('xRev')} · ${rn}</span></button></div><p class=hs>${t('branches')}</p><div class=blist>`;
 R.branches.forEach(br=>{const l=b.filter(q=>q.branch_id===br.id);if(!l.length)return;const s2=mstat(l);h+=`<button class=brow data-a=br data-v=${br.id}><span class=bnm>${esc(br.name)}</span>${stackBar(s2)}<span class=bct>${s2.mp}%</span></button>`});
 return h+'</div>'}
/* pinch-zoom only on the question/answer pages */
['gesturestart','gesturechange'].forEach(ev=>document.addEventListener(ev,e=>{if(S.page!=='practice')e.preventDefault()},{passive:false}));
document.addEventListener('touchmove',e=>{if(S.page!=='practice'&&e.touches&&e.touches.length>1)e.preventDefault()},{passive:false});
function shPmenu(s){const q=qMap[s.id],row=(k,i,l,on)=>`<button class=pmr data-a=pm data-v=${k}>${ic(i,22)}<span>${l}</span>${on?`<i class=pmk>${ic('check',18)}</i>`:''}</button>`;
 return{title:t('yMore'),html:`<div class=pmenu>${row('mark','flag',t('mark'),M.has(q.id))}${row('note','note',t('xNote'),!!NOTES[q.id])}${row('later','repeat',t('yLater'),!!LATER()[q.id])}</div>`}}
function shRev(){const L=LATER(),ids=reviewIds(),m={};ids.forEach(id=>{(m[L[id]]=m[L[id]]||[]).push(id)});const days=Object.keys(m).sort().reverse(),k0=dayK(),yk=dk2(new Date(Date.now()-864e5)),lc=S.lang==='ar'?'ar':'en',ar=S.lang==='ar',base0=new Date(k0+'T12:00:00'),
 lab=d=>d===k0?t('yTodayT'):d===yk?t('yYesterday'):new Date(d+'T12:00:00').toLocaleDateString(lc,{weekday:'long'}),
 ago=n=>n>=14?(ar?'قبل '+Math.floor(n/7)+' أسابيع':Math.floor(n/7)+' weeks ago'):n>=7?(ar?'قبل أسبوع':'1 week ago'):(ar?'قبل '+n+' أيام':n+' days ago');
 return{title:t('xRev'),html:`<p class=rvsub>${ids.length} ${t('yRevSub')}</p><button class=rvall data-a=revstart data-v="*"><span>${ic('play',22)}${t('yStartAll')}</span><b>${ids.length}</b></button><p class=rvlbl>${t('yByDay')}</p>`+days.map(d=>{const n=m[d].length,dt=new Date(d+'T12:00:00'),age=Math.round((base0-dt)/864e5),ag=age>=3?`<span class="${age>=7?'old':'mid'}">${ago(age)}</span>`:'';return`<button class="rvday${d===k0?' td':''}" data-a=revstart data-v=${d}><span class=rvd><b>${dt.getDate()}</b><small>${dt.toLocaleDateString(lc,{month:'short'})}</small></span><span class=rvt><b>${lab(d)}</b><small>${n} ${t('qs')}${ag?' · '+ag:''}</small></span>${flip('chev')}</button>`}).join('')}}
async function everWrong(){const st=new Set();Object.keys(A).forEach(id=>{if(A[id]&&A[id].ok===false)st.add(id)});QU.filter(o=>o.k==='att').forEach(o=>{const q=qMap[o.row.question_id];if(q&&q.correct_option&&o.row.selected!==q.correct_option)st.add(q.id)});try{const r=await fetchAll(()=>sb.from('attempts').select('question_id').eq('is_correct',false).order('id'));r.forEach(x=>st.add(x.question_id))}catch(e){toast(t('xEwOff'))}return st}
/* typing in a field must never zoom the page */
const vpMeta=()=>document.querySelector('meta[name=viewport]'),isFld=e=>e.target&&e.target.matches&&e.target.matches('input,select,textarea');
document.addEventListener('focusin',e=>{if(isFld(e)){const v=vpMeta();if(v)v.content='width=device-width,initial-scale=1,maximum-scale=1,viewport-fit=cover'}});
document.addEventListener('focusout',e=>{if(isFld(e))setTimeout(()=>{const v=vpMeta();if(v&&!document.activeElement.matches('input,select,textarea'))v.content='width=device-width,initial-scale=1,viewport-fit=cover'},350)});
function qRow(q,trash,sel){const a=A[q.id],on=sel.has(q.id),cls=a?(a.ok===false?'no':'ok'):'';
 return`<div class="qrow ${on?'sel':''}">${sel.size?`<button class="cb ${on?'on':''}" data-a=tog data-v=${q.id} aria-label="select" aria-pressed=${on}>${on?ic('check',16):''}</button>`:`<span class="st ${cls}">${cls==='ok'?ic('check',16):cls==='no'?ic('x',16):''}</span>`}<button class=lb data-a=pv data-v=${q.id}><b>#${q.position} · ${esc(bn(q.branch_id))}</b><small>${esc(sn(q.source_id))} · ${t('part')} ${q.part}${cn(q.chapter_id)?' · '+esc(cn(q.chapter_id)):''}</small></button>${M.has(q.id)?`<span class=mk>${ic('flag',16)}</span>`:''}${NOTES[q.id]?`<span class=ni2>${ic('note',16)}</span>`:''}<button class=ib data-a=lmenu data-v=${q.id} aria-label="${t('yMore')}">${ic('more')}</button></div>`}
function shLrow(s){const q=qMap[s.id]||QA.find(x=>x.id===s.id)||{},tr=S.lib.tab==='trash',row=(k,i,l,c)=>`<button class="pmr ${c||''}" data-a=lm data-v="${k}|${s.id}">${ic(i,22)}<span>${l}</span></button>`;
 return{title:`#${q.position||''} · ${bn(q.branch_id)}`,html:`<div class=pmenu>${tr?row('res','undo',t('restore'))+row('purge','trash',t('purge'),'dng'):row('sel','check',t('yPick'))+row('edit','edit',t('edit'))+row('del','trash',t('del'),'dng')}</div>`}}

/* ================= mastery model: Mastered + First try ================= */
let HS=LS.get('hs2',{m:{},since:0,full:0});const D3=3*864e5;
function hsAdd(m,id,ok,ts){const e=m[id];if(!e){m[id]={f:ok,ft:ts,w:ok?0:ts,t:ts,o:ok};return}if(ts<e.ft){e.ft=ts;e.f=ok}if(!ok&&ts>e.w)e.w=ts;if(ts>=e.t){e.t=ts;e.o=ok}}
const hsSave=()=>{clearTimeout(hsSave.t);hsSave.t=setTimeout(()=>LS.set('hs2',{m:HS.m,since:HS.since,full:HS.full}),1200)};
function seedHS(){const m={};Object.keys(A).forEach(id=>{const a=A[id];if(a&&a.ok!=null)hsAdd(m,id,a.ok?1:0,Date.parse(a.at))});HS={m,since:0,full:0,seeded:1}}
async function loadHS(){try{const full=!HS.since||Date.now()-(HS.full||0)>7*864e5,since=full?'':new Date(HS.since-3*864e5).toISOString();
 const r=await fetchAll(()=>{let b=sb.from('attempts').select('question_id,is_correct,answered_at');if(since)b=b.gt('answered_at',since);return b.order('answered_at').order('id')});
 const m=full?{}:HS.m;let mx=HS.since||0;r.forEach(x=>{if(x.is_correct==null)return;const ts=Date.parse(x.answered_at);hsAdd(m,x.question_id,x.is_correct?1:0,ts);if(ts>mx)mx=ts});
 QU.filter(o=>o.k==='att').forEach(o=>{const q=qMap[o.row.question_id];if(q&&q.correct_option)hsAdd(m,q.id,o.row.selected===q.correct_option?1:0,Date.parse(o.row.answered_at))});
 HS={m,since:mx||Date.now(),full:full?Date.now():HS.full};LS.set('hs2',{m:HS.m,since:HS.since,full:HS.full});if(['study','progress','library'].includes(S.page))render()}catch(e){if(!Object.keys(HS.m).length)seedHS()}}
function ensureHS(){if(!Object.keys(HS.m).length&&!HS.seeded&&Object.keys(A).length)seedHS()}
const qState=id=>{const e=HS.m[id];if(!e)return 0;if(!e.o)return 1;return(!e.w||e.t>=e.w+D3)?2:1};
function mstat(L){ensureHS();let m=0,l=0,f=0,seen=0;L.forEach(q=>{if(!q.correct_option)return;const s=qState(q.id);if(s===2)m++;else if(s===1)l++;const e=HS.m[q.id];if(e){seen++;if(e.f)f++}});const tot=L.length;return{m,l,tot,seen,f,mp:tot?Math.round(m/tot*100):0,lp:tot?Math.round(l/tot*100):0,fp:seen?Math.round(f/seen*100):null}}
const stackBar=(s,w)=>`<span class=bb${w?` style="width:${w}px"`:''}><i class=m style="width:${s.mp}%"></i><i class=l style="width:${s.lp}%"></i></span>`;
/* ================= render ================= */
function fitAbar(){const c=document.getElementById('abar'),ab=c&&c.firstElementChild,root=document.documentElement.style;if(!ab||!ab.offsetHeight){root.setProperty('--abh','28px');return}root.setProperty('--abh',Math.ceil(parseFloat(getComputedStyle(c).bottom)+ab.offsetHeight+12)+'px')}
{const abEl=document.getElementById('abar');if(abEl&&window.ResizeObserver)new ResizeObserver(fitAbar).observe(abEl);addEventListener('resize',fitAbar)}
function hideSplash(){const el=document.getElementById('splash');if(!el||el.dataset.h)return;el.dataset.h=1;setTimeout(()=>{el.classList.add('out');setTimeout(()=>el.remove(),400)},Math.max(0,950-performance.now()))}
function render(){document.body.classList.remove('abhide');if(!render.sp){render.sp=1;hideSplash()}requestAnimationFrame(fitAbar);document.documentElement.dataset.zoomok=S.page==='practice'?'1':'0';{const pr=S.page==='practice';if(render.wasP&&!pr){const vp=document.querySelector('meta[name=viewport]');if(vp){vp.content='width=device-width,initial-scale=1,maximum-scale=1,viewport-fit=cover';setTimeout(()=>{vp.content='width=device-width,initial-scale=1,viewport-fit=cover'},350)}}render.wasP=pr}{const pk=S.page+'|'+(S.br||'')+'|'+(S.page==='practice'&&S.sess?S.sess.idx:'');if(pk!==render.pk){render.pk=pk;const ap=$('#app');ap.classList.add('fresh');clearTimeout(render.ft);render.ft=setTimeout(()=>ap.classList.remove('fresh'),650)}}document.body.dataset.page=S.page;if($('#nav').firstChild||S.page)$('#nav').innerHTML=navHtml();$('#app').style.zoom=S.zoom/100;document.documentElement.style.setProperty('--pz',S.zoom/100);
const v={study:vStudy,practice:vPractice,progress:vProgress,library:vLibrary,settings:vSettings}[S.page]||vStudy;$("#app").innerHTML=v();$("#abar").innerHTML=bottomBar();if(S.page==='practice'){const ids=sessIds(),i=S.sess.idx,w=ids.slice(i,i+6).map(x=>qMap[x]).filter(Boolean);primeUrls(w.flatMap(q=>[q.question_img,q.answer_img]),w.slice(1,3).map(q=>q.question_img))}hydrate();badge();if(S.page==='settings'||(S.page==='library'&&S.lib.tab==='dl'))afterSettings()}
/* ================= dialogs (PIN protected confirmations) ================= */
function dialog(o){return new Promise(res=>{S.dlg={...o,res};drawDlg();setTimeout(()=>{const i=$('#pin1');if(i)i.focus()},60)})}
function drawDlg(){const d=S.dlg,el=$('#modal');if(!d){el.innerHTML='';return}const need=d.pin&&!S.pin;
el.innerHTML=`<div class=ov><div class=dlg role=dialog aria-modal=true><h3>${esc(d.title)}</h3><div class=dm>${d.body||''}</div>${d.pin?`<div class=pinw>${need?`<p class=t>${t('createPinMsg')}</p><input id=pin1 type=password inputmode=numeric autocomplete=off placeholder="${t('newPin')}"><input id=pin2 type=password inputmode=numeric autocomplete=off placeholder="${t('confirmPin')}">`:`<input id=pin1 type=password inputmode=numeric autocomplete=off placeholder="${t('enterPin')}">`}</div>`:''}<p class=err id=dlgerr></p><div class=dac><button class="btn g" data-a=dno>${t('cancel')}</button><button class="btn ${d.danger?'d':'a'}" data-a=dyes>${esc(d.ok||t('confirm'))}</button></div></div></div>`}
const dErr=m=>{$('#dlgerr').textContent=m};
async function setPin(p){const salt=uid();S.pin={salt,hash:await sha(salt+':'+p)};saveSet()}
const checkPin=async p=>S.pin&&(await sha(S.pin.salt+':'+p))===S.pin.hash;
async function dyes(){const d=S.dlg;if(!d)return;if(d.pin){const a=($('#pin1')||{}).value||'';if(!S.pin){const b=$('#pin2').value;if(a.length<4)return dErr(t('pinShort'));if(a!==b)return dErr(t('pinMismatch'));await setPin(a)}else if(!(await checkPin(a)))return dErr(t('wrongPin'))}
 S.dlg=null;drawDlg();d.res(true)}
const dno=()=>{const d=S.dlg;S.dlg=null;drawDlg();if(d)d.res(false)};
/* ================= sheets ================= */
function openSheet(s){S.sheet=s;drawSheet()}
function closeSheet(){S.sheet=null;drawSheet()}
function drawSheet(){const s=S.sheet,el=$('#sheet');if(!s){el.innerHTML='';document.body.classList.remove('lock');return}document.body.classList.add('lock');
const body={nav:shNav,add:shAdd,edit:shEdit,imp:shImp,move:shMove,pv:shPv,tax:shTax,exam:shExam,note:shNote,today:shToday,pmenu:shPmenu,rev:shRev,lrow:shLrow}[s.type](s);
el.innerHTML=`<div class=ov2 data-a=sclose><div class=sh2 role=dialog aria-modal=true><div class=shh><b>${esc(body.title)}</b><button class=ib data-a=sclose aria-label="${t('close')}">${ic('x')}</button></div><div class=shb>${body.html}</div></div></div>`;
document.querySelectorAll('#sheet img[data-p]').forEach(async el=>{const u=await img(el.dataset.p);if(u)el.src=u});if(body.after)body.after()}
const opts_=(arr,v,f)=>arr.map(x=>`<option value="${x.id}" ${x.id===v?'selected':''}>${esc(f(x))}</option>`).join('');
function classSel(p){p=p||{};const br=p.br||S.dbr||(R.branches[0]||{}).id;return`<div class=fg><label>${t('part')}<select id=f_part>${[1,2].map(n=>`<option value=${n} ${(p.part||S.dpart||S.part)===n?'selected':''}>${t('part')} ${n}</option>`).join('')}</select></label><label>${t('source')}<select id=f_src>${opts_(srcs(),p.src||S.dsrc||(S.src!=='all'?S.src:(srcs()[0]||{}).id),label)}</select></label><label>${t('branch')}<select id=f_br data-c=fbr>${opts_(R.branches,br,x=>x.name)}</select></label><label>${t('chapter')}<select id=f_ch><option value="">${t('unclassified')}</option>${opts_(R.chapters.filter(c=>c.branch_id===br),p.ch,x=>x.name)}</select></label></div>`}
const readClass=()=>({part:+$('#f_part').value,source_id:$('#f_src').value,branch_id:$('#f_br').value,chapter_id:$('#f_ch').value||null});
function shNav(){const ids=sessIds(),se=S.sess,ex=se.exam&&se.exam.stage==='run'?se.exam:null;return{title:t('jump'),html:`<div class=nv>${ids.map((id,i)=>{const a=A[id]||{};return`<button class="nb ${ex?(ex.ans[id]?'an':''):(a.ok===true?'ok':a.ok===false?'no':'')} ${M.has(id)?'mk':''} ${i===se.idx?'on':''}" data-a=jump data-v=${i}>${i+1}</button>`}).join('')}</div>`}}
function shPv(s){return{title:t('preview'),html:`<img class=qi data-p="${esc(qMap[s.id].question_img)}" alt=""><img class=qi data-p="${esc(qMap[s.id].answer_img||'')}" alt="">`}}
/* ---- text -> image rendering (keeps the app image based, no schema change) ---- */
function wrapL(x,text,mw){const out=[];String(text).split('\n').forEach(p=>{if(!p.trim()){out.push('');return}let l='';p.split(/\s+/).forEach(w=>{const tt=l?l+' '+w:w;if(x.measureText(tt).width>mw&&l){out.push(l);l=w}else l=tt});out.push(l)});return out}
const F16='16px -apple-system,Helvetica,Arial,sans-serif';
function toBlob(c){return new Promise(r=>c.toBlob(b=>r(b),'image/webp',.85))}
async function drawQuestion(stem,opts,key,expl){const W=640,P=30,m=document.createElement('canvas').getContext('2d');m.font=F16;const sl=stem?wrapL(m,stem,W-2*P):[],ol=opts.map(o=>wrapL(m,o,W-140)),el=expl?wrapL(m,expl,W-2*P):[];
 const rowH=l=>Math.max(44,l.length*22+22);const mk=(withStem,hl,exp)=>{const H=P+(withStem?sl.length*24+20:0)+ol.reduce((a,l)=>a+rowH(l),0)+(exp?el.length*22+44:10)+10,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,W,H);x.font=F16;x.textBaseline='alphabetic';let y=P;
  if(withStem){x.fillStyle='#222';sl.forEach(l=>{x.fillText(l,P,y);y+=24});y+=14}
  ol.forEach((l,i)=>{const h=rowH(l),on=hl&&'ABCDEFGH'[i]===key;x.fillStyle=on?'#b6f18a':'#fff';x.strokeStyle='#e3e0ee';x.beginPath();x.roundRect?x.roundRect(70,y-14,540,h-8,8):x.rect(70,y-14,540,h-8);x.fill();x.stroke();
   x.fillStyle='#efebff';x.strokeStyle='#7451ed';x.lineWidth=2;x.beginPath();x.arc(42,y-14+(h-8)/2,13,0,7);x.fill();x.stroke();x.lineWidth=1;x.fillStyle='#7451ed';x.font='bold 13px Helvetica,Arial,sans-serif';x.textAlign='center';x.fillText('ABCDEFGH'[i],42,y-14+(h-8)/2+5);x.textAlign='left';
   x.font=F16;x.fillStyle='#222';l.forEach((s,j)=>x.fillText(s,86,y+3+j*22));y+=h});
  if(exp){y+=14;x.fillStyle='#222';x.font='bold 15px Helvetica,Arial,sans-serif';x.fillText(t('explanation'),P,y);x.font=F16;y+=26;el.forEach(l=>{x.fillText(l,P,y);y+=22})}return c};
 return{q:await toBlob(mk(true,false,false)),a:await toBlob(mk(false,true,true))}}
const ext=b=>b.type==='image/png'?'png':'webp';
const norm=s=>String(s||'').toLowerCase().replace(/\s+/g,' ').trim();
async function insertQ(c,o,pos0){const id=uid(),qp=`${id}/q.${ext(o.qBlob)}`,ap=o.aBlob?`${id}/a.${ext(o.aBlob)}`:null;
 const up=[sb.storage.from(CF.bucket).upload(qp,o.qBlob,{contentType:o.qBlob.type||'image/webp'})];if(ap)up.push(sb.storage.from(CF.bucket).upload(ap,o.aBlob,{contentType:o.aBlob.type||'image/webp'}));
 const ur=await Promise.all(up),ue=ur.find(x=>x.error);if(ue){try{await sb.storage.from(CF.bucket).remove([qp,ap].filter(Boolean))}catch(_){}throw ue.error}
 let r;
 const pos=pos0||Math.max(0,...QA.filter(q=>q.part===c.part&&q.source_id===c.source_id&&q.branch_id===c.branch_id).map(q=>q.position))+1;
 const row={id,part:c.part,source_id:c.source_id,branch_id:c.branch_id,chapter_id:c.chapter_id,position:pos,n_options:o.n,correct_option:o.key||null,question_img:qp,answer_img:ap,content_hash:o.hash};
 r=await sb.from('questions').insert(row);if(r.error)throw r.error;QA.push({...row,status:'published',current_version:1});if(HASH&&o.hash)HASH.add(o.hash);return row}
/* ---- add one question ---- */
function shAdd(s){const txt=s.mode==='text';return{title:t('addQ'),html:`<div class=seg><button class="${txt?'on':''}" data-a=addmode data-v=text>${t('fromText')}</button><button class="${!txt?'on':''}" data-a=addmode data-v=img>${t('fromImages')}</button></div><h4>${t('classif')}</h4>${classSel()}`+
(txt?`<label class=fl>${t('stem')}<textarea id=a_stem rows=5></textarea></label><div id=a_opts>${[0,1,2,3,4].map(i=>`<label class=fl>${t('optionN')} ${'ABCDEFGH'[i]}<input type=text class=a_o></label>`).join('')}</div><div class=f2><button class="btn s g" data-a=addopt>${t('addOpt')}</button></div><div class=fg><label>${t('answerKey')}<select id=a_key>${'ABCDEFGH'.split('').map(l=>`<option>${l}</option>`).join('')}</select></label></div><label class=fl>${t('explanation')}<textarea id=a_exp rows=4></textarea></label><div class=f2><button class="btn g" data-a=addprev>${t('preview')}</button></div><div id=a_pv></div>`
:`<label class=fl>${t('qImage')}<input type=file id=a_qf accept="image/*"></label><label class=fl>${t('aImage')}<input type=file id=a_af accept="image/*"></label><div class=fg><label>${t('answerKey')}<select id=a_key>${'ABCDEFGH'.split('').map(l=>`<option>${l}</option>`).join('')}</select></label><label>${t('nOpts')}<select id=a_n>${[2,3,4,5,6,7,8].map(n=>`<option ${n===5?'selected':''}>${n}</option>`).join('')}</select></label></div>`)+
`<div class=dac><button class="btn g" data-a=sclose>${t('cancel')}</button><button class="btn a" data-a=addsave>${t('save')}</button></div><p class=err id=a_err></p>`}}
async function addPreview(){const o=[...document.querySelectorAll('.a_o')].map(i=>i.value.trim()).filter(Boolean);const r=await drawQuestion($('#a_stem').value.trim(),o,$('#a_key').value,$('#a_exp').value.trim());$('#a_pv').innerHTML=`<img class=qi src="${URL.createObjectURL(r.q)}" alt=""><img class=qi src="${URL.createObjectURL(r.a)}" alt="">`}
async function addSave(){const e=$('#a_err'),c=readClass();try{let qB,aB,n,key=$('#a_key').value,hash;
 if(S.sheet.mode==='text'){const stem=$('#a_stem').value.trim(),o=[...document.querySelectorAll('.a_o')].map(i=>i.value.trim()).filter(Boolean);if(stem.length<8)return e.textContent=t('stem');if(o.length<2)return e.textContent=t('optionN');if('ABCDEFGH'.indexOf(key)>=o.length)return e.textContent=t('answerKey');
  const r=await drawQuestion(stem,o,key,$('#a_exp').value.trim());qB=r.q;aB=r.a;n=o.length;hash=await sha(norm(stem)+'|'+o.map(norm).join('|'))}
 else{const f=$('#a_qf').files[0];if(!f)return e.textContent=t('qImage');qB=f;aB=$('#a_af').files[0]||null;n=+$('#a_n').value;hash=await sha(await f.arrayBuffer())}
 if((await hashes()).has(hash))return e.textContent=t('dupQ');
 const row=await insertQ(c,{qBlob:qB,aBlob:aB,key,n,hash});log('add','question',{id:row.id,mode:S.sheet.mode});closeSheet();await load();render();toast(t('saved'))}catch(x){e.textContent=t('saveFail')+': '+(x.message||x)}}
/* ---- edit ---- */
function shEdit(s){const q=qMap[s.id];return{title:t('editQ'),html:`<img class=qi data-p="${esc(q.question_img)}" alt="">`+classSel({part:q.part,src:q.source_id,br:q.branch_id,ch:q.chapter_id})+`<div class=fg><label>${t('answerKey')}<select id=e_key><option value="">—</option>${'ABCDEFGH'.split('').map(l=>`<option ${q.correct_option===l?'selected':''}>${l}</option>`).join('')}</select></label><label>${t('nOpts')}<select id=e_n>${[2,3,4,5,6,7,8].map(n=>`<option ${n===(q.n_options||5)?'selected':''}>${n}</option>`).join('')}</select></label></div><label class=fl>${t('qImage')} — ${t('changeImg')}<input type=file id=e_qf accept="image/*"></label><label class=fl>${t('aImage')} — ${t('changeImg')}<input type=file id=e_af accept="image/*"></label><div class=dac><button class="btn g" data-a=sclose>${t('cancel')}</button><button class="btn a" data-a=editsave>${t('save')}</button></div><p class=err id=a_err></p>`}}
async function editSave(){const q=qMap[S.sheet.id],c=readClass(),patch={...c,correct_option:$('#e_key').value||null,n_options:+$('#e_n').value};try{
 for(const[id,col]of[['e_qf','question_img'],['e_af','answer_img']]){const f=$('#'+id).files[0];if(f){const p=`${q.id}/${col[0]}-${Date.now()}.${ext(f)}`,r=await sb.storage.from(CF.bucket).upload(p,f,{contentType:f.type||'image/webp'});if(r.error)throw r.error;patch[col]=p}}
 const r=await sb.from('questions').update(patch).eq('id',q.id);if(r.error)throw r.error;log('edit','question',{id:q.id,patch:Object.keys(patch)});closeSheet();await load();render();toast(t('saved'))}catch(x){$('#a_err').textContent=t('saveFail')+': '+(x.message||x)}}
/* ---- bulk move ---- */
function shMove(s){return{title:t('moveTitle'),html:`<p class=t>${s.ids.length} ${t('selected')} — ${t('backupAuto')}</p>`+classSel().replace('<option value="">'+t('unclassified')+'</option>',`<option value="">${t('unclassified')}</option>`)+`<div class=dac><button class="btn g" data-a=sclose>${t('cancel')}</button><button class="btn a" data-a=movesave>${t('apply')}</button></div>`}}
async function bulkUpdate(ids,patch){for(let i=0;i<ids.length;i+=100){const r=await sb.from('questions').update(patch).in('id',ids.slice(i,i+100));if(r.error)throw r.error}}
function snap(name,ids){try{const items=ids.map(id=>{const q=qMap[id]||{};return{id,part:q.part,source_id:q.source_id,branch_id:q.branch_id,chapter_id:q.chapter_id}}),l=LS.get('snaps',[]);l.unshift({name,at:new Date().toISOString(),items});LS.set('snaps',l.slice(0,5))}catch(e){}}
async function snapUndo(i){const x=LS.get('snaps',[])[i];if(!x||!confirm(`${t('undo')}? ${x.items.length} ${t('qs')}`))return;try{
 if(x.name==='delete')await bulkUpdate(x.items.map(y=>y.id),{status:'published'});
 else{const g={};x.items.forEach(y=>{const k=JSON.stringify({part:y.part,source_id:y.source_id,branch_id:y.branch_id,chapter_id:y.chapter_id});(g[k]=g[k]||[]).push(y.id)});for(const k in g)await bulkUpdate(g[k],JSON.parse(k))}
 log('undo',x.name,{n:x.items.length});await load();render();toast(t('movedOk'))}catch(e){toast(t('saveFail')+': '+(e.message||e))}}
async function moveSave(){const ids=S.sheet.ids,c=readClass();try{if(ids.length>1)snap('move',ids);await bulkUpdate(ids,c);log('move','questions',{n:ids.length,to:c});S.lib.sel=new Set();closeSheet();await load();render();toast(t('movedOk'))}catch(x){toast(t('saveFail')+': '+(x.message||x))}}
/* ---- trash / restore ---- */
async function trashIds(ids){const withH=ids.filter(id=>A[id]).length;const ok=await dialog({title:t('delTitle'),body:`<p>${tf('delBody',{n:ids.length,h:withH})}</p>${ids.length>1?`<p class=t>${t('backupAuto')}</p>`:''}`,danger:true,ok:t('moveTrash')});if(!ok)return;
 try{if(ids.length>1)snap('delete',ids);await bulkUpdate(ids,{status:'archived'});log('trash','questions',{n:ids.length,ids:ids.slice(0,20)});S.lib.sel=new Set();await load();render();toast(t('trashed'))}catch(x){toast(t('saveFail')+': '+(x.message||x))}}
async function purgeIds(ids){ids=ids.filter(id=>qMap[id]&&qMap[id].status==='archived');if(!ids.length)return;const withH=ids.filter(id=>A[id]).length;
 const ok=await dialog({title:t('purgeTitle'),body:`<p>${tf('purgeBody',{n:ids.length,h:withH})}</p>`,pin:true,danger:true,ok:t('purge')});if(!ok)return;
 try{const paths=[];ids.forEach(id=>{const q=qMap[id];if(q.question_img)paths.push(q.question_img);if(q.answer_img)paths.push(q.answer_img)});
  for(let i=0;i<ids.length;i+=100){const c=ids.slice(i,i+100);await sb.from('attempts').delete().in('question_id',c);await sb.from('question_state').delete().in('question_id',c);try{await sb.from('question_versions').delete().in('question_id',c)}catch(e){}const r=await sb.from('questions').delete().in('id',c);if(r.error)throw r.error}
  try{for(let i=0;i<paths.length;i+=100)await sb.storage.from(CF.bucket).remove(paths.slice(i,i+100))}catch(e){}
  log('purge','questions',{n:ids.length});S.lib.sel=new Set();HASH=null;await load();render();toast(t('purged'))}catch(x){toast(t('saveFail')+': '+(x.message||x))}}
async function restoreIds(ids){try{await bulkUpdate(ids,{status:'published'});log('restore','questions',{n:ids.length});S.lib.sel=new Set();await load();render();toast(t('restored'))}catch(x){toast(t('saveFail')+': '+(x.message||x))}}
/* ================= library ================= */
const stOk=(q,st)=>!st||(st==='note'?!!NOTES[q.id]:st==='correct'?!!(A[q.id]&&A[q.id].ok===true):kindOf(q,st));
const live=x=>R.sources.some(s=>s.id===x.source_id)&&R.branches.some(b=>b.id===x.branch_id);
function libFiltered(){const f=S.lib,qs=f.q.trim().toLowerCase(),o=sOrder();let l=QA.filter(x=>f.tab==='trash'?x.status==='archived':(x.status!=='archived'&&live(x)));
 if(f.src)l=l.filter(x=>x.source_id===f.src);if(f.br)l=l.filter(x=>x.branch_id===f.br);if(f.ch)l=l.filter(x=>f.ch==='-'?!x.chapter_id:x.chapter_id===f.ch);if(f.st)l=l.filter(x=>stOk(x,f.st));
 if(qs){const m=qs.match(/^#?(\d+)$/);l=l.filter(x=>m?x.position===+m[1]:`${bn(x.branch_id)} ${cn(x.chapter_id)} ${sn(x.source_id)} part ${x.part} #${x.position}`.toLowerCase().includes(qs)||(NOTES[x.id]||'').toLowerCase().includes(qs))}
 return l.sort((a,b)=>a.part-b.part||(o[a.source_id]??99)-(o[b.source_id]??99)||a.position-b.position)}
function libList(){const f=S.lib,l=libFiltered(),sel=f.sel,trash=f.tab==='trash';if(!l.length)return`<div class=em>${trash?t('trashEmpty'):t('noMatch')}</div>`;
let h=(trash?`<p class=t>${t('trashNote')}</p>`:'')+`<div class=lhead><span class=t>${l.length} ${t('qs')}</span><button class=lk data-a=selall>${t('selectAll')}</button></div>`+l.slice(0,f.n).map(q=>qRow(q,trash,sel)).join('');
if(l.length>f.n)h+=`<button class="btn g wide" data-a=more>${t('showMore')} (${l.length-f.n})</button>`;
return h}
function vLibrary(){const f=S.lib;let h=`<header class=ph><h1>${t('library')}</h1>${demoChip()}</header><div class=tabs>${[['q','tabQ'],['dl','tabDl'],['tax','tabTax'],['trash','tabTrash']].map(([k,l])=>`<button class="${f.tab===k?'on':''}" data-a=ltab data-v=${k}>${t(l)}</button>`).join('')}</div>`;
if(f.tab==='tax')return h+vTax();if(f.tab==='dl')return h+vDl();
if(f.tab==='trash'){h+=`<div class=f2 style="margin-bottom:12px"><div class=seg>${[['q','trashQ'],['t','trashT']].map(([k,l])=>`<button class="${f.tt===k?'on':''}" data-a=ttab data-v=${k}>${t(l)}</button>`).join('')}</div></div>`;if(f.tt==='t')return h+vTaxTrash()}
if(f.tab==='q')h+=`<div class=f2 style="margin-bottom:12px"><button class="btn a" data-a=addq>${ic('plus',18)} ${t('add')}</button><button class="btn g" data-a=impq>${ic('up',18)} ${t('importQ')}</button></div>`;
const nf=[f.src,f.br,f.ch].filter(Boolean).length;
h+=`<div class=srow><div class=srch>${ic('search',18)}<input type=search id=lq data-c=lq value="${esc(f.q)}" placeholder="${t('search')}"></div><button class="ib fbtn ${f.fo||nf?'on':''}" data-a=lfilt aria-label="${t('yFilter')}">${ic('filter',20)}${nf?`<b class=fbd>${nf}</b>`:''}</button></div>${f.fo?`<div class="fg4 f3"><select data-c=lsrc><option value="">${t('allSources')}</option>${opts_(srcs(),f.src,label)}</select><select data-c=lbr><option value="">${t('branches')}</option>${opts_(R.branches,f.br,x=>x.name)}</select><select data-c=lch><option value="">${t('chapters')}</option><option value="-" ${f.ch==='-'?'selected':''}>${t('unclassified')}</option>${opts_(R.chapters.filter(c=>!f.br||c.branch_id===f.br),f.ch,x=>(f.br?'':bn(x.branch_id)+' · ')+x.name)}</select></div>`:''}`;
if(f.tab==='q'){const L0=QA.filter(x=>x.status!=='archived'&&live(x));h+=`<div class=chips>${[['unanswered','unanswered'],['wrong','incorrect'],['correct','correct'],['marked','marked'],['note','yHasNote']].map(([k,l])=>`<button class="chp ${f.st===k?'on':''}" data-a=lst data-v=${k}>${t(l)} <b>${L0.filter(x=>stOk(x,k)).length}</b></button>`).join('')}</div>`}
h+=`<div id=liblist>${libList()}</div>`;return h}
/* ---- downloads (offline) ---- */
function vDl(){const f=S.lib;return`<div class=fg4><select data-c=lsrc><option value="">${t('allSources')}</option>${opts_(srcs(),f.src,label)}</select><select data-c=lbr><option value="">${t('branches')}</option>${opts_(R.branches,f.br,x=>x.name)}</select></div><div class=lhead><span class=t id=ou></span><button class=lk data-a=dlall>${t('dlAll')}</button></div><div class=bar2 id=oub style="margin:-4px 0 12px"><i style="width:0"></i></div>`+offList()+`<p class=t>${t('offNote')}</p>`}
/* ---- divisions (taxonomy) ---- */
async function loadTaxDel(){const r=await Promise.all(['sources','branches','chapters'].map(n=>sb.from(n).select('*')));S.taxDel={sources:[],branches:[],chapters:[]};['sources','branches','chapters'].forEach((n,i)=>{S.taxDel[n]=(r[i].data||[]).filter(x=>x.deleted_at)});render()}
const kindName=k=>k==='src'?t('source'):k==='br'?t('branch'):t('chapter');
function taxItems(k){const f=S.lib,q=(f.tq||'').trim().toLowerCase();let l=k==='src'?srcs():k==='br'?R.branches:R.chapters.filter(c=>!f.br||c.branch_id===f.br);
 return q?l.filter(x=>(k==='src'?label(x):k==='ch'?bn(x.branch_id)+' '+x.name:x.name).toLowerCase().includes(q)):l}
function taxList(){const k=S.lib.tk||'src',O=S.lib.ord&&S.lib.ord.k===k?S.lib.ord:null,l=O?O.ids.map(i=>byId(k==='br'?R.branches:R.chapters,i)).filter(Boolean):taxItems(k);if(!l.length)return`<div class=em>${t('taxEmpty')}</div>`;
 const cm={};QA.forEach(q=>{if(q.status==='archived')return;[q.source_id,q.branch_id,q.chapter_id].forEach(i=>{if(i)cm[i]=(cm[i]||0)+1})});ensureHS();const ga={};QA.forEach(q=>{if(q.status==='archived')return;const st0=qState(q.id);[q.source_id,q.branch_id,q.chapter_id].forEach(i=>{if(i){const g=ga[i]=ga[i]||{n:0,m:0,s:0};g.n++;if(st0===2)g.m++;if(st0)g.s++}})});const pc=id=>ga[id]&&ga[id].s?Math.round(ga[id].m/ga[id].n*100):null,qn=id=>(cm[id]||0)+' '+t('qs')+(pc(id)!=null?' · '+pc(id)+'%':'');
 const sub=x=>k==='src'?qn(x.id):k==='br'?qn(x.id)+' · '+R.chapters.filter(c=>c.branch_id===x.id).length+' '+t('chapters'):bn(x.branch_id)+' · '+qn(x.id);
 if(O)return`<div class="lhead stk"><span class=t>${t('ordHint')}</span><span class=og><button class="btn g" data-a=taxordcancel data-k=${k}>${t('cancel')}</button><button class="btn a" data-a=taxordsave data-k=${k}>${t('ordDone')}</button></span></div>`+l.map(x=>`<div class="lrow ordr" data-id=${x.id}><span class=dh aria-label="drag">${ic('grip',22)}</span><div class=lb><b>${esc(x.name)}</b><small>${esc(sub(x))}</small></div><button class=ib data-a=taxtop data-k=${k} data-v=${x.id} aria-label="top">${ic('totop',18)}</button></div>`).join('');
 return`<div class=lhead><span class=t>${l.length} · ${t({src:'sources',br:'branches',ch:'chapters'}[k])}</span><span class=og><button class=lk data-a=taxsort>${S.lib.tsort==='weak'?t('yOrderMine'):t('yWeakFirst')}</button>${k!=='src'&&S.lib.tsort!=='weak'?`<button class=lk data-a=taxord data-k=${k}>${t('ord')}</button>`:''}</span></div>`+(S.lib.tsort==='weak'?[...l].sort((x,y)=>(pc(x.id)??101)-(pc(y.id)??101)):l).map(x=>{
  const title=k==='src'?label(x):x.name,
  def=(k==='src'&&x.id===S.dsrc)||(k==='br'&&x.id===S.dbr)?`<span class=chip>${t('default')}</span>`:'';
  return`<div class=lrow><button class=lb data-a=${k==='br'?'taxdrill':'taxedit'} data-k=${k} data-v=${x.id}><b>${esc(title)}</b><small>${esc(sub(x))}</small></button>${def}<button class=ib data-a=taxedit data-k=${k} data-v=${x.id} aria-label="${t('taxRename')}">${ic('edit')}</button><button class="ib dn" data-a=taxdel data-k=${k} data-v=${x.id} aria-label="${t('del')}">${ic('trash')}</button></div>`}).join('')}
function vTax(){const f=S.lib,k=f.tk||'src';if(f.ord&&f.ord.k===k)return`<div id=taxlist>${taxList()}</div>`;
 return`<div class=row2 style="margin-bottom:12px"><div class=seg>${[['src','sources'],['br','branches'],['ch','chapters']].map(([x,l])=>`<button class="${k===x?'on':''}" data-a=taxkind data-v=${x}>${t(l)}</button>`).join('')}</div><button class="btn a" data-a=taxnew>${ic('plus',18)} ${t('add')}</button></div>`
 +`<div class=srch>${ic('search',18)}<input type=search data-c=tq value="${esc(f.tq||'')}" placeholder="${t('taxSearch')}"></div>`
 +(k==='ch'?`<div class=fg4><select data-c=lbr><option value="">${t('branches')}</option>${opts_(R.branches,f.br,x=>x.name)}</select></div>`:'')
 +`<div id=taxlist>${taxList()}</div>`}
function vTaxTrash(){if(!S.taxDel){loadTaxDel();return`<div class=em>…</div>`}const D=S.taxDel,pb=id=>bn(id)||((D.branches.find(b=>b.id===id)||{}).name||'');
 const it=[...D.sources.map(x=>({k:'src',x,title:label(x),sub:kindName('src')})),...D.branches.map(x=>({k:'br',x,title:x.name,sub:kindName('br')})),...D.chapters.map(x=>({k:'ch',x,title:x.name,sub:kindName('ch')+' · '+pb(x.branch_id)}))];
 if(!it.length)return`<div class=em>${t('trashEmpty')}</div>`;
 return`<p class=t>${t('taxTrashNote')}</p><button class="btn g wide" data-a=taxpurgeall style="margin-bottom:12px">${t('purgeAllT')}</button>`+it.map(y=>`<div class=lrow><span class=lb><b>${esc(y.title)}</b><small>${esc(y.sub)}</small></span><button class=ib data-a=taxres data-k=${y.k} data-v=${y.x.id} aria-label="${t('restore')}">${ic('undo')}</button><button class=ib data-a=taxpurge data-k=${y.k} data-v=${y.x.id} aria-label="${t('purge')}">${ic('x')}</button></div>`).join('')}
function shTax(s){const k=s.k;
 if(s.mode==='edit'){const o=byId({src:R.sources,br:R.branches,ch:R.chapters}[k],s.id);if(!o)return{title:t('taxRename'),html:''};
  return{title:t('taxRename'),html:`<p class=t>${esc(kindName(k))}${k==='ch'?' · '+esc(bn(o.branch_id)):''}</p><label class=fl>${t('name')}<input type=text id=tx_name value="${esc(o.name)}"></label>${k==='src'?`<label class=fl>${t('year')}<input type=text inputmode=numeric id=tx_year value="${o.year||''}"></label>`:''}<div class=dac><button class="btn g" data-a=sclose>${t('cancel')}</button><button class="btn a" data-a=taxesave>${t('save')}</button></div><p class=err id=tx_err></p>`}}
 return{title:t('addTax'),html:`<div class=seg>${[['src','source'],['br','branch'],['ch','chapter']].map(([x,l])=>`<button class="${k===x?'on':''}" data-a=taxsk data-v=${x}>${t(l)}</button>`).join('')}</div>`
  +(k==='ch'?`<label class=fl>${t('whereAdd')} — ${t('branch')}<select id=tx_br>${opts_(R.branches,s.br,x=>x.name)}</select></label>`:'')
  +(k==='src'?`<label class=fl>${t('name')}<input type=text id=tx_name></label><label class=fl>${t('year')}<input type=text inputmode=numeric id=tx_year></label>`:`<label class=fl>${t('name')} — ${t('namesHint')}<textarea id=tx_names rows=4></textarea></label>`)
  +`<div class=dac><button class="btn g" data-a=sclose>${t('cancel')}</button><button class="btn a" data-a=taxsave>${t('save')}</button></div><p class=err id=tx_err></p>`}}
const TB={src:'sources',br:'branches',ch:'chapters'};
async function eraseQ(ids){const paths=[];let gone=0;
 for(let i=0;i<ids.length;i+=100){const c=ids.slice(i,i+100);
  const g=await sb.from('questions').select('id,question_img,answer_img').in('id',c);
  (g.data||[]).forEach(q=>{if(q.question_img)paths.push(q.question_img);if(q.answer_img)paths.push(q.answer_img)});
  await sb.from('attempts').delete().in('question_id',c);await sb.from('question_state').delete().in('question_id',c);
  try{await sb.from('question_versions').delete().in('question_id',c)}catch(e){}
  const r=await sb.from('questions').delete().in('id',c).select('id');if(r.error)throw r.error;gone+=(r.data||[]).length}
 try{for(let i=0;i<paths.length;i+=100)await sb.storage.from(CF.bucket).remove(paths.slice(i,i+100))}catch(e){}
 return gone}
async function eraseQBy(col,id){let tot=0;for(let k=0;k<200;k++){const r=await sb.from('questions').select('id').eq(col,id).limit(500);if(r.error)throw r.error;const ids=(r.data||[]).map(x=>x.id);if(!ids.length)break;const n=await eraseQ(ids);tot+=n;if(!n)throw new Error('questions: delete refused (no permission)')}return tot}
async function purgeTax(sel){const D=S.taxDel;if(!D)return;const L={src:D.sources,br:D.branches,ch:D.chapters},col={src:'source_id',br:'branch_id',ch:'chapter_id'};
 const items=sel?sel.map(z=>({k:z.k,x:(L[z.k]||[]).find(y=>y.id===z.id)})).filter(i=>i.x):[...D.chapters.map(x=>({k:'ch',x})),...D.branches.map(x=>({k:'br',x})),...D.sources.map(x=>({k:'src',x}))];
 if(!items.length)return;
 let qn=0;for(const i of items){if(i.k==='ch')continue;const c=await sb.from('questions').select('id',{count:'exact',head:true}).eq(col[i.k],i.x.id);if(!c.error)qn+=c.count||0}
 const ok=await dialog({title:t('purgeTitle'),body:`<p>${qn?tf('purgeTBody2',{n:items.length,q:qn}):tf('purgeTBody',{n:items.length})}</p>`,pin:true,danger:true,ok:t('purge')});if(!ok)return;
 let del=0,skip=0,qdel=0;const why={rls:0,err:''},bad=m=>{skip++;why.err=why.err||m};
 for(const i of items){const id=i.x.id;try{
  if(i.k==='src'||i.k==='br')qdel+=await eraseQBy(col[i.k],id);
  if(i.k==='ch'){const u=await sb.from('questions').update({chapter_id:null}).eq('chapter_id',id);if(u.error){bad(u.error.message);continue}}
  if(i.k==='br'){const h=await sb.from('chapters').delete().eq('branch_id',id).select('id');if(h.error){bad(h.error.message);continue}}
  const r=await sb.from(TB[i.k]).delete().eq('id',id).select('id');if(r.error){bad(r.error.message);continue}if(!(r.data||[]).length){skip++;why.rls++;continue}del++}catch(e){bad(String(e.message||e))}}
 log('taxonomy-purge','divisions',{deleted:del,kept:skip,questions:qdel,why});S.taxDel=null;HASH=null;await load();render();
 if(!skip)return toast(tf('purgedTX',{n:del,s:0}));
 const ln=[];if(why.rls)ln.push(tf('whyRls',{n:why.rls}));if(why.err)ln.push(tf('whyErr',{m:esc(why.err)}));
 await dialog({title:tf('purgedTX',{n:del,s:skip}),body:ln.map(x=>`<p>${x}</p>`).join(''),ok:t('close')})}
async function taxAct(a,k,id){
 if(a==='taxpurge')return purgeTax([{k,id}]);
 if(a==='taxpurgeall')return purgeTax(null);
 if(a==='taxkind'){S.lib.tk=id;S.lib.tq='';S.lib.ord=null;return render()}
 if(a==='taxord'){if(k==='ch'&&!S.lib.br)return toast(t('ordPickBr'));S.lib.tq='';S.lib.ord={k,ids:(k==='br'?R.branches:R.chapters.filter(c=>c.branch_id===S.lib.br)).map(x=>x.id)};return render()}
 if(a==='taxordcancel'){S.lib.ord=null;return render()}
 if(a==='taxtop'){const O=S.lib.ord;if(!O)return;O.ids=[id,...O.ids.filter(x=>x!==id)];render();return top0()}
 if(a==='taxordsave'){const O=S.lib.ord;if(!O)return;const arr=O.k==='br'?R.branches:R.chapters,tb=TB[O.k],ch=[];
  O.ids.forEach((i,n)=>{const x=byId(arr,i);if(x&&x.sort_order!==n+1)ch.push({id:i,v:n+1})});
  if(ch.length){const rs=await Promise.all(ch.map(c=>sb.from(tb).update({sort_order:c.v}).eq('id',c.id)));const bad=rs.find(r=>r&&r.error);if(bad)return toast(t('saveFail')+': '+bad.error.message);log('taxonomy-order',tb,{n:ch.length})}
  S.lib.ord=null;await load();render();return toast(t('saved'))}
 if(a==='taxdrill'){S.lib.br=id;S.lib.tk='ch';S.lib.tq='';return render()}
 if(a==='taxnew')return openSheet({type:'tax',mode:'add',k:S.lib.tk||'src',br:S.lib.br||S.dbr||(R.branches[0]||{}).id});
 if(a==='taxsk')return openSheet({type:'tax',mode:'add',k:id,br:S.sheet.br});
 if(a==='taxedit')return openSheet({type:'tax',mode:'edit',k,id});
 const K=(a==='taxsave'||a==='taxesave')?S.sheet.k:k,tb=TB[K],arr={src:R.sources,br:R.branches,ch:R.chapters}[K];let r;
 if(a==='taxsave'){const e=$('#tx_err'),nm=(K==='src'?[$('#tx_name').value]:$('#tx_names').value.split('\n')).map(x=>x.trim()).filter(Boolean);
  if(!nm.length)return e.textContent=t('name');const br=K==='ch'?$('#tx_br').value:null;if(K==='ch'&&!br)return e.textContent=t('branch');
  const yr=K==='src'?(+$('#tx_year').value.trim()||null):null,pool=K==='ch'?arr.filter(x=>x.branch_id===br):arr,yk=y=>K==='src'?'|'+(y||''):'';
  let mx=Math.max(0,...arr.map(x=>x.sort_order||0));const seen=new Set(pool.map(x=>norm(x.name)+yk(x.year))),rows=[];
  for(const n of nm){const key=norm(n)+yk(yr);if(seen.has(key))continue;seen.add(key);mx++;rows.push(K==='src'?{name:n,year:yr,sort_order:mx}:K==='br'?{name:n,sort_order:mx}:{branch_id:br,name:n,sort_order:mx})}
  if(!rows.length)return e.textContent=t('exists');
  r=await sb.from(tb).insert(rows);if(r.error)return e.textContent=t('saveFail')+': '+r.error.message;
  log('taxonomy-add',tb,{n:rows.length});closeSheet();S.taxDel=null;await load();render();return toast(tf('addedN',{n:rows.length}))}
 if(a==='taxesave'){const e=$('#tx_err'),n=$('#tx_name').value.trim();if(!n)return e.textContent=t('name');const u={name:n};if(K==='src'){const y=$('#tx_year').value.trim();u.year=y?(+y||null):null}
  r=await sb.from(tb).update(u).eq('id',S.sheet.id);if(r.error)return e.textContent=t('saveFail')+': '+r.error.message;
  log('taxonomy-rename',tb,{id:S.sheet.id});closeSheet();S.taxDel=null;await load();render();return toast(t('saved'))}
 if(a==='taxres')r=await sb.from(tb).update({deleted_at:null}).eq('id',id);
 else if(a==='taxdel'){const o=byId(arr,id),c=QA.filter(q=>q.status!=='archived'&&q[{src:'source_id',br:'branch_id',ch:'chapter_id'}[K]]===id).length;
  const ok=await dialog({title:t('taxDelTitle'),body:`<p>${tf('taxDelBody',{n:K==='src'?label(o):o.name,c})}</p>`,danger:true,ok:t('del')});if(!ok)return;
  const wasDef=(K==='src'&&S.dsrc===id)||(K==='br'&&S.dbr===id);
  r=await sb.from(tb).update({deleted_at:new Date().toISOString()}).eq('id',id);if(r&&r.error)return toast(t('saveFail')+': '+r.error.message);
  log('taxonomy-delete',tb,{id,name:o.name,questions:c});S.taxDel=null;await load();if(wasDef)saveSet();return render()}
 if(r&&r.error)return toast(t('saveFail')+': '+r.error.message);log(a,tb,{id});S.taxDel=null;await load();render()}

/* ---- activity log ---- */
function vLog(){let rows;if(ACT){if(!S.logRows){sb.from('activity_log').select('*').order('created_at',{ascending:false}).limit(100).then(r=>{if(r&&!r.error)S.logRows=r.data;else ACT=false;render()});return`<div class=em>…</div>`}rows=S.logRows.map(x=>({action:x.action,entity:x.entity,details:x.details,at:x.created_at}))}
 else rows=LS.get('log2',[]);
 return(ACT?'':`<p class=t>${t('logLocal')}</p>`)+(rows.length?rows.map(x=>`<div class=rw><span><b>${esc(x.action)}</b> · ${esc(x.entity)}<small>${esc(JSON.stringify(x.details||{}).slice(0,110))}</small></span><small>${new Date(x.at).toLocaleString(S.lang==='ar'?'ar':'en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}</small></div>`).join(''):`<div class=em>${t('noLog')}</div>`)}
/* ================= import ================= */
function parseCSV(txt){txt=txt.replace(/^\uFEFF/,'');const first=txt.split('\n')[0],d=[',',';','\t'].map(c=>[c,first.split(c).length]).sort((a,b)=>b[1]-a[1])[0][0],rows=[];let r=[],f='',q=false;
 for(let i=0;i<txt.length;i++){const c=txt[i];if(q){if(c=='"'){if(txt[i+1]=='"'){f+='"';i++}else q=false}else f+=c}else if(c=='"')q=true;else if(c==d){r.push(f);f=''}else if(c=='\n'||c=='\r'){if(c=='\r'&&txt[i+1]=='\n')i++;r.push(f);f='';if(r.some(x=>x.trim()))rows.push(r);r=[]}else f+=c}
 r.push(f);if(r.some(x=>x.trim()))rows.push(r);const h=(rows.shift()||[]).map(x=>x.trim().toLowerCase());return rows.map(r=>Object.fromEntries(h.map((k,i)=>[k,(r[i]||'').trim()])))}
async function readRows(file){const n=file.name.toLowerCase();
 if(n.endsWith('.json')){let j=JSON.parse(await file.text());if(!Array.isArray(j))j=j.questions||[];return j.map(x=>Object.fromEntries(Object.entries(x).map(([k,v])=>[k.toLowerCase().trim(),v])))}
 if(n.endsWith('.xlsx')||n.endsWith('.xls')){if(!window.XLSX)await new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js';s.onload=ok;s.onerror=()=>no(Error('Excel reader needs internet'));document.head.appendChild(s)});
  const wb=XLSX.read(await file.arrayBuffer());return XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{defval:''}).map(x=>Object.fromEntries(Object.entries(x).map(([k,v])=>[k.toLowerCase().trim(),v])))}
 return parseCSV(await file.text())}
function normRow(o){const g=(...ks)=>{for(const k of ks){const v=o[k];if(v!==undefined&&v!==null&&String(v).trim()!=='')return String(v).trim()}return''};let opts=[];
 if(Array.isArray(o.options))opts=o.options.map(String);else if(o.options&&typeof o.options==='object')opts=Object.values(o.options).map(String);
 else for(let i=0;i<8;i++){const L='abcdefgh'[i],v=g(L,'option '+L,'option_'+L,'opt '+L,'opt_'+L,'option'+L,L+')','choice '+L);if(!v)break;opts.push(v)}
 return{stem:g('question','stem','q','text','question text'),opts,ans:g('answer','key','correct','correct answer','correct_option','correct option'),expl:g('explanation','rationale','exp','explain'),part:g('part','mrcp part'),source:g('source'),year:g('year'),branch:g('branch','specialty','speciality','category'),chapter:g('chapter','topic')}}
async function analyzeRows(raw,d){const seen=new Set(await hashes(true)),out=[];
 for(let i=0;i<raw.length;i++){const r=normRow(raw[i]),msgs=[],info=[];let part=d.part;if(r.part){const m=String(r.part).match(/[12]/);if(m)part=+m[0];else msgs.push('part')}
  if(r.stem.length<8)msgs.push(t('stem'));if(r.opts.length<2)msgs.push(t('optionN'));
  let key=null;if(r.ans){const a=r.ans.trim();if(/^[A-Ha-h]$/.test(a))key=a.toUpperCase();else if(/^[1-8]$/.test(a))key='ABCDEFGH'[+a-1];else{const ix=r.opts.findIndex(o=>norm(o)===norm(a));if(ix>=0)key='ABCDEFGH'[ix]}}
  if(!key)msgs.push(t('answerKey'));else if('ABCDEFGH'.indexOf(key)>=r.opts.length)msgs.push(t('answerKey'));
  let sName=d.src.name,sYear=d.src.year||null;if(r.source){sName=r.source;sYear=r.year?+r.year:null;const m=r.source.match(/^(.*\S)\s+(20\d\d)$/);if(m&&!r.year){sName=m[1];sYear=+m[2]}}
  const brName=r.branch||d.br.name,chName=r.chapter||(r.branch?'':(d.ch?d.ch.name:''));
  if(r.source&&!R.sources.some(x=>norm(x.name)===norm(sName)&&(x.year||null)===sYear))info.push(t('willCreate')+': '+sName+(sYear?' '+sYear:''));
  if(r.branch&&!R.branches.some(x=>norm(x.name)===norm(brName)))info.push(t('willCreate')+': '+brName);
  const hash=await sha(norm(r.stem)+'|'+r.opts.map(norm).join('|'));let status=msgs.length?'err':'ok';if(!msgs.length&&seen.has(hash))status='dup';seen.add(hash);
  out.push({i:i+1,r,key,part,sName,sYear,brName,chName,hash,status,msgs,info})}return out}
function shImp(s){const tab=s.tab||'file',head=`<div class=seg><button class="${tab==='file'?'on':''}" data-a=imptab data-v=file>${t('impFile')}</button><button class="${tab==='pack'?'on':''}" data-a=imptab data-v=pack>${t('impPack')}</button></div>`;
 if(s.step==='run')return{title:t('impTitle'),html:head+`<div class=em>${esc(s.msg||'…')}</div>`};
 if(s.step==='done'){const x=s.res;return{title:t('summary'),html:`<div class=sum><div><b>${x.added}</b><span>${t('added')}</span></div><div><b>${x.dup}</b><span>${t('skipped')}</span></div><div><b>${x.err}</b><span>${t('errorsN')}</span></div></div>${x.err?`<button class="btn g wide" data-a=errdl>${t('dlErrors')}</button>`:''}<div class=dac><button class="btn a" data-a=sclose>${t('close')}</button></div>`}}
 if(s.step==='preview'){const it=s.items,ok=it.filter(x=>x.status==='ok'),dp=it.filter(x=>x.status==='dup'),er=it.filter(x=>x.status==='err');
  if(tab==='pack')return{title:t('impTitle'),html:head+`<div class=sum><div><b>${ok.length}</b><span>${t('newQ')}</span></div><div><b>${dp.length}</b><span>${t('dupQ')}</span></div><div><b>${it.filter(x=>!x.a).length}</b><span>${t('noAns')}</span></div></div>${s.meta?`<p class=t>${esc(s.meta.branch)} · ${esc(s.meta.source.name)} ${s.meta.source.year||''} · ${t('part')} ${s.meta.part} · ${(s.meta.chapters||[]).length} ${t('chapters')}</p>`:`<h4>${t('classif')}</h4>${classSel()}`}<div class=thumbs>${ok.slice(0,6).map(x=>`<img src="${URL.createObjectURL(x.q)}" alt="">`).join('')}</div><div class=dac><button class="btn g" data-a=imptab data-v=pack>${t('cancel')}</button><button class="btn a" data-a=${ok.length?'runpack':'sclose'}>${ok.length?tf('confirmImp',{n:ok.length}):t('impBlocked')}</button></div>`};
  return{title:t('impTitle'),html:head+`<div class=sum><div><b>${ok.length}</b><span>${t('valid')}</span></div><div><b>${dp.length}</b><span>${t('dup')}</span></div><div><b>${er.length}</b><span>${t('err')}</span></div></div><div class=tw><table><tr><th>${t('num')}</th><th>${t('question')}</th><th>${t('answerKey')}</th><th></th></tr>${it.slice(0,150).map(x=>`<tr class="${x.status}"><td>${x.i}</td><td dir=auto>${esc(x.r.stem.slice(0,70))}${x.info.length?`<small>${esc(x.info.join(' · '))}</small>`:''}</td><td>${x.key||'—'}</td><td>${x.status==='ok'?'✓':x.status==='dup'?t('dup'):esc(x.msgs.join(', '))}</td></tr>`).join('')}</table></div><div class=dac><button class="btn g" data-a=imptab data-v=file>${t('cancel')}</button><button class="btn a" data-a=${ok.length?'runfile':'sclose'}>${ok.length?tf('confirmImp',{n:ok.length}):t('impBlocked')}</button></div>`}}
 return{title:t('impTitle'),html:head+(tab==='file'?`<p class=t>${t('impCols')}</p><p class=t>${t('defaults')}</p>${classSel()}<label class=fl>${t('impPick')}<input type=file id=i_f accept=".csv,.json,.xlsx,.xls,.txt"></label>`:`<h4>${t('classif')}</h4>${classSel()}<label class=fl>${t('impPack')} (0001_…_q.webp, 0001_a.webp, pack.json)<input type=file id=i_p multiple accept="image/*,.json"></label>`)+`<p class=err id=i_err></p>`}}
const defaults=()=>{const c=readClass();return{part:c.part,src:byId(R.sources,c.source_id)||R.sources[0],br:byId(R.branches,c.branch_id)||R.branches[0],ch:c.chapter_id?byId(R.chapters,c.chapter_id):null}};
async function ensure(kind,name,year,brId){const arr=kind==='src'?R.sources:kind==='br'?R.branches:R.chapters,f=arr.find(x=>norm(x.name)===norm(name)&&(kind==='src'?(x.year||null)===(year||null):kind==='ch'?x.branch_id===brId:true));if(f)return f;
 const row=kind==='src'?{name,year:year||null,sort_order:arr.length+1}:kind==='br'?{name,sort_order:arr.length+1}:{branch_id:brId,name,sort_order:arr.length+1};const r=await sb.from(TB[kind]).insert(row).select().single();if(r.error)throw r.error;arr.push(r.data);return r.data}
async function onFilePicked(f){const e=$('#i_err');try{const d=defaults(),raw=await readRows(f);if(!raw.length)throw Error(t('fileInvalid'));S.sheet.items=await analyzeRows(raw,d);S.sheet.d=d;S.sheet.step='preview';S.sheet.fname=f.name;drawSheet()}catch(x){e.textContent=t('fileInvalid')+': '+(x.message||x)}}
async function runFile(){const s=S.sheet,ok=s.items.filter(x=>x.status==='ok'),res={added:0,dup:s.items.filter(x=>x.status==='dup').length,err:s.items.filter(x=>x.status==='err').length},errs=s.items.filter(x=>x.status==='err').map(x=>({row:x.i,problem:x.msgs.join('; ')}));
 s.step='run';for(let i=0;i<ok.length;i++){const x=ok[i];s.msg=`${i+1} / ${ok.length}`;drawSheet();try{const so=await ensure('src',x.sName,x.sYear),br=await ensure('br',x.brName),ch=x.chName?await ensure('ch',x.chName,null,br.id):null;
  const o=x.r.opts,im=await drawQuestion(x.r.stem,o,x.key,x.r.expl);await insertQ({part:x.part,source_id:so.id,branch_id:br.id,chapter_id:ch?ch.id:null},{qBlob:im.q,aBlob:im.a,key:x.key,n:o.length,hash:x.hash});res.added++}catch(e){res.err++;errs.push({row:x.i,problem:String(e.message||e)})}}
 s.errs=errs;s.res=res;s.step='done';log('import','questions',{file:s.fname,...res});await load();drawSheet();render()}
async function onPackPicked(files){const e=$('#i_err');files=[...files];
 const pg=document.createElement('div');pg.className='em';pg.id='i_prog';pg.textContent='…';if(e&&e.parentNode)e.parentNode.insertBefore(pg,e);
 const bye=m=>{pg.remove();e.textContent=m},H=new Map(),hp=hashes(true).catch(()=>null);
 try{const out=[];for(let i=0;i<files.length;i+=6){out.push(...await Promise.all(files.slice(i,i+6).map(async f=>{const b=await f.arrayBuffer(),nf=new File([b],f.name,{type:f.type||(/\.json$/i.test(f.name)?'application/json':/\.png$/i.test(f.name)?'image/png':'image/webp')});if(/_q\.\w+$/i.test(f.name)&&b.byteLength)H.set(nf,await sha(b));return nf})));pg.textContent=`${t('files')}: ${Math.min(i+6,files.length)} / ${files.length}`;await new Promise(r=>setTimeout(r,0))}files=out}catch(x){return bye(t('fileInvalid')+': '+(x.message||x))}const emp=files.filter(f=>!f.size);if(emp.length)return bye('Empty files ('+emp.length+'): '+emp.slice(0,3).map(f=>f.name).join(', '));const pj=files.find(f=>f.name==='pack.json');let meta=null;if(pj)try{meta=JSON.parse(await pj.text())}catch(x){return bye('pack.json')}
 const re=/^(\d+).*?_([qa])\.\w+$/i,im=files.filter(f=>f!==pj);if(!im.length||!im.every(f=>re.test(f.name)))return bye(t('fileInvalid'));
 const d={};im.forEach(f=>{const x=f.name.match(re);(d[+x[1]]=d[+x[1]]||{})[x[2].toLowerCase()]=f});const keys=Object.keys(d).map(Number).sort((a,b)=>a-b).filter(k=>d[k].q),hs=await hp;if(!hs)return bye('Could not check duplicates. Check connection and try again');const seen=new Set(hs),items=[];
 S.sheet.step='run';for(let i=0;i<keys.length;i++){const f=d[keys[i]];if(i%20==0){S.sheet.msg=`${t('files')}: ${i} / ${keys.length}`;drawSheet()}const h=H.get(f.q)||await sha(await f.q.arrayBuffer()),k=f.q.name.match(/_k([A-H])_/i),n=f.q.name.match(/_n(\d)_/),c=f.q.name.match(/_(c\d+)_/);
  items.push({q:f.q,a:f.a||null,hash:h,key:k?k[1].toUpperCase():null,n:n?+n[1]:5,cid:c?c[1]:null,status:seen.has(h)?'dup':'ok'});seen.add(h)}
 S.sheet.items=items;S.sheet.meta=meta;S.sheet.step='preview';S.sheet.tab='pack';drawSheet()}
async function runPack(){const s=S.sheet,ok=s.items.filter(x=>x.status==='ok'),res={added:0,dup:s.items.filter(x=>x.status==='dup').length,err:0},errs=[],cls=s.meta?null:readClass();let so,br,cm={},part=1,def=null;
 s.step='run';s.msg='…';drawSheet();try{if(s.meta){const m=s.meta;part=m.part||1;so=await ensure('src',m.source.name,m.source.year);br=await ensure('br',m.branch);for(const c of m.chapters||[])cm[c.id]=(await ensure('ch',c.name,null,br.id)).id}
 else{part=cls.part;so={id:cls.source_id};br={id:cls.branch_id};def=cls.chapter_id}}catch(e){s.step='preview';drawSheet();return toast(e.message||e)}
 const base=Math.max(0,...QA.filter(q=>q.part===part&&q.source_id===so.id&&q.branch_id===br.id).map(q=>q.position));let nx=0,dn=0;
 const wk=async()=>{for(;;){const i=nx++;if(i>=ok.length)return;const x=ok[i];try{await insertQ({part,source_id:so.id,branch_id:br.id,chapter_id:(x.cid&&cm[x.cid])||def},{qBlob:x.q,aBlob:x.a,key:x.key,n:x.n,hash:x.hash},base+i+1);res.added++}catch(e){res.err++;errs.push({row:i+1,problem:String(e.message||e)})}dn++;s.msg=`${dn} / ${ok.length}`;if(dn%5==0||dn===ok.length)drawSheet()}};
 s.msg=`0 / ${ok.length}`;drawSheet();await Promise.all([wk(),wk(),wk()]);errs.sort((x,y)=>x.row-y.row);
 s.errs=errs;s.res=res;s.step='done';log('import','pack',res);await load();drawSheet();render()}
/* ================= settings ================= */
const gk=q=>q.part+'|'+q.source_id+'|'+q.branch_id,pathsOf=l=>[...new Set(l.flatMap(q=>[q.question_img,q.answer_img]).filter(Boolean))],gmap=()=>{const g={};Q.forEach(q=>(g[gk(q)]=g[gk(q)]||[]).push(q));return g};
const CS=()=>self.caches?caches.open('mrcp-img-v1'):Promise.reject(),ik=p=>'https://img.cache/'+p;
const offKeys=()=>{const f=S.lib,o=sOrder();return Object.entries(gmap()).filter(([k,l])=>(!f.src||l[0].source_id===f.src)&&(!f.br||l[0].branch_id===f.br)).sort((x,y)=>x[1][0].part-y[1][0].part||o[x[1][0].source_id]-o[y[1][0].source_id]||bn(x[1][0].branch_id).localeCompare(bn(y[1][0].branch_id)))};
function offList(){return offKeys().map(([k,l])=>`<div class=lrow><span class=lb><b>${esc(bn(l[0].branch_id))} · ${esc(sn(l[0].source_id))}</b><small>${t('part')} ${l[0].part} · ${l.length} ${t('qs')} · <span data-st="${esc(k)}">…</span></small></span><button class=ib data-a=dlg data-v="${esc(k)}" aria-label="${t('download')}">${ic('down')}</button><button class=ib data-a=rmg data-v="${esc(k)}" aria-label="${t('remove')}">${ic('x')}</button></div>`).join('')||`<div class=em>${t('empty')}</div>`}
async function dlAll(){for(const [k] of offKeys())await dlGroup(k)}
const stEl=k=>[...document.querySelectorAll('[data-st]')].find(e=>e.dataset.st===k);
async function usage(){const el=$('#ou');if(!el||!navigator.storage||!navigator.storage.estimate)return;const e=await navigator.storage.estimate();el.textContent=`${Math.round((e.usage||0)/1048576)} MB / ${Math.round((e.quota||0)/1048576)} MB`;const ob=$('#oub');if(ob&&ob.firstChild)ob.firstChild.style.width=Math.min(100,(e.usage||0)/(e.quota||1)*100)+'%';try{navigator.storage.persist&&navigator.storage.persist()}catch(x){}}
async function offStatus(){const have=new Set();try{(await(await CS()).keys()).forEach(r=>have.add(r.url.replace('https://img.cache/','')))}catch(e){}
const g=gmap();document.querySelectorAll('[data-st]').forEach(el=>{const ps=pathsOf(g[el.dataset.st]||[]),n=ps.filter(x=>have.has(x)).length;el.textContent=n&&n===ps.length?t('onDevice'):n?`${t('partial')} ${n}/${ps.length}`:t('notDl')})}
async function dlGroup(k){const l=gmap()[k],el=stEl(k);if(!l)return;if(DEMO)return toast(t('demoBanner'));if(!navigator.onLine)return toast(t('offlineS'));let c;try{c=await CS()}catch(e){return toast('HTTPS')}
const paths=pathsOf(l),todo=[];for(const p of paths)if(!(await c.match(ik(p))))todo.push(p);let done=0;
for(let i=0;i<todo.length;i+=20){const ch=todo.slice(i,i+20),{data,error}=await sb.storage.from(CF.bucket).createSignedUrls(ch,21600);if(error){el.textContent=error.message;return}
await Promise.all(data.map(async d=>{try{if(d.signedUrl){const r=await fetch(d.signedUrl);if(r.ok)await c.put(ik(d.path),r)}}catch(e){}done++;el.textContent=`${done} / ${todo.length}…`}))}
await offStatus();usage()}
async function rmGroup(k){const l=gmap()[k];if(!l||!confirm(`${bn(l[0].branch_id)} — ${t('remove')}?`))return;try{const c=await CS();for(const p of pathsOf(l)){await c.delete(ik(p));delete urlc[p]}}catch(e){}await offStatus();usage()}
const afterSettings=()=>{usage();offStatus()};
function vSettings(){const sg=(k,vals,cur)=>`<div class=seg>${vals.map(([v,l])=>`<button class="${cur===v?'on':''}" data-a=${k} data-v=${v}>${l}</button>`).join('')}</div>`;
return`<header class=ph><h1>${t('settings')}</h1>${demoChip()}</header>
<div class=card><h3>${t('lang')}</h3>${sg('lang',[['en','English'],['ar','العربية']],S.lang)}</div>
<div class=card><h3>${t('appearance')}</h3>${sg('theme',[['auto',t('auto')],['light',t('light')],['dark',t('dark')]],S.theme)}<label class=rng>${t('pageSize')} <b id=zv>${S.zoom}%</b><input type=range min=70 max=160 step=5 value=${S.zoom} data-c=zoom></label></div>
${skinCard()}
<div class=card><h3>${t('defaults2')}</h3><div class=fg><label>${t('defPart')}<select data-c=dpart>${[1,2].map(n=>`<option value=${n} ${S.dpart===n?'selected':''}>${t('part')} ${n}</option>`).join('')}</select></label><label>${t('defSrc')}<select data-c=dsrc><option value="">—</option>${opts_(srcs(),S.dsrc,label)}</select></label><label>${t('defBr')}<select data-c=dbr><option value="">—</option>${opts_(R.branches,S.dbr,x=>x.name)}</select></label></div><p class=t>${t('defNote')}</p></div>
<div class=card><h3>${t('pin')}</h3><p class=t>${S.pin?t('pinSet'):t('pinUnset')}</p><div class=f2><button class="btn g" data-a=setpin>${S.pin?t('changePin'):t('setPin')}</button>${S.pin?`<button class="btn g" data-a=rmpin>${t('removePin')}</button>`:''}</div></div>
<div class=card><h3>${t('backup')}</h3><div class=f2><button class="btn g" data-a=expp>${t('expP')}</button><label class="btn g" style="cursor:pointer">${t('impP')}<input type=file accept=".json" data-c=pimp hidden></label><button class="btn g" data-a=expb>${t('expB')}</button><button class="btn g" data-a=sync>${t('syncNow')} (${QU.length})</button></div><p class=t id=bmsg></p></div>
<div class=card><h3>${t('snaps')}</h3><p class=t>${t('snapNote')}</p>${LS.get('snaps',[]).map((x,i)=>`<div class=rw><span><b>${esc(x.name)}</b><small>${new Date(x.at).toLocaleString(S.lang==='ar'?'ar':'en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})} · ${x.items.length} ${t('qs')}</small></span><span class=f2><button class="btn s g" data-a=snapundo data-v=${i}>${t('undo')}</button><button class="btn s g" data-a=snapdl data-v=${i}>${t('download')}</button></span></div>`).join('')||`<span class=t>${t('snapEmpty')}</span>`}</div>
<div class=card><h3>${t('account')}</h3><div class=f2><button class="btn g" data-a=refresh>${t('refresh')}</button><button class="btn g" data-a=logout>${t('signOut')}</button></div></div>`}
async function changePin(){const old=S.pin;if(old&&!(await dialog({title:t('changePin'),pin:true})))return;S.pin=null;const ok=await dialog({title:t('setPin'),pin:true,ok:t('save')});if(!ok)S.pin=old;render()}
async function exportProgress(){const m=$('#bmsg');m.textContent='…';try{const at=await fetchAll(()=>sb.from('attempts').select('id,question_id,selected,answered_at,device_id').order('answered_at').order('id'));const ids=new Set(at.map(a=>a.id));QU.filter(o=>o.k==='att'&&!ids.has(o.row.id)).forEach(o=>at.push(o.row));
 const marks=await fetchAll(()=>sb.from('question_state').select('question_id,marked,updated_at').order('question_id')),data={attempts:at,marks};dl(`mrcp-progress-${day()}.json`,{format:'mrcp-progress',v:1,exported_at:new Date().toISOString(),checksum:await sha(JSON.stringify(data)),data});m.textContent=`${at.length} / ${marks.length}`}catch(e){m.textContent=e.message}}
async function importProgress(file){const m=$('#bmsg');try{const j=JSON.parse(await file.text());if(j.format!=='mrcp-progress'||!j.data||!Array.isArray(j.data.attempts))throw Error('Not a progress backup file');if(await sha(JSON.stringify(j.data))!==j.checksum)throw Error('Backup is damaged (checksum mismatch). Nothing was imported.');
 const qids=new Set(QA.map(q=>q.id)),good=j.data.attempts.filter(a=>a.id&&qids.has(a.question_id)&&/^[A-H]$/.test(a.selected)&&a.answered_at),have=new Set((await fetchAll(()=>sb.from('attempts').select('id').order('id'))).map(x=>x.id)),fresh=good.filter(a=>!have.has(a.id)),mk=(j.data.marks||[]).filter(x=>qids.has(x.question_id));
 if(!confirm(`${good.length} attempts (${fresh.length} new), ${mk.length} marks.\nMerge only — nothing existing is deleted or overwritten.`))return;
 for(let i=0;i<fresh.length;i+=200){m.textContent=`${Math.min(i+200,fresh.length)} / ${fresh.length}`;const r=await sb.from('attempts').upsert(fresh.slice(i,i+200).map(a=>({id:a.id,question_id:a.question_id,selected:a.selected,answered_at:a.answered_at,device_id:a.device_id||'restore'})),{onConflict:'id',ignoreDuplicates:true});if(r.error)throw r.error}
 for(let i=0;i<mk.length;i+=10)await Promise.all(mk.slice(i,i+10).map(x=>sb.rpc('set_mark',{p_question:x.question_id,p_marked:x.marked,p_at:x.updated_at})));log('restore-progress','attempts',{n:fresh.length});await load();render();toast(t('saved'))}catch(e){m.textContent=e.message||String(e)}}
async function exportBank(){try{const[s,b,c]=await Promise.all(['sources','branches','chapters'].map(n=>sb.from(n).select('*')));dl(`mrcp-question-bank-${day()}.json`,{format:'mrcp-bank',v:1,sources:s.data,branches:b.data,chapters:c.data,questions:QA});toast(t('saved'))}catch(e){toast(e.message)}}
/* ================= actions ================= */
const curQ=()=>{const ids=sessIds();return S.sess&&ids.length?qMap[ids[S.sess.idx]]:null};
async function act(a,v,el){const q=curQ(),se=S.sess;
if(a==='sclose'){if(el&&el.classList.contains('ov2')&&S.evt!==el)return;closeSheet();return}
if(a==='dyes')return dyes();if(a==='dno')return dno();
if(a==='lang'){S.lang=v;LS.set('lang',v);applyUI();if(ME&&ME.id)saveSet();return ME&&ME.id?render():loginView()}
if(a==='login'){const{error}=await sb.auth.signInWithPassword({email:$('#em').value.trim(),password:$('#pw').value});return error?loginView(error.message):boot()}
if(a==='forgot'){const e=$('#em').value.trim();if(!e)return toast(t('email'));const{error}=await sb.auth.resetPasswordForEmail(e,{redirectTo:location.origin+location.pathname});return toast(error?error.message:t('resetSent'))}
if(a==='demo'){location.href=location.pathname+'?demo=1';return}
if(a==='logout'){await sb.auth.signOut();return}
if(a==='refresh'){await flush();await load();return render()}
if(a==='sync'){await flush();toast(QU.length?`${t('pending')}: ${QU.length}`:t('synced'));return render()}
if(a==='navtoggle'){S.rail=!S.rail;LS.set('rail',S.rail);return applyUI()}
if(a==='page'){if(v==='study'&&S.page==='study')S.br=null;S.page=v;if(v==='library')S.logRows=null}
else if(a==='part'){S.part=+v;S.br=null}
else if(a==='br'){S.br=v;S.kind='all';S.page='study'}
else if(a==='brback')S.br=null;
else if(a==='kind')S.kind=v;
else if(a==='start')startSession(v);
else if(a==='resume')S.page='practice';
else if(a==='exit'){if(se&&se.exam&&se.exam.stage!=='run'){S.sess=null;savePos()}S.page='study'}
else if(a==='sel'&&q&&!stOf(q).rev)cur[q.id]={sel:v};
else if(a==='ans'&&q){const s=stOf(q);if(!s.sel)return toast(t('pickFirst'));recordAnswer(q,s.sel)}
else if(a==='next'||a==='skip'){const ids=sessIds();if(se.idx>=ids.length-1){S.page='study';savePos()}else{se.idx++;savePos();top0()}}
else if(a==='prev'){se.idx=Math.max(0,se.idx-1);savePos();top0()}
else if(a==='jump'){se.idx=+v;closeSheet();savePos();top0()}
else if(a==='navsheet')return openSheet({type:'nav'});
else if(a==='mark'&&q){const m=!M.has(q.id);m?M.add(q.id):M.delete(q.id);enqueue({k:'mark',q:q.id,m,at:new Date().toISOString()})}
else if(a==='retry'){if(q&&q.id===v)cur[v]={sel:null};else{openFrom([v],v);cur[v]={sel:null}}}
else if(a==='examnew')return openSheet({type:'exam'});
else if(a==='examgo'){const o={n:+$('#ex_n').value,min:+$('#ex_m').value,br:$('#ex_b').value,pool:$('#ex_p').value};closeSheet();if(o.pool==='wrong')o.ew=await everWrong();startExam(o)}
else if(a==='xsel'&&q&&se.exam&&se.exam.stage==='run'){se.exam.ans[q.id]===v?delete se.exam.ans[q.id]:se.exam.ans[q.id]=v;savePos()}
else if(a==='xnext'){const ids=sessIds();if(se.idx<ids.length-1){se.idx++;savePos();top0()}}
else if(a==='xfin'){const n=Object.keys(se.exam.ans).length;if(await dialog({title:t('xFinish'),body:`<p>${n} / ${sessIds().length} ${t('answered')}</p>`,ok:t('xFinish')})){finishExam();top0()}else return}
else if(a==='exwrong'){const ids=se.ids.filter(id=>{const q=qMap[id],a2=se.exam.ans[id];return q&&a2&&a2!==q.correct_option});if(!ids.length)return toast(t('none'));ids.forEach(id=>cur[id]={sel:null});S.sess={part:S.part,src:S.src,br:null,ch:'*',kind:'review',title:t('xWrongT'),ids,idx:0};savePos();top0()}
else if(a==='exrev'){se.exam.stage='review';se.idx=0;savePos();top0()}
else if(a==='note'&&q)return openSheet({type:'note',id:q.id});
else if(a==='notesave'){const tx=(($('#nt_txt')||{}).value||'').trim();if(tx)NOTES[v]=tx;else delete NOTES[v];LS.set('notes2',NOTES);enqueue({k:'note',row:{user_id:ME.id,question_id:v,note:tx,updated_at:new Date().toISOString()}});closeSheet();toast(t('saved'))}
else if(a==='weak'){const ch=el.dataset.ch,pb=S.br,pk=S.kind;S.br=v;S.kind=base().some(x=>x.branch_id===v&&(ch==='*'||x.chapter_id===ch)&&A[x.id]&&A[x.id].ok===false)?'wrong':'unanswered';startSession(ch);if(S.page==='practice'&&S.sess)S.sess.ids.forEach(id=>cur[id]={sel:null});else{S.br=pb;S.kind=pk}}
else if(a==='ptab'){S.prog.tab=v}
else if(a==='pdet'){S.prog.det=!S.prog.det}
else if(a==='lfilt'){S.lib.fo=!S.lib.fo}
else if(a==='lmenu')return openSheet({type:'lrow',id:v});
else if(a==='lm'){const[k,id]=v.split('|');closeSheet();if(k==='sel')S.lib.sel.add(id);else if(k==='edit'){setTimeout(()=>openSheet({type:'edit',id}),90);return}else if(k==='del')return trashIds([id]);else if(k==='res')return restoreIds([id]);else if(k==='purge')return purgeIds([id])}
else if(a==='pmenu'&&q)return openSheet({type:'pmenu',id:q.id});
else if(a==='pm'&&q){closeSheet();if(v==='note'){setTimeout(()=>openSheet({type:'note',id:q.id}),80);return}if(v==='mark')await act('mark',null,el);else{const L=LATER();if(L[q.id]){delete L[q.id];toast(t('yLaterOff'))}else{L[q.id]=dayK();toast(t('yLaterAdd'))}saveSetSoon()}}
else if(a==='later'&&q){const L=LATER();if(L[q.id]){delete L[q.id];toast(t('yLaterOff'))}else{L[q.id]=dayK();toast(t('yLaterAdd'))}saveSetSoon()}
else if(a==='laterstart'){if(!reviewIds().length)return toast(t('none'));return openSheet({type:'rev'})}
else if(a==='revstart'){closeSheet();startReviewExam(v)}
else if(a==='today')return openSheet({type:'today'});
else if(a==='opentoday'){const ids=todayList().map(x=>x.id);closeSheet();openFrom(ids,v)}
else if(a==='prange'){S.prog.days=+v}
else if(a==='psort'){S.prog.sort=v}
else if(a==='pbr'){S.prog.open=S.prog.open===v?null:v}
else if(a==='lst'){S.lib.st=S.lib.st===v?'':v;S.lib.n=60;S.lib.sel=new Set()}
else if(a==='taxsort'){S.lib.tsort=S.lib.tsort==='weak'?'':'weak'}
else if(a==='openl')openList(el.dataset.l,v);
else if(a==='theme'){S.theme=v;applyUI();saveSet()}
else if(a==='setpin')return changePin();
else if(a==='rmpin'){if(await dialog({title:t('removePin'),pin:true,danger:true,ok:t('removePin')})){S.pin=null;saveSet()}}
else if(a==='snapundo')return snapUndo(+v);else if(a==='snapdl'){dl(`mrcp-snapshot-${day()}.json`,LS.get('snaps',[])[+v]);return}
else if(a==='dlg')return dlGroup(v);else if(a==='rmg')return rmGroup(v);
else if(a==='expp')return exportProgress();else if(a==='expb')return exportBank();
/* library */
else if(a==='ltab'){S.lib.tab=v;S.lib.sel=new Set();S.lib.n=60;S.logRows=null;S.taxDel=null}
else if(a==='tog'){S.lib.sel.has(v)?S.lib.sel.delete(v):S.lib.sel.add(v)}
else if(a==='selall')libFiltered().forEach(x=>S.lib.sel.add(x.id));
else if(a==='lclear')S.lib.sel=new Set();
else if(a==='more')S.lib.n+=60;
else if(a==='ttab'){S.lib.tt=v;S.lib.sel=new Set()}
else if(a==='dlall')return dlAll();
else if(a==='pv')return openSheet({type:'pv',id:v});
else if(a==='ledit')return openSheet({type:'edit',id:v});
else if(a==='ldel')return trashIds([v]);else if(a==='ldelsel')return trashIds([...S.lib.sel]);
else if(a==='lpurge')return purgeIds([v]);else if(a==='lpurgesel')return purgeIds([...S.lib.sel]);else if(a==='lres')return restoreIds([v]);else if(a==='lresel')return restoreIds([...S.lib.sel]);
else if(a==='lmove')return openSheet({type:'move',ids:[...S.lib.sel]});
else if(a==='addq')return openSheet({type:'add',mode:'text'});
else if(a==='addmode')return openSheet({type:'add',mode:v});
else if(a==='addopt'){const n=document.querySelectorAll('.a_o').length;if(n<8){const l=document.createElement('label');l.className='fl';l.innerHTML=`${t('optionN')} ${'ABCDEFGH'[n]}<input type=text class=a_o>`;$('#a_opts').appendChild(l)}return}
else if(a==='addprev')return addPreview();else if(a==='addsave')return addSave();else if(a==='editsave')return editSave();else if(a==='movesave')return moveSave();
else if(a==='impq')return openSheet({type:'imp',tab:'file',step:'pick'});
else if(a==='imptab')return openSheet({type:'imp',tab:v,step:'pick'});
else if(a==='runfile')return runFile();else if(a==='runpack')return runPack();
else if(a==='errdl'){const r=S.sheet.errs||[];dl(`import-errors-${day()}.csv`,'row,problem\n'+r.map(x=>`${x.row},"${String(x.problem).replace(/"/g,'""')}"`).join('\n'));return}
else if(a.startsWith('tax'))return taxAct(a,el.dataset.k,v);
else return;
if(S.page!=='library'||['ltab','tog','selall','lclear','more','page'].includes(a)||a==='page'){render()}else render();
if(['next','prev','skip','jump','start','br','page'].includes(a))top0()}
/* ---- drag reorder (taxonomy) ---- */
let DR=null;
function drStep(){if(!DR)return;const{row,list}=DR,y=DR.y,H=row.offsetHeight;row.style.transform='none';let top=row.getBoundingClientRect().top;const center=y-DR.grab+H/2;
 for(let g=0;g<3;g++){const p=row.previousElementSibling,n=row.nextElementSibling;let sib=null,before=false;
  if(p&&p.classList.contains('lrow')){const r=p.getBoundingClientRect();if(center<r.top+r.height/2){sib=p;before=true}}
  if(!sib&&n&&n.classList.contains('lrow')){const r=n.getBoundingClientRect();if(center>r.top+r.height/2)sib=n}
  if(!sib)break;
  const t0=sib.getBoundingClientRect().top;list.insertBefore(row,before?sib:sib.nextSibling);const t1=sib.getBoundingClientRect().top;
  sib.style.transition='none';sib.style.transform=`translateY(${t0-t1}px)`;void sib.offsetHeight;sib.style.transition='transform .18s';sib.style.transform='';
  row.style.transform='none';top=row.getBoundingClientRect().top}
 row.style.transform=`translateY(${y-DR.grab-top}px)`}
function drLoop(){if(!DR)return;const y=DR.y,h=innerHeight;let d=0;if(y<110)d=-Math.ceil((110-y)/6);else if(y>h-110)d=Math.ceil((y-(h-110))/6);if(d){scrollBy(0,d);drStep()}DR.raf=requestAnimationFrame(drLoop)}
document.addEventListener('pointerdown',e=>{const h=e.target.closest('.dh');if(!h||!S.lib.ord)return;const row=h.closest('.lrow');if(!row)return;e.preventDefault();
 DR={row,list:row.parentNode,y:e.clientY,grab:e.clientY-row.getBoundingClientRect().top,id:e.pointerId,h};try{h.setPointerCapture(e.pointerId)}catch(_){}row.classList.add('drag');DR.raf=requestAnimationFrame(drLoop)});
document.addEventListener('pointermove',e=>{if(!DR||e.pointerId!==DR.id)return;e.preventDefault();DR.y=e.clientY;drStep()},{passive:false});
const drEnd=e=>{if(!DR||e.pointerId!==DR.id)return;cancelAnimationFrame(DR.raf);const{row,list,h}=DR;try{h.releasePointerCapture(DR.id)}catch(_){}row.classList.remove('drag');row.style.transform='';DR=null;if(S.lib.ord)S.lib.ord.ids=[...list.querySelectorAll('.lrow')].map(r=>r.dataset.id)};
document.addEventListener('pointerup',drEnd);document.addEventListener('pointercancel',drEnd);
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;S.evt=e.target;const a=b.dataset.a;if(a==='sclose'&&b.classList.contains('ov2')&&e.target!==b)return;act(a,b.dataset.v,b)});
document.addEventListener('input',e=>{const c=e.target.dataset.c;if(c==='zoom'){S.zoom=+e.target.value;$('#app').style.zoom=S.zoom/100;document.documentElement.style.setProperty('--pz',S.zoom/100);const z=$('#zv');if(z)z.textContent=S.zoom+'%'}
 else if(c==='lq'){S.lib.q=e.target.value;S.lib.n=60;$('#liblist').innerHTML=libList()}else if(c==='tq'){S.lib.tq=e.target.value;$('#taxlist').innerHTML=taxList()}});
document.addEventListener('change',async e=>{const el=e.target,c=el.dataset.c;
if(el.id==='i_f'&&el.files[0])return onFilePicked(el.files[0]);if(el.id==='i_p'&&el.files.length)return onPackPicked(el.files);
if(c==='fbr'){const b=el.value;$('#f_ch').innerHTML=`<option value="">${t('unclassified')}</option>`+opts_(R.chapters.filter(x=>x.branch_id===b),'',x=>x.name);return}
if(c==='pimp'){const f=el.files[0];el.value='';if(f)importProgress(f);return}
if(c==='src'){S.src=el.value;S.br=null}else if(c==='zoom'){S.zoom=+el.value;saveSet();return}
else if(c==='goal'){S.goal=Math.max(1,Math.min(1000,Math.round(+el.value)||20));saveSet();render();return}else if(c==='dpart'){S.dpart=+el.value;S.part=S.dpart;saveSet();return}else if(c==='dsrc'){S.dsrc=el.value;S.src=S.dsrc||'all';S.lib.src=S.dsrc;S.br=S.dbr||null;saveSet();return}else if(c==='dbr'){S.dbr=el.value;S.br=S.dbr||null;S.lib.br=S.dbr;S.lib.ch='';saveSet();return}
else if(c==='lsrc')S.lib.src=el.value;else if(c==='lbr'){S.lib.br=el.value;S.lib.ch=''}else if(c==='lch')S.lib.ch=el.value;else if(c==='lst')S.lib.st=el.value;else return;
S.lib.n=60;render()});
document.addEventListener('keydown',e=>{if(S.sheet||S.dlg){if(e.key==='Escape'){S.dlg?dno():closeSheet()}if(e.key==='Enter'&&S.dlg&&e.target.tagName==='INPUT')dyes();return}
 if(S.page!=='practice'||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;const q=curQ();if(!q)return;const nx=S.lang==='ar'?'ArrowLeft':'ArrowRight',pv=S.lang==='ar'?'ArrowRight':'ArrowLeft';
 if(e.key===nx)act('skip');else if(e.key===pv)act('prev');else if(e.key==='Enter')act(stOf(q).rev?'next':'ans');else{const l=e.key.toUpperCase();if(letters(q).includes(l))act('sel',l)}});
matchMedia('(prefers-color-scheme: dark)').addEventListener&&matchMedia('(prefers-color-scheme: dark)').addEventListener('change',applyUI);
if('serviceWorker'in navigator&&!DEMO&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
boot();

/* block double-tap zoom, keep pinch zoom */
(function(){let last=0;const skip='button,a,input,select,textarea,label,summary,[data-a]';
document.addEventListener('touchend',function(e){if(e.touches.length||e.changedTouches.length!==1)return;const n=Date.now();
if(n-last<350&&!(e.target.closest&&e.target.closest(skip)))e.preventDefault();last=n},{passive:false});
document.addEventListener('dblclick',function(e){if(!(e.target.closest&&e.target.closest('input,textarea,select')))e.preventDefault()},{passive:false})})();

/* landscape phones: hide the bottom action bar while scrolling down, show it again on scroll up / at the end */
(function(){const last=new WeakMap();let lw=0;
const PH=matchMedia('(orientation:landscape) and (max-height:500px)');
document.addEventListener('scroll',function(e){if(S.page!=='practice'||!PH.matches)return;const d=e.target===document?document.scrollingElement:e.target;if(!d||d.scrollTop===undefined)return;
 const y=d.scrollTop,p=last.has(d)?last.get(d):y;last.set(d,y);const dy=y-p,end=y+d.clientHeight>=d.scrollHeight-12;
 if(y<40||end||dy<-6)document.body.classList.remove('abhide');else if(dy>6)document.body.classList.add('abhide')},true)})();
