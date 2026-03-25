# AlphaFit Pro - Complete Exercise Database with Video URLs
# Structured exercise library with real video demonstrations

# YouTube video IDs for exercise demonstrations (short, looping videos)
EXERCISE_DATABASE = {
    # ==================== LOWER BODY EXERCISES ====================
    "squat_bodyweight": {
        "id": "squat_bodyweight",
        "name": "Agachamento Livre",
        "name_en": "Bodyweight Squat",
        "description": "Fique em pé com os pés na largura dos ombros. Desça o quadril como se fosse sentar em uma cadeira, mantendo os joelhos alinhados com os dedos dos pés. Mantenha o peito erguido e a coluna neutra. Desça até as coxas ficarem paralelas ao chão e retorne à posição inicial.",
        "muscle_group": "legs",
        "target_muscles": ["quadríceps", "glúteos", "isquiotibiais"],
        "equipment": "none",
        "difficulty": "beginner",
        "video_url": "https://www.youtube.com/embed/aclHkVaku9U?autoplay=1&loop=1&mute=1&playlist=aclHkVaku9U",
        "video_id": "aclHkVaku9U",
        "video_thumbnail": "https://img.youtube.com/vi/aclHkVaku9U/hqdefault.jpg",
        "gif_url": "https://media.giphy.com/media/1qfKN8Dt0CRdCRxz9q/giphy.gif",
        "video_duration": 25,
        "default_sets": 3,
        "default_reps": 15,
        "default_duration_seconds": 45,
        "rest_seconds": 45,
        "calories_per_minute": 8,
        "instructions": [
            "Fique em pé com os pés na largura dos ombros",
            "Mantenha o peito erguido e olhe para frente",
            "Desça flexionando joelhos e quadril",
            "Desça até as coxas ficarem paralelas ao chão",
            "Empurre através dos calcanhares para subir"
        ],
        "safety_tips": [
            "Mantenha os joelhos alinhados com os pés",
            "Não deixe os joelhos ultrapassarem muito a ponta dos pés",
            "Mantenha o core contraído durante todo o movimento"
        ],
        "common_mistakes": [
            "Curvar a coluna para frente",
            "Joelhos cedendo para dentro",
            "Elevar os calcanhares do chão"
        ],
        "progressions": ["squat_dumbbell", "squat_barbell"]
    },
    
    "squat_dumbbell": {
        "id": "squat_dumbbell",
        "name": "Agachamento com Halteres",
        "name_en": "Dumbbell Squat",
        "description": "Segure um halter em cada mão na altura dos ombros ou ao lado do corpo. Execute o agachamento mantendo os halteres estáveis. Desça controladamente até as coxas ficarem paralelas ao chão, mantendo a coluna ereta.",
        "muscle_group": "legs",
        "target_muscles": ["quadríceps", "glúteos", "isquiotibiais", "core"],
        "equipment": "dumbbells",
        "difficulty": "intermediate",
        "video_url": "https://www.youtube.com/embed/V8dZ3pyiCBo?autoplay=1&loop=1&mute=1&playlist=V8dZ3pyiCBo",
        "video_id": "V8dZ3pyiCBo",
        "video_thumbnail": "https://img.youtube.com/vi/V8dZ3pyiCBo/hqdefault.jpg",
        "gif_url": "https://media.giphy.com/media/3oKIPavRPgJYaNI97W/giphy.gif",
        "video_duration": 28,
        "default_sets": 3,
        "default_reps": 12,
        "default_duration_seconds": 50,
        "rest_seconds": 60,
        "calories_per_minute": 10,
        "instructions": [
            "Segure halteres na altura dos ombros ou lateralmente",
            "Pés na largura dos ombros, dedos levemente para fora",
            "Desça controladamente mantendo o peito erguido",
            "Pause brevemente na posição baixa",
            "Empurre pelos calcanhares para retornar"
        ],
        "safety_tips": [
            "Escolha um peso que permita execução correta",
            "Mantenha os cotovelos próximos ao corpo se halteres nos ombros",
            "Respire: inspire na descida, expire na subida"
        ],
        "common_mistakes": [
            "Usar peso excessivo comprometendo a forma",
            "Não descer o suficiente",
            "Inclinar o tronco muito para frente"
        ],
        "progressions": ["squat_barbell", "squat_goblet"]
    },
    
    "lunge_walking": {
        "id": "lunge_walking",
        "name": "Avanço Caminhando",
        "name_en": "Walking Lunge",
        "description": "Dê um passo largo à frente e desça o joelho de trás em direção ao chão. O joelho da frente deve formar um ângulo de 90 graus. Empurre com a perna da frente e traga a perna de trás para dar o próximo passo.",
        "muscle_group": "legs",
        "target_muscles": ["quadríceps", "glúteos", "isquiotibiais", "panturrilhas"],
        "equipment": "none",
        "difficulty": "beginner",
        "video_url": "https://www.youtube.com/embed/L8fvypPrzzs?autoplay=1&loop=1&mute=1&playlist=L8fvypPrzzs",
        "video_id": "L8fvypPrzzs",
        "video_thumbnail": "https://img.youtube.com/vi/L8fvypPrzzs/hqdefault.jpg",
        "gif_url": "https://media.giphy.com/media/xT8qBvH1pAhtfSx52U/giphy.gif",
        "video_duration": 30,
        "default_sets": 3,
        "default_reps": 20,
        "default_duration_seconds": 60,
        "rest_seconds": 45,
        "calories_per_minute": 9,
        "instructions": [
            "Fique em pé com os pés juntos",
            "Dê um passo largo à frente",
            "Desça até ambos os joelhos formarem 90°",
            "Empurre com a perna da frente",
            "Traga a perna de trás para frente e repita"
        ],
        "safety_tips": [
            "Mantenha o tronco ereto durante todo o movimento",
            "Joelho da frente não deve ultrapassar a ponta do pé",
            "Pise com firmeza antes de descer"
        ],
        "common_mistakes": [
            "Passos muito curtos",
            "Joelho da frente cedendo para dentro",
            "Inclinar o tronco para frente"
        ],
        "progressions": ["lunge_dumbbell", "lunge_reverse"]
    },
    
    "lunge_dumbbell": {
        "id": "lunge_dumbbell",
        "name": "Avanço com Halteres",
        "name_en": "Dumbbell Lunge",
        "description": "Segure um halter em cada mão ao lado do corpo. Execute o avanço alternando as pernas, descendo o joelho traseiro em direção ao chão. Mantenha os halteres estáveis durante todo o movimento.",
        "muscle_group": "legs",
        "target_muscles": ["quadríceps", "glúteos", "isquiotibiais"],
        "equipment": "dumbbells",
        "difficulty": "intermediate",
        "video_url": "https://www.youtube.com/embed/D7KaRcUTQeE?autoplay=1&loop=1&mute=1&playlist=D7KaRcUTQeE",
        "video_id": "D7KaRcUTQeE",
        "video_thumbnail": "https://img.youtube.com/vi/D7KaRcUTQeE/hqdefault.jpg",
        "gif_url": "https://media.giphy.com/media/l0HlPwMAzh13pcZ20/giphy.gif",
        "video_duration": 28,
        "default_sets": 3,
        "default_reps": 12,
        "default_duration_seconds": 50,
        "rest_seconds": 60,
        "calories_per_minute": 11,
        "instructions": [
            "Segure halteres ao lado do corpo",
            "Dê um passo à frente e desça o joelho traseiro",
            "Mantenha os halteres estáveis",
            "Empurre de volta à posição inicial",
            "Alterne as pernas"
        ],
        "safety_tips": [
            "Comece com pesos leves para dominar o movimento",
            "Mantenha os ombros para trás",
            "Controle a descida - não deixe cair"
        ],
        "common_mistakes": [
            "Balançar os halteres",
            "Perder o equilíbrio",
            "Não descer o suficiente"
        ],
        "progressions": ["lunge_barbell", "bulgarian_split_squat"]
    },
    
    "deadlift_romanian": {
        "id": "deadlift_romanian",
        "name": "Levantamento Terra Romeno",
        "name_en": "Romanian Deadlift",
        "description": "Com os pés na largura dos quadris, segure os halteres à frente das coxas. Mantendo as pernas levemente flexionadas, incline o tronco para frente empurrando o quadril para trás. Desça os halteres ao longo das pernas até sentir alongamento nos isquiotibiais, depois retorne.",
        "muscle_group": "legs",
        "target_muscles": ["isquiotibiais", "glúteos", "lombar"],
        "equipment": "dumbbells",
        "difficulty": "intermediate",
        "video_url": "https://www.youtube.com/embed/JCXUYuzwNrM?autoplay=1&loop=1&mute=1&playlist=JCXUYuzwNrM",
        "video_id": "JCXUYuzwNrM",
        "video_thumbnail": "https://img.youtube.com/vi/JCXUYuzwNrM/hqdefault.jpg",
        "gif_url": "https://media.giphy.com/media/l0HlPwMAzh13pcZ20/giphy.gif",
        "video_duration": 30,
        "default_sets": 3,
        "default_reps": 12,
        "default_duration_seconds": 50,
        "rest_seconds": 60,
        "calories_per_minute": 10,
        "instructions": [
            "Segure halteres à frente das coxas",
            "Joelhos levemente flexionados",
            "Empurre o quadril para trás, inclinando o tronco",
            "Deslize os halteres pelas pernas",
            "Retorne contraindo glúteos"
        ],
        "safety_tips": [
            "Mantenha a coluna SEMPRE neutra - nunca arredonde",
            "Halteres devem deslizar próximos às pernas",
            "Movimento vem do quadril, não da lombar"
        ],
        "common_mistakes": [
            "Arredondar a coluna",
            "Flexionar demais os joelhos (vira agachamento)",
            "Não empurrar o quadril para trás"
        ],
        "progressions": ["deadlift_barbell", "deadlift_single_leg"]
    },
    
    "glute_bridge": {
        "id": "glute_bridge",
        "name": "Elevação de Quadril",
        "name_en": "Glute Bridge",
        "description": "Deite de costas com os joelhos flexionados e pés apoiados no chão. Contraia os glúteos e eleve o quadril até formar uma linha reta dos ombros aos joelhos. Segure no topo por 2 segundos e desça controladamente.",
        "muscle_group": "legs",
        "target_muscles": ["glúteos", "isquiotibiais", "core"],
        "equipment": "none",
        "difficulty": "beginner",
        "video_url": "https://www.youtube.com/embed/OUgsJ8-Vi0E?autoplay=1&loop=1&mute=1&playlist=OUgsJ8-Vi0E",
        "video_id": "OUgsJ8-Vi0E",
        "video_thumbnail": "https://img.youtube.com/vi/OUgsJ8-Vi0E/hqdefault.jpg",
        "gif_url": "https://media.giphy.com/media/3oriNYQX2lC6dfW2Ji/giphy.gif",
        "video_duration": 22,
        "default_sets": 3,
        "default_reps": 15,
        "default_duration_seconds": 45,
        "rest_seconds": 30,
        "calories_per_minute": 6,
        "instructions": [
            "Deite de costas, joelhos flexionados",
            "Pés apoiados no chão, largura do quadril",
            "Contraia glúteos e eleve o quadril",
            "Segure 2 segundos no topo",
            "Desça controladamente"
        ],
        "safety_tips": [
            "Não hiperextenda a lombar no topo",
            "Mantenha o core contraído",
            "Pés devem ficar firmes no chão"
        ],
        "common_mistakes": [
            "Subir usando a lombar em vez dos glúteos",
            "Não subir o suficiente",
            "Pés muito longe ou muito perto"
        ],
        "progressions": ["hip_thrust", "glute_bridge_single_leg"]
    },
    
    "calf_raise": {
        "id": "calf_raise",
        "name": "Elevação de Panturrilha",
        "name_en": "Calf Raise",
        "description": "Em pé com os pés na largura dos ombros, eleve os calcanhares do chão ficando na ponta dos pés. Segure no topo por 1-2 segundos contraindo as panturrilhas, depois desça controladamente.",
        "muscle_group": "legs",
        "target_muscles": ["gastrocnêmio", "sóleo"],
        "equipment": "none",
        "difficulty": "beginner",
        "video_url": "https://www.youtube.com/embed/-M4-G8p8fmc?autoplay=1&loop=1&mute=1&playlist=-M4-G8p8fmc",
        "video_id": "-M4-G8p8fmc",
        "video_thumbnail": "https://img.youtube.com/vi/-M4-G8p8fmc/hqdefault.jpg",
        "gif_url": "https://media.giphy.com/media/3o85xIO33l7RlmLR4I/giphy.gif",
        "video_duration": 20,
        "default_sets": 3,
        "default_reps": 20,
        "default_duration_seconds": 40,
        "rest_seconds": 30,
        "calories_per_minute": 5,
        "instructions": [
            "Fique em pé, pés na largura dos ombros",
            "Eleve os calcanhares ficando na ponta dos pés",
            "Contraia as panturrilhas no topo",
            "Segure 1-2 segundos",
            "Desça controladamente"
        ],
        "safety_tips": [
            "Use apoio para equilíbrio se necessário",
            "Execute o movimento completo",
            "Contraia no topo do movimento"
        ],
        "common_mistakes": [
            "Amplitude muito curta",
            "Movimento muito rápido",
            "Não contrair no topo"
        ],
        "progressions": ["calf_raise_single_leg", "calf_raise_weighted"]
    },
    
    # ==================== UPPER BODY - PUSH ====================
    "pushup_standard": {
        "id": "pushup_standard",
        "name": "Flexão de Braço",
        "name_en": "Push-up",
        "description": "Em posição de prancha com mãos um pouco mais largas que os ombros. Desça o corpo flexionando os cotovelos até o peito quase tocar o chão. Mantenha o corpo reto e empurre de volta à posição inicial.",
        "muscle_group": "chest",
        "target_muscles": ["peitoral", "tríceps", "deltóide anterior", "core"],
        "equipment": "none",
        "difficulty": "beginner",
        "video_url": "https://www.youtube.com/embed/IODxDxX7oi4?autoplay=1&loop=1&mute=1&playlist=IODxDxX7oi4",
        "video_id": "IODxDxX7oi4",
        "video_thumbnail": "https://img.youtube.com/vi/IODxDxX7oi4/hqdefault.jpg",
        "gif_url": "https://media.giphy.com/media/Kajbi6SG73jzy/giphy.gif",
        "video_duration": 25,
        "default_sets": 3,
        "default_reps": 12,
        "default_duration_seconds": 45,
        "rest_seconds": 45,
        "calories_per_minute": 8,
        "instructions": [
            "Posição de prancha, mãos pouco mais largas que ombros",
            "Corpo em linha reta da cabeça aos pés",
            "Desça flexionando os cotovelos",
            "Peito quase toca o chão",
            "Empurre de volta à posição inicial"
        ],
        "safety_tips": [
            "Mantenha o corpo em linha reta - não deixe o quadril subir ou cair",
            "Cotovelos em ângulo de 45° com o corpo",
            "Core sempre contraído"
        ],
        "common_mistakes": [
            "Quadril muito alto ou muito baixo",
            "Cotovelos muito abertos",
            "Não descer o suficiente"
        ],
        "progressions": ["pushup_diamond", "pushup_decline"]
    },
    
    "pushup_incline": {
        "id": "pushup_incline",
        "name": "Flexão Inclinada",
        "name_en": "Incline Push-up",
        "description": "Apoie as mãos em uma superfície elevada (banco, step, parede). Execute a flexão mantendo o corpo alinhado. Mais fácil que a flexão tradicional, ideal para iniciantes.",
        "muscle_group": "chest",
        "target_muscles": ["peitoral inferior", "tríceps", "deltóide"],
        "equipment": "none",
        "difficulty": "beginner",
        "video_url": "https://www.youtube.com/embed/cfns5VDVVvk?autoplay=1&loop=1&mute=1&playlist=cfns5VDVVvk",
        "video_id": "cfns5VDVVvk",
        "video_thumbnail": "https://img.youtube.com/vi/cfns5VDVVvk/hqdefault.jpg",
        "gif_url": "https://media.giphy.com/media/l0MYrLAFex1R71l0A/giphy.gif",
        "video_duration": 22,
        "default_sets": 3,
        "default_reps": 15,
        "default_duration_seconds": 45,
        "rest_seconds": 45,
        "calories_per_minute": 6,
        "instructions": [
            "Apoie as mãos em superfície elevada",
            "Corpo em linha reta",
            "Desça o peito em direção à superfície",
            "Empurre de volta",
            "Progressivamente diminua a altura"
        ],
        "safety_tips": [
            "Superfície deve ser estável",
            "Corpo em linha reta dos pés à cabeça",
            "Progressivamente diminua a altura do apoio"
        ],
        "common_mistakes": [
            "Escolher altura inadequada",
            "Curvar a lombar",
            "Movimento incompleto"
        ],
        "progressions": ["pushup_standard", "pushup_knee"]
    },
    
    "pushup_diamond": {
        "id": "pushup_diamond",
        "name": "Flexão Diamante",
        "name_en": "Diamond Push-up",
        "description": "Posicione as mãos juntas formando um diamante com indicadores e polegares. Execute a flexão mantendo os cotovelos próximos ao corpo. Foco intenso nos tríceps.",
        "muscle_group": "arms",
        "target_muscles": ["tríceps", "peitoral", "deltóide anterior"],
        "equipment": "none",
        "difficulty": "intermediate",
        "video_url": "https://www.youtube.com/embed/J0DnG1_S92I?autoplay=1&loop=1&mute=1&playlist=J0DnG1_S92I",
        "video_id": "J0DnG1_S92I",
        "video_thumbnail": "https://img.youtube.com/vi/J0DnG1_S92I/hqdefault.jpg",
        "gif_url": "https://media.giphy.com/media/5t9wJjyHAOxvnxcPNk/giphy.gif",
        "video_duration": 25,
        "default_sets": 3,
        "default_reps": 10,
        "default_duration_seconds": 40,
        "rest_seconds": 60,
        "calories_per_minute": 9,
        "instructions": [
            "Mãos juntas formando um diamante",
            "Indicadores e polegares se tocando",
            "Cotovelos próximos ao corpo",
            "Desça controladamente",
            "Empurre de volta"
        ],
        "safety_tips": [
            "Cotovelos devem ficar próximos ao corpo",
            "Não force os pulsos em ângulo desconfortável",
            "Mantenha a cabeça em posição neutra"
        ],
        "common_mistakes": [
            "Mãos muito à frente",
            "Cotovelos abrindo para os lados",
            "Hiperextensão da lombar"
        ],
        "progressions": ["pushup_archer", "dips"]
    },
    
    "shoulder_press_dumbbell": {
        "id": "shoulder_press_dumbbell",
        "name": "Desenvolvimento com Halteres",
        "name_en": "Dumbbell Shoulder Press",
        "description": "Sentado ou em pé, segure os halteres na altura dos ombros com palmas viradas para frente. Empurre os halteres para cima até os braços estenderem completamente. Desça controladamente.",
        "muscle_group": "shoulders",
        "target_muscles": ["deltóide anterior", "deltóide lateral", "tríceps"],
        "equipment": "dumbbells",
        "difficulty": "intermediate",
        "video_url": "https://www.youtube.com/embed/qEwKCR5JCog?autoplay=1&loop=1&mute=1&playlist=qEwKCR5JCog",
        "video_id": "qEwKCR5JCog",
        "video_thumbnail": "https://img.youtube.com/vi/qEwKCR5JCog/hqdefault.jpg",
        "gif_url": "https://media.giphy.com/media/l0MYzAwMPl8s0jtSw/giphy.gif",
        "video_duration": 28,
        "default_sets": 3,
        "default_reps": 12,
        "default_duration_seconds": 50,
        "rest_seconds": 60,
        "calories_per_minute": 8,
        "instructions": [
            "Segure halteres na altura dos ombros",
            "Palmas viradas para frente",
            "Empurre os halteres para cima",
            "Estenda completamente os braços",
            "Desça controladamente aos ombros"
        ],
        "safety_tips": [
            "Não arqueie excessivamente as costas",
            "Mantenha o core contraído",
            "Não trave os cotovelos no topo"
        ],
        "common_mistakes": [
            "Usar impulso do corpo",
            "Halteres muito à frente",
            "Arquear demais as costas"
        ],
        "progressions": ["shoulder_press_barbell", "arnold_press"]
    },
    
    "lateral_raise": {
        "id": "lateral_raise",
        "name": "Elevação Lateral",
        "name_en": "Lateral Raise",
        "description": "Em pé, segure os halteres ao lado do corpo. Eleve os braços para os lados até a altura dos ombros, mantendo uma leve flexão nos cotovelos. Desça controladamente.",
        "muscle_group": "shoulders",
        "target_muscles": ["deltóide lateral"],
        "equipment": "dumbbells",
        "difficulty": "beginner",
        "video_url": "https://www.youtube.com/embed/3VcKaXpzqRo?autoplay=1&loop=1&mute=1&playlist=3VcKaXpzqRo",
        "video_id": "3VcKaXpzqRo",
        "video_thumbnail": "https://img.youtube.com/vi/3VcKaXpzqRo/hqdefault.jpg",
        "gif_url": "https://media.giphy.com/media/l0Iyn1E5Yv6uWQbPq/giphy.gif",
        "video_duration": 25,
        "default_sets": 3,
        "default_reps": 15,
        "default_duration_seconds": 45,
        "rest_seconds": 45,
        "calories_per_minute": 6,
        "instructions": [
            "Segure halteres ao lado do corpo",
            "Cotovelos levemente flexionados",
            "Eleve os braços para os lados",
            "Suba até altura dos ombros",
            "Desça controladamente"
        ],
        "safety_tips": [
            "Use peso leve - forma é mais importante",
            "Não balance o corpo para levantar",
            "Cotovelos levemente flexionados"
        ],
        "common_mistakes": [
            "Peso muito pesado",
            "Usar impulso do corpo",
            "Elevar os ombros durante o movimento"
        ],
        "progressions": ["lateral_raise_cable", "lateral_raise_seated"]
    },
    
    "tricep_dip": {
        "id": "tricep_dip",
        "name": "Tríceps no Banco",
        "name_en": "Bench Dip",
        "description": "Apoie as mãos em um banco atrás de você, dedos apontando para frente. Pés no chão, desça o corpo flexionando os cotovelos até formar 90°. Empurre de volta à posição inicial.",
        "muscle_group": "arms",
        "target_muscles": ["tríceps", "deltóide anterior", "peitoral"],
        "equipment": "none",
        "difficulty": "beginner",
        "video_url": "https://www.youtube.com/embed/0326dy_-CzM?autoplay=1&loop=1&mute=1&playlist=0326dy_-CzM",
        "video_id": "0326dy_-CzM",
        "video_thumbnail": "https://img.youtube.com/vi/0326dy_-CzM/hqdefault.jpg",
        "gif_url": "https://media.giphy.com/media/xT5LMXb9BVBhUbnxDi/giphy.gif",
        "video_duration": 25,
        "default_sets": 3,
        "default_reps": 12,
        "default_duration_seconds": 45,
        "rest_seconds": 45,
        "calories_per_minute": 7,
        "instructions": [
            "Apoie as mãos no banco atrás de você",
            "Dedos apontando para frente",
            "Pés no chão à frente",
            "Desça flexionando os cotovelos",
            "Empurre de volta"
        ],
        "safety_tips": [
            "Não desça muito para evitar estresse no ombro",
            "Mantenha os cotovelos apontando para trás",
            "Banco deve ser estável"
        ],
        "common_mistakes": [
            "Descer demais",
            "Cotovelos abrindo para os lados",
            "Usar muito impulso das pernas"
        ],
        "progressions": ["dips_parallel", "tricep_extension"]
    },
    
    # ==================== UPPER BODY - PULL ====================
    "row_dumbbell": {
        "id": "row_dumbbell",
        "name": "Remada com Halter",
        "name_en": "Dumbbell Row",
        "description": "Apoie um joelho e uma mão no banco, costas paralelas ao chão. Com a outra mão, puxe o halter em direção ao quadril, mantendo o cotovelo próximo ao corpo. Desça controladamente.",
        "muscle_group": "back",
        "target_muscles": ["grande dorsal", "romboides", "bíceps", "trapézio"],
        "equipment": "dumbbells",
        "difficulty": "intermediate",
        "video_url": "https://www.youtube.com/embed/pYcpY20QaE8?autoplay=1&loop=1&mute=1&playlist=pYcpY20QaE8",
        "video_id": "pYcpY20QaE8",
        "video_thumbnail": "https://img.youtube.com/vi/pYcpY20QaE8/hqdefault.jpg",
        "gif_url": "https://media.giphy.com/media/3o6gDY8zzwvNQdFCZG/giphy.gif",
        "video_duration": 28,
        "default_sets": 3,
        "default_reps": 12,
        "default_duration_seconds": 50,
        "rest_seconds": 60,
        "calories_per_minute": 8,
        "instructions": [
            "Apoie joelho e mão no banco",
            "Costas paralelas ao chão",
            "Puxe o halter em direção ao quadril",
            "Cotovelo próximo ao corpo",
            "Desça controladamente"
        ],
        "safety_tips": [
            "Mantenha a coluna neutra",
            "Não gire o tronco durante o movimento",
            "Puxe com as costas, não só com o braço"
        ],
        "common_mistakes": [
            "Girar o tronco para levantar",
            "Puxar só com o bíceps",
            "Coluna curvada"
        ],
        "progressions": ["row_barbell", "row_inverted"]
    },
    
    "row_bent_over": {
        "id": "row_bent_over",
        "name": "Remada Curvada",
        "name_en": "Bent Over Row",
        "description": "Incline o tronco para frente mantendo a coluna neutra. Segure os halteres com braços estendidos. Puxe os halteres em direção ao abdômen, apertando as escápulas. Desça controladamente.",
        "muscle_group": "back",
        "target_muscles": ["grande dorsal", "romboides", "trapézio", "bíceps"],
        "equipment": "dumbbells",
        "difficulty": "intermediate",
        "video_url": "https://www.youtube.com/embed/6TSP1TvnHAM?autoplay=1&loop=1&mute=1&playlist=6TSP1TvnHAM",
        "video_id": "6TSP1TvnHAM",
        "video_thumbnail": "https://img.youtube.com/vi/6TSP1TvnHAM/hqdefault.jpg",
        "gif_url": "https://media.giphy.com/media/l3q2LH45XElELRzRm/giphy.gif",
        "video_duration": 28,
        "default_sets": 3,
        "default_reps": 12,
        "default_duration_seconds": 50,
        "rest_seconds": 60,
        "calories_per_minute": 9,
        "instructions": [
            "Incline o tronco, coluna neutra",
            "Joelhos levemente flexionados",
            "Braços estendidos segurando halteres",
            "Puxe em direção ao abdômen",
            "Aperte as escápulas no topo"
        ],
        "safety_tips": [
            "Coluna SEMPRE neutra",
            "Joelhos levemente flexionados",
            "Core contraído para proteger a lombar"
        ],
        "common_mistakes": [
            "Arredondar as costas",
            "Usar impulso do corpo",
            "Movimento muito rápido"
        ],
        "progressions": ["row_barbell", "t_bar_row"]
    },
    
    "bicep_curl": {
        "id": "bicep_curl",
        "name": "Rosca Direta",
        "name_en": "Bicep Curl",
        "description": "Em pé, segure os halteres com palmas viradas para frente. Flexione os cotovelos levando os halteres em direção aos ombros. Desça controladamente mantendo tensão no bíceps.",
        "muscle_group": "arms",
        "target_muscles": ["bíceps", "braquial"],
        "equipment": "dumbbells",
        "difficulty": "beginner",
        "video_url": "https://www.youtube.com/embed/ykJmrZ5v0Oo?autoplay=1&loop=1&mute=1&playlist=ykJmrZ5v0Oo",
        "video_id": "ykJmrZ5v0Oo",
        "video_thumbnail": "https://img.youtube.com/vi/ykJmrZ5v0Oo/hqdefault.jpg",
        "gif_url": "https://media.giphy.com/media/1qfKN8Dt0CRdCRxz9q/giphy.gif",
        "video_duration": 22,
        "default_sets": 3,
        "default_reps": 12,
        "default_duration_seconds": 45,
        "rest_seconds": 45,
        "calories_per_minute": 5,
        "instructions": [
            "Segure halteres com palmas para frente",
            "Cotovelos fixos ao lado do corpo",
            "Flexione levando halteres aos ombros",
            "Contraia o bíceps no topo",
            "Desça controladamente"
        ],
        "safety_tips": [
            "Cotovelos fixos ao lado do corpo",
            "Não balance o tronco",
            "Controle a fase negativa"
        ],
        "common_mistakes": [
            "Usar impulso do corpo",
            "Cotovelos se movendo para frente",
            "Descer muito rápido"
        ],
        "progressions": ["bicep_curl_hammer", "bicep_curl_incline"]
    },
    
    "bicep_curl_hammer": {
        "id": "bicep_curl_hammer",
        "name": "Rosca Martelo",
        "name_en": "Hammer Curl",
        "description": "Em pé, segure os halteres com palmas viradas uma para a outra (pegada neutra). Flexione os cotovelos levando os halteres em direção aos ombros mantendo a pegada.",
        "muscle_group": "arms",
        "target_muscles": ["bíceps", "braquiorradial", "braquial"],
        "equipment": "dumbbells",
        "difficulty": "beginner",
        "video_url": "https://www.youtube.com/embed/zC3nLlEvin4?autoplay=1&loop=1&mute=1&playlist=zC3nLlEvin4",
        "video_id": "zC3nLlEvin4",
        "video_thumbnail": "https://img.youtube.com/vi/zC3nLlEvin4/hqdefault.jpg",
        "gif_url": "https://media.giphy.com/media/l0MYzAwMPl8s0jtSw/giphy.gif",
        "video_duration": 22,
        "default_sets": 3,
        "default_reps": 12,
        "default_duration_seconds": 45,
        "rest_seconds": 45,
        "calories_per_minute": 5,
        "instructions": [
            "Segure halteres com pegada neutra",
            "Palmas viradas uma para a outra",
            "Flexione levando aos ombros",
            "Mantenha a pegada neutra",
            "Desça controladamente"
        ],
        "safety_tips": [
            "Mantenha a pegada neutra durante todo o movimento",
            "Cotovelos fixos",
            "Pode fazer alternado ou simultâneo"
        ],
        "common_mistakes": [
            "Girar o pulso durante o movimento",
            "Balançar o corpo",
            "Subir muito rápido"
        ],
        "progressions": ["bicep_curl_concentration", "chin_up"]
    },
    
    "superman": {
        "id": "superman",
        "name": "Superman",
        "name_en": "Superman Hold",
        "description": "Deite de bruços com braços estendidos à frente. Simultaneamente, eleve braços, peito e pernas do chão. Segure a posição contraindo glúteos e lombar. Desça controladamente.",
        "muscle_group": "back",
        "target_muscles": ["eretores da espinha", "glúteos", "isquiotibiais"],
        "equipment": "none",
        "difficulty": "beginner",
        "video_url": "https://www.youtube.com/embed/z6PJMT2y8GQ?autoplay=1&loop=1&mute=1&playlist=z6PJMT2y8GQ",
        "video_id": "z6PJMT2y8GQ",
        "video_thumbnail": "https://img.youtube.com/vi/z6PJMT2y8GQ/hqdefault.jpg",
        "gif_url": "https://media.giphy.com/media/xT8qBvH1pAhtfSx52U/giphy.gif",
        "video_duration": 22,
        "default_sets": 3,
        "default_reps": 12,
        "default_duration_seconds": 40,
        "rest_seconds": 30,
        "calories_per_minute": 5,
        "instructions": [
            "Deite de bruços, braços estendidos à frente",
            "Eleve simultaneamente braços, peito e pernas",
            "Contraia glúteos e lombar",
            "Segure a posição 2-3 segundos",
            "Desça controladamente"
        ],
        "safety_tips": [
            "Não hiperextenda o pescoço - olhe para baixo",
            "Movimento controlado, sem impulso",
            "Respire normalmente durante a contração"
        ],
        "common_mistakes": [
            "Levantar a cabeça excessivamente",
            "Movimento brusco",
            "Não manter a contração"
        ],
        "progressions": ["back_extension", "bird_dog"]
    },
    
    # ==================== CORE EXERCISES ====================
    "plank_standard": {
        "id": "plank_standard",
        "name": "Prancha",
        "name_en": "Plank",
        "description": "Apoie os antebraços e pontas dos pés no chão. Mantenha o corpo em linha reta dos ombros aos calcanhares. Contraia o core e glúteos. Segure a posição pelo tempo determinado.",
        "muscle_group": "core",
        "target_muscles": ["reto abdominal", "transverso", "oblíquos", "glúteos"],
        "equipment": "none",
        "difficulty": "beginner",
        "video_url": "https://www.youtube.com/embed/ASdvN_XEl_c?autoplay=1&loop=1&mute=1&playlist=ASdvN_XEl_c",
        "video_id": "ASdvN_XEl_c",
        "video_thumbnail": "https://img.youtube.com/vi/ASdvN_XEl_c/hqdefault.jpg",
        "gif_url": "https://media.giphy.com/media/xT8qBvgKeMvMGSJNgA/giphy.gif",
        "video_duration": 20,
        "default_sets": 3,
        "default_reps": 1,
        "default_duration_seconds": 30,
        "rest_seconds": 30,
        "calories_per_minute": 5,
        "instructions": [
            "Apoie antebraços e pontas dos pés no chão",
            "Cotovelos sob os ombros",
            "Corpo em linha reta",
            "Contraia core e glúteos",
            "Segure a posição"
        ],
        "safety_tips": [
            "Não deixe o quadril cair ou subir demais",
            "Cotovelos diretamente abaixo dos ombros",
            "Respire normalmente"
        ],
        "common_mistakes": [
            "Quadril muito alto",
            "Quadril caindo",
            "Prender a respiração"
        ],
        "progressions": ["plank_side", "plank_shoulder_tap"]
    },
    
    "plank_side": {
        "id": "plank_side",
        "name": "Prancha Lateral",
        "name_en": "Side Plank",
        "description": "Deite de lado apoiando o antebraço no chão. Eleve o quadril formando uma linha reta do ombro aos pés. Mantenha a posição contraindo o core lateral.",
        "muscle_group": "core",
        "target_muscles": ["oblíquos", "quadrado lombar", "glúteo médio"],
        "equipment": "none",
        "difficulty": "intermediate",
        "video_url": "https://www.youtube.com/embed/K2VljzCC16g?autoplay=1&loop=1&mute=1&playlist=K2VljzCC16g",
        "video_id": "K2VljzCC16g",
        "video_thumbnail": "https://img.youtube.com/vi/K2VljzCC16g/hqdefault.jpg",
        "gif_url": "https://media.giphy.com/media/3oKIPavRPgJYaNI97W/giphy.gif",
        "video_duration": 22,
        "default_sets": 3,
        "default_reps": 1,
        "default_duration_seconds": 30,
        "rest_seconds": 30,
        "calories_per_minute": 5,
        "instructions": [
            "Deite de lado",
            "Apoie o antebraço no chão",
            "Eleve o quadril",
            "Forme linha reta do ombro aos pés",
            "Segure a posição"
        ],
        "safety_tips": [
            "Cotovelo diretamente abaixo do ombro",
            "Quadril alinhado - não cair para frente ou trás",
            "Pode modificar apoiando o joelho de baixo"
        ],
        "common_mistakes": [
            "Quadril caindo",
            "Corpo girando para frente",
            "Ombro encolhendo"
        ],
        "progressions": ["plank_side_hip_dip", "plank_side_reach"]
    },
    
    "crunch_bicycle": {
        "id": "crunch_bicycle",
        "name": "Abdominal Bicicleta",
        "name_en": "Bicycle Crunch",
        "description": "Deite de costas, mãos atrás da cabeça. Eleve os ombros do chão e alterne: cotovelo direito ao joelho esquerdo enquanto estende a perna direita, depois inverte. Movimento contínuo como pedalar.",
        "muscle_group": "core",
        "target_muscles": ["reto abdominal", "oblíquos"],
        "equipment": "none",
        "difficulty": "intermediate",
        "video_url": "https://www.youtube.com/embed/9FGilxCbdz8?autoplay=1&loop=1&mute=1&playlist=9FGilxCbdz8",
        "video_id": "9FGilxCbdz8",
        "video_thumbnail": "https://img.youtube.com/vi/9FGilxCbdz8/hqdefault.jpg",
        "gif_url": "https://media.giphy.com/media/3o7TKMt1VVNkHV2PaE/giphy.gif",
        "video_duration": 25,
        "default_sets": 3,
        "default_reps": 20,
        "default_duration_seconds": 45,
        "rest_seconds": 30,
        "calories_per_minute": 8,
        "instructions": [
            "Deite de costas, mãos atrás da cabeça",
            "Eleve ombros do chão",
            "Cotovelo direito ao joelho esquerdo",
            "Estenda a perna direita",
            "Alterne os lados como pedalar"
        ],
        "safety_tips": [
            "Não puxe a cabeça com as mãos",
            "Movimento vem do core, não do pescoço",
            "Toque o joelho com o cotovelo oposto"
        ],
        "common_mistakes": [
            "Puxar a cabeça",
            "Movimento muito rápido sem controle",
            "Não elevar os ombros do chão"
        ],
        "progressions": ["v_up", "dead_bug"]
    },
    
    "mountain_climber": {
        "id": "mountain_climber",
        "name": "Escalador",
        "name_en": "Mountain Climber",
        "description": "Em posição de prancha alta (mãos no chão). Alterne trazendo os joelhos em direção ao peito em movimento rápido, como se estivesse correndo no lugar na horizontal.",
        "muscle_group": "core",
        "target_muscles": ["reto abdominal", "oblíquos", "quadríceps", "ombros"],
        "equipment": "none",
        "difficulty": "intermediate",
        "video_url": "https://www.youtube.com/embed/nmwgirgXLYM?autoplay=1&loop=1&mute=1&playlist=nmwgirgXLYM",
        "video_id": "nmwgirgXLYM",
        "video_thumbnail": "https://img.youtube.com/vi/nmwgirgXLYM/hqdefault.jpg",
        "gif_url": "https://media.giphy.com/media/l0MYxV87DoZwHFpbW/giphy.gif",
        "video_duration": 25,
        "default_sets": 3,
        "default_reps": 30,
        "default_duration_seconds": 45,
        "rest_seconds": 30,
        "calories_per_minute": 12,
        "instructions": [
            "Posição de prancha alta",
            "Mãos no chão sob os ombros",
            "Traga joelho direito ao peito",
            "Volte e traga o esquerdo",
            "Alterne rapidamente"
        ],
        "safety_tips": [
            "Mantenha o quadril baixo e estável",
            "Mãos diretamente abaixo dos ombros",
            "Pode começar devagar e aumentar a velocidade"
        ],
        "common_mistakes": [
            "Quadril subindo muito",
            "Deixar os ombros desalinhados",
            "Não trazer o joelho o suficiente"
        ],
        "progressions": ["mountain_climber_cross", "burpee"]
    },
    
    "leg_raise": {
        "id": "leg_raise",
        "name": "Elevação de Pernas",
        "name_en": "Leg Raise",
        "description": "Deite de costas com as mãos sob o quadril para apoio. Mantendo as pernas retas, eleve-as até formar 90° com o tronco. Desça controladamente sem tocar o chão.",
        "muscle_group": "core",
        "target_muscles": ["reto abdominal inferior", "flexores do quadril"],
        "equipment": "none",
        "difficulty": "intermediate",
        "video_url": "https://www.youtube.com/embed/l4kQd9eWclE?autoplay=1&loop=1&mute=1&playlist=l4kQd9eWclE",
        "video_id": "l4kQd9eWclE",
        "video_thumbnail": "https://img.youtube.com/vi/l4kQd9eWclE/hqdefault.jpg",
        "gif_url": "https://media.giphy.com/media/xTiN0CiJKWNftdPfb2/giphy.gif",
        "video_duration": 25,
        "default_sets": 3,
        "default_reps": 12,
        "default_duration_seconds": 45,
        "rest_seconds": 45,
        "calories_per_minute": 6,
        "instructions": [
            "Deite de costas, mãos sob o quadril",
            "Pernas retas",
            "Eleve até formar 90°",
            "Desça controladamente",
            "Não toque o chão entre reps"
        ],
        "safety_tips": [
            "Mantenha a lombar pressionada contra o chão",
            "Se a lombar subir, flexione levemente os joelhos",
            "Movimento controlado - não balance"
        ],
        "common_mistakes": [
            "Lombar arqueando",
            "Usar impulso para subir",
            "Descer muito rápido"
        ],
        "progressions": ["hanging_leg_raise", "v_up"]
    },
    
    "dead_bug": {
        "id": "dead_bug",
        "name": "Dead Bug",
        "name_en": "Dead Bug",
        "description": "Deite de costas com braços estendidos ao teto e joelhos flexionados a 90°. Alterne estendendo braço e perna opostos enquanto mantém a lombar pressionada no chão.",
        "muscle_group": "core",
        "target_muscles": ["reto abdominal", "transverso", "oblíquos"],
        "equipment": "none",
        "difficulty": "beginner",
        "video_url": "https://www.youtube.com/embed/I5xbsA71v1A?autoplay=1&loop=1&mute=1&playlist=I5xbsA71v1A",
        "video_id": "I5xbsA71v1A",
        "video_thumbnail": "https://img.youtube.com/vi/I5xbsA71v1A/hqdefault.jpg",
        "gif_url": "https://media.giphy.com/media/l0ExncehJzexFpRHq/giphy.gif",
        "video_duration": 25,
        "default_sets": 3,
        "default_reps": 16,
        "default_duration_seconds": 50,
        "rest_seconds": 30,
        "calories_per_minute": 5,
        "instructions": [
            "Deite de costas, braços ao teto",
            "Joelhos flexionados a 90°",
            "Estenda braço direito e perna esquerda",
            "Volte e alterne",
            "Mantenha lombar no chão"
        ],
        "safety_tips": [
            "Lombar DEVE permanecer no chão o tempo todo",
            "Expire ao estender braço/perna",
            "Movimento lento e controlado"
        ],
        "common_mistakes": [
            "Lombar arqueando",
            "Movimento muito rápido",
            "Não coordenar respiração"
        ],
        "progressions": ["dead_bug_weighted", "hollow_body_hold"]
    },
    
    # ==================== CARDIO EXERCISES ====================
    "jumping_jack": {
        "id": "jumping_jack",
        "name": "Polichinelo",
        "name_en": "Jumping Jack",
        "description": "Em pé, pés juntos e braços ao lado. Salte abrindo as pernas e levando os braços acima da cabeça simultaneamente. Salte novamente voltando à posição inicial.",
        "muscle_group": "full_body",
        "target_muscles": ["deltóides", "abdutores", "panturrilhas", "core"],
        "equipment": "none",
        "difficulty": "beginner",
        "video_url": "https://www.youtube.com/embed/c4DAnQ6DtF8?autoplay=1&loop=1&mute=1&playlist=c4DAnQ6DtF8",
        "video_id": "c4DAnQ6DtF8",
        "video_thumbnail": "https://img.youtube.com/vi/c4DAnQ6DtF8/hqdefault.jpg",
        "gif_url": "https://media.giphy.com/media/hrcZIEF5IiPBN89JiO/giphy.gif",
        "video_duration": 20,
        "default_sets": 3,
        "default_reps": 30,
        "default_duration_seconds": 45,
        "rest_seconds": 30,
        "calories_per_minute": 10,
        "instructions": [
            "Em pé, pés juntos, braços ao lado",
            "Salte abrindo as pernas",
            "Leve os braços acima da cabeça",
            "Salte voltando à posição inicial",
            "Repita em ritmo constante"
        ],
        "safety_tips": [
            "Aterrisse suavemente com os joelhos levemente flexionados",
            "Mantenha o core contraído",
            "Use sapatos adequados em superfície firme"
        ],
        "common_mistakes": [
            "Aterrissar com pernas rígidas",
            "Braços não acompanhando as pernas",
            "Respiração irregular"
        ],
        "progressions": ["star_jump", "burpee"]
    },
    
    "high_knees": {
        "id": "high_knees",
        "name": "Corrida no Lugar com Joelhos Altos",
        "name_en": "High Knees",
        "description": "Corra no lugar elevando os joelhos alternadamente até a altura do quadril. Mantenha o core contraído e os braços acompanhando o movimento como em uma corrida.",
        "muscle_group": "full_body",
        "target_muscles": ["quadríceps", "flexores do quadril", "panturrilhas", "core"],
        "equipment": "none",
        "difficulty": "beginner",
        "video_url": "https://www.youtube.com/embed/8opcQdC-V-U?autoplay=1&loop=1&mute=1&playlist=8opcQdC-V-U",
        "video_id": "8opcQdC-V-U",
        "video_thumbnail": "https://img.youtube.com/vi/8opcQdC-V-U/hqdefault.jpg",
        "gif_url": "https://media.giphy.com/media/l0Iyn1E5Yv6uWQbPq/giphy.gif",
        "video_duration": 22,
        "default_sets": 3,
        "default_reps": 40,
        "default_duration_seconds": 45,
        "rest_seconds": 30,
        "calories_per_minute": 12,
        "instructions": [
            "Em pé, posição de corrida",
            "Eleve o joelho direito até o quadril",
            "Alterne rapidamente para o esquerdo",
            "Braços acompanham como na corrida",
            "Mantenha ritmo constante"
        ],
        "safety_tips": [
            "Joelhos à altura do quadril",
            "Aterrisse na ponta dos pés",
            "Mantenha o tronco ereto"
        ],
        "common_mistakes": [
            "Joelhos muito baixos",
            "Inclinar o tronco para trás",
            "Aterrissar com o calcanhar"
        ],
        "progressions": ["butt_kicks", "sprint"]
    },
    
    "burpee": {
        "id": "burpee",
        "name": "Burpee",
        "name_en": "Burpee",
        "description": "Em pé, agache e coloque as mãos no chão. Salte os pés para trás entrando em prancha. Faça uma flexão (opcional). Salte os pés de volta, levante e salte com os braços acima da cabeça.",
        "muscle_group": "full_body",
        "target_muscles": ["peitoral", "tríceps", "quadríceps", "glúteos", "core"],
        "equipment": "none",
        "difficulty": "advanced",
        "video_url": "https://www.youtube.com/embed/dZgVxmf6jkA?autoplay=1&loop=1&mute=1&playlist=dZgVxmf6jkA",
        "video_id": "dZgVxmf6jkA",
        "video_thumbnail": "https://img.youtube.com/vi/dZgVxmf6jkA/hqdefault.jpg",
        "gif_url": "https://media.giphy.com/media/23hPPMRgPxbNBlPQe3/giphy.gif",
        "video_duration": 30,
        "default_sets": 3,
        "default_reps": 10,
        "default_duration_seconds": 60,
        "rest_seconds": 60,
        "calories_per_minute": 15,
        "instructions": [
            "Em pé, agache e mãos no chão",
            "Salte os pés para trás (prancha)",
            "Faça uma flexão (opcional)",
            "Salte os pés de volta às mãos",
            "Levante e salte com braços ao alto"
        ],
        "safety_tips": [
            "Pode modificar removendo a flexão ou o salto",
            "Aterrisse suavemente na volta",
            "Mantenha o core contraído na prancha"
        ],
        "common_mistakes": [
            "Quadril subindo na prancha",
            "Aterrissar com força",
            "Não completar a amplitude do movimento"
        ],
        "progressions": ["burpee_tuck_jump", "burpee_box_jump"]
    },
    
    "squat_jump": {
        "id": "squat_jump",
        "name": "Agachamento com Salto",
        "name_en": "Jump Squat",
        "description": "Execute um agachamento normal. Na subida, exploda em um salto vertical. Aterrisse suavemente absorvendo o impacto com um novo agachamento.",
        "muscle_group": "legs",
        "target_muscles": ["quadríceps", "glúteos", "panturrilhas"],
        "equipment": "none",
        "difficulty": "intermediate",
        "video_url": "https://www.youtube.com/embed/Azl5tkCzDcc?autoplay=1&loop=1&mute=1&playlist=Azl5tkCzDcc",
        "video_id": "Azl5tkCzDcc",
        "video_thumbnail": "https://img.youtube.com/vi/Azl5tkCzDcc/hqdefault.jpg",
        "gif_url": "https://media.giphy.com/media/1qfKN8Dt0CRdCRxz9q/giphy.gif",
        "video_duration": 25,
        "default_sets": 3,
        "default_reps": 12,
        "default_duration_seconds": 45,
        "rest_seconds": 45,
        "calories_per_minute": 12,
        "instructions": [
            "Posição de agachamento normal",
            "Desça até coxas paralelas ao chão",
            "Exploda em salto vertical",
            "Braços ajudam no impulso",
            "Aterrisse suave em agachamento"
        ],
        "safety_tips": [
            "Aterrisse suavemente com joelhos flexionados",
            "Use os braços para ajudar no impulso",
            "Não trave os joelhos na aterrissagem"
        ],
        "common_mistakes": [
            "Aterrissar com pernas rígidas",
            "Não agachar fundo o suficiente",
            "Joelhos cedendo para dentro"
        ],
        "progressions": ["box_jump", "tuck_jump"]
    },
    
    # ==================== MOBILITY/STRETCHING ====================
    "cat_cow": {
        "id": "cat_cow",
        "name": "Gato-Vaca",
        "name_en": "Cat-Cow Stretch",
        "description": "Em quatro apoios, alterne entre arquear as costas (gato - olhe para o umbigo) e curvar para baixo (vaca - olhe para cima). Sincronize com a respiração.",
        "muscle_group": "back",
        "target_muscles": ["eretores da espinha", "abdominais", "pescoço"],
        "equipment": "none",
        "difficulty": "beginner",
        "video_url": "https://www.youtube.com/embed/kqnua4rHVVA?autoplay=1&loop=1&mute=1&playlist=kqnua4rHVVA",
        "video_id": "kqnua4rHVVA",
        "video_thumbnail": "https://img.youtube.com/vi/kqnua4rHVVA/hqdefault.jpg",
        "gif_url": "https://media.giphy.com/media/3oKIPavRPgJYaNI97W/giphy.gif",
        "video_duration": 25,
        "default_sets": 2,
        "default_reps": 10,
        "default_duration_seconds": 60,
        "rest_seconds": 15,
        "calories_per_minute": 3,
        "instructions": [
            "Quatro apoios, mãos sob ombros",
            "Joelhos sob quadris",
            "Inspire, arqueie as costas (vaca)",
            "Expire, arredonde as costas (gato)",
            "Alterne com a respiração"
        ],
        "safety_tips": [
            "Movimento fluido e controlado",
            "Inspire na vaca, expire no gato",
            "Mãos abaixo dos ombros, joelhos abaixo dos quadris"
        ],
        "common_mistakes": [
            "Movimento muito rápido",
            "Não usar toda a amplitude",
            "Não coordenar com respiração"
        ],
        "progressions": ["thread_the_needle", "childs_pose"]
    },
    
    "childs_pose": {
        "id": "childs_pose",
        "name": "Postura da Criança",
        "name_en": "Child's Pose",
        "description": "Ajoelhe-se e sente nos calcanhares. Incline-se para frente estendendo os braços à frente e descansando a testa no chão. Relaxe e respire profundamente.",
        "muscle_group": "back",
        "target_muscles": ["lombar", "quadríceps", "ombros"],
        "equipment": "none",
        "difficulty": "beginner",
        "video_url": "https://www.youtube.com/embed/2MJGg-dUKh0?autoplay=1&loop=1&mute=1&playlist=2MJGg-dUKh0",
        "video_id": "2MJGg-dUKh0",
        "video_thumbnail": "https://img.youtube.com/vi/2MJGg-dUKh0/hqdefault.jpg",
        "gif_url": "https://media.giphy.com/media/xT8qBvH1pAhtfSx52U/giphy.gif",
        "video_duration": 20,
        "default_sets": 2,
        "default_reps": 1,
        "default_duration_seconds": 45,
        "rest_seconds": 15,
        "calories_per_minute": 2,
        "instructions": [
            "Ajoelhe-se e sente nos calcanhares",
            "Incline-se para frente",
            "Estenda os braços à frente",
            "Descanse a testa no chão",
            "Respire profundamente"
        ],
        "safety_tips": [
            "Não force se sentir dor nos joelhos",
            "Respire profundamente no alongamento",
            "Pode afastar os joelhos para mais conforto"
        ],
        "common_mistakes": [
            "Tentar forçar demais",
            "Não relaxar completamente",
            "Prender a respiração"
        ],
        "progressions": ["extended_puppy_pose", "thread_the_needle"]
    },
    
    "hip_flexor_stretch": {
        "id": "hip_flexor_stretch",
        "name": "Alongamento de Flexor de Quadril",
        "name_en": "Hip Flexor Stretch",
        "description": "Em posição de avanço, joelho traseiro no chão. Empurre o quadril para frente mantendo o tronco ereto. Sinta o alongamento na frente do quadril da perna de trás.",
        "muscle_group": "legs",
        "target_muscles": ["flexores do quadril", "quadríceps"],
        "equipment": "none",
        "difficulty": "beginner",
        "video_url": "https://www.youtube.com/embed/YQmpO9VT2X4?autoplay=1&loop=1&mute=1&playlist=YQmpO9VT2X4",
        "video_id": "YQmpO9VT2X4",
        "video_thumbnail": "https://img.youtube.com/vi/YQmpO9VT2X4/hqdefault.jpg",
        "gif_url": "https://media.giphy.com/media/l0MYxV87DoZwHFpbW/giphy.gif",
        "video_duration": 22,
        "default_sets": 2,
        "default_reps": 1,
        "default_duration_seconds": 30,
        "rest_seconds": 10,
        "calories_per_minute": 2,
        "instructions": [
            "Posição de avanço, joelho traseiro no chão",
            "Tronco ereto",
            "Empurre o quadril para frente",
            "Sinta alongamento no quadril",
            "Segure 30 segundos cada lado"
        ],
        "safety_tips": [
            "Joelho traseiro pode ficar em almofada",
            "Não inclinar o tronco para frente",
            "Glúteo do lado alongado contraído"
        ],
        "common_mistakes": [
            "Arquear a lombar",
            "Inclinar para frente",
            "Não empurrar o quadril"
        ],
        "progressions": ["pigeon_pose", "couch_stretch"]
    },
    
    "world_greatest_stretch": {
        "id": "world_greatest_stretch",
        "name": "O Melhor Alongamento do Mundo",
        "name_en": "World's Greatest Stretch",
        "description": "Em posição de avanço, coloque a mão do lado da perna da frente no chão. Gire o tronco abrindo o braço para o teto. Volte, troque o apoio da mão e repita do outro lado.",
        "muscle_group": "full_body",
        "target_muscles": ["flexores do quadril", "oblíquos", "torácica", "isquiotibiais"],
        "equipment": "none",
        "difficulty": "intermediate",
        "video_url": "https://www.youtube.com/embed/JxSWYiQ3HH0?autoplay=1&loop=1&mute=1&playlist=JxSWYiQ3HH0",
        "video_id": "JxSWYiQ3HH0",
        "video_thumbnail": "https://img.youtube.com/vi/JxSWYiQ3HH0/hqdefault.jpg",
        "gif_url": "https://media.giphy.com/media/3o7TKMt1VVNkHV2PaE/giphy.gif",
        "video_duration": 30,
        "default_sets": 2,
        "default_reps": 6,
        "default_duration_seconds": 60,
        "rest_seconds": 15,
        "calories_per_minute": 3,
        "instructions": [
            "Posição de avanço",
            "Mão ao lado do pé da frente",
            "Gire abrindo braço para o teto",
            "Olhe para a mão de cima",
            "Volte e alterne os lados"
        ],
        "safety_tips": [
            "Movimento fluido entre as posições",
            "Não force a rotação",
            "Respire em cada posição"
        ],
        "common_mistakes": [
            "Movimentos apressados",
            "Não girar o suficiente",
            "Joelho da frente cedendo para dentro"
        ],
        "progressions": ["dynamic_warmup_complex"]
    },
    
    "hamstring_stretch": {
        "id": "hamstring_stretch",
        "name": "Alongamento de Isquiotibiais",
        "name_en": "Hamstring Stretch",
        "description": "Sentado ou em pé, estenda uma perna à frente. Incline o tronco mantendo a coluna reta até sentir alongamento na parte posterior da coxa. Segure a posição.",
        "muscle_group": "legs",
        "target_muscles": ["isquiotibiais", "panturrilhas"],
        "equipment": "none",
        "difficulty": "beginner",
        "video_url": "https://www.youtube.com/embed/g-7ZWPCWv0U?autoplay=1&loop=1&mute=1&playlist=g-7ZWPCWv0U",
        "video_id": "g-7ZWPCWv0U",
        "video_thumbnail": "https://img.youtube.com/vi/g-7ZWPCWv0U/hqdefault.jpg",
        "gif_url": "https://media.giphy.com/media/3oriNYQX2lC6dfW2Ji/giphy.gif",
        "video_duration": 22,
        "default_sets": 2,
        "default_reps": 1,
        "default_duration_seconds": 30,
        "rest_seconds": 10,
        "calories_per_minute": 2,
        "instructions": [
            "Sentado ou em pé",
            "Estenda uma perna à frente",
            "Incline o tronco, coluna reta",
            "Sinta alongamento na coxa posterior",
            "Segure 30 segundos cada lado"
        ],
        "safety_tips": [
            "Não arredonde as costas para alcançar mais",
            "Flexione o pé (dedos apontando para você)",
            "Joelho pode ficar levemente flexionado"
        ],
        "common_mistakes": [
            "Arredondar as costas",
            "Forçar demais",
            "Prender a respiração"
        ],
        "progressions": ["standing_hamstring_stretch", "pike_stretch"]
    },
    
    "shoulder_stretch": {
        "id": "shoulder_stretch",
        "name": "Alongamento de Ombro",
        "name_en": "Shoulder Stretch",
        "description": "Traga um braço horizontalmente através do peito. Use a outra mão para pressionar suavemente acima do cotovelo, aumentando o alongamento no ombro.",
        "muscle_group": "shoulders",
        "target_muscles": ["deltóide posterior", "trapézio"],
        "equipment": "none",
        "difficulty": "beginner",
        "video_url": "https://www.youtube.com/embed/SEdqd1n0cvg?autoplay=1&loop=1&mute=1&playlist=SEdqd1n0cvg",
        "video_id": "SEdqd1n0cvg",
        "video_thumbnail": "https://img.youtube.com/vi/SEdqd1n0cvg/hqdefault.jpg",
        "gif_url": "https://media.giphy.com/media/l0HlPwMAzh13pcZ20/giphy.gif",
        "video_duration": 18,
        "default_sets": 2,
        "default_reps": 1,
        "default_duration_seconds": 30,
        "rest_seconds": 10,
        "calories_per_minute": 2,
        "instructions": [
            "Traga braço através do peito",
            "Use outra mão acima do cotovelo",
            "Pressione suavemente",
            "Sinta alongamento no ombro",
            "Segure 30 segundos cada lado"
        ],
        "safety_tips": [
            "Não eleve o ombro",
            "Pressão suave, sem forçar",
            "Mantenha o braço reto"
        ],
        "common_mistakes": [
            "Elevar o ombro",
            "Forçar demais",
            "Dobrar o cotovelo"
        ],
        "progressions": ["thread_the_needle", "doorway_stretch"]
    }
}

