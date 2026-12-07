(() => {
    const PUBLIC_ROOM_ID = 'PUBLIC';
    const FOCUS_SECONDS = 45 * 60;
    const BREAK_SECONDS = 10 * 60;
    const PRESENCE_HEARTBEAT_MS = 25_000;
    const ACTIVE_WINDOW_MS = 75_000;
    const REACTION_VISIBLE_MS = 8_000;
    const ALLOWED_REACTIONS = new Set(['👏', '🔥', '💪']);
    const PRIVATE_CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const ids = [
        'roomPresenceCount', 'roomPresenceLabel', 'roomOpenButton', 'studyRoomOverlay', 'studyRoomCloseButton',
        'studyRoomStatus', 'studyRoomLobby', 'studyRoomActive', 'studyRoomIntro', 'joinPublicRoomButton',
        'joinPrivateRoomForm', 'studyRoomCodeLabel', 'studyRoomCodeInput', 'joinPrivateRoomButton',
        'createPrivateRoomButton', 'publicRoomCardTitle', 'publicRoomCardMeta', 'createRoomCardTitle',
        'createRoomCardMeta', 'studyRoomLoginHint', 'studyRoomKicker', 'studyRoomDialogTitle',
        'activeStudyRoomName', 'activeStudyRoomCode', 'copyStudyRoomLinkButton', 'shareStudyRoomButton',
        'studyRoomLiveLabel', 'studyRoomSyncLabel', 'studyRoomPhaseLabel', 'studyRoomCountdown',
        'studyRoomTimerHint', 'studyRoomTimerRing', 'studyRoomTimerPanel', 'studyRoomProgressBar',
        'studyRoomRoundLabel', 'studyRoomSessionCaption', 'studyRoomStartButton', 'studyRoomStartLabel',
        'studyRoomPauseButton', 'studyRoomPauseLabel', 'studyRoomResumeButton', 'studyRoomResumeLabel',
        'studyRoomResetButton', 'studyRoomManagerPill', 'studyRoomManagerHint', 'studyRoomTimerControls',
        'studyRoomImmersiveButton', 'studyRoomImmersiveLabel', 'studyRoomParticipantsTitle', 'studyRoomParticipantsCount',
        'studyRoomParticipants', 'studyRoomCheerLabel', 'studyRoomPeopleEyebrow', 'studyRoomCheerEyebrow',
        'studyRoomReactionPopups', 'leaveStudyRoomButton', 'studyRoomPersonalPanel', 'studyRoomPersonalEyebrow',
        'studyRoomPersonalTitle', 'studyRoomPersonalStatus', 'studyRoomPersonalCountdown', 'studyRoomPersonalHint',
        'studyRoomPersonalStartButton', 'studyRoomPersonalStartLabel', 'studyRoomPersonalPauseButton',
        'studyRoomPersonalPauseLabel', 'studyRoomPersonalResumeButton', 'studyRoomPersonalResumeLabel',
        'studyRoomPersonalResetButton', 'studyRoomShareAchievements', 'studyRoomShareAchievementsLabel',
        'studyRoomProfilePrivacy', 'studyRoomProfileOverlay', 'studyRoomProfileTitle', 'studyRoomProfileEyebrow',
        'studyRoomProfileIntro', 'studyRoomProfileStats', 'studyRoomProfileBadges', 'studyRoomProfileCloseButton'
    ];
    const el = Object.fromEntries(ids.map(id => [id, document.getElementById(id)]));

    const copy = {
        ar: {
            presenceLabel: 'طلاب متصلون للمذاكرة', roomButton: 'غرف المذاكرة', kicker: 'مذاكرة هادئة معًا',
            title: 'غرف المذاكرة الجماعية', intro: 'ذاكروا معًا بمؤقت متزامن، وشجّعوا بعضكم بتفاعلات سريعة.',
            publicJoin: 'دخول غرفة المذاكرة العامة · ٤٥/١٠', codeLabel: 'أدخل رمز غرفة خاصة', join: 'انضمام',
            create: 'إنشاء غرفة خاصة', loginHint: 'سجّل الدخول للمشاركة في غرف المذاكرة ومزامنة حضورك.',
            publicCardTitle: 'غرفة المذاكرة العامة', publicCardMeta: 'انضم إلى جلسة تركيز مشتركة ٤٥/١٠',
            createCardTitle: 'أنشئ غرفة لأصدقائك', createCardMeta: 'رمز خاص ورابط دعوة قابل للمشاركة',
            publicRoom: 'غرفة المذاكرة العامة', privateRoom: 'غرفة خاصة', copyLink: 'نسخ رابط الدعوة',
            focus: 'جلسة تركيز', break: 'استراحة', idle: 'جاهز للبدء', paused: 'متوقف مؤقتًا',
            start: 'ابدأوا التركيز', pause: 'إيقاف مؤقت', resume: 'استئناف الجلسة', reset: 'إعادة ضبط المؤقت',
            pausedHint: 'المؤقت متوقف مؤقتًا للجميع', idleHint: 'ابدأوا عندما يكون الجميع مستعدًا',
            focusHint: 'أبعدوا المشتتات وركّزوا معًا', breakHint: 'خذوا استراحة قصيرة ثم عودوا بنشاط',
            live: 'غرفة مباشرة', sync: 'مزامن للجميع', round: count => `الجولة ${Number(count).toLocaleString('ar-EG')}`,
            managerPill: '👑 أنت مدير الغرفة', managerHint: 'يدير المؤقت المشترك منشئ الغرفة فقط',
            managerOnlyHint: 'المؤقت المشترك بإدارة منشئ الغرفة', immersive: 'ملء الشاشة', exitImmersive: 'إنهاء ملء الشاشة',
            personalEyebrow: 'على راحتك', personalTitle: 'مؤقتي الشخصي', personalReady: 'مستعد',
            personalFocus: '🔥 يذاكر الآن', personalBreak: '☕ في استراحة', personalPaused: '⏸ متوقف',
            personalIdleHint: 'ابدأ أو أوقف مؤقتك دون التأثير على الآخرين', personalFocusHint: 'جلسة تركيزك الشخصية',
            personalBreakHint: 'استراحتك الشخصية', personalPausedHint: 'مؤقتك متوقف مؤقتًا',
            personalStart: 'ابدأ', personalPause: 'إيقاف مؤقت', personalResume: 'استئناف', personalReset: 'إعادة ضبط مؤقتي الشخصي',
            personalStartMessage: 'بدأ مؤقتك الشخصي.', personalPauseMessage: 'أوقفت مؤقتك الشخصي مؤقتًا.',
            personalResumeMessage: 'استؤنف مؤقتك الشخصي.', personalResetMessage: 'أُعيد مؤقتك الشخصي إلى البداية.',
            personalFocusAlarm: 'انتهت جلسة تركيزك. حان وقت الاستراحة ☕', personalBreakAlarm: 'انتهت استراحتك. وقت العودة للتركيز 🔥',
            sharedFocusAlarm: 'انتهت جلسة التركيز المشتركة. بدأت الاستراحة ☕', sharedBreakAlarm: 'انتهت الاستراحة المشتركة. عاد وقت التركيز 🔥',
            shareAchievements: 'أشارك ملخص إنجازاتي مع أعضاء الغرفة',
            profilePrivacy: 'لا يظهر الملخص إلا داخل هذه الغرفة عند تفعيل المشاركة.',
            profileEyebrow: 'إنجازات داخل الغرفة', profileIntro: 'ملخص اختياري شاركه هذا الطالب مع أعضاء الغرفة.',
            profileSelfIntro: 'هذا ملخصك الشخصي؛ لن يظهر للآخرين إلا عند تفعيل المشاركة.',
            profilePrivate: 'لم يفعّل هذا الطالب مشاركة إنجازاته.', profilePoints: 'النقاط', profileHours: 'ساعات تركيز',
            profileTasks: 'مهام مكتملة', profileDays: 'أيام مذاكرة', profileStreak: 'أيام متتالية',
            badgePoints: 'جامع نقاط', badgeHours: 'تركيز مستمر', badgeTasks: 'منجز مهام', badgeDays: 'ملتزم بالمذاكرة',
            manager: 'مدير الغرفة', profileClose: 'إغلاق الملف الشخصي',
            sessionCaption: '٤٥ دقيقة تركيز · ١٠ دقائق استراحة', peopleEyebrow: 'نذاكر معًا',
            cheerEyebrow: 'تواصل بلا تشتيت', shareWhatsApp: 'واتساب', inviteShareText: 'انضم إليّ في غرفة المذاكرة الخاصة برمز',
            focusRunning: 'جلسة التركيز متزامنة', breakRunning: 'الاستراحة متزامنة', participants: 'المشاركون الآن',
            cheer: 'شجّعهم بهدوء', leave: 'مغادرة الغرفة', close: 'إغلاق غرف المذاكرة',
            statusOnline: count => `${count} متصلون الآن`, loginRequired: 'سجّل الدخول أولًا لاستخدام غرف المذاكرة.',
            loading: 'جارٍ الاتصال بغرفة المذاكرة…', joined: 'أنت الآن في الغرفة. ابدأوا التركيز معًا.',
            copied: 'تم نسخ رابط الدعوة.', copyFailed: 'تعذر النسخ تلقائيًا؛ يمكنك نسخ الرابط من شريط العنوان.',
            codeInvalid: 'أدخل رمزًا من ٦ أحرف وأرقام.', roomMissing: 'لم نعثر على غرفة بهذا الرمز.',
            roomError: 'تعذر الاتصال بالغرفة. تحقق من الاتصال وقواعد Firestore ثم أعد المحاولة.',
            publicError: 'تعذر فتح غرفة المذاكرة العامة. انشر قواعد Firestore المحدّثة.',
            createError: 'تعذر إنشاء غرفة خاصة. حاول مرة أخرى.', timerStarted: 'بدأت جلسة التركيز للجميع.',
            timerPausedMessage: 'توقف مؤقت الغرفة للجميع.', timerResumedMessage: 'استؤنفت الجلسة للجميع.', timerResetMessage: 'أُعيد المؤقت إلى بداية جلسة التركيز.',
            reward: 'أكملت جلسة الغرفة! +١٠ نقاط 🪙', roomReady: 'غرفة المذاكرة جاهزة.',
            reactionError: 'تعذر إرسال التفاعل الآن.', focusStatus: '🔥 يركز الآن', breakStatus: '☕ في استراحة', pausedStatus: '⏸ متوقف مؤقتًا', idleStatus: '⏳ يستعد',
            you: 'أنت', participantFallback: 'طالب', noParticipants: 'أنت أول من وصل. ادعُ أصدقاءك للانضمام.',
            closeError: 'تعذر تحديث الحضور الآن.',
            reactionNames: { '👏': 'أحسنت', '🔥': 'حماس', '💪': 'قوة' }
        },
        en: {
            presenceLabel: 'Students here to study', roomButton: 'Study rooms', kicker: 'Quiet study together',
            title: 'Collaborative study rooms', intro: 'Study with a shared timer and encourage each other with quick reactions.',
            publicJoin: 'Join public study hall · 45/10', codeLabel: 'Enter a private room code', join: 'Join',
            create: 'Create a private room', loginHint: 'Sign in to join study rooms and sync your presence.',
            publicCardTitle: 'Public study hall', publicCardMeta: 'Join a shared 45/10 focus session',
            createCardTitle: 'Make a room for friends', createCardMeta: 'A private code and a shareable invite link',
            publicRoom: 'Public study hall', privateRoom: 'Private room', copyLink: 'Copy invite link',
            focus: 'Focus session', break: 'Break', idle: 'Ready to begin', paused: 'Paused',
            start: 'Start focusing together', pause: 'Pause timer', resume: 'Resume session', reset: 'Reset timer',
            pausedHint: 'The shared timer is paused', idleHint: 'Start when everyone is ready',
            focusHint: 'Put distractions away and focus together', breakHint: 'Take a short break, then come back fresh',
            live: 'Live study room', sync: 'Synced for everyone', round: count => `Round ${Number(count).toLocaleString('en')}`,
            managerPill: '👑 You manage this room', managerHint: 'Only the room creator manages the shared timer',
            managerOnlyHint: 'The room creator manages the shared timer', immersive: 'Full screen', exitImmersive: 'Exit full screen',
            personalEyebrow: 'At your own pace', personalTitle: 'My personal timer', personalReady: 'Ready',
            personalFocus: '🔥 Studying now', personalBreak: '☕ On a break', personalPaused: '⏸ Paused',
            personalIdleHint: 'Start or pause your timer without affecting anyone else', personalFocusHint: 'Your personal focus session',
            personalBreakHint: 'Your personal break', personalPausedHint: 'Your timer is paused',
            personalStart: 'Start', personalPause: 'Pause', personalResume: 'Resume', personalReset: 'Reset my personal timer',
            personalStartMessage: 'Your personal timer has started.', personalPauseMessage: 'Your personal timer is paused.',
            personalResumeMessage: 'Your personal timer has resumed.', personalResetMessage: 'Your personal timer is reset.',
            personalFocusAlarm: 'Your focus session is complete. Time for a break ☕', personalBreakAlarm: 'Your break is over. Time to focus 🔥',
            sharedFocusAlarm: 'The shared focus session is over. Break time ☕', sharedBreakAlarm: 'The shared break is over. Back to focus 🔥',
            shareAchievements: 'Share my study summary with room members',
            profilePrivacy: 'Your summary appears only in this room when sharing is enabled.',
            profileEyebrow: 'Study room achievements', profileIntro: 'An optional summary this student shared with room members.',
            profileSelfIntro: 'This is your personal summary; others see it only when you enable sharing.',
            profilePrivate: 'This student has not enabled achievement sharing.', profilePoints: 'Points', profileHours: 'Focus hours',
            profileTasks: 'Tasks completed', profileDays: 'Study days', profileStreak: 'Day streak',
            badgePoints: 'Point collector', badgeHours: 'Focused learner', badgeTasks: 'Task finisher', badgeDays: 'Study regular',
            manager: 'Room manager', profileClose: 'Close profile',
            sessionCaption: '45 minutes focus · 10 minutes break', peopleEyebrow: 'Studying together',
            cheerEyebrow: 'Quiet encouragement', shareWhatsApp: 'WhatsApp', inviteShareText: 'Join my private study room with code',
            focusRunning: 'Shared focus session', breakRunning: 'Shared break', participants: 'Here now',
            cheer: 'Send a quiet cheer', leave: 'Leave room', close: 'Close study rooms',
            statusOnline: count => `${count} online now`, loginRequired: 'Sign in to use study rooms.',
            loading: 'Connecting to the study room…', joined: 'You joined the room. Start focusing together.',
            copied: 'Invite link copied.', copyFailed: 'Copy failed. You can copy the link from the address bar.',
            codeInvalid: 'Enter a 6 character code.', roomMissing: 'No room was found with that code.',
            roomError: 'Could not connect. Check your connection and Firestore rules, then try again.',
            publicError: 'Could not open the public hall. Publish the updated Firestore rules.',
            createError: 'Could not create a private room. Try again.', timerStarted: 'The shared focus session has started.',
            timerPausedMessage: 'The shared room timer is paused.', timerResumedMessage: 'The shared session has resumed.', timerResetMessage: 'The timer is reset to the start of a focus session.',
            reward: 'Room session complete! +10 points 🪙', roomReady: 'Study room ready.',
            reactionError: 'Could not send that reaction.', focusStatus: '🔥 Focusing now', breakStatus: '☕ On a break', pausedStatus: '⏸ Paused', idleStatus: '⏳ Getting ready',
            you: 'You', participantFallback: 'Student', noParticipants: 'You are first here. Invite friends to join.',
            closeError: 'Could not update your presence right now.',
            reactionNames: { '👏': 'Nice work', '🔥': 'Great focus', '💪': 'You can do it' }
        }
    };

    let db = null;
    let auth = null;
    let user = null;
    let ownPresenceRef = null;
    let ownParticipantRef = null;
    let ownMemberRef = null;
    let globalPresenceSessionId = '';
    let globalPresenceOwnerUid = '';
    let roomRef = null;
    let roomCode = '';
    let roomData = null;
    let roomUnsubscribe = null;
    let membersUnsubscribe = null;
    let memberCleanupUnsubscribe = null;
    let reactionsUnsubscribe = null;
    let presenceUnsubscribe = null;
    let presenceHeartbeat = null;
    let participantHeartbeat = null;
    let roomClock = null;
    let latestPresenceDocs = [];
    let latestMemberDocs = [];
    let latestReactionDocs = [];
    let rewardAttemptAt = new Map();
    let settledRewardSessions = new Set();
    let lastReactionCleanupAt = 0;
    let advanceInProgress = false;
    let timerActionInProgress = false;
    let personalTimerPhase = 'idle';
    let personalTimerPaused = false;
    let personalTimerRemainingSeconds = FOCUS_SECONDS;
    let personalTimerStartedAt = null;
    let personalTimerEndsAt = null;
    let personalTimerSessionId = '';
    let personalCompletedFocusCount = 0;
    let personalTimerAdvancing = false;
    let personalTimerActionInProgress = false;
    let participantJoinedAt = null;
    let shareAchievements = false;
    let immersiveDismissedUntilIdle = false;
    let lastRenderedSharedPhase = 'idle';
    let language = readLanguage();

    function readLanguage() {
        return localStorage.getItem('userLang') === 'en' ? 'en' : 'ar';
    }

    function t(key) {
        return copy[language][key];
    }

    function setStatus(message, isError = false) {
        if (!el.studyRoomStatus) return;
        el.studyRoomStatus.textContent = message || '';
        el.studyRoomStatus.dataset.state = isError ? 'error' : 'normal';
    }

    function toMillis(value) {
        if (value && typeof value.toMillis === 'function') return value.toMillis();
        if (value instanceof Date) return value.getTime();
        return Number(value) || 0;
    }

    function ensureSessionId() {
        const ownerUid = user?.uid || 'guest';
        if (!globalPresenceSessionId || globalPresenceOwnerUid !== ownerUid) {
            globalPresenceOwnerUid = ownerUid;
            globalPresenceSessionId = createId();
        }
        return globalPresenceSessionId;
    }

    function safeNickname() {
        const nickname = String(localStorage.getItem('userName') || '').replace(/[<>\u0000-\u001f]/g, '').trim();
        if (nickname) return nickname.slice(0, 28);
        return `${t('participantFallback')} ${String(user?.uid || '').slice(0, 4)}`;
    }

    function parseStoredJson(key, fallback) {
        try {
            const value = JSON.parse(localStorage.getItem(key) || 'null');
            return value === null ? fallback : value;
        } catch (error) {
            return fallback;
        }
    }

    function getAchievementSummary() {
        const focusLog = parseStoredJson('focusLog', {});
        const entries = focusLog && typeof focusLog === 'object' && !Array.isArray(focusLog) ? Object.entries(focusLog) : [];
        const focusSeconds = entries.reduce((total, [, value]) => {
            const seconds = Number(value);
            return total + (Number.isFinite(seconds) && seconds > 0 ? seconds : 0);
        }, 0);
        const taskData = parseStoredJson('surgeonTasks', []);
        const completedTasks = Array.isArray(taskData) ? taskData.filter(task => task && task.done === true).length : 0;
        const activeDays = new Set(entries.filter(([, value]) => Number(value) > 0).map(([day]) => day));
        const now = new Date();
        const localDay = date => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
        const cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        if (!activeDays.has(localDay(cursor))) cursor.setDate(cursor.getDate() - 1);
        let streak = 0;
        while (activeDays.has(localDay(cursor)) && streak < 3650) {
            streak += 1;
            cursor.setDate(cursor.getDate() - 1);
        }
        const safeInt = (value, maximum) => Math.min(maximum, Math.max(0, Math.floor(Number(value) || 0)));
        return {
            points: safeInt(localStorage.getItem('userPoints'), 1_000_000_000),
            focusMinutes: safeInt(focusSeconds / 60, 10_000_000),
            studyDays: Math.min(activeDays.size, 10_000),
            completedTasks: Math.min(completedTasks, 100_000),
            streak: Math.min(streak, 3650)
        };
    }

    function achievementsSharingKey() {
        return `studyRoomShareAchievements:${user?.uid || 'guest'}:${roomCode || 'none'}`;
    }

    function personalStatus(phase = personalTimerPhase, paused = personalTimerPaused) {
        if (paused && phase !== 'idle') return 'paused';
        return ['focus', 'break'].includes(phase) ? phase : 'idle';
    }

    function enterImmersive(requestNative = false) {
        immersiveDismissedUntilIdle = false;
        el.studyRoomOverlay.classList.add('is-immersive');
        el.studyRoomImmersiveButton.setAttribute('aria-pressed', 'true');
        el.studyRoomImmersiveLabel.textContent = t('exitImmersive');
        if (requestNative && document.fullscreenElement !== el.studyRoomOverlay && el.studyRoomOverlay.requestFullscreen) {
            el.studyRoomOverlay.requestFullscreen().catch(() => {});
        }
    }

    function exitImmersive(markDismissed = true) {
        if (markDismissed) immersiveDismissedUntilIdle = true;
        el.studyRoomOverlay.classList.remove('is-immersive');
        el.studyRoomImmersiveButton.setAttribute('aria-pressed', 'false');
        el.studyRoomImmersiveLabel.textContent = t('immersive');
        if (document.fullscreenElement === el.studyRoomOverlay) document.exitFullscreen?.().catch(() => {});
    }

    function syncImmersiveState(phase) {
        if (phase === 'idle') {
            if (lastRenderedSharedPhase !== 'idle') {
                immersiveDismissedUntilIdle = false;
                exitImmersive(false);
            }
            lastRenderedSharedPhase = 'idle';
            return;
        }
        lastRenderedSharedPhase = phase;
        if (immersiveDismissedUntilIdle) return;
        enterImmersive(false);
    }

    function renderStaticText() {
        language = readLanguage();
        if (!el.studyRoomOverlay) return;
        el.roomPresenceLabel.textContent = t('presenceLabel');
        el.roomOpenButton.textContent = t('roomButton');
        el.studyRoomKicker.textContent = t('kicker');
        el.studyRoomDialogTitle.textContent = t('title');
        el.studyRoomIntro.textContent = t('intro');
        el.publicRoomCardTitle.textContent = t('publicCardTitle');
        el.publicRoomCardMeta.textContent = t('publicCardMeta');
        el.studyRoomCodeLabel.textContent = t('codeLabel');
        el.joinPrivateRoomButton.textContent = t('join');
        el.createRoomCardTitle.textContent = t('createCardTitle');
        el.createRoomCardMeta.textContent = t('createCardMeta');
        el.studyRoomLoginHint.textContent = t('loginHint');
        el.copyStudyRoomLinkButton.textContent = t('copyLink');
        el.shareStudyRoomButton.textContent = t('shareWhatsApp');
        el.studyRoomParticipantsTitle.textContent = t('participants');
        el.studyRoomCheerLabel.textContent = t('cheer');
        el.studyRoomLiveLabel.textContent = t('live');
        el.studyRoomSyncLabel.textContent = t('sync');
        el.studyRoomStartLabel.textContent = t('start');
        el.studyRoomPauseLabel.textContent = t('pause');
        el.studyRoomResumeLabel.textContent = t('resume');
        el.studyRoomResetButton.setAttribute('aria-label', t('reset'));
        el.studyRoomResetButton.title = t('reset');
        el.studyRoomManagerPill.textContent = t('managerPill');
        el.studyRoomManagerHint.textContent = t('managerHint');
        el.studyRoomImmersiveLabel.textContent = t(el.studyRoomOverlay.classList.contains('is-immersive') ? 'exitImmersive' : 'immersive');
        el.studyRoomPersonalEyebrow.textContent = t('personalEyebrow');
        el.studyRoomPersonalTitle.textContent = t('personalTitle');
        el.studyRoomPersonalStartLabel.textContent = t('personalStart');
        el.studyRoomPersonalPauseLabel.textContent = t('personalPause');
        el.studyRoomPersonalResumeLabel.textContent = t('personalResume');
        el.studyRoomPersonalResetButton.setAttribute('aria-label', t('personalReset'));
        el.studyRoomPersonalResetButton.title = t('personalReset');
        el.studyRoomShareAchievementsLabel.textContent = t('shareAchievements');
        el.studyRoomProfilePrivacy.textContent = t('profilePrivacy');
        el.studyRoomProfileEyebrow.textContent = t('profileEyebrow');
        el.studyRoomProfileCloseButton.setAttribute('aria-label', t('profileClose'));
        el.studyRoomPeopleEyebrow.textContent = t('peopleEyebrow');
        el.studyRoomCheerEyebrow.textContent = t('cheerEyebrow');
        el.studyRoomSessionCaption.textContent = t('sessionCaption');
        el.leaveStudyRoomButton.textContent = t('leave');
        el.studyRoomCloseButton.setAttribute('aria-label', t('close'));
        document.querySelectorAll('[data-room-reaction]').forEach(button => {
            const reactionLabel = copy[language].reactionNames[button.dataset.roomReaction];
            button.title = reactionLabel;
            button.setAttribute('aria-label', reactionLabel);
        });
        renderPresenceCount();
        renderRoom();
    }

    function openDialog() {
        el.studyRoomOverlay.hidden = false;
        document.body.classList.add('study-room-open');
        if (!user) {
            el.studyRoomLoginHint.hidden = false;
            setStatus(t('loginRequired'));
        }
        el.studyRoomCloseButton.focus();
    }

    function closeDialog() {
        el.studyRoomOverlay.hidden = true;
        document.body.classList.remove('study-room-open');
        if (roomCode) leaveRoom(false);
    }

    function setLobbyView() {
        closeParticipantProfile();
        exitImmersive(false);
        el.studyRoomLobby.hidden = false;
        el.studyRoomActive.hidden = true;
        el.studyRoomLoginHint.hidden = Boolean(user);
        el.copyStudyRoomLinkButton.hidden = true;
        renderMembers();
    }

    function setActiveView() {
        el.studyRoomLobby.hidden = true;
        el.studyRoomActive.hidden = false;
        el.copyStudyRoomLinkButton.hidden = roomCode === PUBLIC_ROOM_ID;
        el.shareStudyRoomButton.hidden = roomCode === PUBLIC_ROOM_ID;
    }

    function renderPresenceCount() {
        if (!el.roomPresenceCount) return;
        if (!user || !latestPresenceDocs.length) {
            el.roomPresenceCount.textContent = user ? '0' : '—';
            return;
        }
        const cutoff = Date.now() - ACTIVE_WINDOW_MS;
        const activeUsers = new Set(latestPresenceDocs
            .filter(item => toMillis(item.data.lastSeen) >= cutoff)
            .map(item => item.data.uid)
            .filter(Boolean));
        el.roomPresenceCount.textContent = String(activeUsers.size);
        if (!el.studyRoomStatus.textContent && !roomCode) setStatus(copy[language].statusOnline(activeUsers.size));
    }

    function updatePresence() {
        if (!db || !user) return Promise.resolve();
        if (!ownPresenceRef) ownPresenceRef = db.collection('activeStudyPresence').doc(ensureSessionId());
        return ownPresenceRef.set({
            uid: user.uid,
            lastSeen: firebase.firestore.Timestamp.now()
        }, { merge: true });
    }

    function subscribeGlobalPresence() {
        if (presenceUnsubscribe) presenceUnsubscribe();
        presenceUnsubscribe = db.collection('activeStudyPresence').onSnapshot(snapshot => {
            latestPresenceDocs = snapshot.docs.map(doc => ({ id: doc.id, ref: doc.ref, data: doc.data() }));
            renderPresenceCount();
            const staleBefore = Date.now() - 2 * 60_000;
            latestPresenceDocs.forEach(item => {
                if (item.data.uid !== user?.uid && toMillis(item.data.lastSeen) < staleBefore) {
                    item.ref.delete().catch(() => {});
                }
            });
        }, error => {
            console.warn('Study room presence listener error:', error);
            el.roomPresenceCount.textContent = '—';
        });
        updatePresence().catch(error => console.warn('Study room presence heartbeat error:', error));
        presenceHeartbeat = window.setInterval(() => {
            updatePresence().catch(error => console.warn('Study room presence heartbeat error:', error));
            renderPresenceCount();
        }, PRESENCE_HEARTBEAT_MS);
    }

    function stopGlobalPresence(removeOwn = false) {
        if (presenceHeartbeat) window.clearInterval(presenceHeartbeat);
        presenceHeartbeat = null;
        if (presenceUnsubscribe) presenceUnsubscribe();
        presenceUnsubscribe = null;
        latestPresenceDocs = [];
        if (removeOwn && ownPresenceRef) {
            ownPresenceRef.delete().catch(() => {});
            globalPresenceSessionId = '';
            globalPresenceOwnerUid = '';
        }
        ownPresenceRef = null;
        renderPresenceCount();
    }

    function roomDocument(code, ownerUid = user?.uid) {
        const now = firebase.firestore.Timestamp.now();
        return {
            roomCode: code,
            roomType: code === PUBLIC_ROOM_ID ? 'public' : 'private',
            ownerUid: ownerUid || '',
            timerPhase: 'idle',
            timerPaused: false,
            timerRemainingSeconds: FOCUS_SECONDS,
            completedFocusCount: 0,
            timerStartedAt: null,
            timerEndsAt: null,
            timerSessionId: '',
            lastCompletedFocusSessionId: '',
            lastCompletedFocusStartedAt: null,
            lastCompletedAt: null,
            createdAt: now,
            updatedAt: now
        };
    }

    async function ensurePublicRoom() {
        const ref = db.collection('studyRooms').doc(PUBLIC_ROOM_ID);
        await db.runTransaction(async transaction => {
            const snapshot = await transaction.get(ref);
            if (!snapshot.exists) transaction.set(ref, roomDocument(PUBLIC_ROOM_ID));
        });
        return ref;
    }

    function makePrivateCode() {
        let code = '';
        for (let index = 0; index < 6; index += 1) {
            code += PRIVATE_CODE_CHARS[Math.floor(Math.random() * PRIVATE_CODE_CHARS.length)];
        }
        return code;
    }

    async function createPrivateRoom() {
        if (!user) return setStatus(t('loginRequired'), true);
        el.createPrivateRoomButton.disabled = true;
        setStatus(t('loading'));
        try {
            let createdRef = null;
            for (let attempt = 0; attempt < 6 && !createdRef; attempt += 1) {
                const code = makePrivateCode();
                const candidate = db.collection('studyRooms').doc(code);
                const created = await db.runTransaction(async transaction => {
                    const snapshot = await transaction.get(candidate);
                    if (snapshot.exists) return false;
                    transaction.set(candidate, roomDocument(code, user.uid));
                    return true;
                });
                if (created) createdRef = candidate;
            }
            if (!createdRef) throw new Error('Could not allocate room code');
            await enterRoom(createdRef.id);
        } catch (error) {
            console.warn('Study room creation error:', error);
            setStatus(t('createError'), true);
        } finally {
            el.createPrivateRoomButton.disabled = false;
        }
    }

    async function joinPublicRoom() {
        if (!user) return setStatus(t('loginRequired'), true);
        el.joinPublicRoomButton.disabled = true;
        setStatus(t('loading'));
        try {
            const ref = await ensurePublicRoom();
            await enterRoom(ref.id);
        } catch (error) {
            console.warn('Public study room error:', error);
            setStatus(t('publicError'), true);
        } finally {
            el.joinPublicRoomButton.disabled = false;
        }
    }

    async function joinPrivateRoom(code) {
        if (!user) return setStatus(t('loginRequired'), true);
        const normalized = String(code || '').trim().toUpperCase();
        if (!/^[A-Z0-9]{6}$/.test(normalized)) return setStatus(t('codeInvalid'), true);
        await enterRoom(normalized);
    }

    async function enterRoom(code) {
        if (!user) return setStatus(t('loginRequired'), true);
        setStatus(t('loading'));
        try {
            const ref = db.collection('studyRooms').doc(code);
            const snapshot = await ref.get();
            if (!snapshot.exists) return setStatus(t('roomMissing'), true);
            const data = snapshot.data();
            if ((code === PUBLIC_ROOM_ID && data.roomType !== 'public')
                || (code !== PUBLIC_ROOM_ID && data.roomType !== 'private')) return setStatus(t('roomMissing'), true);

            if (roomCode) leaveRoom(false);
            roomCode = code;
            roomRef = ref;
            roomData = data;
            const participantId = createId();
            ownParticipantRef = ref.collection('participants').doc(participantId);
            const memberRef = ref.collection('members').doc(participantId);
            const now = firebase.firestore.Timestamp.now();
            participantJoinedAt = now;
            personalTimerPhase = 'idle';
            personalTimerPaused = false;
            personalTimerRemainingSeconds = FOCUS_SECONDS;
            personalTimerStartedAt = null;
            personalTimerEndsAt = null;
            personalTimerSessionId = '';
            personalTimerAdvancing = false;
            shareAchievements = localStorage.getItem(achievementsSharingKey()) === 'true';
            immersiveDismissedUntilIdle = false;
            lastRenderedSharedPhase = 'idle';
            el.studyRoomShareAchievements.checked = shareAchievements;
            ownMemberRef = memberRef;
            await ref.collection('roomAccess').doc(user.uid).set({
                uid: user.uid,
                joinedAt: firebase.firestore.FieldValue.serverTimestamp(),
                lastSeen: now
            }, { merge: true });
            await memberRef.set({
                uid: user.uid,
                displayName: safeNickname(),
                joinedAt: firebase.firestore.FieldValue.serverTimestamp(),
                lastSeen: now,
                active: true
            });
            await writeParticipant();
            startRoomListeners();
            setActiveView();
            setStatus(t('joined'));
            renderRoom();
        } catch (error) {
            console.warn('Study room join error:', error);
            roomCode = '';
            roomRef = null;
            ownParticipantRef = null;
            ownMemberRef = null;
            setLobbyView();
            setStatus(error?.code === 'permission-denied' ? t('roomError') : t('roomError'), true);
        }
    }

    function writeParticipant() {
        if (!roomRef || !user || !ownParticipantRef) return Promise.resolve();
        const now = firebase.firestore.Timestamp.now();
        const summary = shareAchievements ? getAchievementSummary() : { points: 0, focusMinutes: 0, studyDays: 0, completedTasks: 0, streak: 0 };
        const payload = {
            uid: user.uid,
            displayName: safeNickname(),
            status: personalStatus(),
            lastSeen: now,
            joinedAt: participantJoinedAt || now,
            personalPhase: personalTimerPhase,
            personalPaused: personalTimerPaused,
            personalRemainingSeconds: Math.max(0, Math.floor(personalTimerRemainingSeconds)),
            personalStartedAt: personalTimerStartedAt,
            personalEndsAt: personalTimerEndsAt,
            personalSessionId: personalTimerSessionId,
            personalCompletedFocusCount,
            shareAchievements,
            achievementPoints: summary.points,
            achievementFocusMinutes: summary.focusMinutes,
            achievementStudyDays: summary.studyDays,
            achievementCompletedTasks: summary.completedTasks,
            achievementStreak: summary.streak
        };
        const memberRef = ownMemberRef;
        return Promise.all([
            ownParticipantRef.set({ ...payload, joinedAt: participantJoinedAt || now }, { merge: true }),
            memberRef.set({ uid: user.uid, displayName: safeNickname(), lastSeen: now, active: true }, { merge: true })
        ]);
    }

    function startRoomListeners() {
        clearRoomListeners();
        roomUnsubscribe = roomRef.onSnapshot(snapshot => {
            if (!snapshot.exists) {
                setStatus(t('roomMissing'), true);
                leaveRoom(false);
                return;
            }
            const previousRoomData = roomData;
            roomData = snapshot.data();
            const sharedPhaseChanged = previousRoomData
                && ['focus', 'break'].includes(previousRoomData.timerPhase)
                && ['focus', 'break'].includes(roomData.timerPhase)
                && previousRoomData.timerSessionId !== roomData.timerSessionId;
            if (sharedPhaseChanged) {
                window.playAlarm?.();
                setStatus(t(roomData.timerPhase === 'break' ? 'sharedFocusAlarm' : 'sharedBreakAlarm'));
            }
            setActiveView();
            renderRoom();
            maybeClaimRoomReward(roomData).catch(error => console.warn('Study room reward error:', error));
            if (roomData.timerPhase !== 'idle' && roomData.timerPaused !== true) advanceExpiredTimer();
        }, error => {
            console.warn('Study room listener error:', error);
            setStatus(t('roomError'), true);
        });
        membersUnsubscribe = roomRef.collection('participants').onSnapshot(snapshot => {
            latestMemberDocs = snapshot.docs.map(doc => ({ id: doc.id, data: doc.data() }));
            const ownMember = latestMemberDocs.find(item => item.id === ownParticipantRef?.id);
            if (ownMember) applyOwnParticipantState(ownMember.data);
            renderMembers();
            const staleBefore = Date.now() - 2 * 60_000;
            latestMemberDocs.forEach(item => {
                if (toMillis(item.data.lastSeen) < staleBefore) {
                    roomRef.collection('participants').doc(item.id).delete().catch(() => {});
                    roomRef.collection('members').doc(item.id).delete().catch(() => {});
                }
            });
        }, error => console.warn('Study room participants listener error:', error));
        memberCleanupUnsubscribe = roomRef.collection('members').onSnapshot(snapshot => {
            const staleBefore = Date.now() - 2 * 60_000;
            snapshot.docs.forEach(doc => {
                if (toMillis(doc.data().lastSeen) < staleBefore) doc.ref.delete().catch(() => {});
            });
        }, error => console.warn('Study room member cleanup listener error:', error));
        reactionsUnsubscribe = roomRef.collection('reactions').onSnapshot(snapshot => {
            latestReactionDocs = snapshot.docs.map(doc => ({ id: doc.id, ref: doc.ref, data: doc.data() }));
            renderReactions();
            const staleBefore = Date.now() - 15_000;
            latestReactionDocs.forEach(item => {
                if (toMillis(item.data.createdAt) < staleBefore) item.ref.delete().catch(() => {});
            });
        }, error => console.warn('Study room reactions listener error:', error));
        participantHeartbeat = window.setInterval(() => {
            writeParticipant().catch(error => console.warn('Study room participant heartbeat error:', error));
        }, PRESENCE_HEARTBEAT_MS);
        roomClock = window.setInterval(() => {
            renderRoom();
            renderReactions();
            if (Date.now() - lastReactionCleanupAt > 10_000) {
                lastReactionCleanupAt = Date.now();
                latestReactionDocs.forEach(item => {
                    if (toMillis(item.data.createdAt) < Date.now() - 15_000) item.ref.delete().catch(() => {});
                });
            }
            if (roomData?.timerPhase !== 'idle' && roomData?.timerPaused !== true) advanceExpiredTimer();
            if (['focus', 'break'].includes(personalTimerPhase) && !personalTimerPaused) advancePersonalTimer();
            if (roomData?.lastCompletedFocusSessionId) {
                maybeClaimRoomReward(roomData).catch(error => console.warn('Study room reward retry error:', error));
            }
        }, 1000);
    }

    function clearRoomListeners() {
        if (roomUnsubscribe) roomUnsubscribe();
        if (membersUnsubscribe) membersUnsubscribe();
        if (memberCleanupUnsubscribe) memberCleanupUnsubscribe();
        if (reactionsUnsubscribe) reactionsUnsubscribe();
        if (participantHeartbeat) window.clearInterval(participantHeartbeat);
        if (roomClock) window.clearInterval(roomClock);
        roomUnsubscribe = membersUnsubscribe = memberCleanupUnsubscribe = reactionsUnsubscribe = null;
        participantHeartbeat = roomClock = null;
        latestMemberDocs = [];
        latestReactionDocs = [];
    }

    function leaveRoom(updateStatus = true) {
        clearRoomListeners();
        if (ownParticipantRef) ownParticipantRef.delete().catch(error => console.warn('Study room leave cleanup error:', error));
        if (ownMemberRef && user) {
            ownMemberRef.set({ active: false, lastSeen: firebase.firestore.Timestamp.now() }, { merge: true }).catch(() => {});
        }
        ownParticipantRef = null;
        ownMemberRef = null;
        roomRef = null;
        roomData = null;
        roomCode = '';
        participantJoinedAt = null;
        personalTimerPhase = 'idle';
        personalTimerPaused = false;
        personalTimerRemainingSeconds = FOCUS_SECONDS;
        personalTimerStartedAt = null;
        personalTimerEndsAt = null;
        personalTimerSessionId = '';
        personalCompletedFocusCount = 0;
        personalTimerAdvancing = false;
        personalTimerActionInProgress = false;
        shareAchievements = false;
        immersiveDismissedUntilIdle = false;
        lastRenderedSharedPhase = 'idle';
        rewardAttemptAt = new Map();
        settledRewardSessions = new Set();
        el.studyRoomReactionPopups.replaceChildren();
        setLobbyView();
        if (updateStatus) setStatus(t('roomReady'));
    }

    function renderRoom() {
        if (!roomCode || !roomData || !el.studyRoomActive || el.studyRoomActive.hidden) return;
        const isPublic = roomCode === PUBLIC_ROOM_ID;
        const isManager = Boolean(user && roomData.ownerUid === user.uid);
        el.activeStudyRoomName.textContent = isPublic ? t('publicRoom') : `${t('privateRoom')} ${roomCode}`;
        el.activeStudyRoomCode.textContent = isPublic ? '' : roomCode;
        el.studyRoomManagerPill.hidden = !isManager;
        el.studyRoomManagerHint.textContent = isManager ? t('managerHint') : t('managerOnlyHint');
        el.studyRoomTimerControls.hidden = !isManager;
        const rawPhase = ['focus', 'break'].includes(roomData.timerPhase) ? roomData.timerPhase : 'idle';
        const isPaused = roomData.timerPaused === true && rawPhase !== 'idle';
        const phase = isPaused ? 'paused' : rawPhase;
        const duration = rawPhase === 'break' ? BREAK_SECONDS : FOCUS_SECONDS;
        const storedRemaining = Number.isFinite(Number(roomData.timerRemainingSeconds))
            ? Math.max(0, Math.min(duration, Number(roomData.timerRemainingSeconds)))
            : duration;
        const seconds = rawPhase === 'idle'
            ? FOCUS_SECONDS
            : isPaused
                ? storedRemaining
                : Math.max(0, Math.ceil((toMillis(roomData.timerEndsAt) - Date.now()) / 1000));
        const minutes = String(Math.floor(seconds / 60)).padStart(2, '0');
        const remainder = String(seconds % 60).padStart(2, '0');
        el.studyRoomCountdown.textContent = `${minutes}:${remainder}`;
        el.studyRoomPhaseLabel.textContent = phase === 'focus' ? t('focus') : phase === 'break' ? t('break') : phase === 'paused' ? t('paused') : t('idle');
        el.studyRoomTimerHint.textContent = phase === 'paused'
            ? t('pausedHint')
            : phase === 'idle'
                ? t('idleHint')
                : phase === 'break' ? t('breakHint') : t('focusHint');
        el.studyRoomTimerPanel.dataset.phase = phase;
        el.studyRoomTimerRing.setAttribute('aria-label', `${el.studyRoomPhaseLabel.textContent}: ${minutes}:${remainder}`);
        const progress = rawPhase === 'idle' ? 0 : Math.max(0, Math.min(100, (seconds / duration) * 100));
        el.studyRoomTimerRing.style.setProperty('--room-progress', `${progress}%`);
        el.studyRoomProgressBar.style.width = `${100 - progress}%`;
        el.studyRoomStartButton.hidden = phase !== 'idle';
        el.studyRoomPauseButton.hidden = phase === 'idle' || isPaused;
        el.studyRoomResumeButton.hidden = !isPaused;
        el.studyRoomResetButton.hidden = phase === 'idle';
        el.studyRoomStartButton.disabled = !isManager || timerActionInProgress;
        el.studyRoomPauseButton.disabled = !isManager || timerActionInProgress;
        el.studyRoomResumeButton.disabled = !isManager || timerActionInProgress;
        el.studyRoomResetButton.disabled = !isManager || timerActionInProgress;
        el.studyRoomRoundLabel.textContent = t('round')((Number(roomData.completedFocusCount) || 0) + (rawPhase === 'break' ? 0 : 1));
        syncImmersiveState(phase);
        renderPersonalTimer();
        renderMembers();
    }

    function renderMembers() {
        if (!el.studyRoomParticipants) return;
        const cutoff = Date.now() - ACTIVE_WINDOW_MS;
        const byUser = new Map();
        latestMemberDocs.forEach(item => {
            const member = item.data;
            if (!member.uid || toMillis(member.lastSeen) < cutoff) return;
            const previous = byUser.get(member.uid);
            if (!previous || toMillis(member.lastSeen) > toMillis(previous.lastSeen)) byUser.set(member.uid, member);
        });
        const participants = [...byUser.values()];
        el.studyRoomParticipantsCount.textContent = String(participants.length);
        el.studyRoomParticipants.replaceChildren();
        participants.forEach(member => {
            const item = document.createElement('li');
            item.className = 'study-room-participant';
            const identity = document.createElement('button');
            identity.type = 'button';
            identity.className = 'study-room-participant-identity';
            identity.setAttribute('aria-label', `${member.displayName || t('participantFallback')} · ${member.shareAchievements === true ? t('profileEyebrow') : t('profilePrivate')}`);
            identity.addEventListener('click', () => openParticipantProfile(member));
            const avatar = document.createElement('span');
            avatar.className = 'study-room-participant-avatar';
            avatar.setAttribute('aria-hidden', 'true');
            const name = document.createElement('span');
            name.className = 'study-room-participant-name';
            const displayName = member.displayName || `${t('participantFallback')} ${String(member.uid).slice(0, 4)}`;
            avatar.textContent = Array.from(displayName.trim())[0] || '•';
            name.textContent = member.uid === user?.uid ? `${displayName} · ${t('you')}` : displayName;
            identity.append(avatar, name);
            if (member.uid === roomData?.ownerUid) {
                const manager = document.createElement('span');
                manager.className = 'study-room-owner-tag';
                manager.textContent = `👑 ${t('manager')}`;
                identity.append(manager);
            }
            const status = document.createElement('span');
            status.className = 'study-room-participant-status';
            const phase = member.status || 'idle';
            status.textContent = phase === 'focus' ? t('focusStatus') : phase === 'break' ? t('breakStatus') : phase === 'paused' ? t('pausedStatus') : t('idleStatus');
            item.append(identity, status);
            el.studyRoomParticipants.append(item);
        });
        if (!participants.length && roomCode) {
            const empty = document.createElement('li');
            empty.className = 'study-room-empty';
            empty.textContent = t('noParticipants');
            el.studyRoomParticipants.append(empty);
        }
    }

    function openParticipantProfile(member) {
        const isOwnProfile = member.uid === user?.uid;
        if (!isOwnProfile && member.shareAchievements !== true) {
            setStatus(t('profilePrivate'));
            return;
        }
        const ownSummary = isOwnProfile && !member.shareAchievements ? getAchievementSummary() : null;
        const points = Math.max(0, Number(ownSummary?.points ?? member.achievementPoints) || 0);
        const focusMinutes = Math.max(0, Number(ownSummary?.focusMinutes ?? member.achievementFocusMinutes) || 0);
        const studyDays = Math.max(0, Number(ownSummary?.studyDays ?? member.achievementStudyDays) || 0);
        const tasks = Math.max(0, Number(ownSummary?.completedTasks ?? member.achievementCompletedTasks) || 0);
        const streak = Math.max(0, Number(ownSummary?.streak ?? member.achievementStreak) || 0);
        el.studyRoomProfileTitle.textContent = member.uid === user?.uid
            ? `${member.displayName || safeNickname()} · ${t('you')}`
            : member.displayName || t('participantFallback');
        el.studyRoomProfileIntro.textContent = isOwnProfile && !member.shareAchievements ? t('profileSelfIntro') : t('profileIntro');
        el.studyRoomProfileStats.replaceChildren();
        [
            [t('profilePoints'), points.toLocaleString(language === 'ar' ? 'ar-EG' : 'en')],
            [t('profileHours'), Math.floor(focusMinutes / 60).toLocaleString(language === 'ar' ? 'ar-EG' : 'en')],
            [t('profileTasks'), tasks.toLocaleString(language === 'ar' ? 'ar-EG' : 'en')],
            [t('profileDays'), studyDays.toLocaleString(language === 'ar' ? 'ar-EG' : 'en')],
            [t('profileStreak'), streak.toLocaleString(language === 'ar' ? 'ar-EG' : 'en')]
        ].forEach(([label, value]) => {
            const stat = document.createElement('div');
            stat.className = 'study-room-profile-stat';
            const number = document.createElement('strong');
            number.textContent = value;
            const caption = document.createElement('span');
            caption.textContent = label;
            stat.append(number, caption);
            el.studyRoomProfileStats.append(stat);
        });
        el.studyRoomProfileBadges.replaceChildren();
        const badges = [];
        if (points >= 100) badges.push(t('badgePoints'));
        if (focusMinutes >= 600) badges.push(t('badgeHours'));
        if (tasks >= 10) badges.push(t('badgeTasks'));
        if (studyDays >= 7) badges.push(t('badgeDays'));
        badges.forEach(label => {
            const badge = document.createElement('span');
            badge.className = 'study-room-profile-badge';
            badge.textContent = `✦ ${label}`;
            el.studyRoomProfileBadges.append(badge);
        });
        el.studyRoomProfileOverlay.hidden = false;
        el.studyRoomProfileCloseButton.focus();
    }

    function closeParticipantProfile() {
        el.studyRoomProfileOverlay.hidden = true;
    }

    function personalTimeRemaining() {
        const duration = personalTimerPhase === 'break' ? BREAK_SECONDS : FOCUS_SECONDS;
        if (personalTimerPhase === 'idle') return FOCUS_SECONDS;
        if (personalTimerPaused) return Math.max(0, Math.min(duration, Number(personalTimerRemainingSeconds) || duration));
        return Math.max(0, Math.ceil((toMillis(personalTimerEndsAt) - Date.now()) / 1000));
    }

    function renderPersonalTimer() {
        if (!el.studyRoomPersonalPanel || el.studyRoomActive.hidden) return;
        const seconds = personalTimeRemaining();
        const minutes = String(Math.floor(seconds / 60)).padStart(2, '0');
        const remainder = String(seconds % 60).padStart(2, '0');
        const state = personalStatus();
        el.studyRoomPersonalPanel.dataset.phase = state;
        el.studyRoomPersonalCountdown.textContent = `${minutes}:${remainder}`;
        el.studyRoomPersonalStatus.textContent = state === 'focus' ? t('personalFocus')
            : state === 'break' ? t('personalBreak')
                : state === 'paused' ? t('personalPaused') : t('personalReady');
        el.studyRoomPersonalHint.textContent = state === 'focus' ? t('personalFocusHint')
            : state === 'break' ? t('personalBreakHint')
                : state === 'paused' ? t('personalPausedHint') : t('personalIdleHint');
        el.studyRoomPersonalStartButton.hidden = state !== 'idle';
        el.studyRoomPersonalPauseButton.hidden = state === 'idle' || state === 'paused';
        el.studyRoomPersonalResumeButton.hidden = state !== 'paused';
        el.studyRoomPersonalResetButton.hidden = state === 'idle';
        [el.studyRoomPersonalStartButton, el.studyRoomPersonalPauseButton, el.studyRoomPersonalResumeButton, el.studyRoomPersonalResetButton]
            .forEach(button => { button.disabled = personalTimerActionInProgress; });
        el.studyRoomShareAchievements.checked = shareAchievements;
    }

    function applyOwnParticipantState(data) {
        if (!data || data.uid !== user?.uid || !ownParticipantRef) return;
        personalTimerPhase = ['focus', 'break'].includes(data.personalPhase) ? data.personalPhase : 'idle';
        personalTimerPaused = data.personalPaused === true;
        personalTimerRemainingSeconds = Math.max(0, Number(data.personalRemainingSeconds) || FOCUS_SECONDS);
        personalTimerStartedAt = data.personalStartedAt || null;
        personalTimerEndsAt = data.personalEndsAt || null;
        personalTimerSessionId = String(data.personalSessionId || '');
        personalCompletedFocusCount = Math.max(0, Number(data.personalCompletedFocusCount) || 0);
        shareAchievements = data.shareAchievements === true;
        el.studyRoomShareAchievements.checked = shareAchievements;
    }

    async function runPersonalTimerAction(action) {
        if (!ownParticipantRef || !user || personalTimerActionInProgress) return;
        personalTimerActionInProgress = true;
        renderPersonalTimer();
        try {
            const ref = ownParticipantRef;
            const result = await db.runTransaction(async transaction => {
                const snapshot = await transaction.get(ref);
                if (!snapshot.exists || snapshot.data().uid !== user.uid) return null;
                const current = snapshot.data();
                const currentPhase = ['focus', 'break'].includes(current.personalPhase) ? current.personalPhase : 'idle';
                const isPaused = current.personalPaused === true;
                const currentDuration = currentPhase === 'break' ? BREAK_SECONDS : FOCUS_SECONDS;
                const currentRemaining = isPaused
                    ? Math.max(0, Math.min(currentDuration, Number(current.personalRemainingSeconds) || currentDuration))
                    : Math.max(0, Math.ceil((toMillis(current.personalEndsAt) - Date.now()) / 1000));
                let next = null;
                const now = firebase.firestore.Timestamp.now();

                if (action === 'start' && currentPhase === 'idle') {
                    const sessionId = createId();
                    next = {
                        personalPhase: 'focus', personalPaused: false, personalRemainingSeconds: FOCUS_SECONDS,
                        personalStartedAt: firebase.firestore.FieldValue.serverTimestamp(),
                        personalEndsAt: firebase.firestore.Timestamp.fromDate(new Date(Date.now() + FOCUS_SECONDS * 1000)),
                        personalSessionId: sessionId, status: 'focus'
                    };
                } else if (action === 'pause' && ['focus', 'break'].includes(currentPhase) && !isPaused) {
                    if (currentRemaining <= 0) return { expired: true };
                    next = { personalPaused: true, personalRemainingSeconds: currentRemaining, personalEndsAt: null, status: 'paused' };
                } else if (action === 'resume' && ['focus', 'break'].includes(currentPhase) && isPaused) {
                    const remaining = Math.max(1, currentRemaining);
                    next = {
                        personalPaused: false, personalRemainingSeconds: remaining,
                        personalEndsAt: firebase.firestore.Timestamp.fromDate(new Date(Date.now() + remaining * 1000)),
                        status: currentPhase
                    };
                } else if (action === 'reset') {
                    next = {
                        personalPhase: 'idle', personalPaused: false, personalRemainingSeconds: FOCUS_SECONDS,
                        personalStartedAt: null, personalEndsAt: null, personalSessionId: '', status: 'idle'
                    };
                }
                if (!next) return null;
                next.lastSeen = now;
                if (action === 'start') next.personalCompletedFocusCount = Number(current.personalCompletedFocusCount) || 0;
                transaction.update(ref, next);
                return { data: { ...current, ...next }, changed: true };
            });
            if (result?.expired) {
                await advancePersonalTimer();
            } else if (result?.data) {
                applyOwnParticipantState(result.data);
                renderMembers();
                renderPersonalTimer();
                setStatus(t(action === 'start' ? 'personalStartMessage' : action === 'pause' ? 'personalPauseMessage' : action === 'resume' ? 'personalResumeMessage' : 'personalResetMessage'));
            }
        } catch (error) {
            console.warn('Personal study room timer error:', error);
            setStatus(t('roomError'), true);
        } finally {
            personalTimerActionInProgress = false;
            renderPersonalTimer();
        }
    }

    async function advancePersonalTimer() {
        if (!ownParticipantRef || !user || personalTimerAdvancing || personalTimerPaused || !['focus', 'break'].includes(personalTimerPhase)) return;
        if (toMillis(personalTimerEndsAt) > Date.now()) return;
        personalTimerAdvancing = true;
        try {
            const ref = ownParticipantRef;
            const result = await db.runTransaction(async transaction => {
                const snapshot = await transaction.get(ref);
                if (!snapshot.exists || snapshot.data().uid !== user.uid) return null;
                const current = snapshot.data();
                const phase = ['focus', 'break'].includes(current.personalPhase) ? current.personalPhase : 'idle';
                if (phase === 'idle' || current.personalPaused === true || toMillis(current.personalEndsAt) > Date.now()) return null;
                const completedFocus = phase === 'focus';
                const nextPhase = completedFocus ? 'break' : 'focus';
                const nextDuration = completedFocus ? BREAK_SECONDS : FOCUS_SECONDS;
                const next = {
                    personalPhase: nextPhase,
                    personalPaused: false,
                    personalRemainingSeconds: nextDuration,
                    personalStartedAt: firebase.firestore.FieldValue.serverTimestamp(),
                    personalEndsAt: firebase.firestore.Timestamp.fromDate(new Date(Date.now() + nextDuration * 1000)),
                    personalSessionId: createId(),
                    personalCompletedFocusCount: (Number(current.personalCompletedFocusCount) || 0) + (completedFocus ? 1 : 0),
                    status: nextPhase,
                    lastSeen: firebase.firestore.Timestamp.now()
                };
                transaction.update(ref, next);
                return { data: { ...current, ...next }, completedFocus };
            });
            if (result?.data) {
                applyOwnParticipantState(result.data);
                window.playAlarm?.();
                setStatus(t(result.completedFocus ? 'personalFocusAlarm' : 'personalBreakAlarm'));
                renderMembers();
                renderPersonalTimer();
            }
        } catch (error) {
            console.warn('Personal study room timer transition error:', error);
        } finally {
            personalTimerAdvancing = false;
        }
    }

    async function setAchievementsSharing(enabled) {
        shareAchievements = Boolean(enabled);
        localStorage.setItem(achievementsSharingKey(), String(shareAchievements));
        el.studyRoomShareAchievements.checked = shareAchievements;
        renderMembers();
        try {
            await writeParticipant();
            setStatus(t('roomReady'));
        } catch (error) {
            console.warn('Study room profile sharing update error:', error);
            setStatus(t('roomError'), true);
        }
    }

    async function advanceExpiredTimer() {
        if (!roomRef || !roomData || !user || roomData.ownerUid !== user.uid || advanceInProgress
            || roomData.timerPaused === true || !['focus', 'break'].includes(roomData.timerPhase)) return;
        const endingAt = toMillis(roomData.timerEndsAt);
        if (!endingAt || endingAt > Date.now()) return;
        advanceInProgress = true;
        try {
            const now = firebase.firestore.Timestamp.now();
            await db.runTransaction(async transaction => {
                const snapshot = await transaction.get(roomRef);
                if (!snapshot.exists) return;
                const current = snapshot.data();
                if (!['focus', 'break'].includes(current.timerPhase) || current.timerPaused === true || toMillis(current.timerEndsAt) > Date.now()) return;
                const completedFocus = current.timerPhase === 'focus';
                const nextPhase = completedFocus ? 'break' : 'focus';
                const nextDuration = completedFocus ? BREAK_SECONDS : FOCUS_SECONDS;
                const nextSessionId = createId();
                const update = {
                    timerPhase: nextPhase,
                    timerPaused: false,
                    timerRemainingSeconds: nextDuration,
                    completedFocusCount: (Number(current.completedFocusCount) || 0) + (completedFocus ? 1 : 0),
                    timerStartedAt: firebase.firestore.FieldValue.serverTimestamp(),
                    timerEndsAt: firebase.firestore.Timestamp.fromDate(new Date(Date.now() + nextDuration * 1000)),
                    timerSessionId: nextSessionId,
                    updatedAt: now
                };
                if (completedFocus) {
                    update.lastCompletedFocusSessionId = current.timerSessionId;
                    update.lastCompletedFocusStartedAt = current.timerStartedAt;
                    update.lastCompletedAt = now;
                }
                transaction.update(roomRef, update);
            });
        } catch (error) {
            console.warn('Study room timer sync error:', error);
        } finally {
            advanceInProgress = false;
        }
    }

    function createId() {
        return (window.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`).replace(/[^a-zA-Z0-9-]/g, '').slice(0, 64);
    }

    async function startRoomTimer() {
        if (!roomRef || !user || roomData?.ownerUid !== user.uid || timerActionInProgress) return;
        enterImmersive(true);
        timerActionInProgress = true;
        renderRoom();
        try {
            await db.runTransaction(async transaction => {
                const snapshot = await transaction.get(roomRef);
                if (!snapshot.exists) throw new Error('Room no longer exists');
                const current = snapshot.data();
                if (current.ownerUid !== user.uid || current.timerPhase !== 'idle') return;
                const now = firebase.firestore.Timestamp.now();
                const duration = Math.max(60, Math.min(FOCUS_SECONDS, Number(current.timerRemainingSeconds) || FOCUS_SECONDS));
                transaction.update(roomRef, {
                    timerPhase: 'focus',
                    timerPaused: false,
                    timerRemainingSeconds: duration,
                    completedFocusCount: Number(current.completedFocusCount) || 0,
                    timerStartedAt: firebase.firestore.FieldValue.serverTimestamp(),
                    timerEndsAt: firebase.firestore.Timestamp.fromDate(new Date(Date.now() + duration * 1000)),
                    timerSessionId: createId(),
                    updatedAt: now
                });
            });
            setStatus(t('timerStarted'));
        } catch (error) {
            console.warn('Study room timer start error:', error);
            setStatus(t('roomError'), true);
        } finally {
            timerActionInProgress = false;
            renderRoom();
        }
    }

    async function pauseRoomTimer() {
        if (!roomRef || !user || roomData?.ownerUid !== user.uid || timerActionInProgress) return;
        timerActionInProgress = true;
        renderRoom();
        let expired = false;
        try {
            await db.runTransaction(async transaction => {
                const snapshot = await transaction.get(roomRef);
                if (!snapshot.exists) throw new Error('Room no longer exists');
                const current = snapshot.data();
                if (current.ownerUid !== user.uid || !['focus', 'break'].includes(current.timerPhase) || current.timerPaused === true) return;
                const endingAt = toMillis(current.timerEndsAt);
                if (endingAt && endingAt <= Date.now()) {
                    expired = true;
                    return;
                }
                const duration = current.timerPhase === 'break' ? BREAK_SECONDS : FOCUS_SECONDS;
                const remaining = Math.max(1, Math.min(duration, Math.ceil((endingAt - Date.now()) / 1000)));
                transaction.update(roomRef, {
                    timerPaused: true,
                    timerRemainingSeconds: remaining,
                    timerEndsAt: null,
                    updatedAt: firebase.firestore.Timestamp.now()
                });
            });
            if (expired) await advanceExpiredTimer();
            else setStatus(t('timerPausedMessage'));
        } catch (error) {
            console.warn('Study room timer pause error:', error);
            setStatus(t('roomError'), true);
        } finally {
            timerActionInProgress = false;
            renderRoom();
        }
    }

    async function resumeRoomTimer() {
        if (!roomRef || !user || roomData?.ownerUid !== user.uid || timerActionInProgress) return;
        timerActionInProgress = true;
        renderRoom();
        try {
            await db.runTransaction(async transaction => {
                const snapshot = await transaction.get(roomRef);
                if (!snapshot.exists) throw new Error('Room no longer exists');
                const current = snapshot.data();
                if (current.ownerUid !== user.uid || !['focus', 'break'].includes(current.timerPhase) || current.timerPaused !== true) return;
                const duration = current.timerPhase === 'break' ? BREAK_SECONDS : FOCUS_SECONDS;
                const remaining = Math.max(1, Math.min(duration, Number(current.timerRemainingSeconds) || duration));
                transaction.update(roomRef, {
                    timerPaused: false,
                    timerRemainingSeconds: remaining,
                    timerEndsAt: firebase.firestore.Timestamp.fromDate(new Date(Date.now() + remaining * 1000)),
                    updatedAt: firebase.firestore.Timestamp.now()
                });
            });
            setStatus(t('timerResumedMessage'));
        } catch (error) {
            console.warn('Study room timer resume error:', error);
            setStatus(t('roomError'), true);
        } finally {
            timerActionInProgress = false;
            renderRoom();
        }
    }

    async function resetRoomTimer() {
        if (!roomRef || !user || roomData?.ownerUid !== user.uid || timerActionInProgress) return;
        timerActionInProgress = true;
        renderRoom();
        try {
            await db.runTransaction(async transaction => {
                const snapshot = await transaction.get(roomRef);
                if (!snapshot.exists) throw new Error('Room no longer exists');
                const current = snapshot.data();
                if (current.ownerUid !== user.uid) return;
                transaction.update(roomRef, {
                    timerPhase: 'idle',
                    timerPaused: false,
                    timerRemainingSeconds: FOCUS_SECONDS,
                    completedFocusCount: Number(current.completedFocusCount) || 0,
                    timerStartedAt: null,
                    timerEndsAt: null,
                    timerSessionId: '',
                    updatedAt: firebase.firestore.Timestamp.now()
                });
            });
            setStatus(t('timerResetMessage'));
        } catch (error) {
            console.warn('Study room timer reset error:', error);
            setStatus(t('roomError'), true);
        } finally {
            timerActionInProgress = false;
            renderRoom();
        }
    }

    async function maybeClaimRoomReward(data) {
        const sessionId = String(data.lastCompletedFocusSessionId || '');
        const completedAt = toMillis(data.lastCompletedAt);
        const now = Date.now();
        if (!sessionId || !completedAt || settledRewardSessions.has(sessionId) || !user || !roomRef || !ownMemberRef) return;
        if (now - (rewardAttemptAt.get(sessionId) || 0) < 20_000) return;
        rewardAttemptAt.set(sessionId, now);
        const memberRef = ownMemberRef;
        const rewardRef = roomRef.collection('rewards').doc(`${user.uid}_${sessionId}`);
        try {
            const result = await db.runTransaction(async transaction => {
                const [reward, room, member] = await Promise.all([
                    transaction.get(rewardRef), transaction.get(roomRef), transaction.get(memberRef)
                ]);
                if (reward.exists || !room.exists || !member.exists) return { settled: true, claimed: false };
                const current = room.data();
                const memberData = member.data();
                const joinedAt = toMillis(memberData.joinedAt);
                const lastSeen = toMillis(memberData.lastSeen);
                if (current.lastCompletedFocusSessionId !== sessionId
                    || joinedAt > toMillis(current.lastCompletedFocusStartedAt)
                    || lastSeen < completedAt - ACTIVE_WINDOW_MS) return { settled: true, claimed: false };
                transaction.set(rewardRef, {
                    uid: user.uid,
                    sessionId,
                    presenceSessionId: memberRef.id,
                    points: 10,
                    createdAt: firebase.firestore.Timestamp.now()
                });
                return { settled: true, claimed: true };
            });
            if (result.settled) settledRewardSessions.add(sessionId);
            if (result.claimed && window.MolhamStudyRoomRewards?.award(sessionId)) {
                setStatus(t('reward'));
                if (shareAchievements) writeParticipant().catch(error => console.warn('Study room profile refresh error:', error));
            }
        } catch (error) {
            rewardAttemptAt.delete(sessionId);
            console.warn('Study room reward claim error:', error);
        }
    }

    async function sendReaction(emoji) {
        if (!roomRef || !user || !ALLOWED_REACTIONS.has(emoji)) return;
        try {
            await roomRef.collection('reactions').doc(createId()).set({
                uid: user.uid,
                displayName: safeNickname(),
                emoji,
                createdAt: firebase.firestore.Timestamp.now()
            });
        } catch (error) {
            console.warn('Study room reaction error:', error);
            setStatus(t('reactionError'), true);
        }
    }

    function renderReactions() {
        if (!el.studyRoomReactionPopups) return;
        const cutoff = Date.now() - REACTION_VISIBLE_MS;
        const recent = latestReactionDocs
            .filter(item => ALLOWED_REACTIONS.has(item.data.emoji) && toMillis(item.data.createdAt) >= cutoff)
            .sort((a, b) => toMillis(a.data.createdAt) - toMillis(b.data.createdAt))
            .slice(-8);
        el.studyRoomReactionPopups.replaceChildren();
        recent.forEach(item => {
            const pop = document.createElement('span');
            pop.className = 'study-room-reaction-pop';
            pop.setAttribute('aria-label', `${item.data.displayName || t('participantFallback')} ${copy[language].reactionNames[item.data.emoji]}`);
            pop.textContent = `${item.data.emoji} ${item.data.displayName || t('participantFallback')}`;
            el.studyRoomReactionPopups.append(pop);
        });
    }

    function inviteUrl() {
        const url = new URL(window.location.href);
        url.searchParams.set('room', roomCode);
        url.hash = '';
        return url.toString();
    }

    async function copyInviteLink() {
        if (!roomCode || roomCode === PUBLIC_ROOM_ID) return;
        const link = inviteUrl();
        try {
            await navigator.clipboard.writeText(link);
            setStatus(t('copied'));
        } catch (error) {
            el.studyRoomStatus.textContent = `${t('copyFailed')} ${link}`;
            el.studyRoomStatus.dataset.state = 'normal';
        }
    }

    async function shareInviteLink() {
        if (!roomCode || roomCode === PUBLIC_ROOM_ID) return;
        const link = inviteUrl();
        const message = `${t('inviteShareText')} ${roomCode}\n${link}`;
        if (navigator.share) {
            try {
                await navigator.share({ title: t('privateRoom'), text: message, url: link });
                return;
            } catch (error) {
                if (error?.name === 'AbortError') return;
            }
        }
        window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    }

    function handleAuthState(nextUser) {
        const verified = nextUser && !((nextUser.providerData || []).some(provider => provider.providerId === 'password') && nextUser.emailVerified !== true);
        if (!verified) {
            if (user) {
                leaveRoom(false);
                stopGlobalPresence(true);
            }
            user = null;
            el.roomPresenceCount.textContent = '—';
            el.studyRoomLoginHint.hidden = false;
            return;
        }
        if (user?.uid === nextUser.uid) return;
        if (user) {
            leaveRoom(false);
            stopGlobalPresence(true);
        }
        user = nextUser;
        ownPresenceRef = db.collection('activeStudyPresence').doc(ensureSessionId());
        el.studyRoomLoginHint.hidden = true;
        subscribeGlobalPresence();
        if (!el.studyRoomOverlay.hidden) setStatus(t('roomReady'));
        const invitedCode = new URLSearchParams(window.location.search).get('room');
        if (invitedCode && /^[A-Z0-9]{6}$/.test(invitedCode.toUpperCase())) {
            openDialog();
            joinPrivateRoom(invitedCode.toUpperCase());
        }
    }

    function initialize() {
        if (!window.firebase?.apps?.length || !window.firebase.auth || !window.firebase.firestore) {
            el.roomPresenceCount.textContent = '—';
            return;
        }
        db = firebase.firestore();
        auth = firebase.auth();
        renderStaticText();
        el.roomOpenButton.addEventListener('click', openDialog);
        el.studyRoomCloseButton.addEventListener('click', closeDialog);
        el.studyRoomOverlay.addEventListener('click', event => {
            if (event.target === el.studyRoomOverlay) closeDialog();
        });
        el.studyRoomProfileCloseButton.addEventListener('click', closeParticipantProfile);
        el.studyRoomProfileOverlay.addEventListener('click', event => {
            if (event.target === el.studyRoomProfileOverlay) closeParticipantProfile();
        });
        document.addEventListener('keydown', event => {
            if (event.key !== 'Escape' || el.studyRoomOverlay.hidden) return;
            if (!el.studyRoomProfileOverlay.hidden) closeParticipantProfile();
            else if (el.studyRoomOverlay.classList.contains('is-immersive')) exitImmersive();
            else closeDialog();
        });
        el.joinPublicRoomButton.addEventListener('click', joinPublicRoom);
        el.createPrivateRoomButton.addEventListener('click', createPrivateRoom);
        el.joinPrivateRoomForm.addEventListener('submit', event => {
            event.preventDefault();
            joinPrivateRoom(el.studyRoomCodeInput.value);
        });
        el.studyRoomStartButton.addEventListener('click', startRoomTimer);
        el.studyRoomPauseButton.addEventListener('click', pauseRoomTimer);
        el.studyRoomResumeButton.addEventListener('click', resumeRoomTimer);
        el.studyRoomResetButton.addEventListener('click', resetRoomTimer);
        el.studyRoomImmersiveButton.addEventListener('click', () => {
            if (el.studyRoomOverlay.classList.contains('is-immersive')) exitImmersive();
            else enterImmersive(true);
        });
        el.studyRoomPersonalStartButton.addEventListener('click', () => runPersonalTimerAction('start'));
        el.studyRoomPersonalPauseButton.addEventListener('click', () => runPersonalTimerAction('pause'));
        el.studyRoomPersonalResumeButton.addEventListener('click', () => runPersonalTimerAction('resume'));
        el.studyRoomPersonalResetButton.addEventListener('click', () => runPersonalTimerAction('reset'));
        el.studyRoomShareAchievements.addEventListener('change', event => setAchievementsSharing(event.currentTarget.checked));
        el.copyStudyRoomLinkButton.addEventListener('click', copyInviteLink);
        el.shareStudyRoomButton.addEventListener('click', shareInviteLink);
        el.leaveStudyRoomButton.addEventListener('click', () => leaveRoom(true));
        document.querySelectorAll('[data-room-reaction]').forEach(button => {
            button.addEventListener('click', () => sendReaction(button.dataset.roomReaction));
        });
        document.getElementById('langSelect')?.addEventListener('change', () => window.setTimeout(renderStaticText, 0));
        window.addEventListener('molham:cloud-state-updated', () => {
            renderStaticText();
            if (roomCode && shareAchievements) writeParticipant().catch(error => console.warn('Study room profile refresh error:', error));
        });
        window.addEventListener('molham:dashboard-language-changed', renderStaticText);
        window.addEventListener('pagehide', () => {
            if (ownPresenceRef) ownPresenceRef.delete().catch(() => {});
            if (ownParticipantRef) ownParticipantRef.delete().catch(() => {});
            if (ownMemberRef && user) ownMemberRef.set({ active: false, lastSeen: firebase.firestore.Timestamp.now() }, { merge: true }).catch(() => {});
        });
        auth.onAuthStateChanged(handleAuthState);
    }

    window.addEventListener('load', initialize, { once: true });
})();
