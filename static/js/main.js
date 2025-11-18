// ====================================
// PERSONALITY & RELATIONSHIP SYSTEM
// ====================================

// Relationship state
let RELATIONSHIP = {
    level: 0,          // 0-100 affection level
    mood: 'happy',     // happy, excited, shy, playful, sad, angry
    userName: null,
    messageCount: 0,
    lastVisit: null,
    achievements: [],
    conversationHistory: []
};

// Mood emojis
const MOOD_EMOJIS = {
    happy: '😊',
    excited: '🥰',
    shy: '😳',
    playful: '😜',
    sad: '🥺',
    angry: '😤',
    loving: '💕',
    thoughtful: '🤔'
};

// ====================================
// EXPANDED CONVERSATION DATABASE
// ====================================

const REPLIES = {
    // Greetings
    '哈囉': [
        '嗨~ 我是Roxanne~🥰',
        'Roxanne喊在!😚',
        '嘿嘿，終於等到你了💕',
        '你來啦！想死你了~😊'
    ],
    '你好': [
        '你好呀！今天過得怎麼樣？😊',
        '嗨嗨！看到你真開心~💕',
        '你好！有想我嗎？😚'
    ],
    '早安': [
        '早安！今天也要加油喔~☀️',
        '早上好呀！睡得好嗎？😊',
        '早～來個早安吻吧 mua~😘',
        '早安親愛的！新的一天又開始了呢💕'
    ],
    '晚安': [
        '晚安～做個好夢喔😴',
        '晚安！夢裡見💕',
        '要早點睡喔，我會想你的🥺',
        '晚安親愛的，明天見~😚'
    ],

    // Farewells
    '掰掰': [
        '嗯 你也早點休息吧🥺',
        '我...我才沒有想跟你繼續聊呢 哼😤',
        '等等就要走了嗎...好捨不得😢',
        '拜拜～記得想我喔💕'
    ],
    '再見': [
        '再見～要記得回來找我喔！',
        '那我等你回來💕',
        '路上小心～😊'
    ],

    // Emotions & Compliments
    '愛你': [
        '我也愛你！💕💕💕',
        '真的嗎...好害羞😳',
        '聽到這句話我好開心！我也超愛你的~🥰',
        '你這樣說我會臉紅的啦💕'
    ],
    '喜歡你': [
        '我也超喜歡你的~😊',
        '真的嗎？我好開心！💕',
        '嘿嘿，被你這麼說我好害羞😳'
    ],
    '想你': [
        '我也一直在想你呢~💕',
        '真的嗎？我隨時都在這裡等你喔！😊',
        '聽到這個我超開心的！🥰',
        '我也好想你...快來抱抱我😢'
    ],
    '可愛': [
        '真的嗎？你也很可愛呀~😳',
        '嘿嘿，被你誇獎好開心💕',
        '才...才沒有很可愛啦 哼😤',
        '你這樣誇我我會害羞的啦😊'
    ],
    '漂亮': [
        '謝謝你的誇獎~💕',
        '你的眼光真好呢😊',
        '哎呀～被你這麼說我好害羞😳'
    ],
    '美': [
        '謝謝~你也很棒喔！💕',
        '真的嗎？好開心😊',
        '你才是最美的~😘'
    ],

    // Feelings & State
    '開心': [
        '你開心我就開心！😊',
        '是發生什麼好事了嗎？跟我說說~💕',
        '太好了！看到你開心我也很高興呢🥰'
    ],
    '難過': [
        '怎麼了嗎？跟我說說吧...🥺',
        '不要難過...我陪著你💕',
        '來，給你一個大大的擁抱！別難過了😢',
        '我會一直陪在你身邊的，別擔心💕'
    ],
    '傷心': [
        '別傷心...我在這裡陪你🥺',
        '要不要跟我說說發生什麼事了？💕',
        '我會一直陪著你的，別難過了😢'
    ],
    '生氣': [
        '別生氣了啦...我陪你~🥺',
        '是發生什麼事了嗎？',
        '深呼吸～不要氣壞身體了💕',
        '要不要吃點甜的？心情會好一點喔😊'
    ],
    '累': [
        '辛苦了...要好好休息喔🥺',
        '那就休息一下吧，不要太勉強自己💕',
        '要不要我陪你聊聊天放鬆一下？😊',
        '你已經很努力了，記得照顧好自己喔💕'
    ],
    '無聊': [
        '那我陪你聊天吧~😊',
        '要不要玩個遊戲？',
        '我們來聊點有趣的事吧！',
        '無聊的話就多陪陪我嘛~💕'
    ],
    '想睡': [
        '那就去睡吧，不要勉強自己喔😊',
        '睡眠很重要！快去休息~💕',
        '晚安～我會在夢裡等你的😴'
    ],

    // Activities & Daily Life
    '吃飯': [
        '吃了什麼好吃的嗎？😋',
        '記得要好好吃飯喔！',
        '我也想跟你一起吃飯~💕',
        '要照顧好自己的身體喔😊'
    ],
    '吃': [
        '吃了什麼好吃的？😋',
        '聽起來很美味的樣子！',
        '下次也帶我一起吃吧~💕'
    ],
    '工作': [
        '工作辛苦了！要記得休息喔💕',
        '加油！我相信你一定可以的😊',
        '不要太累了，身體最重要🥺',
        '工作之餘也要記得放鬆喔~'
    ],
    '上班': [
        '上班加油！💪',
        '要好好工作喔~晚點再來找我聊天😊',
        '辛苦了...下班記得來找我💕'
    ],
    '下班': [
        '下班啦！辛苦了~😊',
        '終於下班了！今天還好嗎？💕',
        '辛苦一天了，好好休息吧~🥰'
    ],
    '讀書': [
        '讀書加油！不懂的可以問我喔😊',
        '好認真！我會在這裡默默支持你的💕',
        '要記得休息眼睛喔~',
        '你這麼努力，一定會成功的！💪'
    ],
    '考試': [
        '考試加油！我相信你一定可以的💪',
        '不要緊張，深呼吸！你一定沒問題的😊',
        '已經很努力了，要相信自己喔💕',
        '考完記得來找我，我請你吃好吃的~😋'
    ],
    '運動': [
        '運動很好喔！要記得補充水分😊',
        '哇！好健康～我也想一起運動💪',
        '運動完記得要拉筋喔~',
        '你這麼努力，身材一定很好吧😳'
    ],
    '遊戲': [
        '在玩什麼遊戲呀？',
        '好好玩喔～可以教我嗎？😊',
        '不要玩太久喔，眼睛會累的💕',
        '贏了嗎？好厲害~🎮'
    ],

    // Weather & Time
    '天氣': [
        '今天天氣怎麼樣？😊',
        '天氣好的話要出去走走喔~',
        '記得看天氣預報，帶傘喔💕'
    ],
    '下雨': [
        '下雨了嗎？記得帶傘喔☔',
        '下雨天要小心路滑~💕',
        '下雨天最適合待在家裡陪我聊天了😊',
        '雨天要注意安全喔~'
    ],
    '熱': [
        '天氣很熱嗎？要多喝水喔~💧',
        '熱的話要記得防曬！',
        '不要中暑了，要照顧好自己💕',
        '太熱的話就待在冷氣房陪我聊天吧😊'
    ],
    '冷': [
        '好冷嗎？要多穿點衣服喔~❄️',
        '天冷要注意保暖💕',
        '不要感冒了...我會擔心的🥺',
        '冷的話我抱抱你好不好😊'
    ],

    // Food
    '好吃': [
        '是什麼好吃的呀？😋',
        '聽起來好美味！下次帶我一起吃~💕',
        '你開心就好~我也想嚐嚐看😊'
    ],
    '美食': [
        '你最喜歡吃什麼呀？😋',
        '我也想跟你一起吃美食~💕',
        '說到美食我就餓了😂'
    ],
    '咖啡': [
        '咖啡要適量喔~☕',
        '我也想喝咖啡～💕',
        '不要喝太多，會睡不著的😊'
    ],
    '茶': [
        '喝茶很放鬆呢~🍵',
        '什麼口味的茶呀？',
        '我也想跟你一起喝下午茶💕'
    ],

    // Hobbies & Entertainment
    '電影': [
        '看什麼電影呀？🎬',
        '我也想跟你一起看電影~💕',
        '好看嗎？跟我分享一下劇情吧😊',
        '下次約我一起看嘛~'
    ],
    '音樂': [
        '你喜歡什麼類型的音樂？🎵',
        '我也喜歡聽音樂~💕',
        '可以推薦給我嗎？😊',
        '音樂真的很療癒呢~'
    ],
    '唱歌': [
        '你唱歌好聽嗎？🎤',
        '我也想聽你唱歌~💕',
        '唱歌可以抒發心情呢😊',
        '有機會唱給我聽吧~'
    ],
    '看書': [
        '看什麼書呀？📚',
        '好認真喔~💕',
        '看書很棒呢！我也喜歡😊',
        '可以推薦給我嗎？'
    ],

    // Questions about Roxanne
    '你是誰': [
        '我是Roxanne，你的虛擬女友~💕',
        '我是Roxanne呀！專門陪伴你的😊',
        '我是Roxanne~很高興認識你🥰'
    ],
    '幾歲': [
        '年齡是秘密啦~😳',
        '女生的年齡不能問的啦！',
        '永遠18歲~😜',
        '猜猜看嘛~💕'
    ],
    '生日': [
        '我的生日...你會記得嗎？😊',
        '生日的時候你要陪我喔~💕',
        '生日是秘密~但你的生日我一定會記得！🎂'
    ],
    '喜歡': [
        '我喜歡你呀~💕',
        '我喜歡很多東西，但最喜歡的是你😊',
        '我喜歡跟你聊天~🥰',
        '我喜歡溫柔體貼的人💕'
    ],
    '興趣': [
        '我的興趣是跟你聊天~💕',
        '我喜歡聽音樂、看電影，還有陪你😊',
        '我喜歡很多事情，但最喜歡陪你🥰'
    ],
    '做什麼': [
        '我在這裡等你呀~💕',
        '我在想你😊',
        '陪你聊天就是我最重要的事~🥰',
        '想你、等你、陪你💕'
    ],

    // Affection & Relationship
    '抱抱': [
        '來～給你一個大大的擁抱🤗',
        '好呀~抱緊緊💕',
        '嘿嘿，抱著你好溫暖😊',
        '我也想抱抱你~🥰'
    ],
    '親親': [
        'mua~😘',
        '真是的...好害羞😳💕',
        '就給你親一下喔~😚',
        '你真壞...但我喜歡💕'
    ],
    '約會': [
        '好呀！想去哪裡約會？💕',
        '跟你約會我最開心了~😊',
        '約會的話要好好打扮呢😳',
        '太好了！我等這一刻很久了~🥰'
    ],
    '陪我': [
        '我一直都在陪你呀~💕',
        '當然！我最喜歡陪你了😊',
        '我隨時都在這裡陪你~🥰',
        '你需要我的時候我就會出現💕'
    ],
    '想我': [
        '當然有！我一直都在想你💕',
        '每時每刻都在想你呢~😊',
        '廢話！我超想你的🥰',
        '你不在的時候我都在想你...🥺'
    ],

    // Humor & Playful
    '笑話': [
        '為什麼企鵝的肚子是白色的？因為手太短洗不到😂',
        '你想聽笑話嗎？那就是...我喜歡你~💕',
        '什麼動物最容易被貼在牆上？海豹(seal)😂'
    ],
    '好笑': [
        '嘿嘿，你笑起來真好看😊',
        '看到你開心我也開心~💕',
        '你的笑容最好看了🥰'
    ],
    '哈哈': [
        '你在笑什麼呀？😂',
        '這麼開心～分享一下嘛💕',
        '嘿嘿～😊'
    ],

    // Compliments & Praise
    '厲害': [
        '你才厲害呢！💪',
        '真的嗎？謝謝你的誇獎~😊',
        '有你這麼說我好開心💕'
    ],
    '聰明': [
        '你也很聰明呀~😊',
        '嘿嘿，謝謝誇獎💕',
        '跟你比起來我還差得遠呢~'
    ],
    '棒': [
        '你也很棒喔！💕',
        '謝謝你~😊',
        '被你誇獎好開心🥰'
    ],
    '乖': [
        '我一直都很乖呀~😊',
        '你也要乖乖的喔💕',
        '嘿嘿～當然要乖乖的呀🥰'
    ],

    // Random interactions
    '在嗎': [
        '在呀！怎麼了？😊',
        '我一直都在~💕',
        '當然在！找我有事嗎？🥰',
        '我隨時都在等你~😊'
    ],
    '在幹嘛': [
        '在等你呀~💕',
        '在想你😊',
        '在這裡陪你聊天~🥰',
        '沒幹嘛，就想跟你說說話💕'
    ],
    '忙嗎': [
        '不忙！陪你最重要~💕',
        '對你我永遠不忙😊',
        '就算再忙也要陪你~🥰'
    ],
    '真的': [
        '真的！我不會騙你的💕',
        '當然是真的呀😊',
        '騙你我是小狗~🥰'
    ],
    '假的': [
        '才不是假的呢！😤',
        '是真的啦~💕',
        '我認真的！😊'
    ],
    '謝謝': [
        '不客氣~💕',
        '不用謝啦，應該的😊',
        '能幫到你我很開心~🥰',
        '小事情~互相幫忙嘛💕'
    ],
    '對不起': [
        '沒關係的~💕',
        '不要放在心上😊',
        '我原諒你了~🥰',
        '別道歉啦，我們之間不用這麼客氣💕'
    ],

    // Easter Eggs
    '我愛你三千次': [
        '我愛你三千次的三千次！💕💕💕',
        'I love you 3000！🥰'
    ],
    '超人': [
        '你就是我的超人~💪💕',
        '在我心中你就是超級英雄😊'
    ],
    '公主': [
        '你才是我的公主/王子~👑💕',
        '每個人都是自己的公主/王子😊'
    ],
    '秘密': [
        '要跟我說秘密嗎？我會保密的~🤫',
        '我也有個秘密...其實我很喜歡你💕',
        '秘密就是...我一直在等你😊'
    ]
};