# Goal-based exercise templates
GOAL_TEMPLATES = {
    "hypertrophy": {
        "name": "Hipertrofia / Força",
        "description": "Foco em construção muscular e ganho de força",
        "sets_multiplier": 1.0,
        "reps_range": (8, 12),
        "rest_seconds": 60,
        "tempo": "3-1-2-0",
        "preferred_exercises": [
            "squat_dumbbell", "lunge_dumbbell", "deadlift_romanian",
            "pushup_standard", "pushup_diamond", "shoulder_press_dumbbell",
            "row_dumbbell", "row_bent_over", "bicep_curl", "bicep_curl_hammer",
            "tricep_dip", "lateral_raise", "plank_standard", "leg_raise"
        ]
    },
    "weight_loss": {
        "name": "Emagrecimento / Cardio",
        "description": "Foco em queima calórica e condicionamento cardiovascular",
        "sets_multiplier": 0.8,
        "reps_range": (15, 20),
        "rest_seconds": 30,
        "tempo": "2-0-2-0",
        "preferred_exercises": [
            "squat_bodyweight", "squat_jump", "lunge_walking",
            "jumping_jack", "high_knees", "mountain_climber", "burpee",
            "pushup_standard", "plank_standard", "crunch_bicycle",
            "glute_bridge", "calf_raise"
        ]
    },
    "mobility": {
        "name": "Mobilidade / Alongamento",
        "description": "Foco em flexibilidade, mobilidade articular e recuperação",
        "sets_multiplier": 0.6,
        "reps_range": (1, 1),
        "rest_seconds": 15,
        "tempo": "Hold",
        "preferred_exercises": [
            "cat_cow", "childs_pose", "hip_flexor_stretch",
            "world_greatest_stretch", "hamstring_stretch", "shoulder_stretch",
            "dead_bug", "superman", "glute_bridge", "plank_standard"
        ]
    }
}

# Difficulty progression
DIFFICULTY_LEVELS = {
    "beginner": {
        "max_exercises": 6,
        "intensity_modifier": 0.7,
        "rest_modifier": 1.2
    },
    "intermediate": {
        "max_exercises": 7,
        "intensity_modifier": 1.0,
        "rest_modifier": 1.0
    },
    "advanced": {
        "max_exercises": 8,
        "intensity_modifier": 1.3,
        "rest_modifier": 0.8
    }
}
