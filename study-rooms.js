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
        'createPrivateRoomButton', 'studyRoomLoginHint', 'studyRoomKicker', 'studyRoomDialogTitle',
        'activeStudyRoomName', 'activeStudyRoomCode', 'copyStudyRoomLinkButton', 'studyRoomPhaseLabel',
        'studyRoomCountdown', 'studyRoomTimerButton', 'studyRoomParticipantsTitle', 'studyRoomParticipantsCount',
        'studyRoomParticipants', 'studyRoomCheerLabel', 'studyRoomReactionPopups', 'leaveStudyRoomButton'
    ];
    const el = Object.fromEntries(ids.map(id => [id, document.getElementById(id)]));

    const copy = {
        ar: {
            presenceLabel: 'طلاب متصلون للمذاكرة', roomButton: 'غرف المذاكرة', kicker: 'مذاكرة هادئة معًا',
            title: 'غرف المذاكرة الجماعية', intro: 'ذاكروا معًا بمؤقت متزامن، وشجّعوا بعضكم بتفاعلات سريعة.',
            publicJoin: 'دخول غرفة المذاكرة العامة · ٤٥/١٠', codeLabel: 'أدخل رمز غرفة خاصة', join: 'انضمام',
            create: 'إنشاء غرفة خاصة', loginHint: 'سجّل الدخول للمشاركة في غرف المذاكرة ومزامنة حضورك.',
            publicRoom: 'غرفة المذاكرة العامة', privateRoom: 'غرفة خاصة', copyLink: 'نسخ رابط الدعوة',
            focus: 'جلسة تركيز', break: 'استراحة', idle: 'جاهز للبدء', start: 'بدء جلسة ٤٥ دقيقة',
            focusRunning: 'جلسة التركيز متزامنة', breakRunning: 'الاستراحة متزامنة', participants: 'المشاركون الآن',
            cheer: 'شجّعهم بهدوء', leave: 'مغادرة الغرفة', close: 'إغلاق غرف المذاكرة',
            statusOnline: count => `${count} متصلون الآن`, loginRequired: 'سجّل الدخول أولًا لاستخدام غرف المذاكرة.',
            loading: 'جارٍ الاتصال بغرفة المذاكرة…', joined: 'أنت الآن في الغرفة. ابدأوا التركيز معًا.',
            copied: 'تم نسخ رابط الدعوة.', copyFailed: 'تعذر النسخ تلقائيًا؛ يمكنك نسخ الرابط من شريط العنوان.',
            codeInvalid: 'أدخل رمزًا من ٦ أحرف وأرقام.', roomMissing: 'لم نعثر على غرفة بهذا الرمز.',
            roomError: 'تعذر الاتصال بالغرفة. تحقق من الاتصال وقواعد Firestore ثم أعد المحاولة.',
            publicError: 'تعذر فتح غرفة المذاكرة العامة. انشر قواعد Firestore المحدّثة.',
            createError: 'تعذر إنشاء غرفة خاصة. حاول مرة أخرى.', timerStarted: 'بدأت جلسة التركيز للجميع.',
            reward: 'أكملت جلسة الغرفة! +١٠ نقاط 🪙', roomReady: 'غرفة المذاكرة جاهزة.',
            reactionError: 'تعذر إرسال التفاعل الآن.', focusStatus: '🔥 يركز الآن', breakStatus: '☕ في استراحة', idleStatus: '⏳ يستعد',
            you: 'أنت', participantFallback: 'طالب', noParticipants: 'أنت أول من وصل. ادعُ أصدقاءك للانضمام.',
            closeError: 'تعذر تحديث الحضور الآن.',
            reactionNames: { '👏': 'أحسنت', '🔥': 'حماس', '💪': 'قوة' }
        },
        en: {
            presenceLabel: 'Students here to study', roomButton: 'Study rooms', kicker: 'Quiet study together',
            title: 'Collaborative study rooms', intro: 'Study with a shared timer and encourage each other with quick reactions.',
            publicJoin: 'Join public study hall · 45/10', codeLabel: 'Enter a private room code', join: 'Join',
            create: 'Create a private room', loginHint: 'Sign in to join study rooms and sync your presence.',
            publicRoom: 'Public study hall', privateRoom: 'Private room', copyLink: 'Copy invite link',
            focus: 'Focus session', break: 'Break', idle: 'Ready to begin', start: 'Start a 45 minute session',
            focusRunning: 'Shared focus session', breakRunning: 'Shared break', participants: 'Here now',
            cheer: 'Send a quiet cheer', leave: 'Leave room', close: 'Close study rooms',
            statusOnline: count => `${count} online now`, loginRequired: 'Sign in to use study rooms.',
            loading: 'Connecting to the study room…', joined: 'You joined the room. Start focusing together.',
            copied: 'Invite link copied.', copyFailed: 'Copy failed. You can copy the link from the address bar.',
            codeInvalid: 'Enter a 6 character code.', roomMissing: 'No room was found with that code.',
            roomError: 'Could not connect. Check your connection and Firestore rules, then try again.',
            publicError: 'Could not open the public hall. Publish the updated Firestore rules.',
            createError: 'Could not create a private room. Try again.', timerStarted: 'The shared focus session has started.',
            reward: 'Room session complete! +10 points 🪙', roomReady: 'Study room ready.',
            reactionError: 'Could not send that reaction.', focusStatus: '🔥 Focusing now', breakStatus: '☕ On a break', idleStatus: '⏳ Getting ready',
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

    function renderStaticText() {
        language = readLanguage();
        if (!el.studyRoomOverlay) return;
        el.roomPresenceLabel.textContent = t('presenceLabel');
        el.roomOpenButton.textContent = t('roomButton');
        el.studyRoomKicker.textContent = t('kicker');
        el.studyRoomDialogTitle.textContent = t('title');
        el.studyRoomIntro.textContent = t('intro');
        el.joinPublicRoomButton.textContent = t('publicJoin');
        el.studyRoomCodeLabel.textContent = t('codeLabel');
        el.joinPrivateRoomButton.textContent = t('join');
        el.createPrivateRoomButton.textContent = t('create');
        el.studyRoomLoginHint.textContent = t('loginHint');
        el.copyStudyRoomLinkButton.textContent = t('copyLink');
        el.studyRoomParticipantsTitle.textContent = t('participants');
        el.studyRoomCheerLabel.textContent = t('cheer');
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
            ownMemberRef = memberRef;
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
        const phase = roomData?.timerPhase || 'idle';
        const now = firebase.firestore.Timestamp.now();
        const payload = {
            uid: user.uid,
            displayName: safeNickname(),
            status: phase,
            lastSeen: now
        };
        const memberRef = ownMemberRef;
        return Promise.all([
            ownParticipantRef.set({ ...payload, joinedAt: now }, { merge: true }),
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
            roomData = snapshot.data();
            setActiveView();
            renderRoom();
            writeParticipant().catch(error => console.warn('Study room participant update error:', error));
            maybeClaimRoomReward(roomData).catch(error => console.warn('Study room reward error:', error));
            if (roomData.timerPhase !== 'idle') advanceExpiredTimer();
        }, error => {
            console.warn('Study room listener error:', error);
            setStatus(t('roomError'), true);
        });
        membersUnsubscribe = roomRef.collection('participants').onSnapshot(snapshot => {
            latestMemberDocs = snapshot.docs.map(doc => ({ id: doc.id, data: doc.data() }));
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
            if (roomData?.timerPhase !== 'idle') advanceExpiredTimer();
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
        rewardAttemptAt = new Map();
        settledRewardSessions = new Set();
        el.studyRoomReactionPopups.replaceChildren();
        setLobbyView();
        if (updateStatus) setStatus(t('roomReady'));
    }

    function renderRoom() {
        if (!roomCode || !roomData || !el.studyRoomActive || el.studyRoomActive.hidden) return;
        const isPublic = roomCode === PUBLIC_ROOM_ID;
        el.activeStudyRoomName.textContent = isPublic ? t('publicRoom') : `${t('privateRoom')} ${roomCode}`;
        el.activeStudyRoomCode.textContent = isPublic ? '' : roomCode;
        const phase = ['focus', 'break'].includes(roomData.timerPhase) ? roomData.timerPhase : 'idle';
        const seconds = phase === 'idle'
            ? FOCUS_SECONDS
            : Math.max(0, Math.ceil((toMillis(roomData.timerEndsAt) - Date.now()) / 1000));
        const minutes = String(Math.floor(seconds / 60)).padStart(2, '0');
        const remainder = String(seconds % 60).padStart(2, '0');
        el.studyRoomCountdown.textContent = `${minutes}:${remainder}`;
        el.studyRoomPhaseLabel.textContent = phase === 'focus' ? t('focus') : phase === 'break' ? t('break') : t('idle');
        el.studyRoomTimerButton.disabled = phase !== 'idle';
        el.studyRoomTimerButton.textContent = phase === 'idle'
            ? t('start')
            : phase === 'focus' ? t('focusRunning') : t('breakRunning');
        el.studyRoomTimerButton.setAttribute('aria-label', el.studyRoomTimerButton.textContent);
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
            const name = document.createElement('span');
            name.className = 'study-room-participant-name';
            name.textContent = member.uid === user?.uid ? `${member.displayName || safeNickname()} · ${t('you')}` : (member.displayName || `${t('participantFallback')} ${String(member.uid).slice(0, 4)}`);
            const status = document.createElement('span');
            status.className = 'study-room-participant-status';
            const phase = roomData?.timerPhase;
            status.textContent = phase === 'focus' ? t('focusStatus') : phase === 'break' ? t('breakStatus') : t('idleStatus');
            item.append(name, status);
            el.studyRoomParticipants.append(item);
        });
        if (!participants.length && roomCode) {
            const empty = document.createElement('li');
            empty.className = 'study-room-empty';
            empty.textContent = t('noParticipants');
            el.studyRoomParticipants.append(empty);
        }
    }

    async function advanceExpiredTimer() {
        if (!roomRef || !roomData || advanceInProgress || !['focus', 'break'].includes(roomData.timerPhase)) return;
        const endingAt = toMillis(roomData.timerEndsAt);
        if (!endingAt || endingAt > Date.now()) return;
        advanceInProgress = true;
        try {
            const now = firebase.firestore.Timestamp.now();
            await db.runTransaction(async transaction => {
                const snapshot = await transaction.get(roomRef);
                if (!snapshot.exists) return;
                const current = snapshot.data();
                if (!['focus', 'break'].includes(current.timerPhase) || toMillis(current.timerEndsAt) > Date.now()) return;
                const completedFocus = current.timerPhase === 'focus';
                const nextPhase = completedFocus ? 'break' : 'focus';
                const nextDuration = completedFocus ? BREAK_SECONDS : FOCUS_SECONDS;
                const nextSessionId = createId();
                const update = {
                    timerPhase: nextPhase,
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
        if (!roomRef || !user) return;
        try {
            await db.runTransaction(async transaction => {
                const snapshot = await transaction.get(roomRef);
                if (!snapshot.exists) throw new Error('Room no longer exists');
                const current = snapshot.data();
                if (current.timerPhase !== 'idle') return;
                const now = firebase.firestore.Timestamp.now();
                transaction.update(roomRef, {
                    timerPhase: 'focus',
                    timerStartedAt: firebase.firestore.FieldValue.serverTimestamp(),
                    timerEndsAt: firebase.firestore.Timestamp.fromDate(new Date(Date.now() + FOCUS_SECONDS * 1000)),
                    timerSessionId: createId(),
                    updatedAt: now
                });
            });
            setStatus(t('timerStarted'));
        } catch (error) {
            console.warn('Study room timer start error:', error);
            setStatus(t('roomError'), true);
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
        document.addEventListener('keydown', event => {
            if (event.key === 'Escape' && !el.studyRoomOverlay.hidden) closeDialog();
        });
        el.joinPublicRoomButton.addEventListener('click', joinPublicRoom);
        el.createPrivateRoomButton.addEventListener('click', createPrivateRoom);
        el.joinPrivateRoomForm.addEventListener('submit', event => {
            event.preventDefault();
            joinPrivateRoom(el.studyRoomCodeInput.value);
        });
        el.studyRoomTimerButton.addEventListener('click', startRoomTimer);
        el.copyStudyRoomLinkButton.addEventListener('click', copyInviteLink);
        el.leaveStudyRoomButton.addEventListener('click', () => leaveRoom(true));
        document.querySelectorAll('[data-room-reaction]').forEach(button => {
            button.addEventListener('click', () => sendReaction(button.dataset.roomReaction));
        });
        document.getElementById('langSelect')?.addEventListener('change', () => window.setTimeout(renderStaticText, 0));
        window.addEventListener('molham:cloud-state-updated', renderStaticText);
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