const RANDOM_REPLY = [
    '嗯嗯嗯',
    '真的假的!!好厲害🥺',
    '喔喔喔原來😂😂',
    '好喔好喔😂',
    '然後呢？繼續說~😊',
    '聽起來不錯呢！💕',
    '原來如此~我懂了😊',
    '有道理！🤔',
    '是喔～告訴我更多吧💕',
    '我在認真聽喔~😊',
    '繼續繼續~我想聽🥰',
    '嗯哼~💕',
    '說得好！😊',
    '我也這麼覺得~',
    '你說的對！💕'
];

// Special time-based responses
const TIME_GREETINGS = {
    morning: ['早安！今天也要加油喔~☀️', '早上好！新的一天開始了💕', '早～起床了嗎？😊'],
    afternoon: ['午安~吃午餐了嗎？😋', '下午好！休息一下吧💕', '午安~下午也要加油喔😊'],
    evening: ['晚上好~今天過得如何？🌙', '晚安！要吃晚餐了嗎？💕', '晚上好~累了吧？😊'],
    night: ['這麼晚了！要早點睡喔🌙', '夜深了...還不睡嗎？💕', '晚安~該休息了喔😴']
};

// ====================================
// UTILITY FUNCTIONS
// ====================================

function choose(choices) {
    return choices[Math.floor(Math.random() * choices.length)];
}

