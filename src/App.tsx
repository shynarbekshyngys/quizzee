import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Trophy, Flame, Zap, Crown, Sparkles, ArrowRight, RotateCcw, Home, Clock, Target, Star, Share2, Check, X, Brain, Gamepad2, Music2, Atom, ArrowLeft, Play } from 'lucide-react'

type Category = {
  id: string
  name: string
  emoji: string
  color: string
  bg: string
  icon: any
}

type Question = {
  id: number
  category: string
  question: string
  options: string[]
  correct: number
  fact: string
  difficulty: 'easy' | 'medium' | 'hard'
}

const categories: Category[] = [
  { id: 'all', name: 'МИКС', emoji: '🎲', color: '#8B5CF6', bg: 'from-violet-600 to-indigo-600', icon: Sparkles },
  { id: 'tech', name: 'ТЕХНО', emoji: '💻', color: '#06B6D4', bg: 'from-cyan-500 to-blue-600', icon: Gamepad2 },
  { id: 'science', name: 'НАУКА', emoji: '🧬', color: '#10B981', bg: 'from-emerald-500 to-teal-600', icon: Atom },
  { id: 'culture', name: 'КУЛЬТУРА', emoji: '🎵', color: '#EC4899', bg: 'from-pink-500 to-rose-600', icon: Music2 },
  { id: 'logic', name: 'ЛОГИКА', emoji: '🧠', color: '#F59E0B', bg: 'from-amber-500 to-orange-600', icon: Brain },
]

const allQuestions: Question[] = [
  { id: 1, category: 'tech', question: 'Какой язык программирования был создан за 10 дней и теперь правит интернетом?', options: ['Python', 'JavaScript', 'C++', 'Rust'], correct: 1, fact: 'Брендан Эйх написал JavaScript в 1995 за 10 дней для Netscape. Легенда!', difficulty: 'medium' },
  { id: 2, category: 'science', question: 'Какая планета самая горячая в Солнечной системе, хотя не самая близкая к Солнцу?', options: ['Меркурий', 'Марс', 'Венера', 'Юпитер'], correct: 2, fact: 'Венера горячее Меркурия из-за плотной атмосферы из CO₂ — парниковый эффект на максималках.', difficulty: 'medium' },
  { id: 3, category: 'tech', question: 'Кто создал Minecraft?', options: ['Маркус "Notch" Перссон', 'Марк Цукерберг', 'Илон Маск', 'Гейб Ньюэлл'], correct: 0, fact: 'Notch продал Mojang Microsoft за $2.5 млрд в 2014. Неплохая сделка.', difficulty: 'easy' },
  { id: 4, category: 'culture', question: 'Что означает сленг «кринж»?', options: ['Кайф', 'Испанский стыд', 'Деньги', 'Тренд'], correct: 1, fact: 'От англ. cringe — чувство неловкости за чужие действия. Классика зумеров.', difficulty: 'easy' },
  { id: 5, category: 'science', question: 'Сколько хромосом у человека?', options: ['42', '44', '46', '48'], correct: 2, fact: '46 хромосом — 23 пары. 23 от мамы, 23 от папы.', difficulty: 'easy' },
  { id: 6, category: 'logic', question: 'Если 5 машин делают 5 деталей за 5 минут, сколько времени нужно 100 машинам для 100 деталей?', options: ['100 минут', '5 минут', '20 минут', '1 минута'], correct: 1, fact: 'Каждая машина делает 1 деталь за 5 минут. Значит 100 машин — тоже 5 минут.', difficulty: 'hard' },
  { id: 7, category: 'culture', question: 'В каком году запустили TikTok (Douyin в Китае)?', options: ['2014', '2016', '2018', '2020'], correct: 1, fact: 'ByteDance запустила Douyin в 2016, а международный TikTok — в 2017.', difficulty: 'medium' },
  { id: 8, category: 'tech', question: 'Что расшифровывается как GPU?', options: ['General Power Unit', 'Graphics Processing Unit', 'Game Play Utility', 'Global Processing Unit'], correct: 1, fact: 'GPU — видеокарта, без неё ни Cyberpunk, ни нейросети не заведутся.', difficulty: 'easy' },
  { id: 9, category: 'science', question: 'Столица Австралии?', options: ['Сидней', 'Мельбурн', 'Канберра', 'Перт'], correct: 2, fact: 'Все думают Сидней, но столица — Канберра. Специально построили между Сиднеем и Мельбурном.', difficulty: 'medium' },
  { id: 10, category: 'culture', question: 'Кто исполняет хит «As It Was»?', options: ['The Weeknd', 'Harry Styles', 'Ed Sheeran', 'Dua Lipa'], correct: 1, fact: 'Harry Styles — 1.9 млрд прослушиваний на Spotify. Рекорд 2022.', difficulty: 'easy' },
  { id: 11, category: 'logic', question: 'Какой тег в HTML создаёт ссылку?', options: ['<link>', '<a>', '<href>', '<url>'], correct: 1, fact: '<a> от anchor — якорь. Основа всего интернета.', difficulty: 'easy' },
  { id: 12, category: 'science', question: 'Элемент Au в таблице Менделеева — это...', options: ['Серебро', 'Алюминий', 'Золото', 'Аргон'], correct: 2, fact: 'Au от лат. Aurum — золото. Один из самых дорогих металлов.', difficulty: 'easy' },
  { id: 13, category: 'tech', question: 'Какая игра взяла GOTY 2023?', options: ['Zelda: Tears of the Kingdom', 'Baldur\'s Gate 3', 'Spider-Man 2', 'Alan Wake 2'], correct: 1, fact: 'Baldur\'s Gate 3 — шедевр от Larian Studios, 97/100 на Metacritic.', difficulty: 'medium' },
  { id: 14, category: 'logic', question: 'Сколько секунд в 5 минутах?', options: ['250', '300', '350', '500'], correct: 1, fact: '5 × 60 = 300. База, но многие путаются на скорости.', difficulty: 'easy' },
  { id: 15, category: 'culture', question: 'Что значит «рофл»?', options: ['Обида', 'Искренний смех', 'Злость', 'Удивление'], correct: 1, fact: 'ROFL = Rolling On the Floor Laughing — катаюсь по полу от смеха.', difficulty: 'easy' },
  { id: 16, category: 'science', question: 'Самая глубокая точка океана?', options: ['Марианская впадина', 'Тонга', 'Филиппинский жёлоб', 'Кермадек'], correct: 0, fact: 'Марианская впадина — ~11 000 м. Глубже Эвереста выше.', difficulty: 'easy' },
  { id: 17, category: 'tech', question: 'Что такое NFT простыми словами?', options: ['Новый формат видео', 'Уникальный цифровой сертификат', 'Вирус', 'Игровой движок'], correct: 1, fact: 'NFT = Non-Fungible Token — уникальный токен, подтверждающий владение цифровым объектом.', difficulty: 'medium' },
  { id: 18, category: 'logic', question: 'У отца 5 дочерей: Чача, Чече, Чичи, Чочо. Как зовут пятую?', options: ['Чучу', 'Чача', 'Настя', 'Чече'], correct: 2, fact: 'Классическая ловушка! Пятая — Настя (в условии «у отца 5 дочерей», Настя — пятая).', difficulty: 'hard' },
  { id: 19, category: 'culture', question: 'Какой мем с собакой в горящем доме говорит «This is fine»?', options: ['Doge', 'Cheems', 'Question Hound', 'Пес в огне'], correct: 3, fact: 'Мем от KC Green 2013 года — ирония про игнорирование проблем.', difficulty: 'easy' },
  { id: 20, category: 'science', question: 'Скорость света примерно...', options: ['300 000 км/с', '30 000 км/с', '3 000 км/с', '300 км/с'], correct: 0, fact: '299 792 км/с — физическая константа. Ничто не быстрее.', difficulty: 'medium' },
  { id: 21, category: 'tech', question: 'Какая компания владеет Instagram и Facebook?', options: ['Google', 'Meta', 'ByteDance', 'Amazon'], correct: 1, fact: 'Meta (бывш. Facebook) купила Instagram за $1 млрд в 2012. Сейчас он стоит >$100 млрд.', difficulty: 'easy' },
  { id: 22, category: 'logic', question: 'Что тяжелее: кг ваты или кг гвоздей?', options: ['Гвозди', 'Вата', 'Одинаково', 'Зависит от влажности'], correct: 2, fact: 'Килограмм — он и в Африке килограмм 😏', difficulty: 'easy' },
  { id: 23, category: 'culture', question: 'Слово года 2023 по Оксфордскому словарю?', options: ['Rizz', 'Goblin mode', 'Vibe', 'Slay'], correct: 0, fact: 'Rizz — харизма, умение флиртовать. Слово Кай Сената.', difficulty: 'medium' },
  { id: 24, category: 'tech', question: 'Сколько бит в одном байте?', options: ['4', '8', '16', '32'], correct: 1, fact: '8 бит = 1 байт. База всей информатики.', difficulty: 'easy' },
]

