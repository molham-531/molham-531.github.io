(() => {
    const PUBLIC_ROOM_ID = 'PUBLIC';
    const FOCUS_SECONDS = 45 * 60;
    const MAX_TIMER_MINUTES = 180;
    const PRESENCE_HEARTBEAT_MS = 45_000;
    const ACTIVE_WINDOW_MS = 5 * 60_000;
    const OFFLINE_RECORD_RETENTION_MS = 24 * 60 * 60_000;
    const REACTION_VISIBLE_MS = 8_000;
    const ALLOWED_REACTIONS = new Set(['👏', '🔥', '💪']);
    const PRIVATE_CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const ids = [
        'roomPresenceCount', 'roomPresenceLabel', 'roomOpenButton', 'studyRoomOverlay', 'studyRoomCloseButton',
        'studyRoomStatus', 'studyRoomLobby', 'studyRoomActive', 'studyRoomIntro', 'joinPublicRoomButton',
        'joinPrivateRoomForm', 'studyRoomCodeLabel', 'studyRoomCodeInput', 'joinPrivateRoomButton',
        'createPrivateRoomButton', 'publicRoomCardTitle', 'publicRoomCardMeta', 'createRoomCardTitle',
        'createRoomCardMeta', 'createPrivateRoomForm', 'studyRoomNameLabel', 'studyRoomNameInput',
        'studyRoomLoginHint', 'studyRoomKicker', 'studyRoomDialogTitle', 'studyRoomRenameForm',
        'studyRoomRenameInput', 'studyRoomRenameLabel', 'studyRoomRenameButton',
        'activeStudyRoomName', 'activeStudyRoomCode', 'copyStudyRoomLinkButton', 'shareStudyRoomButton',
        'studyRoomLiveLabel', 'studyRoomParticipantsTitle', 'studyRoomParticipantsCount',
        'studyRoomParticipants', 'studyRoomCheerLabel', 'studyRoomPeopleEyebrow', 'studyRoomCheerEyebrow',
        'studyRoomReactionPopups', 'leaveStudyRoomButton', 'studyRoomPersonalPanel', 'studyRoomPersonalEyebrow',
        'studyRoomPersonalTitle', 'studyRoomPersonalStatus', 'studyRoomPersonalCountdown', 'studyRoomPersonalHint',
        'studyRoomPersonalRing', 'studyRoomPersonalProgress', 'studyRoomPersonalFullscreenButton', 'studyRoomPersonalFullscreenLabel',
        'studyRoomPersonalStartButton', 'studyRoomPersonalStartLabel', 'studyRoomPersonalPauseButton',
        'studyRoomPersonalPauseLabel', 'studyRoomPersonalResumeButton', 'studyRoomPersonalResumeLabel',
        'studyRoomPersonalResetButton',
        'studyRoomTimerSettingsForm', 'studyRoomTimerSettingsTitle', 'studyRoomFocusMinutesLabel',
        'studyRoomBreakMinutesLabel', 'studyRoomFocusMinutesUnit', 'studyRoomBreakMinutesUnit',
        'studyRoomFocusMinutes', 'studyRoomBreakMinutes', 'studyRoomTimerSettingsSave',
        'studyRoomProfilePrivacyText', 'studyRoomProfileOverlay', 'studyRoomProfileTitle', 'studyRoomProfileEyebrow',
        'studyRoomProfileIntro', 'studyRoomProfileStats', 'studyRoomProfileBadges', 'studyRoomProfileCloseButton'
    ];
    const el = Object.fromEntries(ids.map(id => [id, document.getElementById(id)]));

    const copy = {
        ar: {
            presenceLabel: 'طلاب متصلون بالموقع', roomButton: 'غرف المذاكرة', kicker: 'مذاكرة هادئة معًا',
            title: 'غرف المذاكرة الجماعية', intro: 'ذاكروا معًا ولكل شخص مؤقته الخاص؛ عدد الغرفة يشمل من انضموا إليها فقط.',
            publicJoin: 'دخول غرفة المذاكرة العامة · مؤقت شخصي ٤٥/١٠', codeLabel: 'أدخل رمز غرفة خاصة', join: 'انضمام',
            create: 'إنشاء غرفة خاصة', roomNameLabel: 'اسم الغرفة الخاصة', roomNamePlaceholder: 'مثال: مذاكرة الأحياء',
            roomNameFallback: 'غرفة خاصة', renameLabel: 'اسم الغرفة', renameSave: 'حفظ الاسم',
            nameUpdated: 'تم تحديث اسم الغرفة.', roomNameRequired: 'اكتب اسمًا للغرفة (حتى ٤٠ حرفًا).',
            focusMinutes: 'تركيز', breakMinutes: 'استراحة', timerSettings: 'مدد مؤقتي الشخصي',
            timerSettingsSave: 'تطبيق المدد', timerSettingsUpdated: 'تم حفظ مدد مؤقتك الشخصي.',
            timerRangeError: 'اختر مدة من دقيقة إلى ١٨٠ دقيقة.', disconnected: 'غير متصل',
            loginHint: 'سجّل الدخول للمشاركة في غرف المذاكرة ومزامنة حضورك.',
            publicCardTitle: 'غرفة المذاكرة العامة', publicCardMeta: 'ذاكر مع الآخرين واضبط مدة مؤقتك الشخصي كما تحب',
            createCardTitle: 'أنشئ غرفة لأصدقائك', createCardMeta: 'رمز خاص ورابط دعوة قابل للمشاركة',
            publicRoom: 'غرفة المذاكرة العامة', privateRoom: 'غرفة خاصة', copyLink: 'نسخ رابط الدعوة',
            live: 'غرفة مباشرة', immersive: 'ملء الشاشة', exitImmersive: 'إنهاء ملء الشاشة',
            personalEyebrow: 'على راحتك', personalTitle: 'مؤقتي الشخصي', personalReady: 'مستعد',
            personalFocus: '🔥 يذاكر الآن', personalBreak: '☕ في استراحة', personalPaused: '⏸ متوقف',
            personalIdleHint: 'ابدأ أو أوقف مؤقتك دون التأثير على الآخرين', personalFocusHint: 'جلسة تركيزك الشخصية',
            personalBreakHint: 'استراحتك الشخصية', personalPausedHint: 'مؤقتك متوقف مؤقتًا',
            personalStart: 'ابدأ', personalPause: 'إيقاف مؤقت', personalResume: 'استئناف', personalReset: 'إعادة ضبط مؤقتي الشخصي',
            personalStartMessage: 'بدأ مؤقتك الشخصي.', personalPauseMessage: 'أوقفت مؤقتك الشخصي مؤقتًا.',
            personalResumeMessage: 'استؤنف مؤقتك الشخصي.', personalResetMessage: 'أُعيد مؤقتك الشخصي إلى البداية.',
            personalFocusAlarm: 'انتهت جلسة تركيزك. حان وقت الاستراحة ☕', personalBreakAlarm: 'انتهت استراحتك. وقت العودة للتركيز 🔥',
            minuteUnit: 'دقيقة', profilePrivacy: 'إنجازاتك ظاهرة تلقائيًا لأعضاء الغرفة.',
            profileEyebrow: 'إنجازات داخل الغرفة', profileIntro: 'ملخص إنجازات هذا الطالب داخل التطبيق.',
            profilePoints: 'النقاط', profileHours: 'ساعات تركيز',
            profileTasks: 'مهام مكتملة', profileDays: 'أيام مذاكرة', profileStreak: 'أيام متتالية',
            badgePoints: 'جامع نقاط', badgeHours: 'تركيز مستمر', badgeTasks: 'منجز مهام', badgeDays: 'ملتزم بالمذاكرة',
            profileClose: 'إغلاق الملف الشخصي', peopleEyebrow: 'نذاكر معًا',
            cheerEyebrow: 'تواصل بلا تشتيت', shareWhatsApp: 'واتساب', inviteShareText: 'انضم إليّ في غرفة المذاكرة الخاصة برمز',
            participants: 'المشاركون الآن',
            loadingParticipants: 'جارٍ تحديث الحضور…',
            noOnlineParticipants: 'الغرفة هادئة الآن؛ لا يوجد مشاركون متصلون حاليًا.',
            cheer: 'شجّعهم بهدوء', leave: 'مغادرة الغرفة', close: 'إغلاق غرف المذاكرة',
            statusOnline: count => `${count} متصلون الآن`, loginRequired: 'سجّل الدخول أولًا لاستخدام غرف المذاكرة.',
            loading: 'جارٍ الاتصال بغرفة المذاكرة…', joined: 'أنت الآن في الغرفة. ابدأ مؤقتك الشخصي عندما تكون مستعدًا.',
            copied: 'تم نسخ رابط الدعوة.', copyFailed: 'تعذر النسخ تلقائيًا؛ يمكنك نسخ الرابط من شريط العنوان.',
            codeInvalid: 'أدخل رمزًا من ٦ أحرف وأرقام.', roomMissing: 'لم نعثر على غرفة بهذا الرمز.',
            roomError: 'تعذر الاتصال بالغرفة. تحقق من الاتصال وقواعد Firestore ثم أعد المحاولة.',
            publicError: 'تعذر فتح غرفة المذاكرة العامة. انشر قواعد Firestore المحدّثة.',
            createError: 'تعذر إنشاء غرفة خاصة. حاول مرة أخرى.',
            reward: 'أكملت جلسة الغرفة! +١٠ نقاط 🪙', roomReady: 'غرفة المذاكرة جاهزة.',
            reactionError: 'تعذر إرسال التفاعل الآن.', focusStatus: '🔥 يركز الآن', breakStatus: '☕ في استراحة', pausedStatus: '⏸ متوقف مؤقتًا', idleStatus: '⏳ يستعد',
            you: 'أنت', participantFallback: 'طالب', noParticipants: 'أنت أول من وصل. ادعُ أصدقاءك للانضمام.',
            closeError: 'تعذر تحديث الحضور الآن.',
            reactionNames: { '👏': 'أحسنت', '🔥': 'حماس', '💪': 'قوة' }
        },
        en: {
            presenceLabel: 'Students online on this site', roomButton: 'Study rooms', kicker: 'Quiet study together',
            title: 'Collaborative study rooms', intro: 'Study together with individual timers; the room count includes people who joined that room.',
            publicJoin: 'Join the public room · personal 45/10 timer', codeLabel: 'Enter a private room code', join: 'Join',
            create: 'Create a private room', roomNameLabel: 'Private room name', roomNamePlaceholder: 'Example: Biology study',
            roomNameFallback: 'Private room', renameLabel: 'Room name', renameSave: 'Save name',
            nameUpdated: 'Room name updated.', roomNameRequired: 'Enter a room name (up to 40 characters).',
            focusMinutes: 'Focus', breakMinutes: 'Break', timerSettings: 'My personal timer lengths',
            timerSettingsSave: 'Apply lengths', timerSettingsUpdated: 'Your personal timer lengths were saved.',
            timerRangeError: 'Choose a length from 1 to 180 minutes.', disconnected: 'Offline',
            loginHint: 'Sign in to join study rooms and sync your presence.',
            publicCardTitle: 'Public study hall', publicCardMeta: 'Study together and set your own personal timer lengths',
            createCardTitle: 'Make a room for friends', createCardMeta: 'A private code and a shareable invite link',
            publicRoom: 'Public study hall', privateRoom: 'Private room', copyLink: 'Copy invite link',
            live: 'Live study room', immersive: 'Full screen', exitImmersive: 'Exit full screen',
            personalEyebrow: 'At your own pace', personalTitle: 'My personal timer', personalReady: 'Ready',
            personalFocus: '🔥 Studying now', personalBreak: '☕ On a break', personalPaused: '⏸ Paused',
            personalIdleHint: 'Start or pause your timer without affecting anyone else', personalFocusHint: 'Your personal focus session',
            personalBreakHint: 'Your personal break', personalPausedHint: 'Your timer is paused',
            personalStart: 'Start', personalPause: 'Pause', personalResume: 'Resume', personalReset: 'Reset my personal timer',
            personalStartMessage: 'Your personal timer has started.', personalPauseMessage: 'Your personal timer is paused.',
            personalResumeMessage: 'Your personal timer has resumed.', personalResetMessage: 'Your personal timer is reset.',
            personalFocusAlarm: 'Your focus session is complete. Time for a break ☕', personalBreakAlarm: 'Your break is over. Time to focus 🔥',
            minuteUnit: 'min', profilePrivacy: 'Your achievements are automatically visible to room members.',
            profileEyebrow: 'Study room achievements', profileIntro: 'This student’s achievement summary in the app.',
            profilePoints: 'Points', profileHours: 'Focus hours',
            profileTasks: 'Tasks completed', profileDays: 'Study days', profileStreak: 'Day streak',
            badgePoints: 'Point collector', badgeHours: 'Focused learner', badgeTasks: 'Task finisher', badgeDays: 'Study regular',
            profileClose: 'Close profile', peopleEyebrow: 'Studying together',
            cheerEyebrow: 'Quiet encouragement', shareWhatsApp: 'WhatsApp', inviteShareText: 'Join my private study room with code',
            participants: 'Here now',
            loadingParticipants: 'Updating room presence…',
            noOnlineParticipants: 'The room is quiet right now; no one is currently connected.',
            cheer: 'Send a quiet cheer', leave: 'Leave room', close: 'Close study rooms',
            statusOnline: count => `${count} online now`, loginRequired: 'Sign in to use study rooms.',
            loading: 'Connecting to the study room…', joined: 'You joined the room. Start your personal timer when ready.',
            copied: 'Invite link copied.', copyFailed: 'Copy failed. You can copy the link from the address bar.',
            codeInvalid: 'Enter a 6 character code.', roomMissing: 'No room was found with that code.',
            roomError: 'Could not connect. Check your connection and Firestore rules, then try again.',
            publicError: 'Could not open the public hall. Publish the updated Firestore rules.',
            createError: 'Could not create a private room. Try again.',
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
    let latestRoomMemberDocs = [];
    let participantStatusNodes = new Map();
    let participantSnapshotLoaded = false;
    let memberSnapshotLoaded = false;
    let participantSnapshotError = false;
    let memberSnapshotError = false;
    let latestReactionDocs = [];
    let lastReactionCleanupAt = 0;
    let lastRoomCleanupAt = 0;
    let personalTimerPhase = 'idle';
    let personalTimerPaused = false;
    let personalTimerRemainingSeconds = FOCUS_SECONDS;
    let personalFocusMinutes = 45;
    let personalBreakMinutes = 10;
    let personalCurrentDurationSeconds = FOCUS_SECONDS;
    let personalTimerStartedAt = null;
    let personalTimerEndsAt = null;
    let personalTimerSessionId = '';
    let personalCompletedFocusCount = 0;
    let personalTimerAdvancing = false;
    let personalTimerMutationId = 0;
    let personalTimerMonotonicEnd = null;
    let clockSyncInterval = null;
    let roomClockSyncInProgress = false;
    let serverClockOffsetMs = 0;
    let serverClockSynced = false;
    let personalTimerNeedsClockRepair = false;
    let participantJoinedAt = null;
    let shareAchievements = true;
    let immersiveDismissedUntilIdle = false;
    let lastRenderedPersonalPhase = 'idle';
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

    function roomNowMs() {
        return Date.now() + serverClockOffsetMs;
    }

    async function syncRoomClock() {
        if (!ownPresenceRef || !user || roomClockSyncInProgress) return;
        const ref = ownPresenceRef;
        const requestStartedAt = Date.now();
        roomClockSyncInProgress = true;
        try {
            await ref.set({ uid: user.uid, lastSeen: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true });
            const acknowledgedAt = Date.now();
            const snapshot = await ref.get({ source: 'server' });
            if (ref !== ownPresenceRef) return;
            const serverTimestamp = toMillis(snapshot.data()?.lastSeen);
            if (!serverTimestamp) return;
            serverClockOffsetMs = serverTimestamp - ((requestStartedAt + acknowledgedAt) / 2);
            serverClockSynced = true;
            if (!personalTimerPaused && ['focus', 'break'].includes(personalTimerPhase) && toMillis(personalTimerEndsAt)) {
                const remainingMs = personalTimerNeedsClockRepair && personalTimerMonotonicEnd !== null
                    ? Math.max(0, personalTimerMonotonicEnd - performance.now())
                    : Math.max(0, toMillis(personalTimerEndsAt) - roomNowMs());
                personalTimerMonotonicEnd = performance.now() + remainingMs;
                if (personalTimerNeedsClockRepair) {
                    personalTimerEndsAt = firebase.firestore.Timestamp.fromDate(new Date(roomNowMs() + remainingMs));
                    personalTimerNeedsClockRepair = false;
                    ownParticipantRef?.update({
                        personalEndsAt: personalTimerEndsAt,
                        lastSeen: firebase.firestore.FieldValue.serverTimestamp()
                    }).catch(error => console.warn('Study room timer clock correction error:', error));
                }
            }
            renderPresenceCount();
            renderPersonalTimer();
        } catch (error) {
            console.warn('Study room clock sync error:', error);
        } finally {
            roomClockSyncInProgress = false;
        }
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

    function personalTimerSettingsKey() {
        return `studyRoomTimerSettings:${user?.uid || 'guest'}`;
    }

    function clampTimerMinutes(value, fallback) {
        const minutes = Number(value);
        return Number.isInteger(minutes) && minutes >= 1 && minutes <= MAX_TIMER_MINUTES ? minutes : fallback;
    }

    function loadPersonalTimerSettings() {
        let settings = {};
        try {
            settings = JSON.parse(localStorage.getItem(personalTimerSettingsKey()) || '{}');
        } catch (error) {
            settings = {};
        }
        personalFocusMinutes = clampTimerMinutes(settings.focus, 45);
        personalBreakMinutes = clampTimerMinutes(settings.break, 10);
        el.studyRoomFocusMinutes.value = String(personalFocusMinutes);
        el.studyRoomBreakMinutes.value = String(personalBreakMinutes);
    }

    function focusDurationSeconds() {
        return personalFocusMinutes * 60;
    }

    function breakDurationSeconds() {
        return personalBreakMinutes * 60;
    }

    function personalStatus(phase = personalTimerPhase, paused = personalTimerPaused) {
        if (paused && phase !== 'idle') return 'paused';
        return ['focus', 'break'].includes(phase) ? phase : 'idle';
    }

    function enterImmersive(requestNative = false) {
        immersiveDismissedUntilIdle = false;
        el.studyRoomOverlay.classList.add('is-personal-immersive');
        el.studyRoomPersonalFullscreenButton.setAttribute('aria-pressed', 'true');
        el.studyRoomPersonalFullscreenLabel.textContent = t('exitImmersive');
        if (requestNative && document.fullscreenElement !== el.studyRoomOverlay && el.studyRoomOverlay.requestFullscreen) {
            el.studyRoomOverlay.requestFullscreen().catch(() => {});
        }
    }

    function exitImmersive(markDismissed = true) {
        if (markDismissed) immersiveDismissedUntilIdle = true;
        el.studyRoomOverlay.classList.remove('is-personal-immersive');
        el.studyRoomPersonalFullscreenButton.setAttribute('aria-pressed', 'false');
        el.studyRoomPersonalFullscreenLabel.textContent = t('immersive');
        if (document.fullscreenElement === el.studyRoomOverlay) document.exitFullscreen?.().catch(() => {});
    }

    function syncImmersiveState(state) {
        if (state === 'idle') {
            if (lastRenderedPersonalPhase !== 'idle') {
                immersiveDismissedUntilIdle = false;
                exitImmersive(false);
            }
            lastRenderedPersonalPhase = 'idle';
            return;
        }
        lastRenderedPersonalPhase = state;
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
        el.studyRoomNameLabel.textContent = t('roomNameLabel');
        el.studyRoomNameInput.placeholder = t('roomNamePlaceholder');
        el.studyRoomRenameLabel.textContent = t('renameLabel');
        el.studyRoomRenameButton.textContent = t('renameSave');
        el.studyRoomTimerSettingsTitle.textContent = t('timerSettings');
        el.studyRoomFocusMinutesLabel.textContent = t('focusMinutes');
        el.studyRoomBreakMinutesLabel.textContent = t('breakMinutes');
        el.studyRoomFocusMinutesUnit.textContent = t('minuteUnit');
        el.studyRoomBreakMinutesUnit.textContent = t('minuteUnit');
        el.studyRoomTimerSettingsSave.textContent = t('timerSettingsSave');
        el.studyRoomLoginHint.textContent = t('loginHint');
        el.copyStudyRoomLinkButton.textContent = t('copyLink');
        el.shareStudyRoomButton.textContent = t('shareWhatsApp');
        el.studyRoomParticipantsTitle.textContent = t('participants');
        el.studyRoomCheerLabel.textContent = t('cheer');
        el.studyRoomLiveLabel.textContent = t('live');
        el.studyRoomPersonalEyebrow.textContent = t('personalEyebrow');
        el.studyRoomPersonalTitle.textContent = t('personalTitle');
        el.studyRoomPersonalStartLabel.textContent = t('personalStart');
        el.studyRoomPersonalPauseLabel.textContent = t('personalPause');
        el.studyRoomPersonalResumeLabel.textContent = t('personalResume');
        el.studyRoomPersonalResetButton.setAttribute('aria-label', t('personalReset'));
        el.studyRoomPersonalResetButton.title = t('personalReset');
        el.studyRoomPersonalFullscreenLabel.textContent = t(el.studyRoomOverlay.classList.contains('is-personal-immersive') ? 'exitImmersive' : 'immersive');
        el.studyRoomProfilePrivacyText.textContent = t('profilePrivacy');
        el.studyRoomProfileEyebrow.textContent = t('profileEyebrow');
        el.studyRoomProfileCloseButton.setAttribute('aria-label', t('profileClose'));
        el.studyRoomPeopleEyebrow.textContent = t('peopleEyebrow');
        el.studyRoomCheerEyebrow.textContent = t('cheerEyebrow');
        el.leaveStudyRoomButton.textContent = t('leave');
        el.studyRoomCloseButton.setAttribute('aria-label', t('close'));
        document.querySelectorAll('[data-room-reaction]').forEach(button => {
            const reactionLabel = copy[language].reactionNames[button.dataset.roomReaction];
            button.title = reactionLabel;
            button.setAttribute('aria-label', reactionLabel);
        });
        renderPresenceCount();
        renderPersonalTimer();
        renderMembers();
    }

    function openDialog() {
        el.studyRoomOverlay.hidden = false;
        document.body.classList.add('study-room-open');
        if (roomCode && roomData) {
            setActiveView();
            if (['focus', 'break'].includes(personalTimerPhase)) enterImmersive(false);
        } else setLobbyView();
        if (!user) {
            el.studyRoomLoginHint.hidden = false;
            setStatus(t('loginRequired'));
        }
        el.studyRoomCloseButton.focus();
    }

    function closeDialog() {
        exitImmersive();
        el.studyRoomOverlay.hidden = true;
        document.body.classList.remove('study-room-open');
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
        renderRoom();
    }

    function renderPresenceCount() {
        if (!el.roomPresenceCount) return;
        if (!user || !latestPresenceDocs.length) {
            el.roomPresenceCount.textContent = user ? '0' : '—';
            return;
        }
        const cutoff = roomNowMs() - ACTIVE_WINDOW_MS;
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
            lastSeen: firebase.firestore.FieldValue.serverTimestamp()
        }, { merge: true });
    }

    function subscribeGlobalPresence() {
        if (presenceUnsubscribe) presenceUnsubscribe();
        presenceUnsubscribe = db.collection('activeStudyPresence').onSnapshot(snapshot => {
            latestPresenceDocs = snapshot.docs.map(doc => ({ id: doc.id, ref: doc.ref, data: doc.data() }));
            renderPresenceCount();
            const staleBefore = roomNowMs() - 2 * 60_000;
            latestPresenceDocs.forEach(item => {
                if (item.data.uid !== user?.uid && toMillis(item.data.lastSeen) < staleBefore) {
                    item.ref.delete().catch(() => {});
                }
            });
        }, error => {
            console.warn('Study room presence listener error:', error);
            el.roomPresenceCount.textContent = '—';
        });
        updatePresence()
            .then(syncRoomClock)
            .catch(error => console.warn('Study room presence heartbeat error:', error));
        if (clockSyncInterval) window.clearInterval(clockSyncInterval);
        clockSyncInterval = window.setInterval(syncRoomClock, 60_000);
        presenceHeartbeat = window.setInterval(() => {
            updatePresence().catch(error => console.warn('Study room presence heartbeat error:', error));
            renderPresenceCount();
        }, PRESENCE_HEARTBEAT_MS);
    }

    function stopGlobalPresence(removeOwn = false) {
        if (presenceHeartbeat) window.clearInterval(presenceHeartbeat);
        if (clockSyncInterval) window.clearInterval(clockSyncInterval);
        presenceHeartbeat = null;
        clockSyncInterval = null;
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

    function roomDocument(code, ownerUid = user?.uid, roomName = '') {
        const now = firebase.firestore.Timestamp.now();
        return {
            roomCode: code,
            roomType: code === PUBLIC_ROOM_ID ? 'public' : 'private',
            ownerUid: ownerUid || '',
            roomName: code === PUBLIC_ROOM_ID ? '' : String(roomName || '').trim().slice(0, 40),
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

    async function createPrivateRoom(event) {
        event.preventDefault();
        if (!user) return setStatus(t('loginRequired'), true);
        const roomName = String(el.studyRoomNameInput.value || '').replace(/[<>\u0000-\u001f]/g, '').trim().slice(0, 40);
        if (!roomName) {
            el.studyRoomNameInput.focus();
            return setStatus(t('roomNameRequired'), true);
        }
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
                    transaction.set(candidate, roomDocument(code, user.uid, roomName));
                    return true;
                });
                if (created) createdRef = candidate;
            }
            if (!createdRef) throw new Error('Could not allocate room code');
            el.studyRoomNameInput.value = '';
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
        if (roomCode === code && ownParticipantRef) {
            setActiveView();
            setStatus(t('joined'));
            return;
        }
        setStatus(t('loading'));
        let joinStage = 'room lookup';
        let resumedExistingParticipant = false;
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
            const rememberedId = sessionStorage.getItem('studyRoomParticipantId') || '';
            let participantId = sessionStorage.getItem('studyRoomActiveCode') === code
                && /^[A-Za-z0-9-]{1,64}$/.test(rememberedId) ? rememberedId : createId();
            ownParticipantRef = ref.collection('participants').doc(participantId);
            let memberRef = ref.collection('members').doc(participantId);
            const now = firebase.firestore.Timestamp.now();
            participantJoinedAt = now;
            loadPersonalTimerSettings();
            personalTimerAdvancing = false;
            personalTimerMonotonicEnd = null;
            personalTimerNeedsClockRepair = false;
            shareAchievements = true;
            immersiveDismissedUntilIdle = false;
            lastRenderedPersonalPhase = 'idle';
            ownMemberRef = memberRef;
            joinStage = 'room access';
            await ref.collection('roomAccess').doc(user.uid).set({
                uid: user.uid,
                joinedAt: firebase.firestore.FieldValue.serverTimestamp(),
                lastSeen: firebase.firestore.FieldValue.serverTimestamp()
            }, { merge: true });
            joinStage = 'personal timer record';
            const existingParticipant = await ownParticipantRef.get();
            if (existingParticipant.exists && existingParticipant.data().uid === user.uid) {
                const saved = existingParticipant.data();
                resumedExistingParticipant = true;
                participantJoinedAt = saved.joinedAt || now;
                applyOwnParticipantState(saved);
                shareAchievements = true;
            } else {
                if (existingParticipant.exists) {
                    participantId = createId();
                    ownParticipantRef = ref.collection('participants').doc(participantId);
                    memberRef = ref.collection('members').doc(participantId);
                    ownMemberRef = memberRef;
                }
                personalTimerPhase = 'idle';
                personalTimerPaused = false;
                personalTimerRemainingSeconds = focusDurationSeconds();
                personalCurrentDurationSeconds = focusDurationSeconds();
                personalTimerStartedAt = null;
                personalTimerEndsAt = null;
                personalTimerSessionId = '';
                personalCompletedFocusCount = 0;
            }
            joinStage = 'room presence';
            const existingMember = await memberRef.get();
            const memberPresence = {
                uid: user.uid,
                displayName: safeNickname(),
                status: personalStatus(),
                lastSeen: firebase.firestore.FieldValue.serverTimestamp(),
                active: true
            };
            if (!existingMember.exists) memberPresence.joinedAt = firebase.firestore.FieldValue.serverTimestamp();
            await memberRef.set(memberPresence, { merge: true });
            await writeParticipant();
            joinStage = 'room listeners';
            startRoomListeners();
            sessionStorage.setItem('studyRoomActiveCode', code);
            sessionStorage.setItem('studyRoomParticipantId', participantId);
            setActiveView();
            setStatus(t('joined'));
            renderPersonalTimer();
            syncRoomClock();
        } catch (error) {
            console.warn(`Study room join failed during ${joinStage}:`, error?.code || error, error);
            clearRoomListeners();
            if (resumedExistingParticipant && ownMemberRef) {
                ownMemberRef.set({ active: false, lastSeen: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true }).catch(() => {});
            } else if (['personal timer record', 'room listeners'].includes(joinStage)) {
                ownParticipantRef?.delete().catch(() => {});
                ownMemberRef?.delete().catch(() => {});
            }
            roomCode = '';
            roomRef = null;
            ownParticipantRef = null;
            ownMemberRef = null;
            setLobbyView();
            const stageLabel = {
                'room lookup': language === 'ar' ? 'قراءة بيانات الغرفة' : 'reading room details',
                'room access': language === 'ar' ? 'تسجيل صلاحية الدخول' : 'saving room access',
                'room presence': language === 'ar' ? 'تسجيل الحضور' : 'saving room presence',
                'personal timer record': language === 'ar' ? 'حفظ المؤقت الشخصي' : 'saving your timer',
                'room listeners': language === 'ar' ? 'تحميل قائمة الحضور' : 'loading room presence'
            }[joinStage] || joinStage;
            setStatus(`${t('roomError')} · ${stageLabel}${error?.code ? ` · ${error.code}` : ''}`, true);
        }
    }

    function writeParticipant() {
        if (!roomRef || !user || !ownParticipantRef) return Promise.resolve();
        const now = firebase.firestore.Timestamp.now();
        shareAchievements = true;
        const summary = getAchievementSummary();
        const payload = {
            uid: user.uid,
            displayName: safeNickname(),
            status: personalStatus(),
            lastSeen: firebase.firestore.FieldValue.serverTimestamp(),
            joinedAt: participantJoinedAt || now,
            personalPhase: personalTimerPhase,
            personalPaused: personalTimerPaused,
            personalRemainingSeconds: Math.max(0, Math.floor(personalTimerRemainingSeconds)),
            personalDurationSeconds: personalCurrentDurationSeconds,
            personalFocusMinutes,
            personalBreakMinutes,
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
            memberRef.set({ uid: user.uid, displayName: safeNickname(), status: personalStatus(), lastSeen: firebase.firestore.FieldValue.serverTimestamp(), active: true }, { merge: true })
        ]);
    }

    function updateRoomPresence() {
        if (!ownMemberRef || !user) return Promise.resolve();
        return ownMemberRef.set({
            uid: user.uid,
            displayName: safeNickname(),
            status: personalStatus(),
            lastSeen: firebase.firestore.FieldValue.serverTimestamp(),
            active: true
        }, { merge: true });
    }

    function startRoomListeners() {
        clearRoomListeners();
        lastRoomCleanupAt = 0;
        participantSnapshotLoaded = false;
        memberSnapshotLoaded = false;
        participantSnapshotError = false;
        memberSnapshotError = false;
        roomUnsubscribe = roomRef.onSnapshot(snapshot => {
            if (!snapshot.exists) {
                setStatus(t('roomMissing'), true);
                return;
            }
            roomData = snapshot.data();
            setActiveView();
            renderPersonalTimer();
        }, error => {
            console.warn('Study room listener error:', error);
            setStatus(t('roomError'), true);
        });
        membersUnsubscribe = roomRef.collection('participants').onSnapshot(snapshot => {
            const previousById = new Map(latestMemberDocs.map(item => [item.id, item.data]));
            const changedDocs = snapshot.docChanges();
            participantSnapshotLoaded = true;
            latestMemberDocs = snapshot.docs.map(doc => ({ id: doc.id, data: doc.data({ serverTimestamps: 'estimate' }) || {} }));
            const ownMember = latestMemberDocs.find(item => item.id === ownParticipantRef?.id);
            if (ownMember) applyOwnParticipantState(ownMember.data);
            const requiresFullRender = changedDocs.some(change => {
                const previous = previousById.get(change.doc.id);
                if (change.type !== 'modified' || !previous) return true;
                const next = change.doc.data({ serverTimestamps: 'estimate' }) || {};
                return previous.uid !== next.uid || previous.displayName !== next.displayName
                    || previous.shareAchievements !== next.shareAchievements;
            });
            if (requiresFullRender) renderMembers();
            else {
                let reconcileSessions = false;
                changedDocs.forEach(change => {
                    const participant = change.doc.data({ serverTimestamps: 'estimate' }) || {};
                    const roomMember = latestRoomMemberDocs.find(item => item.id === change.doc.id)?.data || {};
                    const previous = previousById.get(change.doc.id) || {};
                    if (previous.status !== participant.status && !participantStatusNodes.has(change.doc.id)) {
                        reconcileSessions = true;
                        return;
                    }
                    refreshParticipantStatusNode(change.doc.id, mergeRoomSession(roomMember, participant));
                });
                if (reconcileSessions) renderMembers();
            }
            cleanupStaleRoomRecords();
        }, error => {
            participantSnapshotLoaded = true;
            participantSnapshotError = true;
            console.warn('Study room participants listener error:', error);
            renderMembers();
            setStatus(t('roomError'), true);
        });
        memberCleanupUnsubscribe = roomRef.collection('members').onSnapshot(snapshot => {
            const previousById = new Map(latestRoomMemberDocs.map(item => [item.id, item.data]));
            const changedDocs = snapshot.docChanges();
            memberSnapshotLoaded = true;
            latestRoomMemberDocs = snapshot.docs.map(doc => ({ id: doc.id, ref: doc.ref, data: doc.data({ serverTimestamps: 'estimate' }) || {} }));
            const requiresFullRender = changedDocs.some(change => {
                const previous = previousById.get(change.doc.id);
                if (change.type !== 'modified' || !previous) return true;
                const next = change.doc.data({ serverTimestamps: 'estimate' }) || {};
                return previous.uid !== next.uid || previous.displayName !== next.displayName
                    || previous.active !== next.active;
            });
            if (requiresFullRender) renderMembers();
            else {
                let reconcileSessions = false;
                changedDocs.forEach(change => {
                    const participant = latestMemberDocs.find(item => item.id === change.doc.id)?.data || {};
                    const roomMember = change.doc.data({ serverTimestamps: 'estimate' }) || {};
                    const previous = previousById.get(change.doc.id) || {};
                    if (previous.status !== roomMember.status && !participantStatusNodes.has(change.doc.id)) {
                        reconcileSessions = true;
                        return;
                    }
                    refreshParticipantStatusNode(change.doc.id, mergeRoomSession(roomMember, participant));
                });
                if (reconcileSessions) renderMembers();
            }
            cleanupStaleRoomRecords();
        }, error => {
            memberSnapshotLoaded = true;
            memberSnapshotError = true;
            console.warn('Study room member cleanup listener error:', error);
            renderMembers();
            setStatus(t('roomError'), true);
        });
        reactionsUnsubscribe = roomRef.collection('reactions').onSnapshot(snapshot => {
            latestReactionDocs = snapshot.docs.map(doc => ({ id: doc.id, ref: doc.ref, data: doc.data() }));
            renderReactions();
            const staleBefore = roomNowMs() - 15_000;
            latestReactionDocs.forEach(item => {
                if (toMillis(item.data.createdAt) < staleBefore) item.ref.delete().catch(() => {});
            });
        }, error => console.warn('Study room reactions listener error:', error));
        participantHeartbeat = window.setInterval(() => {
            updateRoomPresence().catch(error => console.warn('Study room presence heartbeat error:', error));
        }, PRESENCE_HEARTBEAT_MS);
        roomClock = window.setInterval(() => {
            renderPersonalTimer();
            renderParticipantStatuses();
            renderReactions();
            if (Date.now() - lastReactionCleanupAt > 10_000) {
                lastReactionCleanupAt = Date.now();
                latestReactionDocs.forEach(item => {
                    if (toMillis(item.data.createdAt) < Date.now() - 15_000) item.ref.delete().catch(() => {});
                });
            }
            if (['focus', 'break'].includes(personalTimerPhase) && !personalTimerPaused) advancePersonalTimer();
        }, 1000);
    }

    function cleanupStaleRoomRecords() {
        const now = roomNowMs();
        if (!roomRef || now - lastRoomCleanupAt < 60_000) return;
        lastRoomCleanupAt = now;
        const staleBefore = now - OFFLINE_RECORD_RETENTION_MS;
        latestMemberDocs.forEach(item => {
            if (item.data.uid === user?.uid || toMillis(item.data.lastSeen) >= staleBefore) return;
            roomRef.collection('participants').doc(item.id).delete().catch(() => {});
            roomRef.collection('members').doc(item.id).delete().catch(() => {});
        });
        latestRoomMemberDocs.forEach(item => {
            if (item.data.uid === user?.uid || toMillis(item.data.lastSeen) >= staleBefore) return;
            item.ref.delete().catch(() => {});
        });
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
        latestRoomMemberDocs = [];
        participantStatusNodes = new Map();
        participantSnapshotLoaded = false;
        memberSnapshotLoaded = false;
        participantSnapshotError = false;
        memberSnapshotError = false;
        latestReactionDocs = [];
    }

    function leaveRoom(updateStatus = true) {
        const leavingCode = roomCode;
        clearRoomListeners();
        if (ownParticipantRef) ownParticipantRef.delete().catch(error => console.warn('Study room leave cleanup error:', error));
        if (ownMemberRef) ownMemberRef.delete().catch(error => console.warn('Study room member leave cleanup error:', error));
        sessionStorage.removeItem('studyRoomActiveCode');
        sessionStorage.removeItem('studyRoomParticipantId');
        if (updateStatus && leavingCode) {
            const url = new URL(window.location.href);
            if (url.searchParams.get('room')?.toUpperCase() === leavingCode) {
                url.searchParams.delete('room');
                window.history.replaceState({}, '', url);
            }
        }
        ownParticipantRef = null;
        ownMemberRef = null;
        roomRef = null;
        roomData = null;
        roomCode = '';
        participantJoinedAt = null;
        personalTimerPhase = 'idle';
        personalTimerPaused = false;
        personalTimerRemainingSeconds = focusDurationSeconds();
        personalCurrentDurationSeconds = focusDurationSeconds();
        personalTimerStartedAt = null;
        personalTimerEndsAt = null;
        personalTimerSessionId = '';
        personalCompletedFocusCount = 0;
        personalTimerAdvancing = false;
        personalTimerMutationId += 1;
        personalTimerMonotonicEnd = null;
        shareAchievements = true;
        immersiveDismissedUntilIdle = false;
        lastRenderedPersonalPhase = 'idle';
        personalTimerNeedsClockRepair = false;
        el.studyRoomReactionPopups.replaceChildren();
        setLobbyView();
        if (updateStatus) setStatus(t('roomReady'));
    }

    function renderRoom() {
        if (!roomCode || !roomData || !el.studyRoomActive || el.studyRoomActive.hidden) return;
        const isPublic = roomCode === PUBLIC_ROOM_ID;
        const displayName = isPublic ? t('publicRoom') : (roomData.roomName || t('roomNameFallback'));
        el.activeStudyRoomName.textContent = displayName;
        el.activeStudyRoomCode.textContent = isPublic ? '' : roomCode;
        el.studyRoomRenameForm.hidden = isPublic || roomData.ownerUid !== user?.uid;
        if (document.activeElement !== el.studyRoomRenameInput) el.studyRoomRenameInput.value = roomData.roomName || '';
        renderPersonalTimer();
        renderMembers();
    }

    function renderParticipantStatus(status, now = roomNowMs()) {
        const lastSeen = Number(status.dataset.lastSeen) || 0;
        const isOnline = status.dataset.active === 'true' && lastSeen >= now - ACTIVE_WINDOW_MS;
        const row = status.closest('.study-room-participant');
        row?.classList.toggle('is-offline', !isOnline);
        if (!isOnline) {
            status.textContent = t('disconnected');
            return;
        }
        const phase = status.dataset.phase || 'idle';
        const label = phase === 'focus' ? t('focusStatus') : phase === 'break' ? t('breakStatus') : phase === 'paused' ? t('pausedStatus') : t('idleStatus');
        const endsAt = Number(status.dataset.endsAt) || 0;
        if (['focus', 'break'].includes(phase) && !endsAt) {
            status.textContent = label;
            return;
        }
        const remaining = Math.max(0, phase === 'paused'
            ? Number(status.dataset.remaining) || 0
            : (['focus', 'break'].includes(phase) && endsAt ? Math.ceil((endsAt - now) / 1000) : 0));
        status.textContent = ['focus', 'break', 'paused'].includes(phase)
            ? `${label} · ${String(Math.floor(remaining / 60)).padStart(2, '0')}:${String(remaining % 60).padStart(2, '0')}`
            : label;
    }

    function mergeRoomSession(roomMember = {}, participant = {}) {
        const memberSeen = toMillis(roomMember.lastSeen);
        const participantSeen = toMillis(participant.lastSeen);
        const newest = participantSeen >= memberSeen ? participant : roomMember;
        const fallback = newest === participant ? roomMember : participant;
        const merged = { ...roomMember, ...participant };
        merged.displayName = String(newest.displayName || '').trim()
            || String(fallback.displayName || '').trim();
        merged.status = newest.status || fallback.status || 'idle';
        merged.lastSeen = participantSeen > memberSeen ? participant.lastSeen
            : memberSeen > participantSeen ? roomMember.lastSeen
                : participant.lastSeen ?? roomMember.lastSeen;
        merged.active = roomMember.active !== false;
        return merged;
    }

    function refreshParticipantStatusNode(sessionId, member) {
        const status = participantStatusNodes.get(sessionId);
        if (!status) return;
        status.dataset.phase = member.status || 'idle';
        status.dataset.active = member.active === false ? 'false' : 'true';
        status.dataset.lastSeen = String(toMillis(member.lastSeen));
        status.dataset.endsAt = String(toMillis(member.personalEndsAt));
        status.dataset.remaining = String(Number(member.personalRemainingSeconds) || 0);
        renderParticipantStatus(status);
    }

    function refreshOwnParticipantStatus() {
        if (!ownParticipantRef) return;
        const status = participantStatusNodes.get(ownParticipantRef.id);
        if (!status) return;
        status.dataset.phase = personalStatus();
        status.dataset.active = 'true';
        status.dataset.lastSeen = String(roomNowMs());
        status.dataset.endsAt = String(toMillis(personalTimerEndsAt));
        status.dataset.remaining = String(personalTimeRemaining());
        renderParticipantStatus(status);
    }

    function renderParticipantStatuses() {
        const now = roomNowMs();
        el.studyRoomParticipants.querySelectorAll('.study-room-participant-status').forEach(status => renderParticipantStatus(status, now));
    }

    function renderMembers() {
        if (!el.studyRoomParticipants) return;
        if (roomCode && (!participantSnapshotLoaded || !memberSnapshotLoaded)) {
            el.studyRoomParticipantsCount.textContent = '…';
            el.studyRoomParticipants.replaceChildren();
            const loading = document.createElement('li');
            loading.className = 'study-room-empty';
            loading.textContent = t('loadingParticipants');
            el.studyRoomParticipants.append(loading);
            return;
        }
        if (roomCode && participantSnapshotError && memberSnapshotError) {
            el.studyRoomParticipantsCount.textContent = '—';
            el.studyRoomParticipants.replaceChildren();
            const error = document.createElement('li');
            error.className = 'study-room-empty';
            error.textContent = t('roomError');
            el.studyRoomParticipants.append(error);
            return;
        }
        const cutoff = roomNowMs() - ACTIVE_WINDOW_MS;
        const retentionCutoff = roomNowMs() - OFFLINE_RECORD_RETENTION_MS;
        const participantById = new Map(latestMemberDocs.map(item => [item.id, item.data]));
        const byUser = new Map();
        const allSessions = latestRoomMemberDocs.map(item => {
            const participant = participantById.get(item.id) || {};
            const member = { ...mergeRoomSession(item.data, participant), shareAchievements: true };
            return { id: item.id, data: member };
        });
        const knownSessionIds = new Set(allSessions.map(item => item.id));
        latestMemberDocs.forEach(item => {
            if (!knownSessionIds.has(item.id)) allSessions.push({ id: item.id, data: { ...item.data, active: true, shareAchievements: true } });
        });
        allSessions.forEach(item => {
            const member = item.data;
            if (!member.uid || toMillis(member.lastSeen) < retentionCutoff) return;
            const previous = byUser.get(member.uid);
            const online = member.active !== false && toMillis(member.lastSeen) >= cutoff;
            const previousOnline = previous && previous.active !== false && toMillis(previous.lastSeen) >= cutoff;
            if (!previous || (online && !previousOnline)
                || (online === previousOnline && toMillis(member.lastSeen) > toMillis(previous.lastSeen))) {
                byUser.set(member.uid, { ...member, sessionId: item.id });
            }
        });
        const participants = [...byUser.values()];
        const onlineCount = participants.filter(member => member.active !== false && toMillis(member.lastSeen) >= cutoff).length;
        el.studyRoomParticipantsCount.textContent = String(onlineCount);
        const rowsByUid = new Map(Array.from(el.studyRoomParticipants.querySelectorAll('.study-room-participant'))
            .map(row => [row.dataset.uid, row]));
        const rowsToDisplay = [];
        participantStatusNodes = new Map();
        participants.forEach(member => {
            let item = rowsByUid.get(member.uid);
            if (item) rowsByUid.delete(member.uid);
            else {
                item = document.createElement('li');
                item.className = 'study-room-participant';
                const identity = document.createElement('button');
                identity.type = 'button';
                identity.className = 'study-room-participant-identity';
                const avatar = document.createElement('span');
                avatar.className = 'study-room-participant-avatar';
                avatar.setAttribute('aria-hidden', 'true');
                const name = document.createElement('span');
                name.className = 'study-room-participant-name';
                identity.append(avatar, name);
                const status = document.createElement('span');
                status.className = 'study-room-participant-status';
                item.append(identity, status);
            }
            const isOnline = member.active !== false && toMillis(member.lastSeen) >= cutoff;
            item.dataset.uid = member.uid;
            item.dataset.sessionId = member.sessionId || '';
            item.classList.toggle('is-offline', !isOnline);
            const identity = item.querySelector('.study-room-participant-identity');
            identity.setAttribute('aria-label', `${member.displayName || t('participantFallback')} · ${t('profileEyebrow')}`);
            identity.onclick = () => openParticipantProfile(member);
            const avatar = item.querySelector('.study-room-participant-avatar');
            const name = item.querySelector('.study-room-participant-name');
            const displayName = member.displayName || `${t('participantFallback')} ${String(member.uid).slice(0, 4)}`;
            avatar.textContent = Array.from(displayName.trim())[0] || '•';
            name.textContent = member.uid === user?.uid ? `${displayName} · ${t('you')}` : displayName;
            const status = item.querySelector('.study-room-participant-status');
            status.dataset.phase = member.status || 'idle';
            status.dataset.active = member.active === false ? 'false' : 'true';
            status.dataset.lastSeen = String(toMillis(member.lastSeen));
            status.dataset.endsAt = String(toMillis(member.personalEndsAt));
            status.dataset.remaining = String(Number(member.personalRemainingSeconds) || 0);
            if (member.sessionId) participantStatusNodes.set(member.sessionId, status);
            renderParticipantStatus(status);
            rowsToDisplay.push(item);
        });
        if (!participants.length && roomCode) {
            const empty = document.createElement('li');
            empty.className = 'study-room-empty';
            empty.textContent = t('noParticipants');
            rowsToDisplay.push(empty);
        } else if (participants.length && onlineCount === 0) {
            const empty = document.createElement('li');
            empty.className = 'study-room-empty';
            empty.textContent = t('noOnlineParticipants');
            rowsToDisplay.push(empty);
        }
        const rowsSet = new Set(rowsToDisplay);
        rowsToDisplay.forEach((row, index) => {
            const current = el.studyRoomParticipants.children[index] || null;
            if (current !== row) el.studyRoomParticipants.insertBefore(row, current);
        });
        Array.from(el.studyRoomParticipants.children).forEach(row => {
            if (!rowsSet.has(row)) row.remove();
        });
    }

    function openParticipantProfile(member) {
        const isOwnProfile = member.uid === user?.uid;
        const ownSummary = isOwnProfile ? getAchievementSummary() : null;
        const points = Math.max(0, Number(ownSummary?.points ?? member.achievementPoints) || 0);
        const focusMinutes = Math.max(0, Number(ownSummary?.focusMinutes ?? member.achievementFocusMinutes) || 0);
        const studyDays = Math.max(0, Number(ownSummary?.studyDays ?? member.achievementStudyDays) || 0);
        const tasks = Math.max(0, Number(ownSummary?.completedTasks ?? member.achievementCompletedTasks) || 0);
        const streak = Math.max(0, Number(ownSummary?.streak ?? member.achievementStreak) || 0);
        el.studyRoomProfileTitle.textContent = member.uid === user?.uid
            ? `${member.displayName || safeNickname()} · ${t('you')}`
            : member.displayName || t('participantFallback');
        el.studyRoomProfileIntro.textContent = t('profileIntro');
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
        if (personalTimerPhase === 'idle') return focusDurationSeconds();
        const duration = personalCurrentDurationSeconds || focusDurationSeconds();
        if (personalTimerPaused) return Math.max(0, Math.min(duration, Number(personalTimerRemainingSeconds) || 0));
        const remainingMs = personalTimerMonotonicEnd === null
            ? toMillis(personalTimerEndsAt) - roomNowMs()
            : personalTimerMonotonicEnd - performance.now();
        return Math.max(0, Math.ceil(remainingMs / 1000));
    }

    function renderPersonalTimer() {
        if (!el.studyRoomPersonalPanel || el.studyRoomActive.hidden) return;
        const seconds = personalTimeRemaining();
        const minutes = String(Math.floor(seconds / 60)).padStart(2, '0');
        const remainder = String(seconds % 60).padStart(2, '0');
        const state = personalStatus();
        el.studyRoomPersonalPanel.dataset.phase = state;
        el.studyRoomPersonalCountdown.textContent = `${minutes}:${remainder}`;
        const duration = state === 'idle' ? focusDurationSeconds() : (personalCurrentDurationSeconds || focusDurationSeconds());
        const progress = state === 'idle' ? 0 : Math.max(0, Math.min(100, ((duration - seconds) / duration) * 100));
        el.studyRoomPersonalRing.style.setProperty('--personal-progress', `${progress}%`);
        el.studyRoomPersonalProgress.style.width = `${progress}%`;
        el.studyRoomPersonalStatus.textContent = state === 'focus' ? t('personalFocus')
            : state === 'break' ? t('personalBreak')
                : state === 'paused' ? t('personalPaused') : t('personalReady');
        el.studyRoomPersonalHint.textContent = state === 'focus' ? t('personalFocusHint')
            : state === 'break' ? t('personalBreakHint')
                : state === 'paused' ? t('personalPausedHint') : t('personalIdleHint');
        el.studyRoomPersonalRing.setAttribute('aria-label', `${el.studyRoomPersonalStatus.textContent}: ${minutes}:${remainder}`);
        el.studyRoomPersonalStartButton.hidden = state !== 'idle';
        el.studyRoomPersonalPauseButton.hidden = state === 'idle' || state === 'paused';
        el.studyRoomPersonalResumeButton.hidden = state !== 'paused';
        el.studyRoomPersonalResetButton.hidden = state === 'idle';
        syncImmersiveState(state);
    }

    function applyOwnParticipantState(data) {
        if (!data || data.uid !== user?.uid || !ownParticipantRef) return;
        const previousEnd = toMillis(personalTimerEndsAt);
        const previousSession = personalTimerSessionId;
        personalTimerPhase = ['focus', 'break'].includes(data.personalPhase) ? data.personalPhase : 'idle';
        personalTimerPaused = data.personalPaused === true;
        personalFocusMinutes = clampTimerMinutes(data.personalFocusMinutes, personalFocusMinutes);
        personalBreakMinutes = clampTimerMinutes(data.personalBreakMinutes, personalBreakMinutes);
        const maximum = MAX_TIMER_MINUTES * 60;
        personalTimerRemainingSeconds = Math.max(0, Math.min(maximum, Number(data.personalRemainingSeconds) || 0));
        const storedDuration = Number(data.personalDurationSeconds);
        personalCurrentDurationSeconds = Number.isInteger(storedDuration) && storedDuration >= 60 && storedDuration <= maximum
            ? storedDuration
            : (personalTimerPhase === 'break' ? breakDurationSeconds() : focusDurationSeconds());
        personalTimerStartedAt = data.personalStartedAt || null;
        personalTimerEndsAt = data.personalEndsAt || null;
        personalTimerSessionId = String(data.personalSessionId || '');
        personalCompletedFocusCount = Math.max(0, Number(data.personalCompletedFocusCount) || 0);
        shareAchievements = true;
        el.studyRoomFocusMinutes.value = String(personalFocusMinutes);
        el.studyRoomBreakMinutes.value = String(personalBreakMinutes);
        const nextEnd = toMillis(personalTimerEndsAt);
        if (previousEnd !== nextEnd || previousSession !== personalTimerSessionId) {
            personalTimerMonotonicEnd = !personalTimerPaused && ['focus', 'break'].includes(personalTimerPhase) && nextEnd
                ? performance.now() + Math.max(0, nextEnd - roomNowMs())
                : null;
        }
    }

    function persistPersonalTimerUpdate(update) {
        if (!ownParticipantRef) return;
        const ref = ownParticipantRef;
        const mutationId = ++personalTimerMutationId;
        const timestamp = firebase.firestore.FieldValue.serverTimestamp();
        const batch = db.batch();
        batch.update(ref, { ...update, displayName: safeNickname(), lastSeen: timestamp });
        if (ownMemberRef) batch.set(ownMemberRef, {
            uid: user.uid,
            displayName: safeNickname(),
            status: update.status || personalStatus(),
            lastSeen: timestamp,
            active: true
        }, { merge: true });
        batch.commit().catch(async error => {
            console.warn('Personal study room timer save error:', error);
            if (mutationId !== personalTimerMutationId || ref !== ownParticipantRef) return;
            try {
                const snapshot = await ref.get({ source: 'server' });
                if (snapshot.exists) applyOwnParticipantState(snapshot.data());
            } catch (readError) {
                console.warn('Personal study room timer restore error:', readError);
            }
            refreshOwnParticipantStatus();
            renderPersonalTimer();
            setStatus(t('roomError'), true);
        });
    }

    function runPersonalTimerAction(action) {
        if (!ownParticipantRef || !user) return;
        const now = roomNowMs();
        const phase = personalTimerPhase;
        const remaining = personalTimeRemaining();
        let update = null;

        if (action === 'start' && phase === 'idle') {
            enterImmersive(true);
            personalTimerNeedsClockRepair = !serverClockSynced;
            const duration = focusDurationSeconds();
            update = {
                personalPhase: 'focus', personalPaused: false, personalRemainingSeconds: duration,
                personalDurationSeconds: duration,
                personalStartedAt: firebase.firestore.Timestamp.fromDate(new Date(now)),
                personalEndsAt: firebase.firestore.Timestamp.fromDate(new Date(now + duration * 1000)),
                personalSessionId: createId(), status: 'focus'
            };
        } else if (action === 'pause' && ['focus', 'break'].includes(phase) && !personalTimerPaused) {
            if (remaining <= 0) return advancePersonalTimer();
            personalTimerNeedsClockRepair = false;
            update = { personalPaused: true, personalRemainingSeconds: remaining, personalDurationSeconds: personalCurrentDurationSeconds, personalEndsAt: null, status: 'paused' };
        } else if (action === 'resume' && ['focus', 'break'].includes(phase) && personalTimerPaused) {
            const seconds = Math.max(1, remaining);
            personalTimerNeedsClockRepair = !serverClockSynced;
            update = {
                personalPaused: false, personalRemainingSeconds: seconds, personalDurationSeconds: personalCurrentDurationSeconds,
                personalEndsAt: firebase.firestore.Timestamp.fromDate(new Date(now + seconds * 1000)),
                status: phase
            };
        } else if (action === 'reset') {
            personalTimerNeedsClockRepair = false;
            const duration = focusDurationSeconds();
            update = {
                personalPhase: 'idle', personalPaused: false, personalRemainingSeconds: duration,
                personalDurationSeconds: duration,
                personalStartedAt: null, personalEndsAt: null, personalSessionId: '', status: 'idle'
            };
        }
        if (!update) return;
        applyOwnParticipantState({
            uid: user.uid,
            personalPhase: update.personalPhase ?? personalTimerPhase,
            personalPaused: update.personalPaused ?? personalTimerPaused,
            personalRemainingSeconds: update.personalRemainingSeconds ?? personalTimerRemainingSeconds,
            personalDurationSeconds: update.personalDurationSeconds ?? personalCurrentDurationSeconds,
            personalStartedAt: Object.prototype.hasOwnProperty.call(update, 'personalStartedAt') ? update.personalStartedAt : personalTimerStartedAt,
            personalEndsAt: update.personalEndsAt,
            personalSessionId: update.personalSessionId ?? personalTimerSessionId,
            personalCompletedFocusCount,
            shareAchievements
        });
        renderPersonalTimer();
        refreshOwnParticipantStatus();
        setStatus(t(action === 'start' ? 'personalStartMessage' : action === 'pause' ? 'personalPauseMessage' : action === 'resume' ? 'personalResumeMessage' : 'personalResetMessage'));
        persistPersonalTimerUpdate(update);
    }

    function advancePersonalTimer() {
        if (!ownParticipantRef || !user || personalTimerAdvancing || personalTimerPaused || !['focus', 'break'].includes(personalTimerPhase)) return;
        if (personalTimeRemaining() > 0) return;
        personalTimerAdvancing = true;
        const completedFocus = personalTimerPhase === 'focus';
        const nextPhase = completedFocus ? 'break' : 'focus';
        const nextDuration = completedFocus ? breakDurationSeconds() : focusDurationSeconds();
        const endedSessionId = personalTimerSessionId;
        const now = roomNowMs();
        personalTimerNeedsClockRepair = !serverClockSynced;
        const update = {
            personalPhase: nextPhase,
            personalPaused: false,
            personalRemainingSeconds: nextDuration,
            personalDurationSeconds: nextDuration,
            personalStartedAt: firebase.firestore.Timestamp.fromDate(new Date(now)),
            personalEndsAt: firebase.firestore.Timestamp.fromDate(new Date(now + nextDuration * 1000)),
            personalSessionId: createId(),
            personalCompletedFocusCount: personalCompletedFocusCount + (completedFocus ? 1 : 0),
            status: nextPhase
        };
        applyOwnParticipantState({ uid: user.uid, ...update, shareAchievements });
        renderPersonalTimer();
        refreshOwnParticipantStatus();
        window.playAlarm?.();
        setStatus(t(completedFocus ? 'personalFocusAlarm' : 'personalBreakAlarm'));
        if (completedFocus && window.MolhamStudyRoomRewards?.award(endedSessionId)) {
            writeParticipant().catch(error => console.warn('Study room profile refresh error:', error));
        }
        persistPersonalTimerUpdate(update);
        personalTimerAdvancing = false;
    }

    async function savePersonalTimerSettings(event) {
        event.preventDefault();
        const focus = Number(el.studyRoomFocusMinutes.value);
        const rest = Number(el.studyRoomBreakMinutes.value);
        if (!Number.isInteger(focus) || !Number.isInteger(rest)
            || focus < 1 || focus > MAX_TIMER_MINUTES || rest < 1 || rest > MAX_TIMER_MINUTES) {
            setStatus(t('timerRangeError'), true);
            return;
        }
        personalFocusMinutes = focus;
        personalBreakMinutes = rest;
        localStorage.setItem(personalTimerSettingsKey(), JSON.stringify({ focus, break: rest }));
        if (personalTimerPhase === 'idle') {
            personalTimerRemainingSeconds = focusDurationSeconds();
            personalCurrentDurationSeconds = focusDurationSeconds();
        }
        renderPersonalTimer();
        renderMembers();
        try {
            await writeParticipant();
            setStatus(t('timerSettingsUpdated'));
        } catch (error) {
            console.warn('Personal study room timer settings save error:', error);
            setStatus(t('roomError'), true);
        }
    }

    async function renamePrivateRoom(event) {
        event.preventDefault();
        if (!roomRef || !roomData || roomData.ownerUid !== user?.uid || roomCode === PUBLIC_ROOM_ID) return;
        const roomName = String(el.studyRoomRenameInput.value || '').replace(/[<>\u0000-\u001f]/g, '').trim().slice(0, 40);
        if (!roomName) {
            el.studyRoomRenameInput.focus();
            setStatus(t('roomNameRequired'), true);
            return;
        }
        try {
            await roomRef.update({ roomName, updatedAt: firebase.firestore.FieldValue.serverTimestamp() });
            roomData = { ...roomData, roomName };
            renderRoom();
            setStatus(t('nameUpdated'));
        } catch (error) {
            console.warn('Study room rename error:', error);
            setStatus(t('roomError'), true);
        }
    }

    function createId() {
        return (window.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`).replace(/[^a-zA-Z0-9-]/g, '').slice(0, 64);
    }

    async function sendReaction(emoji) {
        if (!roomRef || !user || !ALLOWED_REACTIONS.has(emoji)) return;
        try {
            await roomRef.collection('reactions').doc(createId()).set({
                uid: user.uid,
                displayName: safeNickname(),
                emoji,
                createdAt: firebase.firestore.FieldValue.serverTimestamp()
            });
        } catch (error) {
            console.warn('Study room reaction error:', error);
            setStatus(t('reactionError'), true);
        }
    }

    function renderReactions() {
        if (!el.studyRoomReactionPopups) return;
        const cutoff = roomNowMs() - REACTION_VISIBLE_MS;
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
            serverClockOffsetMs = 0;
            serverClockSynced = false;
            el.roomPresenceCount.textContent = '—';
            el.studyRoomLoginHint.hidden = false;
            return;
        }
        if (user?.uid === nextUser.uid) return;
        if (user) {
            leaveRoom(false);
            stopGlobalPresence(true);
        }
        serverClockOffsetMs = 0;
        serverClockSynced = false;
        user = nextUser;
        ownPresenceRef = db.collection('activeStudyPresence').doc(ensureSessionId());
        el.studyRoomLoginHint.hidden = true;
        subscribeGlobalPresence();
        if (!el.studyRoomOverlay.hidden) setStatus(t('roomReady'));
        const invitedCode = new URLSearchParams(window.location.search).get('room');
        const rememberedCode = sessionStorage.getItem('studyRoomActiveCode') || '';
        const roomToResume = invitedCode && (invitedCode.toUpperCase() === PUBLIC_ROOM_ID || /^[A-Z0-9]{6}$/.test(invitedCode.toUpperCase()))
            ? invitedCode.toUpperCase()
            : (rememberedCode === PUBLIC_ROOM_ID || /^[A-Z0-9]{6}$/.test(rememberedCode) ? rememberedCode : '');
        if (roomToResume) {
            openDialog();
            if (roomToResume === PUBLIC_ROOM_ID) joinPublicRoom();
            else joinPrivateRoom(roomToResume);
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
            else if (el.studyRoomOverlay.classList.contains('is-personal-immersive')) exitImmersive();
            else closeDialog();
        });
        document.addEventListener('fullscreenchange', () => {
            if (!document.fullscreenElement && el.studyRoomOverlay.classList.contains('is-personal-immersive')) exitImmersive();
        });
        el.joinPublicRoomButton.addEventListener('click', joinPublicRoom);
        el.createPrivateRoomForm.addEventListener('submit', createPrivateRoom);
        el.joinPrivateRoomForm.addEventListener('submit', event => {
            event.preventDefault();
            joinPrivateRoom(el.studyRoomCodeInput.value);
        });
        el.studyRoomPersonalFullscreenButton.addEventListener('click', () => {
            if (el.studyRoomOverlay.classList.contains('is-personal-immersive')) exitImmersive();
            else enterImmersive(true);
        });
        el.studyRoomPersonalStartButton.addEventListener('click', () => runPersonalTimerAction('start'));
        el.studyRoomPersonalPauseButton.addEventListener('click', () => runPersonalTimerAction('pause'));
        el.studyRoomPersonalResumeButton.addEventListener('click', () => runPersonalTimerAction('resume'));
        el.studyRoomPersonalResetButton.addEventListener('click', () => runPersonalTimerAction('reset'));
        el.studyRoomTimerSettingsForm.addEventListener('submit', savePersonalTimerSettings);
        el.studyRoomRenameForm.addEventListener('submit', renamePrivateRoom);
        el.copyStudyRoomLinkButton.addEventListener('click', copyInviteLink);
        el.shareStudyRoomButton.addEventListener('click', shareInviteLink);
        el.leaveStudyRoomButton.addEventListener('click', () => leaveRoom(true));
        document.querySelectorAll('[data-room-reaction]').forEach(button => {
            button.addEventListener('click', () => sendReaction(button.dataset.roomReaction));
        });
        document.getElementById('langSelect')?.addEventListener('change', () => window.setTimeout(renderStaticText, 0));
        window.addEventListener('molham:cloud-state-updated', () => {
            renderStaticText();
            if (!roomCode) return;
            updateRoomPresence().catch(error => console.warn('Study room profile refresh error:', error));
            writeParticipant().catch(error => console.warn('Study room profile refresh error:', error));
        });
        window.addEventListener('molham:dashboard-language-changed', renderStaticText);
        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState !== 'visible') return;
            updatePresence().catch(error => console.warn('Study room presence resume error:', error));
            syncRoomClock();
            if (roomCode && ownParticipantRef) updateRoomPresence().catch(error => console.warn('Study room presence resume error:', error));
        });
        window.addEventListener('pagehide', event => {
            if (event.persisted) return;
            if (ownPresenceRef) ownPresenceRef.delete().catch(() => {});
            if (ownMemberRef && user) ownMemberRef.set({ active: false, lastSeen: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true }).catch(() => {});
        });
        auth.onAuthStateChanged(handleAuthState);
    }

    window.addEventListener('load', initialize, { once: true });
})();