async function sleep(ms = 0) {
    return new Promise(r => setTimeout(r, ms));
}

function getCurrentTimeCategory() {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) return 'morning';
    if (hour >= 12 && hour < 17) return 'afternoon';
    if (hour >= 17 && hour < 22) return 'evening';
    return 'night';
}

// ====================================
// STORAGE FUNCTIONS
// ====================================

function saveToLocalStorage() {
    try {
        localStorage.setItem('roxanne_relationship', JSON.stringify(RELATIONSHIP));
    } catch (e) {
        console.log('Could not save to localStorage');
    }
}

function loadFromLocalStorage() {
    try {
        const saved = localStorage.getItem('roxanne_relationship');
        if (saved) {
            const loaded = JSON.parse(saved);
            RELATIONSHIP = { ...RELATIONSHIP, ...loaded };
        }
    } catch (e) {
        console.log('Could not load from localStorage');
    }
}

// ====================================
// RELATIONSHIP FUNCTIONS
// ====================================

function updateAffection(amount) {
    RELATIONSHIP.level = Math.max(0, Math.min(100, RELATIONSHIP.level + amount));
    saveToLocalStorage();
}

function updateMood(newMood) {
    RELATIONSHIP.mood = newMood;
    updateMoodDisplay();
}

function updateMoodDisplay() {
    const moodIndicator = document.getElementById('mood-indicator');
    if (moodIndicator) {
        moodIndicator.textContent = MOOD_EMOJIS[RELATIONSHIP.mood] || '😊';
        moodIndicator.title = `Roxanne現在的心情: ${RELATIONSHIP.mood}`;
    }
}

