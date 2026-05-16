const ROADMAP_DATA = {
    user: "Satria",
    goal: { id: "Membangun Bisnis Mandiri", en: "Building Sovereign Business" },
    labels: {
        questProgress: { id: "PROGRES MISI HARI INI", en: "TODAY'S QUEST PROGRESS" },
        dailyBuffs: { id: "DAILY BUFFS (RUTINITAS)", en: "DAILY BUFFS (ROUTINES)" },
        mainQuests: { id: "ACTIVE MISSIONS (MAIN)", en: "ACTIVE MISSIONS (MAIN)" },
        levelUp: { id: "MISI SELESAI!", en: "MISSION ACCOMPLISHED!" }
    },
    // Quest Bank: Misi yang bisa dipilih/muncul
    questBank: [
        { 
            id: 'q1', 
            type: 'routine',
            task_id: "Identity Check (Protokol Pagi)", 
            task_en: "Identity Check (Morning Protocol)", 
            xp: 10 
        },
        { 
            id: 'q2', 
            type: 'main',
            task_id: "ANO Pos: Audit Fitur Premium", 
            task_en: "ANO Pos: Premium Feature Audit", 
            xp: 30 
        },
        { 
            id: 'q3', 
            type: 'main',
            task_id: "User Dialogue: Chat 5 UMKM", 
            task_en: "User Dialogue: Chat 5 SMEs", 
            xp: 40 
        },
        { 
            id: 'q4', 
            type: 'main',
            task_id: "Fixing Friction: Import Data", 
            task_en: "Fixing Friction: Data Import", 
            xp: 35 
        },
        { 
            id: 'q5', 
            type: 'routine',
            task_id: "Post-Work Deep Work (1 Jam)", 
            task_en: "Post-Work Deep Work (1 Hour)", 
            xp: 25 
        }
    ],
    targets: {
        runway: "Rp 50.000.000,-",
        income: "Rp 6.000.000 / bln"
    }
};
