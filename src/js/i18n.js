// js/i18n.js

(function () {
    const SUPPORTED_LANGS = ['es', 'pt', 'en'];
    const DEFAULT_LANG = 'es';

    const TRANSLATIONS = {
        es: {
            'meta.title': 'VÖRA — Lash Design Premium',
            'meta.description': 'Estudio boutique de extensiones de pestañas enfocado en elegancia, seguridad y sofisticación técnica. Agenda tu cita en VÖRA.',

            'nav.services': 'Servicios',
            'nav.manifesto': 'Manifiesto',
            'nav.portfolio': 'Antes y Después',
            'nav.care': 'Cuidados',
            'nav.faq': 'FAQ',
            'nav.book': 'Agendar',
            'nav.menuAria': 'Abrir Menú',

            'hero.titleHtml': 'El poder de una mirada cautivadora, <br><span class="italic-serif">la practicidad que mereces.</span>',
            'hero.subtitle': 'Extensiones de pestañas premium que combinan bioseguridad rigurosa con un diseño personalizado y exclusivo en Jardins.',
            'hero.cta': 'Agendar Mi Cita',
            'hero.scroll': 'Descubre',

            'services.subtitle': 'Nuestras Técnicas',
            'services.title': 'El arte de personalizar tu mirada',
            'services.desc': 'Cada aplicación se diseña considerando la forma de tu rostro, la salud de tus pestañas naturales y la intensidad que deseas transmitir.',
            'services.card1': 'Clásico Pelo a Pelo',
            'services.card2': 'Volumen Brasileño',
            'services.card3': 'Volumen Híbrido',
            'services.card4': 'Volumen Ruso',
            'services.card5': 'Lash Lifting',

            'manifesto.subtitle': 'El Manifiesto',
            'manifesto.title': 'El lujo de lo esencial y el respeto por tu mirada',
            'manifesto.p1': 'Para nosotros, la extensión de pestañas es un trabajo artesanal y sensible. Al fin y al cabo, cada mirada guarda una expresión única. Nuestro propósito es descifrar tu belleza natural y realzarla de forma limpia, sofisticada y segura.',
            'manifesto.p2': 'Rechazamos los excesos artificiales y defendemos la elegancia del minimalismo. Unimos la precisión técnica de la aplicación pelo a pelo con el máximo rigor en bioseguridad, garantizando que la salud de tus pestañas naturales sea siempre nuestra prioridad absoluta.',
            'manifesto.quote': '"El verdadero lujo no grita. Se revela en la precisión del detalle y en el bienestar de una experiencia sin esfuerzo."',

            'portfolio.subtitle': 'Transformaciones Reales',
            'portfolio.title': 'Precisión en cada detalle',
            'portfolio.desc': 'Desliza la barra central para comparar la diferencia sutil y el impacto real del diseño VÖRA.',
            'portfolio.before': 'Antes',
            'portfolio.after': 'Después',
            'portfolio.sliderAria': 'Desliza para comparar antes y después',

            'care.subtitle': 'Durabilidad y Salud',
            'care.title': 'Guía de cuidados post-extensión',
            'care.desc': 'Cuidados esenciales para preservar la curvatura y prolongar la retención de las pestañas.',
            'care.badge': 'VÖRA Exclusive Care',
            'care.item1.title': 'Evita la humedad las primeras 24h',
            'care.item1.desc': 'El adhesivo necesita este tiempo inicial para curar por completo. Evita duchas muy calientes con vapor, sauna y llorar.',
            'care.item2.title': 'Cepilla diariamente (en seco)',
            'care.item2.desc': 'Usa el cepillo higienizado entregado por el estudio. Cepilla con movimientos suaves, de abajo hacia arriba, solo cuando estén secas.',
            'care.item3.title': 'Di no a cosméticos oleosos',
            'care.item3.desc': 'Desmaquillantes bifásicos, aceites faciales y rímel disuelven el adhesivo. Prefiere jabones neutros y agua micelar libre de aceite.',
            'care.item4.title': 'Duerme con cuidado mecánico',
            'care.item4.desc': 'Evita dormir con el rostro presionado contra la almohada. Usar fundas de satén o seda reduce la fricción y preserva la curvatura.',
            'care.item5.title': 'Mantenimientos periódicos',
            'care.item5.desc': 'Nuestras pestañas naturales caen y se renuevan a diario. Realiza el mantenimiento cada 15 a 21 días para rellenar y renovar el diseño.',

            'booking.subtitle': 'Reserva Tu Momento',
            'booking.title': 'Agenda tu experiencia',
            'booking.desc': 'Elige la técnica ideal, selecciona la fecha y el mejor horario. Tu cita se procesará al instante.',
            'booking.myBookings': 'Mis Citas',
            'booking.step1': 'Técnica',
            'booking.step2': 'Profesional',
            'booking.step3': 'Fecha y Hora',
            'booking.step4': 'Tus Datos',
            'booking.pane1.title': 'Selecciona el servicio deseado:',
            'booking.pane1.loading': 'Cargando servicios...',
            'booking.pane1.error': 'Error al cargar los servicios.',
            'booking.pane1.empty': 'No hay servicios disponibles en este momento.',
            'booking.pane2.title': '¿Quién te atenderá?',
            'booking.pane2.loading': 'Cargando profesionales...',
            'booking.pane2.empty': 'No hay profesionales disponibles para este servicio.',
            'booking.pane2.error': 'Error al cargar el equipo.',
            'booking.staffRole': 'Profesional Especialista',
            'booking.continue': 'Continuar',
            'booking.back': 'Volver',
            'booking.selectDate': 'Selecciona una fecha',
            'booking.selectDateCalendar': 'Selecciona una fecha en el calendario',
            'booking.availableSlots': 'Horarios disponibles ({day}, {date}):',
            'booking.staffUnavailable': 'Profesional no disponible.',
            'booking.closedDay': 'El estudio permanece cerrado este día.',
            'booking.staffClosedDay': 'La profesional seleccionada no trabaja este día.',
            'booking.noSlots': 'No hay horarios disponibles para este día.',
            'booking.slotsError': 'Error al cargar los horarios.',
            'booking.form.nameLabel': 'Nombre Completo',
            'booking.form.namePlaceholder': 'Escribe tu nombre completo',
            'booking.form.nameError': 'Por favor, escribe tu nombre completo (nombre y apellido).',
            'booking.form.whatsappLabel': 'WhatsApp / Teléfono',
            'booking.form.whatsappPlaceholder': '(11) 99999-9999',
            'booking.form.whatsappError': 'Por favor, escribe un WhatsApp válido (código de área + número).',
            'booking.form.emailLabel': 'Correo electrónico',
            'booking.form.emailPlaceholder': 'tu@email.com',
            'booking.form.emailError': 'Por favor, introduce un correo electrónico válido.',
            'booking.form.submit': 'Confirmar Cita',
            'booking.form.processing': 'Procesando...',
            'booking.form.alertInvalid': 'Por favor, completa todos los datos correctamente.',
            'booking.form.alertError': 'No se pudo completar la reserva: {msg}. Por favor, inténtalo de nuevo.',
            'booking.success.title': '¡Cita Confirmada!',
            'booking.success.desc': 'Tu cita ha sido reservada con éxito en el estudio VÖRA. Enviamos los detalles de confirmación a tu WhatsApp.',
            'booking.success.technique': 'Técnica:',
            'booking.success.date': 'Fecha:',
            'booking.success.time': 'Horario:',
            'booking.success.btn': 'Entendido',
            'booking.search.title': 'Mis Citas',
            'booking.search.desc': 'Consulta tus citas reservadas ingresando tu correo electrónico.',
            'booking.search.placeholder': 'tu@email.com',
            'booking.search.btn': 'Buscar Citas',
            'booking.search.reset': 'Volver y Buscar de Nuevo',
            'booking.search.loading': 'Buscando tus citas...',
            'booking.search.empty': 'No se encontraron citas para los datos ingresados.',
            'booking.search.error': 'No pudimos buscar tus citas. Inténtalo más tarde.',
            'booking.search.alertEmpty': 'Por favor, escribe tu correo electrónico.',
            'booking.search.alertInvalid': 'Por favor, escribe un correo electrónico válido.',
            'booking.search.staffPrefix': 'Profesional:',
            'booking.search.defaultSvc': 'Servicio Especial',
            'booking.search.defaultStaff': 'Cualquier Profesional',
            'booking.status.pending': 'Pendiente',
            'booking.status.confirmed': 'Confirmada',
            'booking.status.cancelled': 'Cancelada',
            'booking.dateAt': 'a las',
            'booking.dateOf': 'de',

            'faq.subtitle': 'Preguntas Frecuentes',
            'faq.title': 'Resuelve tus dudas',
            'faq.desc': 'Preparamos respuestas detalladas para las principales preguntas sobre las pestañas VÖRA para que reserves con total tranquilidad.',
            'faq.q1': '¿La extensión de pestañas duele o daña las pestañas naturales?',
            'faq.a1Html': 'El procedimiento es totalmente indoloro, cómodo y relajante (muchas clientas duermen durante la sesión). Nuestras pestañas se aplican una a una con aislamiento impecable y adhesivos quirúrgicos de alta calidad. La extensión <strong>no daña</strong> las pestañas naturales, siempre que el largo y grosor respeten tu pestaña natural y sigas las indicaciones de cuidado.',
            'faq.q2': '¿Cuánto dura el resultado y cuándo debo hacer el mantenimiento?',
            'faq.a2Html': 'La extensión acompaña el ciclo natural de crecimiento y caída de tus pestañas, durando entre 4 y 6 semanas. Como perdemos de 3 a 5 pestañas naturales al día, es necesario realizar el <strong>mantenimiento cada 15 a 21 días</strong> para reponer pérdidas, retirar extensiones crecidas y mantener la mirada siempre perfecta.',
            'faq.q3': '¿Puedo usar rímel o maquillaje en la zona de los ojos?',
            'faq.a3Html': 'Puedes usar sombras, correctores y polvos en la zona de los ojos, siempre que los retires suavemente con desmaquillantes a base de agua (agua micelar). El uso de <strong>rímel (máscara de pestañas) y delineadores a prueba de agua está prohibido</strong>, ya que contienen ceras y aceites que disuelven el adhesivo y reducen drásticamente la retención.',
            'faq.q4': '¿Qué cuidados debo tener justo después de la aplicación?',
            'faq.a4Html': 'Durante las primeras 24 horas, evita mojar la zona de los ojos y exponer las extensiones al vapor caliente (ducha, ollas, sauna). Evita también frotar los ojos, tirar de las pestañas o dormir boca abajo. Pasadas las primeras 24 horas, la limpieza diaria con agua y jabón neutro adecuado es clave para evitar la acumulación de oleosidad natural.',

            'footer.desc': 'Pestañas de lujo con precisión técnica y bioseguridad ejemplar. El estudio boutique ideal para realzar tu belleza natural.',
            'footer.navTitle': 'Navegación',
            'footer.studioTitle': 'Estudio Jardins',
            'footer.addressHtml': 'Al. Lorena, 1200 • Jardins<br>São Paulo — SP, Brasil',
            'footer.hoursTitle': 'Horario:',
            'footer.hoursText': 'Lunes a Sábado • 09h a 20h',
            'footer.whatsappTitle': 'WhatsApp:',
            'footer.copyright': '© {year} VÖRA Lash Design. Todos los derechos reservados.',
            'footer.privacy': 'Política de Privacidad',
            'footer.terms': 'Términos de Uso',
            'footer.closeAria': 'Cerrar',

            'months': ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'],
            'daysShort': ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'],
            'daysLong': ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado']
        },

        pt: {
            'meta.title': 'VÖRA — Lash Design Premium',
            'meta.description': 'Estúdio boutique de extensão de cílios focado em elegância, segurança e sofisticação técnica. Agende seu horário no VÖRA.',

            'nav.services': 'Serviços',
            'nav.manifesto': 'Manifesto',
            'nav.portfolio': 'Antes & Depois',
            'nav.care': 'Cuidados',
            'nav.faq': 'FAQ',
            'nav.book': 'Agendar',
            'nav.menuAria': 'Abrir Menu',

            'hero.titleHtml': 'O poder de um olhar marcante, <br><span class="italic-serif">a praticidade que você merece.</span>',
            'hero.subtitle': 'Extensões de cílios premium que aliam biossegurança rigorosa a um design personalizado e exclusivo nos Jardins.',
            'hero.cta': 'Agendar Meu Horário',
            'hero.scroll': 'Descubra',

            'services.subtitle': 'Nossas Técnicas',
            'services.title': 'A arte de personalizar o seu olhar',
            'services.desc': 'Cada aplicação é planejada considerando o formato do seu rosto, a saúde dos seus fios naturais e a intensidade que você deseja transmitir.',
            'services.card1': 'Clássico Fio a Fio',
            'services.card2': 'Volume Brasileiro',
            'services.card3': 'Volume Híbrido',
            'services.card4': 'Volume Russo',
            'services.card5': 'Lash Lifting',

            'manifesto.subtitle': 'O Manifesto',
            'manifesto.title': 'O luxo do essencial e o respeito ao seu olhar',
            'manifesto.p1': 'Para nós, a extensão de cílios é um trabalho de artesanalidade e sensibilidade. Afinal, cada olhar carrega uma expressão singular. Nosso propósito é decodificar a sua beleza natural e realçá-la de forma limpa, sofisticada e segura.',
            'manifesto.p2': 'Rejeitamos excessos artificiais e defendemos a elegância do minimalismo. Unimos a precisão técnica da aplicação fio a fio com o rigor máximo de biossegurança — garantindo que a saúde dos seus cílios naturais seja sempre nossa prioridade absoluta.',
            'manifesto.quote': '"O verdadeiro luxo não grita. Ele se revela na precisão do detalhe e no bem-estar de uma experiência sem esforço."',

            'portfolio.subtitle': 'Transformações Realistas',
            'portfolio.title': 'A precisão em cada detalhe',
            'portfolio.desc': 'Arraste a barra central para comparar a diferença sutil e o impacto real do design VÖRA.',
            'portfolio.before': 'Antes',
            'portfolio.after': 'Depois',
            'portfolio.sliderAria': 'Arraste para comparar antes e depois',

            'care.subtitle': 'Durabilidade & Saúde',
            'care.title': 'Guia de cuidados pós-extensão',
            'care.desc': 'Cuidados essenciais para preservar a curvatura e prolongar a retenção dos fios.',
            'care.badge': 'VÖRA Exclusive Care',
            'care.item1.title': 'Evite umidade nas primeiras 24h',
            'care.item1.desc': 'O adesivo precisa desse tempo inicial para curar completamente. Evite banhos muito quentes com vapor, sauna e chorar.',
            'care.item2.title': 'Escove diariamente (secos)',
            'care.item2.desc': 'Use a escovinha higienizada fornecida pelo estúdio. Escove com movimentos suaves, de baixo para cima, apenas quando os fios estiverem secos.',
            'care.item3.title': 'Diga não a cosméticos oleosos',
            'care.item3.desc': 'Demaquilantes bifásicos, óleos faciais e rímel dissolvem a cola das extensões. Dê preferência a sabonetes neutros e água micelar livre de óleo.',
            'care.item4.title': 'Durma com cuidado mecânico',
            'care.item4.desc': 'Evite dormir com o rosto pressionado no travesseiro. Utilizar fronhas de cetim ou seda reduz o atrito e preserva a curvatura das extensões.',
            'care.item5.title': 'Manutenções periódicas',
            'care.item5.desc': 'Nossos cílios naturais caem e se renovam diariamente. Faça a manutenção de 15 a 21 dias para preencher falhas e remover extensões crescidas.',

            'booking.subtitle': 'Reserve Seu Momento',
            'booking.title': 'Agende sua experiência',
            'booking.desc': 'Escolha a técnica ideal, selecione a data e o melhor horário. Seu agendamento será processado instantaneamente.',
            'booking.myBookings': 'Meus Agendamentos',
            'booking.step1': 'Técnica',
            'booking.step2': 'Profissional',
            'booking.step3': 'Data & Hora',
            'booking.step4': 'Seus Dados',
            'booking.pane1.title': 'Selecione o Serviço desejado:',
            'booking.pane1.loading': 'Carregando serviços...',
            'booking.pane1.error': 'Erro ao carregar serviços.',
            'booking.pane1.empty': 'Nenhum serviço disponível no momento.',
            'booking.pane2.title': 'Quem vai te atender?',
            'booking.pane2.loading': 'Carregando profissionais...',
            'booking.pane2.empty': 'Nenhum profissional qualificado para este serviço.',
            'booking.pane2.error': 'Erro ao carregar equipe.',
            'booking.staffRole': 'Profissional Especialista',
            'booking.continue': 'Continuar',
            'booking.back': 'Voltar',
            'booking.selectDate': 'Selecione uma data',
            'booking.selectDateCalendar': 'Selecione uma data no calendário',
            'booking.availableSlots': 'Horários Disponíveis ({day}, {date}):',
            'booking.staffUnavailable': 'Profissional não disponível.',
            'booking.closedDay': 'O estabelecimento está fechado neste dia.',
            'booking.staffClosedDay': 'O profissional selecionado não trabalha nesse dia.',
            'booking.noSlots': 'Nenhum horário livre para este dia.',
            'booking.slotsError': 'Erro ao carregar horários.',
            'booking.form.nameLabel': 'Nome Completo',
            'booking.form.namePlaceholder': 'Digite seu nome completo',
            'booking.form.nameError': 'Por favor, digite seu nome completo (mínimo nome e sobrenome).',
            'booking.form.whatsappLabel': 'WhatsApp / Celular',
            'booking.form.whatsappPlaceholder': '(11) 99999-9999',
            'booking.form.whatsappError': 'Por favor, digite um WhatsApp válido (DDD + número).',
            'booking.form.emailLabel': 'E-mail',
            'booking.form.emailPlaceholder': 'seu@email.com',
            'booking.form.emailError': 'Por favor, insira um e-mail válido.',
            'booking.form.submit': 'Finalizar Agendamento',
            'booking.form.processing': 'Processando...',
            'booking.form.alertInvalid': 'Por favor, preencha todas as informações de forma correta.',
            'booking.form.alertError': 'Não foi possível concluir a reserva: {msg}. Por favor, tente novamente.',
            'booking.success.title': 'Agendamento Confirmado!',
            'booking.success.desc': 'Seu horário foi reservado com sucesso no estúdio VÖRA. Enviamos os detalhes de confirmação para o seu WhatsApp.',
            'booking.success.technique': 'Técnica:',
            'booking.success.date': 'Data:',
            'booking.success.time': 'Horário:',
            'booking.success.btn': 'Entendido',
            'booking.search.title': 'Meus Agendamentos',
            'booking.search.desc': 'Consulte seus horários marcados informando seu E-mail.',
            'booking.search.placeholder': 'seu@email.com',
            'booking.search.btn': 'Buscar Agendamentos',
            'booking.search.reset': 'Voltar e Buscar Novamente',
            'booking.search.loading': 'Buscando seus agendamentos...',
            'booking.search.empty': 'Nenhum agendamento encontrado para os dados informados.',
            'booking.search.error': 'Não foi possível buscar os agendamentos. Tente novamente mais tarde.',
            'booking.search.alertEmpty': 'Por favor, digite seu E-mail.',
            'booking.search.alertInvalid': 'Por favor, digite um e-mail válido.',
            'booking.search.staffPrefix': 'Profissional:',
            'booking.search.defaultSvc': 'Serviço Especial',
            'booking.search.defaultStaff': 'Qualquer Profissional',
            'booking.status.pending': 'Pendente',
            'booking.status.confirmed': 'Confirmado',
            'booking.status.cancelled': 'Cancelado',
            'booking.dateAt': 'às',
            'booking.dateOf': 'de',

            'faq.subtitle': 'Dúvidas Frequentes',
            'faq.title': 'Esclareça suas dúvidas',
            'faq.desc': 'Preparamos respostas detalhadas para as principais dúvidas sobre os cílios VÖRA para que você agende seu horário com total segurança.',
            'faq.q1': 'A extensão de cílios dói ou danifica os cílios naturais?',
            'faq.a1Html': 'O procedimento é totalmente indolor, confortável e relaxante (muitas clientes dormem durante a sessão). Nossos cílios são aplicados individualmente com isolamento impecável e adesivos cirúrgicos de alta qualidade. A extensão <strong>não danifica</strong> os cílios naturais, desde que o tamanho e espessura respeitem a estrutura do seu fio natural e você siga as instruções de cuidados recomendadas.',
            'faq.q2': 'Quanto tempo dura o resultado e quando devo fazer a manutenção?',
            'faq.a2Html': 'A extensão de cílios acompanha o ciclo natural de crescimento e queda dos seus próprios fios, durando entre 4 e 6 semanas. Como perdemos de 3 a 5 cílios naturais por dia, é necessário realizar a <strong>manutenção a cada 15 a 21 dias</strong> para repor as perdas, remover extensões crescidas/tortas e manter o olhar sempre preenchido e alinhado.',
            'faq.q3': 'Posso usar rímel ou maquiagem na região dos olhos?',
            'faq.a3Html': 'Você pode usar sombras, corretivos e pó na região dos olhos, contanto que retire-os delicadamente com demaquilantes à base de água (água micelar). O uso de <strong>rímel (máscara de cílios) e delineadores à prova d\'água é proibido</strong>, pois contêm ceras e óleos que dissolvem a cola e os resíduos acumulam-se entre os fios, comprometendo a saúde ocular e reduzindo drasticamente a retenção.',
            'faq.q4': 'Quais cuidados devo ter logo após a aplicação?',
            'faq.a4Html': 'Nas primeiras 24 horas, evite molhar a região dos olhos e expor as extensões ao vapor d\'água quente (chuveiro, panelas, sauna). Evite também esfregar os olhos, puxar as extensões ou dormir de bruços. A partir das primeiras 24 horas, a higienização com água e sabonete neutro adequado deve ser feita diariamente para evitar acúmulo de oleosidade natural da pele.',

            'footer.desc': 'Cílios de luxo com precisão técnica e biossegurança exemplar. O estúdio boutique ideal para realçar a sua beleza natural.',
            'footer.navTitle': 'Navegação',
            'footer.studioTitle': 'Estúdio Jardins',
            'footer.addressHtml': 'Al. Lorena, 1200 • Jardins<br>São Paulo — SP, Brasil',
            'footer.hoursTitle': 'Horário:',
            'footer.hoursText': 'Segunda a Sábado • 09h às 20h',
            'footer.whatsappTitle': 'WhatsApp:',
            'footer.copyright': '© {year} VÖRA Lash Design. Todos os direitos reservados.',
            'footer.privacy': 'Política de Privacidade',
            'footer.terms': 'Termos de Uso',
            'footer.closeAria': 'Fechar',

            'months': ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'],
            'daysShort': ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'],
            'daysLong': ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado']
        },

        en: {
            'meta.title': 'VÖRA — Premium Lash Design',
            'meta.description': 'Boutique eyelash extension studio focused on elegance, safety, and technical sophistication. Book your appointment at VÖRA.',

            'nav.services': 'Services',
            'nav.manifesto': 'Manifesto',
            'nav.portfolio': 'Before & After',
            'nav.care': 'Aftercare',
            'nav.faq': 'FAQ',
            'nav.book': 'Book Now',
            'nav.menuAria': 'Open Menu',

            'hero.titleHtml': 'The power of a striking gaze, <br><span class="italic-serif">the ease you deserve.</span>',
            'hero.subtitle': 'Premium eyelash extensions combining strict biosafety with an exclusive, bespoke design in Jardins.',
            'hero.cta': 'Book My Appointment',
            'hero.scroll': 'Discover',

            'services.subtitle': 'Our Techniques',
            'services.title': 'The art of tailoring your gaze',
            'services.desc': 'Every set is thoughtfully designed around your eye shape, the health of your natural lashes, and the intensity you wish to express.',
            'services.card1': 'Classic Lash Set',
            'services.card2': 'Brazilian Volume',
            'services.card3': 'Hybrid Volume',
            'services.card4': 'Russian Volume',
            'services.card5': 'Lash Lifting',

            'manifesto.subtitle': 'The Manifesto',
            'manifesto.title': 'The luxury of the essential and respect for your gaze',
            'manifesto.p1': 'For us, eyelash extension is a work of craftsmanship and sensitivity. After all, every gaze carries a singular expression. Our purpose is to decode your natural beauty and enhance it in a clean, sophisticated, and safe way.',
            'manifesto.p2': 'We reject artificial excess and champion the elegance of minimalism. We unite the technical precision of lash-by-lash application with the highest biosafety standards — ensuring the health of your natural lashes is always our absolute priority.',
            'manifesto.quote': '"True luxury does not shout. It reveals itself in the precision of detail and the comfort of an effortless experience."',

            'portfolio.subtitle': 'Real Transformations',
            'portfolio.title': 'Precision in every detail',
            'portfolio.desc': 'Drag the center handle to compare the subtle difference and real impact of the VÖRA design.',
            'portfolio.before': 'Before',
            'portfolio.after': 'After',
            'portfolio.sliderAria': 'Drag to compare before and after',

            'care.subtitle': 'Retention & Health',
            'care.title': 'Post-extension aftercare guide',
            'care.desc': 'Essential habits to preserve the curl and extend the retention of your lashes.',
            'care.badge': 'VÖRA Exclusive Care',
            'care.item1.title': 'Avoid moisture for the first 24h',
            'care.item1.desc': 'The adhesive needs this initial window to cure completely. Avoid hot steamy showers, saunas, and crying.',
            'care.item2.title': 'Brush daily (when dry)',
            'care.item2.desc': 'Use the sanitized spoolie provided by our studio. Brush gently upward, only when your lashes are completely dry.',
            'care.item3.title': 'Say no to oil-based products',
            'care.item3.desc': 'Bi-phase removers, facial oils, and mascara break down the adhesive bond. Choose oil-free cleansers and micellar water.',
            'care.item4.title': 'Sleep gently',
            'care.item4.desc': 'Avoid pressing your face into the pillow. Satin or silk pillowcases reduce friction and protect lash curl.',
            'care.item5.title': 'Regular fills',
            'care.item5.desc': 'Natural lashes shed and renew daily. Schedule a fill every 15 to 21 days to replace shed lashes and keep the set seamless.',

            'booking.subtitle': 'Reserve Your Moment',
            'booking.title': 'Book your experience',
            'booking.desc': 'Choose your ideal technique, pick a date and your preferred time. Your appointment is confirmed instantly.',
            'booking.myBookings': 'My Appointments',
            'booking.step1': 'Technique',
            'booking.step2': 'Specialist',
            'booking.step3': 'Date & Time',
            'booking.step4': 'Your Details',
            'booking.pane1.title': 'Select your desired service:',
            'booking.pane1.loading': 'Loading services...',
            'booking.pane1.error': 'Error loading services.',
            'booking.pane1.empty': 'No services available at the moment.',
            'booking.pane2.title': 'Who will take care of you?',
            'booking.pane2.loading': 'Loading specialists...',
            'booking.pane2.empty': 'No specialists available for this service.',
            'booking.pane2.error': 'Error loading team.',
            'booking.staffRole': 'Lash Specialist',
            'booking.continue': 'Continue',
            'booking.back': 'Back',
            'booking.selectDate': 'Select a date',
            'booking.selectDateCalendar': 'Select a date on the calendar',
            'booking.availableSlots': 'Available Times ({day}, {date}):',
            'booking.staffUnavailable': 'Specialist unavailable.',
            'booking.closedDay': 'The studio is closed on this day.',
            'booking.staffClosedDay': 'The selected specialist does not work on this day.',
            'booking.noSlots': 'No available time slots for this day.',
            'booking.slotsError': 'Error loading time slots.',
            'booking.form.nameLabel': 'Full Name',
            'booking.form.namePlaceholder': 'Enter your full name',
            'booking.form.nameError': 'Please enter your full name (first and last name).',
            'booking.form.whatsappLabel': 'WhatsApp / Phone',
            'booking.form.whatsappPlaceholder': '(11) 99999-9999',
            'booking.form.whatsappError': 'Please enter a valid WhatsApp number (area code + number).',
            'booking.form.emailLabel': 'Email',
            'booking.form.emailPlaceholder': 'you@email.com',
            'booking.form.emailError': 'Please enter a valid email address.',
            'booking.form.submit': 'Confirm Appointment',
            'booking.form.processing': 'Processing...',
            'booking.form.alertInvalid': 'Please fill in all required details correctly.',
            'booking.form.alertError': 'Could not complete your booking: {msg}. Please try again.',
            'booking.success.title': 'Appointment Confirmed!',
            'booking.success.desc': 'Your time slot has been successfully reserved at VÖRA Studio. We have sent the confirmation details to your WhatsApp.',
            'booking.success.technique': 'Technique:',
            'booking.success.date': 'Date:',
            'booking.success.time': 'Time:',
            'booking.success.btn': 'Got It',
            'booking.search.title': 'My Appointments',
            'booking.search.desc': 'Check your scheduled appointments by entering your email address.',
            'booking.search.placeholder': 'you@email.com',
            'booking.search.btn': 'Find Appointments',
            'booking.search.reset': 'Back & Search Again',
            'booking.search.loading': 'Searching for your appointments...',
            'booking.search.empty': 'No appointments found for the provided details.',
            'booking.search.error': 'Could not load appointments. Please try again later.',
            'booking.search.alertEmpty': 'Please enter your email address.',
            'booking.search.alertInvalid': 'Please enter a valid email address.',
            'booking.search.staffPrefix': 'Specialist:',
            'booking.search.defaultSvc': 'Special Service',
            'booking.search.defaultStaff': 'Any Specialist',
            'booking.status.pending': 'Pending',
            'booking.status.confirmed': 'Confirmed',
            'booking.status.cancelled': 'Cancelled',
            'booking.dateAt': 'at',
            'booking.dateOf': '',

            'faq.subtitle': 'Frequently Asked Questions',
            'faq.title': 'Clear your doubts',
            'faq.desc': 'We have prepared detailed answers to the most common questions about VÖRA lashes so you can book with complete peace of mind.',
            'faq.q1': 'Do eyelash extensions hurt or damage natural lashes?',
            'faq.a1Html': 'The procedure is completely painless, comfortable, and relaxing (many clients fall asleep during their session). Our lashes are applied individually with flawless isolation and high-grade surgical adhesives. Extensions <strong>do not damage</strong> natural lashes, as long as length and thickness respect your natural lash structure and you follow our aftercare guide.',
            'faq.q2': 'How long do they last and when should I get a fill?',
            'faq.a2Html': 'Extensions follow the natural growth and shedding cycle of your lashes, lasting 4 to 6 weeks. Since we naturally shed 3 to 5 lashes per day, a <strong>maintenance fill every 15 to 21 days</strong> is recommended to replace shed lashes and keep your look full and aligned.',
            'faq.q3': 'Can I wear mascara or eye makeup?',
            'faq.a3Html': 'You may wear eyeshadow, concealer, and powder around the eyes, provided you remove them gently with water-based cleansers (micellar water). <strong>Mascara and waterproof eyeliners are not recommended</strong>, as their waxes and oils dissolve the adhesive and leave residue between lashes, drastically reducing retention.',
            'faq.q4': 'What precautions should I take right after application?',
            'faq.a4Html': 'For the first 24 hours, avoid getting your eyes wet and keep extensions away from hot steam (showers, cooking steam, saunas). Avoid rubbing your eyes, pulling lashes, or sleeping face down. After 24 hours, daily cleansing with water and an approved gentle lash cleanser keeps your lashes healthy.',

            'footer.desc': 'Luxury lashes with technical precision and exemplary biosafety. The ideal boutique studio to enhance your natural beauty.',
            'footer.navTitle': 'Navigation',
            'footer.studioTitle': 'Jardins Studio',
            'footer.addressHtml': 'Al. Lorena, 1200 • Jardins<br>São Paulo — SP, Brazil',
            'footer.hoursTitle': 'Hours:',
            'footer.hoursText': 'Monday to Saturday • 9am to 8pm',
            'footer.whatsappTitle': 'WhatsApp:',
            'footer.copyright': '© {year} VÖRA Lash Design. All rights reserved.',
            'footer.privacy': 'Privacy Policy',
            'footer.terms': 'Terms of Use',
            'footer.closeAria': 'Close',

            'months': ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
            'daysShort': ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
            'daysLong': ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
        }
    };

    let currentLang = DEFAULT_LANG;

    function getDict(lang) {
        return TRANSLATIONS[lang] || TRANSLATIONS[DEFAULT_LANG];
    }

    function t(key, vars) {
        const dict = getDict(currentLang);
        let value = dict[key];
        if (value === undefined) {
            value = TRANSLATIONS[DEFAULT_LANG][key];
        }
        if (typeof value === 'string' && vars) {
            Object.keys(vars).forEach(k => {
                value = value.replace(new RegExp(`\\{${k}\\}`, 'g'), vars[k]);
            });
        }
        return value !== undefined ? value : key;
    }

    function applyTranslations() {
        const langAttr = currentLang === 'pt' ? 'pt-BR' : currentLang;
        document.documentElement.setAttribute('lang', langAttr);

        // Title & Meta description
        document.title = t('meta.title');
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) {
            metaDesc.setAttribute('content', t('meta.description'));
        }

        // Textos simples
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (key) el.textContent = t(key);
        });

        // HTML interno controlado
        document.querySelectorAll('[data-i18n-html]').forEach(el => {
            const key = el.getAttribute('data-i18n-html');
            if (key) el.innerHTML = t(key);
        });

        // Placeholders
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (key) el.setAttribute('placeholder', t(key));
        });

        // Aria-labels
        document.querySelectorAll('[data-i18n-aria]').forEach(el => {
            const key = el.getAttribute('data-i18n-aria');
            if (key) el.setAttribute('aria-label', t(key));
        });

        // Atualiza botões do seletor de idiomas
        document.querySelectorAll('.lang-btn').forEach(btn => {
            const btnLang = btn.getAttribute('data-lang');
            const isActive = btnLang === currentLang;
            btn.classList.toggle('active', isActive);
            btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        });
    }

    function setLanguage(lang) {
        const normalized = SUPPORTED_LANGS.includes(lang) ? lang : DEFAULT_LANG;
        currentLang = normalized;
        applyTranslations();
        window.dispatchEvent(new CustomEvent('vora:langchange', { detail: { lang: currentLang } }));
    }

    function initLanguageSwitcher() {
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const lang = btn.getAttribute('data-lang');
                if (lang) setLanguage(lang);
            });
        });

        // Sempre inicia em Espanhol ao carregar ou recarregar a página
        setLanguage(DEFAULT_LANG);
    }

    window.VORA_I18N = {
        getLang: () => currentLang,
        setLanguage,
        t,
        getArray: (key) => getDict(currentLang)[key] || TRANSLATIONS[DEFAULT_LANG][key] || []
    };
    window.voraT = t;

    document.addEventListener('DOMContentLoaded', initLanguageSwitcher);
})();