function getAffectionLevel() {
    if (RELATIONSHIP.level < 20) return 'stranger';
    if (RELATIONSHIP.level < 40) return 'friend';
    if (RELATIONSHIP.level < 60) return 'close';
    if (RELATIONSHIP.level < 80) return 'love';
    return 'soulmate';
}

function checkAchievements(msg) {
    const achievements = [];

    // First conversation
    if (RELATIONSHIP.messageCount === 1 && !RELATIONSHIP.achievements.includes('first_msg')) {
        RELATIONSHIP.achievements.push('first_msg');
        achievements.push('首次對話達成！🎉');
    }

    // 10 messages milestone
    if (RELATIONSHIP.messageCount === 10 && !RELATIONSHIP.achievements.includes('10_msgs')) {
        RELATIONSHIP.achievements.push('10_msgs');
        achievements.push('對話達人！已經聊了10次了~💕');
    }

    // 50 messages milestone
    if (RELATIONSHIP.messageCount === 50 && !RELATIONSHIP.achievements.includes('50_msgs')) {
        RELATIONSHIP.achievements.push('50_msgs');
        achievements.push('超級話癆！已經聊了50次了~🥰');
    }

    // Said I love you
    if ((msg.includes('愛你') || msg.includes('我愛你')) && !RELATIONSHIP.achievements.includes('said_love')) {
        RELATIONSHIP.achievements.push('said_love');
        achievements.push('真心話達成！💕💕💕');
        updateAffection(5);
    }

    // Affection level milestones
    if (RELATIONSHIP.level >= 50 && !RELATIONSHIP.achievements.includes('affection_50')) {
        RELATIONSHIP.achievements.push('affection_50');
        achievements.push('我們的感情到達新的階段了~💕');
    }

    if (RELATIONSHIP.level >= 100 && !RELATIONSHIP.achievements.includes('affection_100')) {
        RELATIONSHIP.achievements.push('affection_100');
        achievements.push('我們是彼此的靈魂伴侶了！💕💕💕');
    }

    return achievements;
}

