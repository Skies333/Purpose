/* ===== Tradução da interface para inglês (só corre com o idioma em inglês) =====
   Traduz o texto que aparece no ecrã: frases fixas por correspondência exata e frases com números/nomes por regras. */
const EN_T = {
  'Género': 'Gender', 'Masculino': 'Male', 'Feminino': 'Female', 'Não dizer': 'Rather not say', 'Bem-vinda ao ginásio': 'Welcome to the gym',
  'Pesa-te 1× por semana, de manhã. Cada peso novo fica no gráfico. O género e o objetivo ajustam a calculadora de calorias.': 'Weigh yourself once a week, in the morning. Each new weight goes on the chart. Gender and goal adjust the calorie calculator.',
  'Trocar': 'Swap', 'Trocar exercício': 'Swap exercise', 'Usar sempre neste treino': 'Always use in this workout',
  'Da próxima vez já aparece trocado. Podes repor nos detalhes do treino.': 'Next time it will already be swapped. You can restore it in the workout details.',
  'Não há outro exercício parecido para esta zona.': 'There is no other similar exercise for this area.',
  // mapa do corpo
  'Mapa do corpo': 'Body map', 'Semana': 'Week', '30 dias': '30 days', 'Frente': 'Front', 'Toca numa zona para ver as séries': 'Tap an area to see your sets',
  'Parte de cima': 'Upper body', 'Ver os 13 músculos': 'See all 13 muscles', 'Mostrar menos': 'Show less', 'Antebraços': 'Forearms', 'Abdominais': 'Abs', 'Oblíquos': 'Obliques', 'Lombar': 'Lower back',
  'Quadríceps': 'Quads', 'Posteriores da coxa': 'Hamstrings', 'Gémeos': 'Calves', 'Bíceps': 'Biceps',
  // construtor de treinos
  'Os meus treinos': 'My workouts', 'Treinos da app': 'App workouts', 'Criar treino': 'Create workout', 'Editar treino': 'Edit workout', 'Personalizado': 'Custom',
  'Escolhe os exercícios, as reps e o formato': 'Pick the exercises, reps and format', 'Nome do treino': 'Workout name', 'Ex.: Braços de sábado': 'E.g. Saturday arms',
  'Formato': 'Format', 'Circuito': 'Circuit', 'Séries': 'Sets', 'Voltas': 'Rounds', 'volta': 'round', 'voltas': 'rounds', 'séries': 'sets', 'Reps': 'Reps', 'Tempo': 'Time',
  'Descanso entre exercícios': 'Rest between exercises', 'Descanso entre voltas': 'Rest between rounds', 'Descanso entre séries': 'Rest between sets',
  'Fazes todos os exercícios seguidos e repetes o circuito as voltas que escolheres.': 'You do every exercise back to back and repeat the circuit for the rounds you choose.',
  'Fazes todas as séries de um exercício antes de passar ao seguinte, como no ginásio.': 'You do all sets of one exercise before moving to the next, gym style.',
  'Ainda sem exercícios. Adiciona os que quiseres.': 'No exercises yet. Add whichever you like.', 'Adicionar exercícios': 'Add exercises', 'Guardar treino': 'Save workout',
  'Procurar exercício': 'Search exercise', 'Feito': 'Done', 'Editar': 'Edit', 'Apagar': 'Delete', 'Subir': 'Move up', 'Descer': 'Move down', 'Tirar': 'Remove', 'Menos': 'Less', 'Mais': 'More',
  'Escolher exercícios': 'Choose exercises', 'reps': 'reps', 's': 's',
  // navegação e páginas
  'Início': 'Home', 'Treinos': 'Workouts', 'Plano': 'Plan', 'Progresso': 'Progress', 'Conta': 'Account', 'Dicas': 'Tips', 'Explorar': 'Explore', 'Exercícios': 'Exercises',
  'Navegação': 'Navigation', 'Voltar': 'Back', 'Fechar': 'Close', 'Definições': 'Settings', 'Em casa': 'At home', 'Ginásio': 'Gym', 'Hoje': 'Today',
  'Zero equipamento, só o teu corpo': 'Zero equipment, just your body', 'Barras, halteres e máquinas': 'Bars, dumbbells and machines', 'Onde vais treinar': 'Where are you training',
  'Treinos populares': 'Popular workouts', 'Escolhe a zona': 'Pick an area', 'Ver tudo': 'See all', 'Todos': 'All', 'Ver o treino de hoje': "See today's workout",
  'Corpo inteiro': 'Full body', 'Parte de cima': 'Upper body', 'Pernas': 'Legs', 'Core': 'Core', 'HIIT': 'HIIT', 'Mobilidade': 'Mobility',
  'Peito & Tríceps': 'Chest & Triceps', 'Costas & Bíceps': 'Back & Biceps', 'Ombros & Braços': 'Shoulders & Arms',
  'Peito': 'Chest', 'Tríceps': 'Triceps', 'Ombros': 'Shoulders', 'Costas': 'Back', 'Glúteos': 'Glutes', 'Cardio': 'Cardio', 'Bíceps': 'Biceps', 'Braços': 'Arms',
  'Empurrar': 'Push', 'Puxar': 'Pull', 'Descanso': 'Rest', 'Descanso ativo': 'Active rest', 'Dia de descanso': 'Rest day', 'Sem treino marcado': 'No workout scheduled',
  'Constância vence motivação.': 'Consistency beats motivation.', 'Treinar': 'Train',
  // treino (detalhes)
  'Sobre': 'About', 'Nível': 'Level', 'Intermédio': 'Intermediate', 'Avançado': 'Advanced', 'Brutal': 'Brutal', 'Equipamento': 'Equipment', 'Nenhum': 'None',
  'Entre séries': 'Between sets', 'Entre exercícios': 'Between exercises', 'Entre voltas': 'Between rounds', 'Entre blocos': 'Between blocks',
  'Começar treino': 'Start workout', 'Começar': 'Start', 'Aquecimento': 'Warm-up', 'Alongamento final': 'Cool-down stretch', 'Aquecimento + Alongamento': 'Warm-up + Cool-down',
  'Faz parte do treino de hoje: começa logo a seguir, sem sair do treino.': "Part of today's workout: it starts right after, without leaving the workout.",
  'Como fazer': 'How to', 'Mais fácil': 'Easier', 'Mais difícil': 'Harder', 'Versão mais difícil': 'Harder version', 'Feito': 'Done', 'Última carga': 'Last weight',
  'Cadeira': 'Chair', 'Toalha': 'Towel', 'Mochila com livros': 'Backpack with books', 'Máquina': 'Machine', 'Mais carga': 'More weight',
  // jogador
  'A seguir': 'Up next', 'Anterior': 'Previous', 'Pausa': 'Pause', 'Passar exercício': 'Skip exercise', 'Saltar': 'Skip', 'Saltar aquecimento': 'Skip warm-up', 'Terminar já': 'Finish now',
  'Prepara-te': 'Get ready', 'Aquecido! Agora a sério': 'Warmed up! Now for real', 'Treino feito! Vamos alongar': "Workout done! Let's stretch", 'Próximo bloco': 'Next block',
  'repetições': 'reps', 'repetições por perna': 'reps per leg', 'repetições por lado': 'reps per side', 'reps até à falha': 'reps to failure', 'segundos': 'seconds', 'segundos · troca a meio': 'seconds · switch halfway',
  'Quando acabares, carrega em': "When you're done, tap", 'Descanso entre séries': 'Rest between sets', 'Carga em kg': 'Weight in kg', 'Escreve a carga que vais usar': "Enter the weight you'll use",
  'Desistir já?': 'Quit already?', 'Se saíres agora, este treino não conta para o histórico nem para as medalhas.': "If you leave now, this workout won't count towards your history or medals.",
  'Continuar a treinar': 'Keep training', 'Sair do treino': 'Leave workout', 'Treino concluído': 'Workout complete', 'Parabéns!': 'Well done!', 'Terminaste': 'You finished',
  'A constância é o que te vai definir.': 'Consistency is what will define you.', 'minutos': 'minutes', 'séries': 'sets', 'kcal': 'kcal', 'Nova medalha': 'New medal', 'Novas medalhas': 'New medals',
  'Recorde novo': 'New record', 'Treino não concluído': 'Workout not completed', 'a treinar': 'of training',
  // plano
  'A tua semana': 'Your week', 'Editar plano': 'Edit plan', 'Esta semana': 'This week', 'Recomeça todas as segundas-feiras.': 'Resets every Monday.',
  'Quantas vezes por semana?': 'How many times a week?', 'Treinos por semana': 'Workouts per week', 'Plano semanal': 'Weekly plan', 'Como progredir': 'How to progress',
  'Plano em casa para ganhar massa e definir, ajustado a quantas vezes treinas.': 'Home plan to build muscle and get lean, adjusted to how often you train.',
  'Plano de ginásio para ganhar massa e definir, ajustado a quantas vezes treinas.': 'Gym plan to build muscle and get lean, adjusted to how often you train.',
  'Estás a usar um plano personalizado. Escolhe um número para voltar a um plano sugerido.': "You're using a custom plan. Pick a number to go back to a suggested plan.",
  'Plano personalizado por ti.': 'Your custom plan.', 'Repor o plano original': 'Restore the original plan', 'Repor o plano original?': 'Restore the original plan?',
  'Escolhe o treino deste dia.': 'Choose the workout for this day.', 'Usar este plano': 'Use this plan', 'Trocar ›': 'Change ›', 'Ver mobilidade': 'See mobility',
  'O teu plano personalizado deste modo é substituído pelo plano sugerido.': 'Your custom plan for this mode will be replaced by the suggested plan.',
  'O teu plano personalizado deste modo é apagado e volta o plano sugerido pela app.': 'Your custom plan for this mode will be deleted and the suggested plan comes back.',
  'Séries perto da falha.': 'Sets close to failure.', 'Sobe de variante, não só de reps.': 'Move up a variation, not just reps.', 'Abranda a descida.': 'Slow down the lowering.',
  'Intensidade certa.': 'The right intensity.', 'Dupla progressão.': 'Double progression.', 'Níveis.': 'Levels.',
  'Sem pesos, cada série tem de acabar a 1–3 reps de não conseguires mais. Se fazes 20 com facilidade, o exercício já é fácil demais.': "Without weights, every set has to end 1–3 reps short of failure. If you can do 20 easily, the exercise is already too easy.",
  'Quando passares as reps indicadas em todas as séries, usa a versão "mais difícil" do exercício (ver em cada um). Ex.: flexões → declinadas → arqueiro.': 'When you beat the target reps in every set, use the "harder" version of the exercise (see each one). E.g. push-ups → decline → archer.',
  '3–4 s a descer e 1 s de pausa em baixo tornam qualquer exercício muito mais duro, sem material.': '3–4 s on the way down and a 1 s pause at the bottom make any exercise much harder, without equipment.',
  'Metade das séries, mesmos exercícios. Depois sobe um nível: Intermédio → Avançado → Brutal.': 'Half the sets, same exercises. Then move up a level: Intermediate → Advanced → Brutal.',
  'Semana leve a cada 6–8.': 'A light week every 6–8.',
  'Acaba cada série com 1–2 reps de reserva. Nos compostos pesados (supino, agachamento, peso morto) fica sempre com boa técnica; no isolamento podes ir até à falha.': 'Finish each set with 1–2 reps in reserve. On heavy compounds (bench, squat, deadlift) always keep good form; on isolation work you can go to failure.',
  'Quando fizeres as reps todas em todas as séries, sobe 2,5 kg na barra ou 1–2 kg nos halteres e volta a construir as reps. A app guarda a carga de cada exercício.': 'When you hit all the reps in every set, add 2.5 kg to the bar or 1–2 kg to the dumbbells and build the reps back up. The app remembers the weight for each exercise.',
  'Mesmos exercícios com metade das séries e um pouco menos de carga. As articulações recuperam e voltas mais forte.': 'Same exercises with half the sets and a little less weight. Your joints recover and you come back stronger.',
  'Intermédio tira uma série a cada exercício, Brutal junta uma e encurta os descansos.': 'Intermediate removes one set from each exercise, Brutal adds one and shortens the rests.',
  'Para crescer: 1,6–2 g de proteína por kg de peso por dia, um ligeiro excedente calórico e 7–9 h de sono. Para definir, ligeiro défice e a mesma proteína.': 'To grow: 1.6–2 g of protein per kg of body weight a day, a slight calorie surplus and 7–9 h of sleep. To get lean, a slight deficit and the same protein.',
  // progresso
  'Sequência atual': 'Current streak', 'Melhor sequência': 'Best streak', 'Por semana': 'Per week', 'Minutos': 'Minutes', 'kcal (est.)': 'kcal (est.)', 'Medalhas': 'Medals',
  'Ver todas as medalhas': 'See all medals', 'Mostrar menos': 'Show less', 'Conquistada': 'Earned', 'Últimas 10 semanas': 'Last 10 weeks', 'dias': 'days', 'treinos': 'workouts',
  'Treina hoje para começar a tua sequência. Os dias de descanso do plano não a quebram.': "Train today to start your streak. Your plan's rest days don't break it.",
  'Estás no teu recorde! Cada treino a partir de agora bate-o. Os dias de descanso do plano não a quebram.': "You're at your record! Every workout from now on beats it. Your plan's rest days don't break it.",
  'Começaste uma sequência. Mantém-na! Os dias de descanso do plano não a quebram.': "You've started a streak. Keep it going! Your plan's rest days don't break it.",
  'A tua conta': 'Your account', 'Nome, peso, histórico e sincronização': 'Name, weight, history and sync',
  'Desbloqueaste todas. Lenda!': 'You unlocked them all. Legend!',
  // medalhas
  'Primeiro passo': 'First step', 'Termina o teu primeiro treino': 'Finish your first workout', 'Ritmo certo': 'Right rhythm', 'Completa 10 treinos': 'Complete 10 workouts',
  'Completa 50 treinos': 'Complete 50 workouts', 'Centurião': 'Centurion', 'Completa 100 treinos': 'Complete 100 workouts', 'Aquecer motores': 'Warming up',
  '3 dias seguidos a treinar': '3 days in a row', 'Semana de ferro': 'Iron week', '7 dias seguidos a treinar': '7 days in a row', 'Imparável': 'Unstoppable',
  '30 dias seguidos a treinar': '30 days in a row', 'Semana perfeita': 'Perfect week', 'Cumpre o teu objetivo semanal': 'Hit your weekly goal', 'Mês perfeito': 'Perfect month',
  'Cumpre o objetivo semanal 4 vezes': 'Hit your weekly goal 4 times', 'Mil flexões': 'A thousand push-ups', '1000 flexões no total (todas as variantes)': '1000 push-ups in total (all variations)',
  'Pernas de aço': 'Legs of steel', '1000 reps de agachamentos e afundos': '1000 reps of squats and lunges', 'Nunca falho pernas': 'Never skip leg day', '10 treinos de pernas': '10 leg workouts',
  'Core de pedra': 'Core of stone', '10 minutos de prancha no total': '10 minutes of plank in total', 'Modo Brutal': 'Brutal mode', 'Termina um treino no nível Brutal': 'Finish a workout on Brutal',
  'Explorador': 'Explorer', '10 horas': '10 hours', 'Acumula 10 horas de treino': 'Train for 10 hours in total', 'Madrugador': 'Early bird', 'Treina antes das 8h': 'Train before 8 am',
  'Bem-vindo ao ginásio': 'Welcome to the gym', 'Termina o primeiro treino no ginásio': 'Finish your first gym workout', 'Rato de ginásio': 'Gym rat', '25 treinos no ginásio': '25 gym workouts',
  'Recorde pessoal': 'Personal record', 'Bate o teu recorde de carga num exercício': 'Beat your weight record on an exercise', 'Mais forte a cada semana': 'Stronger every week',
  'Bate 10 recordes de carga': 'Beat 10 weight records', 'Coruja': 'Night owl', 'Treina depois das 22h': 'Train after 10 pm',
  // conta
  'O teu perfil': 'Your profile', 'O teu perfil, a sincronização e o histórico de treinos.': 'Your profile, sync and workout history.', 'Primeiro nome': 'First name', 'Ex.: Dinis': 'E.g. Alex',
  'Peso atual (kg)': 'Current weight (kg)', 'Peso em kg': 'Weight in kg', 'Altura (cm)': 'Height (cm)', 'Objetivo': 'Goal', 'Ganhar massa': 'Build muscle', 'Definir': 'Get lean', 'Manter': 'Maintain',
  'Guardar perfil': 'Save profile', 'Histórico': 'History', 'Ver todo o histórico': 'See full history', 'Apagar histórico': 'Delete history', 'Apagar o histórico?': 'Delete your history?',
  'Apagar tudo': 'Delete everything', 'Apagar este treino': 'Delete this workout', 'Apagar este treino?': 'Delete this workout?', 'Apagar': 'Delete', 'Cancelar': 'Cancel',
  'Ainda não há treinos. O primeiro fica guardado aqui assim que o terminares.': "No workouts yet. Your first one will be saved here as soon as you finish it.",
  'Pesa-te 1× por semana, de manhã. Cada peso novo fica no gráfico. O objetivo ajusta a calculadora de calorias.': 'Weigh yourself once a week, in the morning. Each new weight goes on the chart. Your goal adjusts the calorie calculator.',
  'Escreve o teu peso entre 35 e 200 kg.': 'Enter your weight between 35 and 200 kg.', 'Terminar sessão': 'Sign out', 'Terminar sessão?': 'Sign out?',
  'Guarda o teu progresso': 'Save your progress', 'Entra para não perderes nada e teres tudo em qualquer aparelho.': "Sign in so you don't lose anything and have it on any device.",
  'Prefiro usar o email': "I'd rather use email", 'Email': 'Email', 'Enviar código': 'Send code', 'Código': 'Code', 'Usar outro email': 'Use another email',
  'Escreve um email válido.': 'Enter a valid email.', 'O código tem 6 dígitos.': 'The code has 6 digits.', 'Código errado ou expirado. Confirma o email ou pede um novo.': 'Wrong or expired code. Check the email or ask for a new one.',
  'Enviámos um código de 6 dígitos para': 'We sent a 6-digit code to', 'Pediste um código há pouco. Espera um minuto e tenta outra vez.': 'You asked for a code a moment ago. Wait a minute and try again.',
  'Não foi possível enviar o código. Tenta outra vez.': "Couldn't send the code. Try again.", 'Não foi possível entrar com o Google. Tenta outra vez.': "Couldn't sign in with Google. Try again.",
  'Não foi possível abrir o Google. Tenta outra vez.': "Couldn't open Google. Try again.", 'Conta ligada': 'Account connected', 'Guardado na nuvem': 'Saved to the cloud',
  'A sincronizar…': 'Syncing…', 'Erro ao sincronizar': 'Sync error', 'Sem internet': 'Offline', 'Guardado': 'Saved', 'A abrir…': 'Opening…', 'A ligar…': 'Connecting…', 'A enviar…': 'Sending…', 'A ativar…': 'Turning on…',
  'Não foi possível sincronizar': "Couldn't sync", 'Sem internet: guarda quando voltar a ligação': 'Offline: saves when the connection is back',
  'Ainda não ligada: o progresso só está neste aparelho': 'Not connected yet: your progress is only on this device', 'Progresso guardado neste aparelho': 'Progress saved on this device',
  'O teu progresso já está guardado na nuvem, mas só neste aparelho.': 'Your progress is already saved in the cloud, but only on this device.', 'A conta só funciona no site': 'Accounts only work on the website',
  // definições
  'Lembretes': 'Reminders', 'Lembrete de treino': 'Workout reminder', 'Hora do lembrete': 'Reminder time', 'Enviar notificação de teste': 'Send test notification',
  'Nos dias com treino no teu plano, se ainda não treinaste.': "On days with a workout in your plan, if you haven't trained yet.", 'Ativo neste aparelho.': 'Active on this device.',
  'Lembretes desligados.': 'Reminders off.', 'Enviada. Deve aparecer daqui a uns segundos.': 'Sent. It should appear in a few seconds.', 'Não foi possível enviar o teste.': "Couldn't send the test.",
  'Não foi possível ativar. Tenta outra vez com internet.': "Couldn't turn it on. Try again with internet.", 'Não deste permissão para notificações. Ativa-as nas definições do aparelho.': "You didn't allow notifications. Turn them on in your device settings.",
  'Este navegador não suporta notificações. Experimenta o Chrome, o Edge ou a app no ecrã principal do iPhone.': "This browser doesn't support notifications. Try Chrome, Edge or the app on your iPhone home screen.",
  'Os lembretes funcionam na app em': 'Reminders work in the app at', 'Desligado': 'Off', 'Som e voz': 'Sound and voice', 'Sons': 'Sounds', 'Som': 'Sound', 'Voz': 'Voice', 'Voz do treinador': 'Coach voice',
  'Anuncia exercícios, descansos e recordes': 'Announces exercises, rests and records', 'Contagem 3-2-1 e som de fim de exercício': '3-2-1 countdown and end-of-exercise sound',
  'Voz ligada': 'Voice on', 'Só sons': 'Sounds only', 'Tudo desligado': 'All off', 'Escolher a voz': 'Choose the voice', 'Vozes do teu aparelho': "Your device's voices", 'Recomendada': 'Recommended', 'Natural': 'Natural',
  'As vozes vêm do teu dispositivo. As mais naturais: “Online (Natural)” no Microsoft Edge, ou no iPhone em Definições › Acessibilidade › Conteúdo falado › Vozes › Português (Portugal), descarregando uma voz “Melhorada”.': 'Voices come from your device. The most natural ones: “Online (Natural)” in Microsoft Edge, or on iPhone in Settings › Accessibility › Spoken Content › Voices › English, downloading an “Enhanced” voice.',
  'O teu navegador não tem vozes em português. No Microsoft Edge ou no iPhone ficam muito melhores.': "Your browser has no English voices. They're much better in Microsoft Edge or on iPhone.",
  'Treino': 'Workout', 'Aquecimento automático': 'Automatic warm-up', 'Alongamento automático': 'Automatic cool-down', 'Idioma': 'Language',
  '2–3 min antes de cada treino, conforme a zona': '2–3 min before each workout, based on the area', '2 min no fim de cada treino': '2 min at the end of each workout',
  // dicas
  'Dicas & nutrição': 'Tips & nutrition', 'Calcula a tua proteína diária': 'Work out your daily protein', 'Calculadora · ganhar massa': 'Calculator · build muscle', 'Proteína / dia': 'Protein / day',
  'Calorias / dia': 'Calories / day', 'Água / dia': 'Water / day', 'Sobrecarga progressiva': 'Progressive overload', 'Chega perto da falha': 'Get close to failure', 'Técnica primeiro': 'Technique first',
  'Proteína em todas as refeições': 'Protein at every meal', 'Come um pouco acima do que gastas': 'Eat a little more than you burn', 'Bebe água': 'Drink water', 'Troca de exercício': 'Swap exercises',
  'Sem comida suficiente não há músculo. Vê quanto precisas.': "Without enough food there's no muscle. See how much you need.",
  'O treino estimula o músculo. A comida e o sono constroem-no.': 'Training stimulates muscle. Food and sleep build it.',
  'É a dormir que o músculo recupera e a hormona de crescimento sobe. Dormir mal estraga um plano perfeito.': 'Muscle recovers and growth hormone rises while you sleep. Poor sleep ruins a perfect plan.',
  'Uma rep bem feita vale mais que três mal feitas. Abre um exercício para veres a animação e as dicas de execução.': 'One good rep is worth more than three bad ones. Open an exercise to see the animation and form tips.',
  'No ginásio: dupla progressão': 'At the gym: double progression',
  // genéricos
  'Agora: proteína nas próximas horas e 7–9 h de sono.': 'Now: protein in the next few hours and 7–9 h of sleep.', 'Na próxima vez': 'Next time',
  '. Aqui o progresso fica só neste navegador.': '. Here your progress stays in this browser only.',
  'Cerca de 35 ml por kg de peso por dia, mais nos dias de treino ou de calor.': 'About 35 ml per kg of body weight a day, more on training or hot days.',
  'Escolhe uma carga com que faças as reps com 1–2 de reserva. Quando completares todas as séries no topo das reps, sobe 2,5 kg. A app lembra-se da carga de cada exercício.': 'Pick a weight you can do the reps with, 1–2 in reserve. When you complete every set at the top of the reps, add 2.5 kg. The app remembers the weight for each exercise.',
  'Estimativas para uma pessoa ativa. Muda o objetivo na tua conta (Progresso › A tua conta). Ajusta conforme a balança, a cada 3 semanas.': 'Estimates for an active person. Change your goal in your account (Progress › Your account). Adjust based on the scale every 3 weeks.',
  'Menos carga': 'Less weight', 'Dorme 7–9 horas': 'Sleep 7–9 hours', 'Aquece 5 minutos': 'Warm up for 5 minutes',
  'Ovos, frango, peru, atum, sardinha, iogurte grego, queijo fresco, leite, feijão, grão e lentilhas. Divide por 3–5 refeições.': 'Eggs, chicken, turkey, tuna, sardines, Greek yogurt, cottage cheese, milk, beans, chickpeas and lentils. Spread it over 3–5 meals.',
  'Para hipertrofia, as últimas 2–3 repetições de cada série devem custar a sério. Se acabas fresco, sobe o nível do treino.': "For hypertrophy, the last 2–3 reps of each set should be genuinely hard. If you finish fresh, raise the workout level.",
  'Polichinelos, rotações de ombros e agachamentos leves antes de cada treino. Menos lesões, mais força.': 'Jumping jacks, shoulder rolls and light squats before every workout. Fewer injuries, more strength.',
  'Todas as semanas tenta fazer um pouco mais: +1–2 reps, descida mais lenta, menos descanso ou uma variante mais difícil. Sem pesos, é isto que faz crescer.': "Every week try to do a little more: +1–2 reps, a slower descent, less rest or a harder variation. Without weights, this is what makes you grow.",
  'Um excedente pequeno (~250–300 kcal) ganha músculo com pouca gordura. Arroz, massa, batata, aveia, fruta e azeite ajudam a chegar lá.': 'A small surplus (~250–300 kcal) builds muscle with little fat. Rice, pasta, potatoes, oats, fruit and olive oil help you get there.',
  'purpose · treino em casa e no ginásio': 'purpose · home and gym workouts',
  'ganhar massa': 'build muscle', 'manter o peso': 'maintain weight', 'dia': 'day', 'Seguinte': 'Next', 'Sim': 'Yes', 'Não': 'No',
};
const EN_RX = [
  [/^(\d+) min$/, '$1 min'], [/^(\d+) exercícios$/, '$1 exercises'], [/^1 exercício$/, '1 exercise'], [/^(\d+) voltas$/, '$1 rounds'], [/^(\d+) séries$/, '$1 sets'], [/^(\d+) treinos?$/, (m, n) => n + (n === '1' ? ' workout' : ' workouts')],
  [/^(\d+) min · (\d+) voltas$/, '$1 min · $2 rounds'], [/^(\d+) min · (\d+) séries$/, '$1 min · $2 sets'], [/^(\d+) min · (\d+) exercícios$/, '$1 min · $2 exercises'], [/^(\d+) min · 1 exercício$/, '$1 min · 1 exercise'],
  [/^(\d+) exercícios · (\d+) min$/, '$1 exercises · $2 min'], [/^(\d+) exercícios · ([\d.,]+) min · (.+)$/, '$1 exercises · $2 min · $3'], [/^(\d+) exercícios · (\d+) séries$/, '$1 exercises · $2 sets'],
  [/^(\d+) exercícios × (\d+) voltas$/, '$1 exercises × $2 rounds'], [/^(\d+) blocos · 8 × 20 s \/ 10 s$/, '$1 blocks · 8 × 20 s / 10 s'],
  [/^(\d+) reps$/, '$1 reps'], [/^(\d+) reps \/ (perna|lado)$/, (m, n, w) => `${n} reps / ${w === 'perna' ? 'leg' : 'side'}`], [/^(\d+) s \/ lado$/, '$1 s / side'],
  [/^(\d+) × (\d+) \/ (perna|lado)$/, (m, a, b, w) => `${a} × ${b} / ${w === 'perna' ? 'leg' : 'side'}`], [/^(\d+) × máx\.$/, '$1 × max'], [/^Máx\. reps$/, 'Max reps'],
  [/^Volta (\d+)\/(\d+)(.*)$/, (m, a, b, r) => `Round ${a}/${b}${trS(r)}`], [/^Exercício (\d+)\/(\d+) · Série (\d+)\/(\d+)(.*)$/, (m, a, b, c, d, r) => `Exercise ${a}/${b} · Set ${c}/${d}${trS(r)}`],
  [/^(.+) · Volta (\d+)\/(\d+)(.*)$/, (m, n, a, b, r) => `${n} · Round ${a}/${b}${trS(r)}`], [/^Bloco (\d+)\/(\d+) · Ronda (\d+)\/8(.*)$/, (m, a, b, c, r) => `Block ${a}/${b} · Round ${c}/8${trS(r)}`],
  [/^(Aquecimento|Alongamento final) · (.+)$/, (m, a, b) => `${trS(a)} · ${trS(b)}`], [/^ · (.+)$/, (m, a) => ' · ' + trS(a)],
  [/^· (.+)$/, (m, a) => '· ' + trS(a)], [/^(.+) · (Intermédio|Avançado|Brutal)$/, (m, a, b) => `${trS(a)} · ${EN_T[b]}`],
  [/^(\d{4}-\d{2}-\d{2}) · treinou$/, '$1 · trained'],
  [/^Série (\d+) de (\d+)$/, 'Set $1 of $2'], [/^Fim da volta (\d+)$/, 'End of round $1'], [/^Agora: (.+)$/, 'Now: $1'], [/^No fim: (.+)$/, 'At the end: $1'], [/^Com (.+) no fim$/, 'With $1 at the end'],
  [/^Feito (?:na|no) (segunda|terça|quarta|quinta|sexta|sábado|domingo)(?: · (.+))?$/, (m, d, w) => 'Done on ' + ({ segunda: 'Monday', 'terça': 'Tuesday', quarta: 'Wednesday', quinta: 'Thursday', sexta: 'Friday', 'sábado': 'Saturday', domingo: 'Sunday' })[d] + (w ? ' · ' + w : '')],
  [/^Feito · (.+)$/, 'Done · $1'], [/^Ver detalhes de (.+)$/, 'See details of $1'], [/^Ver (.+)$/, 'See $1'], [/^Como fazer (.+)$/, 'How to do $1'], [/^Começar (.+)$/, 'Start $1'], [/^Animação: (.+)$/, 'Animation: $1'],
  [/^Treino de hoje · (.+)$/, (m, a) => "Today's workout · " + trS(a)], [/^(.+) · Ginásio$/, '$1 · Gym'], [/^(Bom dia|Boa tarde|Boa noite), (.+)!$/, (m, g, n) => `${{ 'Bom dia': 'Good morning', 'Boa tarde': 'Good afternoon', 'Boa noite': 'Good evening' }[g]}, ${n}!`],
  [/^(Bom dia|Boa tarde|Boa noite)!?$/, (m, g) => ({ 'Bom dia': 'Good morning', 'Boa tarde': 'Good afternoon', 'Boa noite': 'Good evening' })[g] + '!'],
  [/^Treina com propósito\. Hoje é (.+)\.$/, (m, d) => `Train with purpose. Today is ${d.charAt(0).toUpperCase() + d.slice(1)}.`],
  [/^Faltam (\d+) treinos? para o objetivo\.$/, (m, n) => `${n} more workout${n === '1' ? '' : 's'} to reach your goal.`], [/^Objetivo cumprido\. Recupera bem\.$/, 'Goal reached. Recover well.'],
  [/^Faltam (\d+) dias? de treino para bateres o teu recorde\. (.+)$/, (m, n, r) => `${n} more training day${n === '1' ? '' : 's'} to beat your record. ${trS(r)}`],
  [/^Os dias de descanso do plano não a quebram\.$/, "Your plan's rest days don't break it."],
  [/^Recupera\. Se quiseres, faz a (.+)\.$/, (m, a) => `Recover. If you like, do ${trS(a)}.`], [/^(\d+)\/(\d+) treinos$/, '$1/$2 workouts'], [/^\/(\d+) treinos?$/, '/$1 workouts'],
  [/^Fizeste (\d+) de (\d+) exercícios de (.+)\. Para contar para a semana, a sequência e as medalhas, tens de fazer pelo menos (\d+)\.$/, 'You did $1 of $2 exercises of $3. To count towards your week, streak and medals, you need to do at least $4.'],
  [/^(\d+) de (\d+) exercícios feitos$/, '$1 of $2 exercises done'], [/^(\d+) de (\d+)$/, '$1 of $2'], [/^Conquistas (\d+)\/(\d+)$/, 'Achievements $1/$2'], [/^(\d+) disponíveis$/, '$1 available'],
  [/^(\d+) dias seguidos( a treinar)?$/, '$1 days in a row'], [/^Sequência: (\d+) dias seguidos\. Ver no progresso$/, 'Streak: $1 days in a row. See in progress'],
  [/^mais (\d+) treinos?$/, (m, n) => `${n} more workout${n === '1' ? '' : 's'}`], [/^cada coluna = 1 semana$/, 'each column = 1 week'],
  [/^Experimenta os (\d+) treinos em casa$/, 'Try the $1 home workouts'], [/^(\d+) treinos de pernas$/, '$1 leg workouts'], [/^(\d+) treinos no ginásio$/, '$1 gym workouts'],
  [/^Vais perder (os (\d+) treinos registados|o treino registado)\. As medalhas já conquistadas mantêm-se\. Isto não dá para desfazer\.$/, (m, a, n) => `You'll lose ${n ? 'the ' + n + ' recorded workouts' : 'the recorded workout'}. Medals you've earned stay. This can't be undone.`],
  [/^(.+), (\d+ \w+)\. Deixa de contar para a semana, a sequência e as estatísticas\.$/, "$1, $2. It will no longer count towards your week, streak and stats."],
  [/^Usar o plano de (\d+) dias\?$/, 'Use the $1-day plan?'], [/^Próxima: (.+) · (\d+)\/(\d+)$/, (m, a, b, c) => `Next: ${trS(a)} · ${b}/${c}`],
  [/^(\d+) horas$/, '$1 hours'], [/^Ligada a (.+)$/, 'Connected to $1'], [/^Guardado às (.+)$/, 'Saved at $1'], [/^Sugestão: (.+)$/, 'Suggestion: $1'], [/^Última vez: (.+)$/, 'Last time: $1'],
  [/^recorde (.+)$/, 'record $1'], [/^Precisas de: (.+)$/, (m, k) => 'You need: ' + k], [/^Etapa (\d+): (.+)$/, 'Stage $1: $2'],
  [/^(\d+) min · (\d+) voltas · (.+)$/, '$1 min · $2 rounds · $3'], [/^~(\d+) kcal$/, '~$1 kcal'],
  [/^(Cadeira|Mesa robusta|Toalha|Mochila com livros|Sofá|Parede|Garrafas de água de 1,5 L)(, .+)?$/i, m => m],
];
function trS(s) {
  if (!s) return s;
  const lead = s.match(/^\s*/)[0], tail = s.match(/\s*$/)[0], k = s.trim();
  if (!k) return s;
  if (EN_T[k] !== undefined) return lead + EN_T[k] + tail;
  for (const [rx, rep] of EN_RX) if (rx.test(k)) { const out = k.replace(rx, rep); if (out !== k) return lead + out + tail; }
  // frases do tipo "1 h 12 min · 3 voltas": traduz cada parte
  if (k.includes(' · ')) { const out = k.split(' · ').map(x => trS(x)).join(' · '); if (out !== k) return lead + out + tail; }
  return s;
}
if (EN) {
  const ATTRS = ['aria-label', 'placeholder', 'title'];
  const done = new WeakMap();
  const fixText = n => { const v = n.nodeValue; if (done.get(n) === v) return; const t = trS(v); if (t !== v) n.nodeValue = t; done.set(n, n.nodeValue); };
  const fixEl = el => { ATTRS.forEach(a => { const v = el.getAttribute && el.getAttribute(a); if (v) { const t = trS(v); if (t !== v) el.setAttribute(a, t); } }); };
  const walk = root => {
    if (root.nodeType === 3) return fixText(root);
    if (root.nodeType !== 1 || root.closest && root.closest('script,style')) return;
    fixEl(root); root.querySelectorAll && root.querySelectorAll('[aria-label],[placeholder],[title]').forEach(fixEl);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) fixText(n);
  };
  const go = () => walk(document.body);
  new MutationObserver(ms => ms.forEach(m => { if (m.type === 'characterData') fixText(m.target); else if (m.type === 'attributes') fixEl(m.target); else m.addedNodes.forEach(walk); }))
    .observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', go) : go();
  document.title = 'purpose · Home & Gym Workouts';
}