function shuffle<T>(arr: T[]) { return [...arr].sort(() => Math.random() - 0.5) }

export default function App() {
  const [screen, setScreen] = useState<'welcome' | 'playing' | 'result'>('welcome')
  const [selectedCat, setSelectedCat] = useState<string>('all')
  const [questionCount, setQuestionCount] = useState<5 | 10 | 15>(10)
  const [questions, setQuestions] = useState<Question[]>([])
  const [current, setCurrent] = useState(0)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [bestStreak, setBestStreak] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [showFeedback, setShowFeedback] = useState(false)
  const [answered, setAnswered] = useState<boolean[]>([])
  const [timeLeft, setTimeLeft] = useState(20)
  const [totalTime, setTotalTime] = useState(0)
  const timerRef = useRef<number | null>(null)
  const [shuffledOptions, setShuffledOptions] = useState<{ options: string[], correctIdx: number, map: number[] } | null>(null)

  // prepare options shuffle per question
  useEffect(() => {
    if (screen !== 'playing' || !questions[current]) return
    const q = questions[current]
    // create mapping
    const indices = q.options.map((_, i) => i)
    const shuffled = shuffle(indices)
    const newOptions = shuffled.map(i => q.options[i])
    const newCorrect = shuffled.indexOf(q.correct)
    setShuffledOptions({ options: newOptions, correctIdx: newCorrect, map: shuffled })
    setTimeLeft(20)
  }, [current, screen, questions])

  // timer
  useEffect(() => {
    if (screen !== 'playing' || showFeedback) return
    timerRef.current = window.setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          // auto fail
          handleAnswer(-1)
          return 20
        }
        return t - 1
      })
      setTotalTime(s => s + 1)
    }, 1000)
    return () => { if (timerRef.current) clearInterval(timerRef.current) }
  }, [screen, showFeedback, current])

  const startGame = () => {
    let pool = selectedCat === 'all' ? allQuestions : allQuestions.filter(q => q.category === selectedCat)
    if (pool.length < questionCount) pool = allQuestions
    const picked = shuffle(pool).slice(0, questionCount)
    setQuestions(picked)
    setCurrent(0)
    setScore(0)
    setStreak(0)
    setBestStreak(0)
    setSelected(null)
    setShowFeedback(false)
    setAnswered([])
    setTotalTime(0)
    setScreen('playing')
  }

  const handleAnswer = (idx: number) => {
    if (showFeedback) return
    if (timerRef.current) clearInterval(timerRef.current)
    const isCorrect = idx === shuffledOptions?.correctIdx
    setSelected(idx)
    setShowFeedback(true)
    const newAnswered = [...answered]
    newAnswered[current] = isCorrect
    setAnswered(newAnswered)

    if (isCorrect) {
      const timeBonus = timeLeft > 15 ? 2 : timeLeft > 8 ? 1 : 0
      setScore(s => s + 10 + timeBonus + streak)
      const ns = streak + 1
      setStreak(ns)
      if (ns > bestStreak) setBestStreak(ns)
    } else {
      setStreak(0)
    }
  }

  const nextQuestion = () => {
    if (current + 1 < questions.length) {
      setCurrent(c => c + 1)
      setSelected(null)
      setShowFeedback(false)
    } else {
      setScreen('result')
    }
  }

  const progress = questions.length ? ((current + 1) / questions.length) * 100 : 0
  const correctCount = answered.filter(Boolean).length
  const accuracy = questions.length ? Math.round((correctCount / questions.length) * 100) : 0

  const getRank = () => {
    if (accuracy === 100) return { title: 'АБСОЛЮТ', emoji: '👑', desc: 'Ты — легенда квиза. Респект на весь район.', color: 'from-yellow-400 to-amber-600' }
    if (accuracy >= 80) return { title: 'ГИГАЧАД', emoji: '🔥', desc: 'Почти без ошибок. Мозг качает на 200%.', color: 'from-orange-500 to-red-600' }
    if (accuracy >= 60) return { title: 'ШАРИШЬ', emoji: '⚡', desc: 'Хороший результат, чуть-чуть до топа!', color: 'from-violet-500 to-purple-600' }
    if (accuracy >= 40) return { title: 'НОРМ', emoji: '💪', desc: 'Неплохо, но можно лучше. Ещё раунд?', color: 'from-cyan-500 to-blue-600' }
    return { title: 'ТРЕНИРОВКА', emoji: '🌱', desc: 'Каждый профи когда-то начинал. Давай ещё раз!', color: 'from-emerald-500 to-teal-600' }
  }
  const rank = getRank()

  // keyboard 1-4
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (screen !== 'playing' || showFeedback) return
      const n = parseInt(e.key)
      if (n >= 1 && n <= 4) handleAnswer(n - 1)
      if (e.key === 'Enter' && showFeedback) nextQuestion()
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [screen, showFeedback, shuffledOptions])

  return (
    <div className="min-h-screen bg-[#080A12] text-white selection:bg-violet-500/30 overflow-x-hidden relative">
      {/* background mesh */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[#080A12]" />
        <div className="absolute -top-[40%] -left-[20%] w-[80%] h-[80%] rounded-full bg-violet-600/20 blur-[120px]" />
        <div className="absolute -bottom-[30%] -right-[20%] w-[70%] h-[70%] rounded-full bg-cyan-500/15 blur-[120px]" />
        <div className="absolute top-[20%] right-[10%] w-[40%] h-[40%] rounded-full bg-pink-500/10 blur-[100px]" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns=N/A%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} />
      </div>

      {/* header */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#080A12]/60 border-b border-white/[0.06]">
        <div className="max-w-[1120px] mx-auto px-4 md:px-6 h-[64px] flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setScreen('welcome')}>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-600/20">
              <Zap className="w-5 h-5 text-white fill-white" />
            </div>
            <span className="display font-black text-[19px] tracking-tight">QUIZIT</span>
            <span className="hidden sm:inline-flex ml-2 px-2 py-0.5 rounded-full bg-white/[0.08] border border-white/10 text-[10px] font-bold tracking-widest">BETA</span>
          </div>

          <div className="flex items-center gap-2 md:gap-3">
            {screen === 'playing' ? (
              <>
                <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.06] border border-white/10">
                  <Target className="w-4 h-4 text-violet-400" />
                  <span className="text-sm font-semibold">{current + 1} / {questions.length}</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-black font-black text-sm shadow-md">
                  <Trophy className="w-4 h-4" />
                  <span>{score}</span>
                </div>
                {streak > 1 && (
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-orange-500 to-red-500 font-black text-sm shadow-md">
                    <Flame className="w-4 h-4 fill-white" />
                    <span>x{streak}</span>
                  </motion.div>
                )}
                <button onClick={() => setScreen('welcome')} className="w-9 h-9 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center hover:bg-white/10 transition">
                  <Home className="w-4 h-4" />
                </button>
              </>
            ) : (
              <>
                <div className="hidden md:flex items-center gap-1.5 text-xs font-medium text-white/60">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> 12 483 онлайн
                </div>
                <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-white/10 bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center font-black text-sm">YOU</div>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-[1120px] mx-auto px-4 md:px-6 py-6 md:py-8">
        <AnimatePresence mode="wait">
          {screen === 'welcome' && (
            <motion.div key="welcome" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.4 }} className="space-y-6">
              {/* hero */}
              <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-6">
                <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-violet-600 via-indigo-600 to-violet-700 p-6 md:p-10 flex flex-col min-h-[420px]">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  <div className="absolute -right-10 -top-10 w-72 h-72 bg-white/10 rounded-full blur-3xl" />
                  <div className="absolute -left-10 -bottom-10 w-64 h-64 bg-cyan-400/20 rounded-full blur-3xl" />
                  {/* floating cards decoration */}
                  <div className="absolute right-6 top-6 hidden md:flex flex-col gap-2 rotate-3">
                    <div className="px-3 py-2 rounded-2xl bg-white text-black text-xs font-black flex items-center gap-2 shadow-xl">A <span className="w-6 h-6 rounded-full bg-emerald-500 text-white grid place-items-center"><Check className="w-4 h-4" /></span></div>
                    <div className="px-3 py-2 rounded-2xl bg-white/90 backdrop-blur text-black text-xs font-black -rotate-2 shadow-xl ml-4">🔥 x5 STREAK</div>
                  </div>

                  <div className="relative z-10 flex-1 flex flex-col">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur border border-white/20 w-fit text-xs font-bold tracking-wide">
                      <Sparkles className="w-3.5 h-3.5" /> НОВЫЙ СЕЗОН • 2X XP
                    </div>
                    <h1 className="display mt-5 text-[36px] md:text-[52px] font-black leading-[0.9] tracking-tighter">
                      КВИЗ,<br />
                      <span className="text-white/90">КОТОРЫЙ</span><br />
                      <span className="bg-gradient-to-r from-yellow-300 to-amber-400 bg-clip-text text-transparent">НЕ КРИНЖ</span>
                    </h1>
                    <p className="mt-4 text-white/80 text-[15px] md:text-[17px] leading-relaxed max-w-[420px] font-medium">
                      10 вопросов, 20 секунд на каждый, мгновенный фидбэк. Для тех, кто шарит. Проверь, насколько ты в теме.
                    </p>

                    <div className="mt-auto pt-6 flex flex-wrap gap-3">
                      <button onClick={startGame} className="group inline-flex items-center gap-3 bg-white text-black px-7 py-4 rounded-full font-black text-[15px] shadow-xl shadow-black/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
                        <Play className="w-5 h-5 fill-black" />
                        ИГРАТЬ
                        <span className="w-7 h-7 rounded-full bg-black text-white grid place-items-center group-hover:translate-x-0.5 transition-transform"><ArrowRight className="w-4 h-4" /></span>
                      </button>
                      <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-black/20 backdrop-blur border border-white/15">
                        <div className="flex -space-x-2">
                          <img src="https://i.pravatar.cc/100?img=32" className="w-7 h-7 rounded-full border-2 border-white/20" alt="" />
                          <img src="https://i.pravatar.cc/100?img=14" className="w-7 h-7 rounded-full border-2 border-white/20" alt="" />
                          <img src="https://i.pravatar.cc/100?img=22" className="w-7 h-7 rounded-full border-2 border-white/20" alt="" />
                        </div>
                        <span className="text-xs font-bold text-white/90">+4.8 ★ 12k отзывов</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* right stats */}
                <div className="grid grid-rows-[auto_1fr] gap-6">
                  <div className="rounded-[28px] bg-white/[0.06] backdrop-blur-xl border border-white/[0.08] p-6">
                    <div className="flex items-center justify-between">
                      <h3 className="font-black text-sm tracking-widest text-white/60">ТВОЯ СТАТА</h3>
                      <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 text-xs font-bold border border-emerald-500/20">LVL 7</span>
                    </div>
                    <div className="grid grid-cols-3 gap-3 mt-5">
                      <div className="rounded-2xl bg-white text-black p-4">
                        <div className="text-[11px] font-bold tracking-widest text-black/50">ИГР</div>
                        <div className="text-2xl font-black mt-1">24</div>
                        <div className="text-xs font-bold text-emerald-600 flex items-center gap-1 mt-1"><span className="w-1 h-1 rounded-full bg-emerald-600" />+3 за нед</div>
                      </div>
                      <div className="rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 p-4 text-white">
                        <div className="text-[11px] font-bold tracking-widest text-white/70">ТОЧНОСТЬ</div>
                        <div className="text-2xl font-black mt-1">72%</div>
                        <div className="text-xs font-bold text-white/80 mt-1">топ 18%</div>
                      </div>
                      <div className="rounded-2xl bg-[#11131A] border border-white/10 p-4">
                        <div className="text-[11px] font-bold tracking-widest text-white/50">СТРИК</div>
                        <div className="text-2xl font-black mt-1 flex items-center gap-1"><Flame className="w-5 h-5 text-orange-500 fill-orange-500" />7</div>
                        <div className="text-xs font-bold text-white/60 mt-1">дней</div>
                      </div>
                    </div>
                    <div className="mt-4 h-2 rounded-full bg-white/10 overflow-hidden">
                      <div className="h-full w-[68%] bg-gradient-to-r from-violet-500 to-cyan-400 rounded-full" />
                    </div>
                    <div className="flex justify-between text-[11px] font-bold tracking-wide text-white/50 mt-2"><span>2 340 XP</span><span>3 000 XP до LVL 8</span></div>
                  </div>

                  <div className="rounded-[28px] bg-white text-black p-6 flex flex-col">
                    <div className="flex items-center justify-between">
                      <h3 className="font-black text-[17px] tracking-tight">Достижения</h3>
                      <span className="text-xs font-bold px-2 py-1 rounded-full bg-black text-white">4 / 12</span>
                    </div>
                    <div className="grid grid-cols-4 gap-3 mt-4">
                      {[
                        { icon: Crown, label: 'Первый вин', done: true },
                        { icon: Flame, label: 'Стрик 5', done: true },
                        { icon: Zap, label: 'Спидран', done: true },
                        { icon: Star, label: '100%', done: false },
                      ].map(a => (
                        <div key={a.label} className={`aspect-square rounded-2xl grid place-items-center border-2 ${a.done ? 'bg-black text-white border-black' : 'bg-zinc-100 text-zinc-400 border-zinc-200 border-dashed'}`}>
                          <a.icon className={`w-6 h-6 ${a.done ? 'fill-white' : ''}`} />
                        </div>
                      ))}
                    </div>
                    <div className="mt-auto pt-4 flex items-center gap-2 text-sm font-semibold text-zinc-600">
                      <div className="w-8 h-8 rounded-full bg-zinc-100 grid place-items-center"><Trophy className="w-4 h-4" /></div>
                      Следующая: «Без ошибок» — 100 очков
                    </div>
                  </div>
                </div>
              </div>

              {/* controls */}
              <div className="grid lg:grid-cols-[1.6fr_0.9fr] gap-6">
                <div className="rounded-[28px] bg-white/[0.06] backdrop-blur border border-white/[0.08] p-6 md:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <h2 className="font-black text-lg">Выбери категорию</h2>
                    <span className="text-xs font-bold px-3 py-1.5 rounded-full bg-white text-black">{questionCount} вопросов • ~3 мин</span>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-6">
                    {categories.map(cat => {
                      const active = selectedCat === cat.id
                      return (
                        <button key={cat.id} onClick={() => setSelectedCat(cat.id)}
                          className={`relative text-left rounded-2xl p-4 border-2 transition-all overflow-hidden group ${active ? 'bg-white text-black border-white scale-[1.02] shadow-xl' : 'bg-white/[0.04] border-white/10 hover:bg-white/[0.08] hover:border-white/15'}`}>
                          <div className={`absolute inset-0 bg-gradient-to-br ${cat.bg} opacity-0 group-hover:opacity-10 transition ${active ? 'opacity-[0.08]' : ''}`} />
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${active ? 'bg-black text-white' : 'bg-white/10'}`}>{cat.emoji}</div>
                          <div className={`mt-3 font-black text-[13px] tracking-widest ${active ? 'text-black' : 'text-white'}`}>{cat.name}</div>
                          <div className={`text-xs font-medium ${active ? 'text-black/60' : 'text-white/50'}`}>{cat.id === 'all' ? 'Всё подряд' : cat.id === 'tech' ? 'Игры и код' : cat.id === 'science' ? 'Космос и био' : cat.id === 'culture' ? 'Мемы и музыка' : 'Головоломки'}</div>
                          {active && <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-emerald-500 text-white grid place-items-center"><Check className="w-4 h-4" /></div>}
                        </button>
                      )
                    })}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <span className="text-xs font-bold tracking-widest text-white/50">КОЛИЧЕСТВО:</span>
                    {[5, 10, 15].map(n => (
                      <button key={n} onClick={() => setQuestionCount(n as any)} className={`px-5 py-2.5 rounded-full font-black text-sm border-2 transition ${questionCount === n ? 'bg-white text-black border-white' : 'bg-transparent text-white border-white/15 hover:border-white/30'}`}>{n}</button>
                    ))}
                    <span className="ml-auto hidden md:inline text-xs font-medium text-white/40">Совет: жми 1-4 для выбора ответа</span>
                  </div>
                </div>

                <div className="rounded-[28px] bg-gradient-to-br from-zinc-900 to-black border border-white/10 p-6 flex flex-col">
                  <h3 className="font-black">Как играть?</h3>
                  <div className="mt-4 space-y-3">
                    {[
                      { step: '01', title: 'Отвечай быстро', desc: '20 сек на вопрос. Чем быстрее — тем больше очков.' },
                      { step: '02', title: 'Лови стрик', desc: 'Серия правильных ответов даёт бонус.' },
                      { step: '03', title: 'Учись на ошибках', desc: 'Сразу видишь правильный ответ и факт.' },
                    ].map(s => (
                      <div key={s.step} className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-white text-black grid place-items-center font-black text-xs shrink-0">{s.step}</div>
                        <div>
                          <div className="font-bold text-sm">{s.title}</div>
                          <div className="text-xs text-white/60 leading-relaxed">{s.desc}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button onClick={startGame} className="mt-6 w-full py-4 rounded-full bg-white text-black font-black flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition">
                    <Zap className="w-4 h-4 fill-black" /> НАЧАТЬ КВИЗ
                  </button>
                  <p className="text-center text-[11px] font-medium text-white/40 mt-3">Бесплатно • Без регистрации • Оффлайн тоже работает</p>
                </div>
              </div>
            </motion.div>
          )}

          {screen === 'playing' && questions[current] && (
            <motion.div key="playing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="max-w-[760px] mx-auto">
              {/* progress */}
              <div className="rounded-[20px] bg-white/[0.06] backdrop-blur border border-white/10 p-3 md:p-4 flex items-center gap-4">
                <button onClick={() => setScreen('welcome')} className="w-10 h-10 rounded-full bg-white text-black grid place-items-center shrink-0 hover:scale-105 transition"><ArrowLeft className="w-5 h-5" /></button>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black tracking-widest text-white/60">ВОПРОС {current + 1} ИЗ {questions.length}</span>
                    <span className="text-xs font-bold text-white/60 flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {timeLeft}с</span>
                  </div>
                  <div className="mt-2 h-2.5 rounded-full bg-white/10 overflow-hidden p-1 flex">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${progress}%` }} className="h-full rounded-full bg-gradient-to-r from-violet-500 via-indigo-500 to-cyan-400" transition={{ duration: 0.5, ease: 'easeOut' }} />
                  </div>
                  <div className="mt-2 h-1.5 rounded-full bg-white/5 overflow-hidden">
                    <motion.div key={timeLeft} initial={{ width: '100%' }} animate={{ width: `${(timeLeft / 20) * 100}%` }} transition={{ duration: 1, ease: 'linear' }} className={`h-full rounded-full ${timeLeft > 8 ? 'bg-emerald-500' : timeLeft > 4 ? 'bg-amber-500' : 'bg-red-500 animate-pulse'}`} />
                  </div>
                </div>
                <div className="hidden md:flex items-center gap-2">
                  <div className="px-3 py-2 rounded-full bg-white text-black font-black text-sm">{score} XP</div>
                </div>
              </div>

              {/* question card */}
              <motion.div layout key={current} initial={{ opacity: 0, y: 16, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.4, type: 'spring', stiffness: 300, damping: 24 }} className="mt-5 rounded-[32px] bg-white text-black overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
                <div className="p-6 md:p-8">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`px-3 py-1.5 rounded-full text-xs font-black tracking-widest text-white bg-gradient-to-r ${categories.find(c => c.id === questions[current].category)?.bg || 'from-zinc-800 to-zinc-900'}`}>
                      {categories.find(c => c.id === questions[current].category)?.name || 'МИКС'} • {questions[current].difficulty === 'easy' ? 'ЛЕГКО' : questions[current].difficulty === 'medium' ? 'СРЕДНЕ' : 'ХАРД'}
                    </span>
                    <span className="px-3 py-1.5 rounded-full bg-zinc-100 text-zinc-600 text-xs font-bold flex items-center gap-1.5"><Target className="w-3.5 h-3.5" /> {correctCount}/{questions.length} верно</span>
                    {streak >= 2 && <span className="px-3 py-1.5 rounded-full bg-orange-500 text-white text-xs font-black flex items-center gap-1"><Flame className="w-3.5 h-3.5 fill-white" /> СТРИК {streak}</span>}
                    <span className="ml-auto text-xs font-bold text-zinc-400 hidden md:inline">Нажми 1-4</span>
                  </div>

                  <h2 className="display mt-6 text-[22px] md:text-[28px] font-black leading-[1.1] tracking-tight text-zinc-900">
                    {questions[current].question}
                  </h2>

                  <div className="grid gap-3 mt-7">
                    {shuffledOptions?.options.map((opt, idx) => {
                      const isSelected = selected === idx
                      const isCorrect = idx === shuffledOptions.correctIdx
                      const showResult = showFeedback
                      let stateClass = 'bg-white border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50'
                      let letterClass = 'bg-zinc-900 text-white'
                      let icon = null

                      if (showResult) {
                        if (isCorrect) {
                          stateClass = 'bg-emerald-50 border-emerald-500 !hover:bg-emerald-50 shadow-[0_0_0_4px_rgba(16,185,129,0.15)]'
                          letterClass = 'bg-emerald-500 text-white'
                          icon = <Check className="w-5 h-5 text-emerald-600" />
                        } else if (isSelected && !isCorrect) {
                          stateClass = 'bg-red-50 border-red-500 shadow-[0_0_0_4px_rgba(239,68,68,0.12)]'
                          letterClass = 'bg-red-500 text-white'
                          icon = <X className="w-5 h-5 text-red-500" />
                        } else {
                          stateClass = 'bg-zinc-50 border-zinc-200 opacity-60'
                        }
                      } else if (isSelected) {
                        stateClass = 'bg-violet-50 border-violet-500 shadow-[0_0_0_4px_rgba(139,92,246,0.15)]'
                        letterClass = 'bg-violet-600 text-white'
                      }

                      const letters = ['A', 'B', 'C', 'D']
                      return (
                        <motion.button key={idx} onClick={() => handleAnswer(idx)} disabled={showFeedback}
                          whileHover={!showFeedback ? { scale: 1.01 } : {}}
                          whileTap={!showFeedback ? { scale: 0.99 } : {}}
                          className={`w-full text-left flex items-center gap-4 p-4 md:p-5 rounded-2xl border-2 transition-all ${stateClass} ${showFeedback ? 'cursor-default' : 'cursor-pointer'}`}>
                          <div className={`w-10 h-10 md:w-11 md:h-11 rounded-xl grid place-items-center font-black text-sm shrink-0 ${letterClass} shadow-sm`}>
                            {letters[idx]}
                          </div>
                          <span className="font-semibold text-[15px] md:text-[16px] leading-snug flex-1 text-zinc-900">{opt}</span>
                          <div className="w-8 h-8 grid place-items-center shrink-0">
                            {icon ? icon : !showFeedback && <span className="w-6 h-6 rounded-full border-2 border-zinc-200" />}
                          </div>
                        </motion.button>
                      )
                    })}
                  </div>
                </div>

                {/* feedback */}
                <AnimatePresence>
                  {showFeedback && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                      {selected === shuffledOptions?.correctIdx ? (
                        <div className="mx-6 md:mx-8 mb-6 md:mb-8 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 p-5 md:p-6 text-white relative overflow-hidden">
                          <div className="absolute -right-6 -top-6 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
                          <div className="flex items-start gap-4 relative">
                            <div className="w-12 h-12 rounded-full bg-white text-emerald-600 grid place-items-center shrink-0 shadow-lg">
                              <Check className="w-7 h-7 stroke-[3]" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="font-black text-lg leading-none flex items-center gap-2">Правильно! <span className="text-xl">🎉</span> <span className="hidden md:inline-flex px-2.5 py-1 rounded-full bg-white text-emerald-600 text-xs font-black">+{10 + (timeLeft > 15 ? 2 : timeLeft > 8 ? 1 : 0) + (streak > 1 ? streak - 1 : 0)} XP</span></div>
                              <p className="text-white/90 text-sm leading-relaxed mt-2 font-medium">{questions[current].fact}</p>
                              {streak >= 3 && <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/20 backdrop-blur text-xs font-black"><Flame className="w-4 h-4 fill-white" /> СТРИК x{streak} — ты в ударе!</div>}
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="mx-6 md:mx-8 mb-6 md:mb-8 rounded-2xl bg-gradient-to-br from-zinc-900 to-black p-5 md:p-6 text-white relative overflow-hidden border border-white/10">
                          <div className="absolute -right-6 -top-6 w-32 h-32 bg-red-500/20 rounded-full blur-2xl" />
                          <div className="flex items-start gap-4 relative">
                            <div className="w-12 h-12 rounded-full bg-red-500 text-white grid place-items-center shrink-0">
                              <X className="w-7 h-7 stroke-[3]" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="font-black text-lg leading-none flex flex-wrap items-center gap-2">
                                {selected === -1 ? 'Время вышло ⏰' : 'Неа, мимо 😅'}
                                <span className="px-2.5 py-1 rounded-full bg-white text-black text-xs font-black">
                                  {selected === -1 ? '0 XP' : 'Правильно: ' + shuffledOptions?.options[shuffledOptions.correctIdx]}
                                </span>
                              </div>
                              <p className="text-white/70 text-sm leading-relaxed mt-2">
                                {selected === -1 ? `Правильный ответ: ` : ''}<span className="text-white font-bold">{shuffledOptions?.options[shuffledOptions.correctIdx]}</span> — {questions[current].fact}
                              </p>
                            </div>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="px-6 md:px-8 pb-6 md:pb-8">
                  {!showFeedback ? (
                    <div className="flex items-center justify-between text-xs font-bold tracking-widest text-zinc-400">
                      <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> ВЫБЕРИ ОТВЕТ</span>
                      <span className="hidden md:inline">или нажми 1-4</span>
                    </div>
                  ) : (
                    <motion.button onClick={nextQuestion} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="w-full py-4 rounded-full bg-black text-white font-black text-[15px] flex items-center justify-center gap-2 hover:bg-zinc-900 active:scale-[0.99] transition-all shadow-lg">
                      {current + 1 === questions.length ? 'ПОСМОТРЕТЬ РЕЗУЛЬТАТ' : 'ДАЛЕЕ'} <ArrowRight className="w-5 h-5" />
                    </motion.button>
                  )}
                </div>
              </motion.div>

              <div className="mt-4 flex justify-center gap-1.5">
                {questions.map((_, i) => (
                  <div key={i} className={`h-1.5 rounded-full transition-all duration-500 ${i === current ? 'w-8 bg-white' : i < current ? (answered[i] ? 'w-6 bg-emerald-500' : 'w-6 bg-red-500') : 'w-6 bg-white/20'}`} />
                ))}
              </div>
            </motion.div>
          )}

          {screen === 'result' && (
            <motion.div key="result" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="max-w-[760px] mx-auto">
              <div className="rounded-[32px] overflow-hidden bg-white text-black shadow-[0_20px_80px_rgba(0,0,0,0.4)]">
                <div className={`p-7 md:p-10 bg-gradient-to-br ${rank.color} text-white relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/15 to-transparent" />
                  <div className="absolute -right-10 -top-10 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
                  <div className="absolute -left-10 -bottom-10 w-64 h-64 bg-black/10 rounded-full blur-3xl" />
                  <div className="relative">
                    <div className="flex flex-wrap items-start justify-between gap-6">
                      <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur border border-white/20 text-xs font-black tracking-widest">
                          <Trophy className="w-4 h-4" /> РЕЗУЛЬТАТ КВИЗА
                        </div>
                        <h2 className="display mt-4 text-[40px] md:text-[56px] font-black leading-none tracking-tighter flex items-center gap-3">
                          {rank.title} <span className="text-[36px] md:text-[48px]">{rank.emoji}</span>
                        </h2>
                        <p className="mt-3 text-white/90 text-[15px] md:text-[17px] font-medium max-w-[420px] leading-relaxed">{rank.desc}</p>
                      </div>
                      <div className="relative w-[140px] h-[140px] md:w-[160px] md:h-[160px] shrink-0">
                        <svg className="w-full h-full -rotate-90">
                          <circle cx="80" cy="80" r="70" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="12" />
                          <motion.circle cx="80" cy="80" r="70" fill="none" stroke="white" strokeWidth="12" strokeLinecap="round"
                            initial={{ strokeDasharray: '0 440' }} animate={{ strokeDasharray: `${(accuracy / 100) * 439.8} 440` }} transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
                            style={{ filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.2))' }} />
                        </svg>
                        <div className="absolute inset-0 grid place-items-center">
                          <div className="text-center">
                            <div className="text-[36px] font-black leading-none">{accuracy}%</div>
                            <div className="text-xs font-black tracking-widest opacity-80">{correctCount}/{questions.length}</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3 mt-8">
                      <div className="rounded-2xl bg-white text-black p-4">
                        <div className="text-[11px] font-black tracking-widest text-black/50">ОЧКИ</div>
                        <div className="text-2xl font-black mt-1 flex items-center gap-1"><Zap className="w-5 h-5 fill-black" />{score}</div>
                        <div className="text-xs font-bold text-emerald-600">+{Math.round(score * 0.1)} XP бонус</div>
                      </div>
                      <div className="rounded-2xl bg-black text-white p-4">
                        <div className="text-[11px] font-black tracking-widest text-white/60">СТРИК</div>
                        <div className="text-2xl font-black mt-1 flex items-center gap-1"><Flame className="w-5 h-5 fill-orange-500 text-orange-500" />{bestStreak}</div>
                        <div className="text-xs font-bold text-white/60">лучший за игру</div>
                      </div>
                      <div className="rounded-2xl bg-white/15 backdrop-blur border border-white/20 p-4 text-white">
                        <div className="text-[11px] font-black tracking-widest text-white/70">ВРЕМЯ</div>
                        <div className="text-2xl font-black mt-1">{Math.floor(totalTime / 60)}:{String(totalTime % 60).padStart(2, '0')}</div>
                        <div className="text-xs font-bold text-white/70">{(totalTime / questions.length).toFixed(1)}с / вопрос</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 md:p-8">
                  <div className="flex items-center justify-between">
                    <h3 className="font-black text-base">Разбор ответов</h3>
                    <span className={`px-3 py-1.5 rounded-full text-xs font-black text-white bg-gradient-to-r ${accuracy >= 60 ? 'from-emerald-500 to-teal-600' : 'from-amber-500 to-orange-600'}`}>{accuracy >= 60 ? 'КРАСАВА' : 'ЕСТЬ КУДА РАСТИ'}</span>
                  </div>

                  <div className="mt-4 grid gap-2 max-h-[260px] overflow-auto pr-1">
                    {questions.map((q, i) => {
                      const ok = answered[i]
                      return (
                        <div key={q.id} className={`flex items-center gap-3 p-3 rounded-2xl border-2 ${ok ? 'bg-emerald-50 border-emerald-200' : 'bg-red-50 border-red-200'}`}>
                          <div className={`w-8 h-8 rounded-full grid place-items-center shrink-0 text-white ${ok ? 'bg-emerald-500' : 'bg-red-500'}`}>
                            {ok ? <Check className="w-5 h-5 stroke-[3]" /> : <X className="w-5 h-5 stroke-[3]" />}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-semibold leading-snug line-clamp-1 text-zinc-800">{i + 1}. {q.question}</div>
                            <div className="text-xs font-medium text-zinc-500 truncate">{q.options[q.correct]}</div>
                          </div>
                          <div className={`px-2.5 py-1 rounded-full text-xs font-black shrink-0 ${ok ? 'bg-emerald-500 text-white' : 'bg-red-500 text-white'}`}>{ok ? '+10' : '0'}</div>
                        </div>
                      )
                    })}
                  </div>

                  <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-3">
                    <button onClick={startGame} className="py-4 rounded-full bg-black text-white font-black flex items-center justify-center gap-2 hover:bg-zinc-900 transition active:scale-[0.98]">
                      <RotateCcw className="w-5 h-5" /> ЕЩЁ РАЗ
                    </button>
                    <button onClick={() => setScreen('welcome')} className="py-4 rounded-full bg-zinc-100 text-black font-black flex items-center justify-center gap-2 hover:bg-zinc-200 transition border border-zinc-200">
                      <Home className="w-5 h-5" /> МЕНЮ
                    </button>
                    <button onClick={() => {
                      const text = `Я набрал ${score} очков в QUIZIT! Точность ${accuracy}% — ранг ${rank.title} ${rank.emoji}. Попробуешь побить?`
                      navigator.clipboard.writeText(text)
                    }} className="py-4 rounded-full bg-white text-black font-black border-2 border-zinc-900 flex items-center justify-center gap-2 hover:bg-zinc-50 transition">
                      <Share2 className="w-5 h-5" /> ПОДЕЛИТЬСЯ
                    </button>
                  </div>

                  <div className="mt-6 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 p-4 flex items-center gap-4 text-white">
                    <div className="w-12 h-12 rounded-xl bg-white text-violet-600 grid place-items-center shrink-0"><Crown className="w-6 h-6 fill-violet-600" /></div>
                    <div className="flex-1">
                      <div className="font-black text-sm">Хочешь в топ?</div>
                      <div className="text-xs font-medium text-white/80">Пройди 10 игр на 80%+ и получи бейдж «Эрудит»</div>
                    </div>
                    <div className="hidden md:block text-right">
                      <div className="text-xs font-bold text-white/60">Прогресс</div>
                      <div className="font-black">2 / 10</div>
                    </div>
                  </div>

                  <p className="text-center text-[11px] font-medium text-zinc-400 mt-4">Нажми «Ещё раз» — новые вопросы из той же категории • Поделись результатом с друзьями</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="mt-8 border-t border-white/5 py-6">
        <div className="max-w-[1120px] mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs font-medium text-white/30">
          <span>© 2026 QUIZIT — квиз для тех, кто в теме. Сделано с 🔥 для 14-15 лет.</span>
          <span className="flex items-center gap-4"><span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-500" /> Все системы работают</span> <span>v2.4 • 24 вопроса</span></span>
        </div>
      </footer>
    </div>
  )
}