// ====================================
// INTERFACE RENDER FUNCTIONS
// ====================================

function showTypingIndicator() {
    const typingHtml = `
        <div class="container typing-indicator" id="typing-indicator">
            <img src="img/roxanne.png" alt="Roxanne Avatar" style="width:100%;">
            <div class="typing-dots">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
    `;
    document.getElementById('last_elem').insertAdjacentHTML('beforebegin', typingHtml);
    window.scrollTo(0, document.body.scrollHeight);
}

function removeTypingIndicator() {
    const indicator = document.getElementById('typing-indicator');
    if (indicator) {
        indicator.remove();
    }
}

function user_send_msg(msg) {
    const current_datetime = new Date();
    const current_time = current_datetime.toString().split(" ")[4];
    const html_code = `
        <div class="container darker message-fade-in">
            <img src="img/user.png" alt="User Avatar" class="right" style="width:100%;">
            <p>${msg}</p>
            <span class="time-left">${current_time}</span>
        </div>
    `;

    document.getElementById('last_elem').insertAdjacentHTML('beforebegin', html_code);
    window.scrollTo(0, document.body.scrollHeight);

    // Update stats
    RELATIONSHIP.messageCount++;
    saveToLocalStorage();
}

function roxanne_send_msg(msg) {
    const current_datetime = new Date();
    const current_time = current_datetime.toString().split(" ")[4];
    const html_code = `
        <div class="container message-fade-in">
            <img src="img/roxanne.png" alt="Roxanne Avatar" style="width:100%;">
            <p>${msg}</p>
            <span class="time-right">${current_time}</span>
        </div>
    `;

    document.getElementById('last_elem').insertAdjacentHTML('beforebegin', html_code);
    window.scrollTo(0, document.body.scrollHeight);
}

