export type Language = 'en' | 'pt' | 'es';

export interface Translations {
  // Common
  appName: string;
  appTagline: string;
  loading: string;
  error: string;
  success: string;
  cancel: string;
  save: string;
  delete: string;
  edit: string;
  back: string;
  next: string;
  continue: string;
  done: string;
  skip: string;
  yes: string;
  no: string;
  ok: string;
  
  // Auth
  login: string;
  register: string;
  logout: string;
  email: string;
  password: string;
  confirmPassword: string;
  fullName: string;
  signIn: string;
  signUp: string;
  createAccount: string;
  noAccount: string;
  haveAccount: string;
  loginFailed: string;
  registerFailed: string;
  invalidCredentials: string;
  emailRequired: string;
  passwordRequired: string;
  passwordMismatch: string;
  passwordMinLength: string;
  
  // Onboarding
  onboardingTitle1: string;
  onboardingSubtitle1: string;
  onboardingTitle2: string;
  onboardingSubtitle2: string;
  onboardingTitle3: string;
  onboardingSubtitle3: string;
  onboardingTitle4: string;
  onboardingSubtitle4: string;
  fitnessLevel: string;
  beginner: string;
  intermediate: string;
  advanced: string;
  beginnerDesc: string;
  intermediateDesc: string;
  advancedDesc: string;
  goals: string;
  weightLoss: string;
  muscleGain: string;
  endurance: string;
  flexibility: string;
  generalFitness: string;
  equipment: string;
  bodyweightOnly: string;
  dumbbells: string;
  resistanceBands: string;
  fullGym: string;
  sessionDuration: string;
  getStarted: string;
  
  // Home
  welcomeBack: string;
  dayStreak: string;
  total: string;
  thisWeek: string;
  todaysWorkout: string;
  generateNewWorkout: string;
  personalizedWithAI: string;
  startWorkout: string;
  quickActions: string;
  newWorkout: string;
  logProgress: string;
  achievements: string;
  history: string;
  recentAchievements: string;
  
  // Workouts
  workouts: string;
  aiPoweredPlans: string;
  generateWorkout: string;
  chooseFocusArea: string;
  fullBody: string;
  upperBody: string;
  lowerBody: string;
  core: string;
  cardio: string;
  quickGenerate: string;
  aiPicks: string;
  recentWorkouts: string;
  noWorkoutsYet: string;
  generateFirstWorkout: string;
  exercises: string;
  minutes: string;
  completed: string;
  premiumRequired: string;
  premiumWorkoutLimit: string;
  upgrade: string;
  later: string;
  
  // Exercise
  rest: string;
  nextUp: string;
  exerciseDemo: string;
  sets: string;
  reps: string;
  
  // Progress
  progress: string;
  currentWeight: string;
  bodyFat: string;
  weightTrend: string;
  noChange: string;
  entriesLogged: string;
  recentEntries: string;
  noProgressYet: string;
  tapToAdd: string;
  logProgressTitle: string;
  weightKg: string;
  bodyFatPercent: string;
  saveProgress: string;
  progressLogged: string;
  
  // Profile
  profile: string;
  editProfile: string;
  goPremium: string;
  subscription: string;
  workoutHistory: string;
  settings: string;
  helpSupport: string;
  level: string;
  minSession: string;
  logoutConfirm: string;
  version: string;
  
  // Premium
  premium: string;
  youArePremium: string;
  enjoyUnlimitedAccess: string;
  unlimitedWorkouts: string;
  advancedAnalytics: string;
  priorityAI: string;
  exclusiveChallenges: string;
  smartNotifications: string;
  noAds: string;
  monthly: string;
  yearly: string;
  save50: string;
  perMonth: string;
  perYear: string;
  startPremium: string;
  mockPayment: string;
  welcomeToPremium: string;
  premiumActivated: string;
  awesome: string;
  premiumFeatures: string;
  
  // Achievements
  achievementsTitle: string;
  unlocked: string;
  complete: string;
  
  // History
  workoutHistoryTitle: string;
  workoutsCompleted: string;
  allWorkouts: string;
  min: string;
  