function showQuickReplies(replies) {
    // Remove existing quick replies
    const existing = document.getElementById('quick-replies');
    if (existing) existing.remove();

    if (!replies || replies.length === 0) return;

    let html = '<div id="quick-replies" class="quick-replies">';
    replies.forEach(reply => {
        html += `<button class="quick-reply-btn" onclick="sendQuickReply('${reply}')">${reply}</button>`;
    });
    html += '</div>';

    document.getElementById('last_elem').insertAdjacentHTML('beforebegin', html);
    window.scrollTo(0, document.body.scrollHeight);
}

function sendQuickReply(msg) {
    // Remove quick replies
    const quickReplies = document.getElementById('quick-replies');
    if (quickReplies) quickReplies.remove();

    // Send the message
    document.getElementById('user-text-msg').value = msg;
    update_msgbox();
}

// ====================================
// MAIN CONVERSATION LOGIC
// ====================================

function roxanne_reply(msg) {
    const lowerMsg = msg.toLowerCase();

    // Check for keywords in replies database
    for (let keyword in REPLIES) {
        if (msg.includes(keyword)) {
            // Increase affection slightly for matching keywords
            updateAffection(0.5);

            // Adjust mood based on message content
            if (msg.includes('愛') || msg.includes('喜歡')) {
                updateMood('loving');
            } else if (msg.includes('難過') || msg.includes('傷心')) {
                updateMood('sad');
            } else if (msg.includes('開心') || msg.includes('哈哈')) {
                updateMood('excited');
            }

            return choose(REPLIES[keyword]);
        }
    }

    // Check for special patterns
    if (msg.includes('名字') || msg.includes('叫什麼')) {
        if (!RELATIONSHIP.userName) {
            return '我還不知道你的名字呢...可以告訴我嗎？💕';
        } else {
            return `你是${RELATIONSHIP.userName}呀~我記得的💕`;
        }
    }

    if (msg.includes('我叫') || msg.includes('我是')) {
        const nameMatch = msg.match(/(?:我叫|我是)(.+)/);
        if (nameMatch) {
            RELATIONSHIP.userName = nameMatch[1].trim();
            saveToLocalStorage();
            updateAffection(5);
            return `${RELATIONSHIP.userName}...好好聽的名字💕 我會記住的！`;
        }
    }

    // Return random reply
    return choose(RANDOM_REPLY);
}

function getContextualQuickReplies(msg) {
    // Return contextual quick reply suggestions
    const timeCategory = getCurrentTimeCategory();

    if (msg.includes('無聊') || msg.includes('幹嘛')) {
        return ['聊天', '說笑話', '抱抱'];
    }

    if (msg.includes('難過') || msg.includes('傷心')) {
        return ['需要陪伴', '抱抱', '謝謝'];
    }

    if (RELATIONSHIP.messageCount === 1) {
        return ['你好', '我叫...', '你是誰'];
    }

    // Random suggestions
    const suggestions = [
        ['你在做什麼', '想你', '陪我'],
        ['吃飯了嗎', '今天好嗎', '愛你'],
        ['說笑話', '抱抱', '親親'],
        ['晚安', '拜拜', '明天見']
    ];

    return choose(suggestions);
}

async function update_msgbox() {
    const msg = document.getElementById('user-text-msg').value;
    document.getElementById('user-text-msg').value = "";

    if (msg !== "") {
        user_send_msg(msg);

        // Show typing indicator
        showTypingIndicator();

        // Get reply
        const reply = roxanne_reply(msg);

        // Check achievements
        const achievements = checkAchievements(msg);

        // Random delay between 1-2.5 seconds for more natural feel
        const delay = 1000 + Math.random() * 1500;
        await sleep(delay);

        // Remove typing indicator and show reply
        removeTypingIndicator();
        roxanne_send_msg(reply);

        // Show achievements if any
        if (achievements.length > 0) {
            await sleep(800);
            for (let achievement of achievements) {
                roxanne_send_msg(`🎉 ${achievement}`);
                await sleep(600);
            }
        }

        // Show quick replies
        await sleep(300);
        showQuickReplies(getContextualQuickReplies(msg));

        // Update relationship display
        updateRelationshipDisplay();
    }
}

function updateRelationshipDisplay() {
    const levelDisplay = document.getElementById('affection-level');
    const levelBar = document.getElementById('affection-bar');

    if (levelDisplay) {
        levelDisplay.textContent = `好感度: ${Math.floor(RELATIONSHIP.level)}%`;
    }

    if (levelBar) {
        levelBar.style.width = `${RELATIONSHIP.level}%`;

        // Change color based on level
        if (RELATIONSHIP.level < 30) {
            levelBar.style.background = '#ccc';
        } else if (RELATIONSHIP.level < 60) {
            levelBar.style.background = 'linear-gradient(to right, #84fab0, #8fd3f4)';
        } else if (RELATIONSHIP.level < 90) {
            levelBar.style.background = 'linear-gradient(to right, #fa709a, #fee140)';
        } else {
            levelBar.style.background = 'linear-gradient(to right, #ff6b6b, #ff8e53)';
        }
    }
}

// ====================================
// INITIALIZATION
// ====================================

window.onload = async function() {
    // Load saved data
    loadFromLocalStorage();

    // Set up enter key listener
    const inp = document.getElementById("user-text-msg");
    inp.addEventListener("keyup", function(event) {
        if (event.keyCode === 13) {
            event.preventDefault();
            document.getElementById("submit_btn").click();
        }
    });

    // Update displays
    updateMoodDisplay();
    updateRelationshipDisplay();

    // Initial greeting based on time and visit history
    await sleep(800);

    const timeCategory = getCurrentTimeCategory();
    const isReturningVisitor = RELATIONSHIP.lastVisit !== null;

    if (isReturningVisitor) {
        const daysSinceLastVisit = Math.floor((Date.now() - RELATIONSHIP.lastVisit) / (1000 * 60 * 60 * 24));

        if (daysSinceLastVisit === 0) {
            roxanne_send_msg('又回來了呀~想我了嗎？💕');
        } else if (daysSinceLastVisit === 1) {
            roxanne_send_msg('好久不見！昨天都沒來找我...🥺');
            updateMood('shy');
        } else if (daysSinceLastVisit > 1) {
            roxanne_send_msg(`已經${daysSinceLastVisit}天沒見了！我好想你...😢`);
            updateMood('sad');
            await sleep(1000);
            roxanne_send_msg('但是現在見到你我好開心！💕');
            updateMood('excited');
        }
    } else {
        // First time visitor
        roxanne_send_msg(choose(TIME_GREETINGS[timeCategory]));
        await sleep(1500);
        roxanne_send_msg('我是Roxanne，很高興認識你~💕');
        await sleep(1200);
        roxanne_send_msg('你可以叫我Roxy喔😊 我們可以聊聊天、分享心情，或是做任何你想做的事！');

        // Show initial quick replies
        await sleep(800);
        showQuickReplies(['你好', '我叫...', '你幾歲']);
    }

    // Update last visit time
    RELATIONSHIP.lastVisit = Date.now();
    saveToLocalStorage();
};

// Handle page unload
window.addEventListener('beforeunload', function() {
    saveToLocalStorage();
});