  // Edit Profile
  editProfileTitle: string;
  name: string;
  sessionDurationMin: string;
  bodyStats: string;
  heightCm: string;
  age: string;
  saveChanges: string;
  profileUpdated: string;
  
  // Workout Detail
  markAsComplete: string;
  workoutComplete: string;
  greatJob: string;
  streakNow: string;
  workoutCompleted: string;
  
  // Language
  language: string;
  selectLanguage: string;
  english: string;
  portuguese: string;
  spanish: string;
}

export const translations: Record<Language, Translations> = {
  en: {
    // Common
    appName: 'AlphaFit Pro',
    appTagline: 'Your AI-Powered Fitness Journey',
    loading: 'Loading...',
    error: 'Error',
    success: 'Success',
    cancel: 'Cancel',
    save: 'Save',
    delete: 'Delete',
    edit: 'Edit',
    back: 'Back',
    next: 'Next',
    continue: 'Continue',
    done: 'Done',
    skip: 'Skip',
    yes: 'Yes',
    no: 'No',
    ok: 'OK',
    
    // Auth
    login: 'Login',
    register: 'Register',
    logout: 'Logout',
    email: 'Email',
    password: 'Password',
    confirmPassword: 'Confirm Password',
    fullName: 'Full Name',
    signIn: 'Sign In',
    signUp: 'Sign Up',
    createAccount: 'Create Account',
    noAccount: "Don't have an account?",
    haveAccount: 'Already have an account?',
    loginFailed: 'Login Failed',
    registerFailed: 'Registration Failed',
    invalidCredentials: 'Invalid credentials',
    emailRequired: 'Please enter your email',
    passwordRequired: 'Please enter your password',
    passwordMismatch: 'Passwords do not match',
    passwordMinLength: 'Password must be at least 6 characters',
    
    // Onboarding
    onboardingTitle1: "What's your fitness level?",
    onboardingSubtitle1: 'This helps us personalize your workouts',
    onboardingTitle2: 'What are your goals?',
    onboardingSubtitle2: 'Select all that apply',
    onboardingTitle3: 'What equipment do you have?',
    onboardingSubtitle3: 'Select all that apply',
    onboardingTitle4: 'How much time per session?',
    onboardingSubtitle4: "We'll optimize your workouts accordingly",
    fitnessLevel: 'Fitness Level',
    beginner: 'Beginner',
    intermediate: 'Intermediate',
    advanced: 'Advanced',
    beginnerDesc: 'New to fitness',
    intermediateDesc: '1-2 years experience',
    advancedDesc: '3+ years experience',
    goals: 'Goals',
    weightLoss: 'Weight Loss',
    muscleGain: 'Build Muscle',
    endurance: 'Endurance',
    flexibility: 'Flexibility',
    generalFitness: 'General Fitness',
    equipment: 'Equipment',
    bodyweightOnly: 'Bodyweight Only',
    dumbbells: 'Dumbbells',
    resistanceBands: 'Resistance Bands',
    fullGym: 'Full Gym',
    sessionDuration: 'Session Duration',
    getStarted: 'Get Started',
    
    // Home
    welcomeBack: 'Welcome back,',
    dayStreak: 'Day Streak',
    total: 'Total',
    thisWeek: 'This Week',
    todaysWorkout: "Today's Workout",
    generateNewWorkout: 'Generate New Workout',
    personalizedWithAI: 'Personalized with AI',
    startWorkout: 'Start Workout',
    quickActions: 'Quick Actions',
    newWorkout: 'New Workout',
    logProgress: 'Log Progress',
    achievements: 'Achievements',
    history: 'History',
    recentAchievements: 'Recent Achievements',
    
    // Workouts
    workouts: 'Workouts',
    aiPoweredPlans: 'AI-powered training plans',
    generateWorkout: 'Generate Workout',
    chooseFocusArea: 'Choose a focus area',
    fullBody: 'Full Body',
    upperBody: 'Upper Body',
    lowerBody: 'Lower Body',
    core: 'Core',
    cardio: 'Cardio',
    quickGenerate: 'Quick Generate',
    aiPicks: 'AI Picks',
    recentWorkouts: 'Recent Workouts',
    noWorkoutsYet: 'No workouts yet',
    generateFirstWorkout: 'Generate your first AI workout above!',
    exercises: 'exercises',
    minutes: 'min',
    completed: 'Completed',
    premiumRequired: 'Premium Required',
    premiumWorkoutLimit: "You've reached your free workout limit. Upgrade to Premium for unlimited AI workouts!",
    upgrade: 'Upgrade',
    later: 'Later',
    
    // Exercise
    rest: 'Rest',
    nextUp: 'Next',
    exerciseDemo: 'Exercise Demo',
    sets: 'Sets',
    reps: 'Reps',
    
    // Progress
    progress: 'Progress',
    currentWeight: 'Current Weight',
    bodyFat: 'Body Fat',
    weightTrend: 'Weight Trend',
    noChange: 'No change',
    entriesLogged: 'entries logged',
    recentEntries: 'Recent Entries',
    noProgressYet: 'No progress logged yet',
    tapToAdd: 'Tap + to add your first entry',
    logProgressTitle: 'Log Progress',
    weightKg: 'Weight (kg)',
    bodyFatPercent: 'Body Fat (%)',
    saveProgress: 'Save Progress',
    progressLogged: 'Progress logged!',
    
    // Profile
    profile: 'Profile',
    editProfile: 'Edit Profile',
    goPremium: 'Go Premium',
    subscription: 'Subscription',
    workoutHistory: 'Workout History',
    settings: 'Settings',
    helpSupport: 'Help & Support',
    level: 'Level',
    minSession: 'Min/Session',
    logoutConfirm: 'Are you sure you want to logout?',
    version: 'Version',
    
    // Premium
    premium: 'Premium',
    youArePremium: "You're Premium!",
    enjoyUnlimitedAccess: 'Enjoy unlimited access to all AlphaFit Pro features',
    unlimitedWorkouts: 'Unlimited AI Workouts',
    advancedAnalytics: 'Advanced Analytics',
    priorityAI: 'Priority AI Processing',
    exclusiveChallenges: 'Exclusive Challenges',
    smartNotifications: 'Smart Notifications',
    noAds: 'No Ads',
    monthly: 'Monthly',
    yearly: 'Yearly',
    save50: 'SAVE 50%',
    perMonth: '/month',
    perYear: '/year',
    startPremium: 'Start Premium',
    mockPayment: '(MOCK) Payment simulation - no actual charges',
    welcomeToPremium: 'Welcome to Premium!',
    premiumActivated: 'Your subscription has been activated. Enjoy unlimited access to all features!',
    awesome: 'Awesome!',
    premiumFeatures: 'Premium Features',
    
    // Achievements
    achievementsTitle: 'Achievements',
    unlocked: 'unlocked',
    complete: 'Complete',
    
    // History
    workoutHistoryTitle: 'Workout History',
    workoutsCompleted: 'workouts completed',
    allWorkouts: 'All Workouts',
    min: 'Min',
    
    // Edit Profile
    editProfileTitle: 'Edit Profile',
    name: 'Name',
    sessionDurationMin: 'Session Duration (min)',
    bodyStats: 'Body Stats',
    heightCm: 'Height (cm)',
    age: 'Age',
    saveChanges: 'Save Changes',
    profileUpdated: 'Profile updated successfully!',
    
    // Workout Detail
    markAsComplete: 'Mark as Complete',
    workoutComplete: 'Workout Complete!',
    greatJob: 'Great job!',
    streakNow: 'Your streak is now',
    workoutCompleted: 'Workout Completed!',
    
    // Language
    language: 'Language',
    selectLanguage: 'Select Language',
    english: 'English',
    portuguese: 'Português',
    spanish: 'Español',
  },
  
  pt: {
    // Common
    appName: 'AlphaFit Pro',
    appTagline: 'Sua Jornada Fitness com IA',
    loading: 'Carregando...',
    error: 'Erro',
    success: 'Sucesso',
    cancel: 'Cancelar',
    save: 'Salvar',
    delete: 'Excluir',
    edit: 'Editar',
    back: 'Voltar',
    next: 'Próximo',
    continue: 'Continuar',
    done: 'Concluído',
    skip: 'Pular',
    yes: 'Sim',
    no: 'Não',
    ok: 'OK',
    
    // Auth
    login: 'Entrar',
    register: 'Cadastrar',
    logout: 'Sair',
    email: 'E-mail',
    password: 'Senha',
    confirmPassword: 'Confirmar Senha',
    fullName: 'Nome Completo',
    signIn: 'Entrar',
    signUp: 'Cadastrar',
    createAccount: 'Criar Conta',
    noAccount: 'Não tem uma conta?',
    haveAccount: 'Já tem uma conta?',
    loginFailed: 'Falha no Login',
    registerFailed: 'Falha no Cadastro',
    invalidCredentials: 'Credenciais inválidas',
    emailRequired: 'Por favor, insira seu e-mail',
    passwordRequired: 'Por favor, insira sua senha',
    passwordMismatch: 'As senhas não coincidem',
    passwordMinLength: 'A senha deve ter pelo menos 6 caracteres',
    
    // Onboarding
    onboardingTitle1: 'Qual é o seu nível de condicionamento?',
    onboardingSubtitle1: 'Isso nos ajuda a personalizar seus treinos',
    onboardingTitle2: 'Quais são seus objetivos?',
    onboardingSubtitle2: 'Selecione todos que se aplicam',
    onboardingTitle3: 'Quais equipamentos você tem?',
    onboardingSubtitle3: 'Selecione todos que se aplicam',
    onboardingTitle4: 'Quanto tempo por sessão?',
    onboardingSubtitle4: 'Otimizaremos seus treinos de acordo',
    fitnessLevel: 'Nível de Condicionamento',
    beginner: 'Iniciante',
    intermediate: 'Intermediário',
    advanced: 'Avançado',
    beginnerDesc: 'Novo em exercícios',
    intermediateDesc: '1-2 anos de experiência',
    advancedDesc: '3+ anos de experiência',
    goals: 'Objetivos',
    weightLoss: 'Perda de Peso',
    muscleGain: 'Ganho de Massa',
    endurance: 'Resistência',
    flexibility: 'Flexibilidade',
    generalFitness: 'Condicionamento Geral',
    equipment: 'Equipamentos',
    bodyweightOnly: 'Apenas Peso Corporal',
    dumbbells: 'Halteres',
    resistanceBands: 'Faixas Elásticas',
    fullGym: 'Academia Completa',
    sessionDuration: 'Duração da Sessão',
    getStarted: 'Começar',
    
    // Home
    welcomeBack: 'Bem-vindo de volta,',
    dayStreak: 'Dias Seguidos',
    total: 'Total',
    thisWeek: 'Esta Semana',
    todaysWorkout: 'Treino de Hoje',
    generateNewWorkout: 'Gerar Novo Treino',
    personalizedWithAI: 'Personalizado com IA',
    startWorkout: 'Iniciar Treino',
    quickActions: 'Ações Rápidas',
    newWorkout: 'Novo Treino',
    logProgress: 'Registrar Progresso',
    achievements: 'Conquistas',
    history: 'Histórico',
    recentAchievements: 'Conquistas Recentes',
    
    // Workouts
    workouts: 'Treinos',
    aiPoweredPlans: 'Planos de treino com IA',
    generateWorkout: 'Gerar Treino',
    chooseFocusArea: 'Escolha uma área de foco',
    fullBody: 'Corpo Inteiro',
    upperBody: 'Superior',
    lowerBody: 'Inferior',
    core: 'Core',
    cardio: 'Cardio',
    quickGenerate: 'Gerar Rápido',
    aiPicks: 'IA Escolhe',
    recentWorkouts: 'Treinos Recentes',
    noWorkoutsYet: 'Nenhum treino ainda',
    generateFirstWorkout: 'Gere seu primeiro treino com IA acima!',
    exercises: 'exercícios',
    minutes: 'min',
    completed: 'Concluído',
    premiumRequired: 'Premium Necessário',
    premiumWorkoutLimit: 'Você atingiu o limite de treinos gratuitos. Atualize para Premium para treinos ilimitados!',
    upgrade: 'Atualizar',
    later: 'Depois',
    
    // Exercise
    rest: 'Descanso',
    nextUp: 'Próximo',
    exerciseDemo: 'Demonstração',
    sets: 'Séries',
    reps: 'Reps',
    
    // Progress
    progress: 'Progresso',
    currentWeight: 'Peso Atual',
    bodyFat: 'Gordura Corporal',
    weightTrend: 'Tendência de Peso',
    noChange: 'Sem alteração',
    entriesLogged: 'registros',
    recentEntries: 'Registros Recentes',
    noProgressYet: 'Nenhum progresso registrado',
    tapToAdd: 'Toque + para adicionar',
    logProgressTitle: 'Registrar Progresso',
    weightKg: 'Peso (kg)',
    bodyFatPercent: 'Gordura Corporal (%)',
    saveProgress: 'Salvar Progresso',
    progressLogged: 'Progresso registrado!',
    
    // Profile
    profile: 'Perfil',
    editProfile: 'Editar Perfil',
    goPremium: 'Seja Premium',
    subscription: 'Assinatura',
    workoutHistory: 'Histórico de Treinos',
    settings: 'Configurações',
    helpSupport: 'Ajuda e Suporte',
    level: 'Nível',
    minSession: 'Min/Sessão',
    logoutConfirm: 'Tem certeza que deseja sair?',
    version: 'Versão',
    
    // Premium
    premium: 'Premium',
    youArePremium: 'Você é Premium!',
    enjoyUnlimitedAccess: 'Aproveite acesso ilimitado a todos os recursos do AlphaFit Pro',
    unlimitedWorkouts: 'Treinos IA Ilimitados',
    advancedAnalytics: 'Análises Avançadas',
    priorityAI: 'IA Prioritária',
    exclusiveChallenges: 'Desafios Exclusivos',
    smartNotifications: 'Notificações Inteligentes',
    noAds: 'Sem Anúncios',
    monthly: 'Mensal',
    yearly: 'Anual',
    save50: 'ECONOMIZE 50%',
    perMonth: '/mês',
    perYear: '/ano',
    startPremium: 'Começar Premium',
    mockPayment: '(SIMULAÇÃO) Sem cobranças reais',
    welcomeToPremium: 'Bem-vindo ao Premium!',
    premiumActivated: 'Sua assinatura foi ativada. Aproveite acesso ilimitado!',
    awesome: 'Incrível!',
    premiumFeatures: 'Recursos Premium',
    
    // Achievements
    achievementsTitle: 'Conquistas',
    unlocked: 'desbloqueadas',
    complete: 'Completo',
    
    // History
    workoutHistoryTitle: 'Histórico de Treinos',
    workoutsCompleted: 'treinos completos',
    allWorkouts: 'Todos os Treinos',
    min: 'Min',
    
    // Edit Profile
    editProfileTitle: 'Editar Perfil',
    name: 'Nome',
    sessionDurationMin: 'Duração da Sessão (min)',
    bodyStats: 'Medidas Corporais',
    heightCm: 'Altura (cm)',
    age: 'Idade',
    saveChanges: 'Salvar Alterações',
    profileUpdated: 'Perfil atualizado com sucesso!',
    
    // Workout Detail
    markAsComplete: 'Marcar como Completo',
    workoutComplete: 'Treino Completo!',
    greatJob: 'Ótimo trabalho!',
    streakNow: 'Sua sequência agora é de',
    workoutCompleted: 'Treino Concluído!',
    
    // Language
    language: 'Idioma',
    selectLanguage: 'Selecionar Idioma',
    english: 'English',
    portuguese: 'Português',
    spanish: 'Español',
  },
  
  es: {
    // Common
    appName: 'AlphaFit Pro',
    appTagline: 'Tu Viaje Fitness con IA',
    loading: 'Cargando...',
    error: 'Error',
    success: 'Éxito',
    cancel: 'Cancelar',
    save: 'Guardar',
    delete: 'Eliminar',
    edit: 'Editar',
    back: 'Atrás',
    next: 'Siguiente',
    continue: 'Continuar',
    done: 'Hecho',
    skip: 'Omitir',
    yes: 'Sí',
    no: 'No',
    ok: 'OK',
    
    // Auth
    login: 'Iniciar Sesión',
    register: 'Registrarse',
    logout: 'Cerrar Sesión',
    email: 'Correo',
    password: 'Contraseña',
    confirmPassword: 'Confirmar Contraseña',
    fullName: 'Nombre Completo',
    signIn: 'Iniciar Sesión',
    signUp: 'Registrarse',
    createAccount: 'Crear Cuenta',
    noAccount: '¿No tienes cuenta?',
    haveAccount: '¿Ya tienes cuenta?',
    loginFailed: 'Error de Inicio',
    registerFailed: 'Error de Registro',
    invalidCredentials: 'Credenciales inválidas',
    emailRequired: 'Por favor ingresa tu correo',
    passwordRequired: 'Por favor ingresa tu contraseña',
    passwordMismatch: 'Las contraseñas no coinciden',
    passwordMinLength: 'La contraseña debe tener al menos 6 caracteres',
    
    // Onboarding
    onboardingTitle1: '¿Cuál es tu nivel de fitness?',
    onboardingSubtitle1: 'Esto nos ayuda a personalizar tus entrenamientos',
    onboardingTitle2: '¿Cuáles son tus objetivos?',
    onboardingSubtitle2: 'Selecciona todos los que apliquen',
    onboardingTitle3: '¿Qué equipo tienes?',
    onboardingSubtitle3: 'Selecciona todos los que apliquen',
    onboardingTitle4: '¿Cuánto tiempo por sesión?',
    onboardingSubtitle4: 'Optimizaremos tus entrenamientos',
    fitnessLevel: 'Nivel de Fitness',
    beginner: 'Principiante',
    intermediate: 'Intermedio',
    advanced: 'Avanzado',
    beginnerDesc: 'Nuevo en ejercicio',
    intermediateDesc: '1-2 años de experiencia',
    advancedDesc: '3+ años de experiencia',
    goals: 'Objetivos',
    weightLoss: 'Pérdida de Peso',
    muscleGain: 'Ganar Músculo',
    endurance: 'Resistencia',
    flexibility: 'Flexibilidad',
    generalFitness: 'Fitness General',
    equipment: 'Equipamiento',
    bodyweightOnly: 'Solo Peso Corporal',
    dumbbells: 'Mancuernas',
    resistanceBands: 'Bandas Elásticas',
    fullGym: 'Gimnasio Completo',
    sessionDuration: 'Duración de Sesión',
    getStarted: 'Comenzar',
    
    // Home
    welcomeBack: 'Bienvenido,',
    dayStreak: 'Días Seguidos',
    total: 'Total',
    thisWeek: 'Esta Semana',
    todaysWorkout: 'Entrenamiento de Hoy',
    generateNewWorkout: 'Generar Nuevo Entrenamiento',
    personalizedWithAI: 'Personalizado con IA',
    startWorkout: 'Iniciar Entrenamiento',
    quickActions: 'Acciones Rápidas',
    newWorkout: 'Nuevo Entreno',
    logProgress: 'Registrar Progreso',
    achievements: 'Logros',
    history: 'Historial',
    recentAchievements: 'Logros Recientes',
    
    // Workouts
    workouts: 'Entrenamientos',
    aiPoweredPlans: 'Planes de entrenamiento con IA',
    generateWorkout: 'Generar Entrenamiento',
    chooseFocusArea: 'Elige un área de enfoque',
    fullBody: 'Cuerpo Completo',
    upperBody: 'Tren Superior',
    lowerBody: 'Tren Inferior',
    core: 'Core',
    cardio: 'Cardio',
    quickGenerate: 'Generar Rápido',
    aiPicks: 'IA Elige',
    recentWorkouts: 'Entrenamientos Recientes',
    noWorkoutsYet: 'Sin entrenamientos aún',
    generateFirstWorkout: '¡Genera tu primer entrenamiento con IA arriba!',
    exercises: 'ejercicios',
    minutes: 'min',
    completed: 'Completado',
    premiumRequired: 'Premium Requerido',
    premiumWorkoutLimit: 'Has alcanzado el límite de entrenamientos gratis. ¡Actualiza a Premium para entrenamientos ilimitados!',
    upgrade: 'Actualizar',
    later: 'Después',
    
    // Exercise
    rest: 'Descanso',
    nextUp: 'Siguiente',
    exerciseDemo: 'Demostración',
    sets: 'Series',
    reps: 'Reps',
    
    // Progress
    progress: 'Progreso',
    currentWeight: 'Peso Actual',
    bodyFat: 'Grasa Corporal',
    weightTrend: 'Tendencia de Peso',
    noChange: 'Sin cambios',
    entriesLogged: 'registros',
    recentEntries: 'Registros Recientes',
    noProgressYet: 'Sin progreso registrado',
    tapToAdd: 'Toca + para agregar',
    logProgressTitle: 'Registrar Progreso',
    weightKg: 'Peso (kg)',
    bodyFatPercent: 'Grasa Corporal (%)',
    saveProgress: 'Guardar Progreso',
    progressLogged: '¡Progreso registrado!',
    
    // Profile
    profile: 'Perfil',
    editProfile: 'Editar Perfil',
    goPremium: 'Ser Premium',
    subscription: 'Suscripción',
    workoutHistory: 'Historial de Entrenos',
    settings: 'Configuración',
    helpSupport: 'Ayuda y Soporte',
    level: 'Nivel',
    minSession: 'Min/Sesión',
    logoutConfirm: '¿Estás seguro que deseas salir?',
    version: 'Versión',
    
    // Premium
    premium: 'Premium',
    youArePremium: '¡Eres Premium!',
    enjoyUnlimitedAccess: 'Disfruta acceso ilimitado a todas las funciones de AlphaFit Pro',
    unlimitedWorkouts: 'Entrenamientos IA Ilimitados',
    advancedAnalytics: 'Análisis Avanzados',
    priorityAI: 'IA Prioritaria',
    exclusiveChallenges: 'Desafíos Exclusivos',
    smartNotifications: 'Notificaciones Inteligentes',
    noAds: 'Sin Anuncios',
    monthly: 'Mensual',
    yearly: 'Anual',
    save50: 'AHORRA 50%',
    perMonth: '/mes',
    perYear: '/año',
    startPremium: 'Comenzar Premium',
    mockPayment: '(SIMULACIÓN) Sin cargos reales',
    welcomeToPremium: '¡Bienvenido a Premium!',
    premiumActivated: 'Tu suscripción ha sido activada. ¡Disfruta acceso ilimitado!',
    awesome: '¡Genial!',
    premiumFeatures: 'Funciones Premium',
    
    // Achievements
    achievementsTitle: 'Logros',
    unlocked: 'desbloqueados',
    complete: 'Completo',
    
    // History
    workoutHistoryTitle: 'Historial de Entrenamientos',
    workoutsCompleted: 'entrenamientos completados',
    allWorkouts: 'Todos los Entrenamientos',
    min: 'Min',
    
    // Edit Profile
    editProfileTitle: 'Editar Perfil',
    name: 'Nombre',
    sessionDurationMin: 'Duración de Sesión (min)',
    bodyStats: 'Medidas Corporales',
    heightCm: 'Altura (cm)',
    age: 'Edad',
    saveChanges: 'Guardar Cambios',
    profileUpdated: '¡Perfil actualizado con éxito!',
    
    // Workout Detail
    markAsComplete: 'Marcar como Completo',
    workoutComplete: '¡Entrenamiento Completo!',
    greatJob: '¡Buen trabajo!',
    streakNow: 'Tu racha ahora es de',
    workoutCompleted: '¡Entrenamiento Completado!',
    
    // Language
    language: 'Idioma',
    selectLanguage: 'Seleccionar Idioma',
    english: 'English',
    portuguese: 'Português',
    spanish: 'Español',
  },
};
