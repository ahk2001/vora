/* Compilado automaticamente em 18/12/2026, 12:32:18 */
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

// js/global.js

document.addEventListener('DOMContentLoaded', () => {
    initScrollReveal();
    initMagneticButtons();
});

/**
 * Efeito de Revelação Gradual no Scroll (Scroll-Triggered Reveals)
 */
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal, .reveal-fade-in');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Para de observar após revelar (animação de entrada única)
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.10, // Ativa quando 10% do elemento entra na tela
        rootMargin: "0px 0px -50px 0px" // Dispara um pouco antes de aparecer totalmente
    });
    
    reveals.forEach(reveal => {
        revealObserver.observe(reveal);
    });
}

/**
 * Efeito Magnético nos Botões Principais (Magnetic Feel)
 */
function initMagneticButtons() {
    const magneticElements = document.querySelectorAll('[data-magnetic]');
    
    magneticElements.forEach(element => {
        // Envolvemos em um container invisível maior se quisermos aumentar a área de atração
        element.style.transition = 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)';
        
        const innerText = element.querySelector('.btn-text-magnetic');
        if (innerText) {
            innerText.style.display = 'inline-block';
            innerText.style.transition = 'transform 0.3s cubic-bezier(0.25, 1, 0.5, 1)';
        }
        
        element.addEventListener('mousemove', (e) => {
            const rect = element.getBoundingClientRect();
            // Ponto central do botão
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            
            // Distância do cursor ao centro do botão
            const deltaX = e.clientX - centerX;
            const deltaY = e.clientY - centerY;
            
            // Suaviza a transição durante o movimento removendo temporariamente o delay
            element.style.transition = 'transform 0.1s cubic-bezier(0.25, 1, 0.5, 1)';
            if (innerText) {
                innerText.style.transition = 'transform 0.1s cubic-bezier(0.25, 1, 0.5, 1)';
            }
            
            // Move o botão em 30% da distância
            element.style.transform = `translate(${deltaX * 0.3}px, ${deltaY * 0.3}px)`;
            
            // Move o texto em 15% adicionais no mesmo sentido (efeito paralaxe 3D)
            if (innerText) {
                innerText.style.transform = `translate(${deltaX * 0.15}px, ${deltaY * 0.15}px)`;
            }
        });
        
        element.addEventListener('mouseleave', () => {
            // Restaura transição de retorno suave e reseta posições
            element.style.transition = 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)';
            element.style.transform = 'translate(0px, 0px)';
            
            if (innerText) {
                innerText.style.transition = 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)';
                innerText.style.transform = 'translate(0px, 0px)';
            }
        });
    });
}


/* --- Seção: preloader --- */
// preloader.js

document.addEventListener('DOMContentLoaded', () => {
    const preloader = document.getElementById('preloader');
    const logo = document.querySelector('.preloader-logo');
    const body = document.body;
    
    // Trava rolagem do body no início
    body.style.overflow = 'hidden';
    
    // 1. Mostrar palavra VÖRA
    setTimeout(() => {
        if (logo) logo.classList.add('show');
    }, 300);
    
    // 2. Sumir com a palavra VÖRA
    setTimeout(() => {
        if (logo) {
            logo.classList.remove('show');
            logo.classList.add('fade-out');
        }
    }, 1800);
    
    // 3. Deslizar preloader para cima e liberar o site
    setTimeout(() => {
        if (preloader) {
            preloader.style.transform = 'translateY(-100%)';
        }
        body.classList.add('loaded');
        body.style.overflow = '';
        
        // Dispara uma vez os reveladores do scroll logo após carregar (para a Hero section)
        setTimeout(() => {
            const initialReveals = document.querySelectorAll('.reveal, .reveal-fade-in');
            initialReveals.forEach(el => {
                const rect = el.getBoundingClientRect();
                if (rect.top < window.innerHeight) {
                    el.classList.add('active');
                }
            });
        }, 300);
    }, 2800);
    
    // 4. Remover preloader do DOM após a animação de deslize
    setTimeout(() => {
        if (preloader) {
            preloader.style.display = 'none';
        }
    }, 4000);
});


/* --- Seção: hero --- */
// hero.js

document.addEventListener('DOMContentLoaded', () => {
    initHeaderScroll();
    initMobileMenu();
});

/**
 * Controla a cor e desfoque do header flutuante com base na rolagem
 */
function initHeaderScroll() {
    const header = document.querySelector('.main-header');
    if (!header) return;
    let isScrolled = null;
    let ticking = false;
    
    const update = () => {
        const shouldBeScrolled = window.scrollY > 50;
        if (shouldBeScrolled !== isScrolled) {
            isScrolled = shouldBeScrolled;
            header.classList.toggle('scrolled', shouldBeScrolled);
        }
        ticking = false;
    };

    const handleScroll = () => {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(update);
        }
    };
    
    update();
    window.addEventListener('scroll', handleScroll, { passive: true });
}

/**
 * Menu móvel hambúrguer interativo
 */
function initMobileMenu() {
    const toggleBtn = document.querySelector('.mobile-menu-toggle');
    const nav = document.querySelector('.main-nav');
    const navItems = document.querySelectorAll('.nav-item');
    
    if (!toggleBtn || !nav) return;
    
    const toggleMenu = () => {
        const isOpen = toggleBtn.classList.toggle('open');
        nav.classList.toggle('open');
        
        // Altera o ícone do hambúrguer para um X
        const spans = toggleBtn.querySelectorAll('span');
        if (isOpen) {
            document.body.style.overflow = 'hidden'; // Bloqueia scroll do site com menu aberto
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(6px, -7px)';
        } else {
            document.body.style.overflow = '';
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    };
    
    toggleBtn.addEventListener('click', toggleMenu);
    
    // Fecha o menu ao clicar em qualquer item
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            if (nav.classList.contains('open')) {
                toggleMenu();
            }
        });
    });
}


/* --- Seção: services --- */
// services.js

document.addEventListener('DOMContentLoaded', () => {
    initServicesCarousel();
});

function initServicesCarousel() {
    const container = document.querySelector('.carousel-container');
    if (!container) return;
    
    const viewport = container.querySelector('.carousel-viewport');
    const track = container.querySelector('.carousel-track');
    const originalCards = Array.from(track.querySelectorAll('.service-card'));
    if (originalCards.length === 0) return;
    
    const originalCount = originalCards.length;
    
    // Clonando os cards 2 vezes de cada lado para manter margem ampla de arraste com menos nós no DOM
    const repeatCount = 2;
    
    // Anexa clones 3 vezes
    for (let r = 0; r < repeatCount; r++) {
        originalCards.forEach(card => {
            const clone = card.cloneNode(true);
            clone.classList.add('clone-appended');
            track.appendChild(clone);
        });
    }
    
    // Prepara clones 3 vezes no início (mantendo a ordem sequencial reversa para inserção correta)
    for (let r = 0; r < repeatCount; r++) {
        originalCards.slice().reverse().forEach(card => {
            const clone = card.cloneNode(true);
            clone.classList.add('clone-prepended');
            track.insertBefore(clone, track.firstChild);
        });
    }
    
    const cards = container.querySelectorAll('.service-card');
    
    let isDragging = false;
    let startX = 0;
    let startY = 0;
    let isScrolling = false;
    let isDragStarted = false;
    
    // Posições e física do carrossel (controle via LERP)
    let currentTranslate = 0;
    let targetTranslate = 0;
    let prevTranslate = 0;
    let velocity = 0;
    let lastX = 0;
    
    // Cache de variáveis de layout para performance (evita getBoundingClientRect no loop RAF)
    let cardWidth = 0;
    let gap = 0;
    let paddingLeft = 0;
    let viewportLeft = 0;
    let viewportWidth = 0;
    let minTransCached = 0;
    const maxTransCached = 0;
    let rafId = null;
    
    // Configurações do Carrossel (calculadas dinamicamente)
    let parallaxStrength = 110; // amplitude do movimento parallax em px
    
    const updateLayoutCache = () => {
        const card = track.querySelector('.service-card');
        if (!card) return;
        const vRect = viewport.getBoundingClientRect();
        viewportLeft = vRect.left;
        viewportWidth = vRect.width;
        cardWidth = card.getBoundingClientRect().width;
        const style = window.getComputedStyle(track);
        gap = parseFloat(style.gap) || 0;
        paddingLeft = parseFloat(style.paddingLeft) || 0;

        const trackWidth = track.scrollWidth;
        minTransCached = trackWidth <= viewportWidth ? 0 : -(trackWidth - viewportWidth);
        
        // Ajusta a força do parallax com base na largura do card para evitar que a imagem saia das bordas
        if (window.innerWidth <= 600) {
            parallaxStrength = cardWidth * 0.32;
        } else if (window.innerWidth <= 991) {
            parallaxStrength = cardWidth * 0.35;
        } else {
            parallaxStrength = 110;
        }
    };
    
    updateLayoutCache();
    
    const getSetWidth = () => {
        return (cardWidth + gap) * originalCount;
    };
    
    // Limites absolutos de arraste (usando cache)
    const getMinTranslate = () => minTransCached;
    const getMaxTranslate = () => maxTransCached;
    
    // Posiciona inicialmente no começo do conjunto original de cards (após as 3 repetições iniciais)
    const initialSetWidth = getSetWidth();
    currentTranslate = -initialSetWidth * repeatCount;
    targetTranslate = currentTranslate;
    prevTranslate = currentTranslate;
    
    // Eventos de Mouse e Toque para Arraste
    viewport.addEventListener('mousedown', dragStart);
    viewport.addEventListener('touchstart', dragStart, { passive: true });
    
    window.addEventListener('mousemove', dragMove);
    window.addEventListener('touchmove', dragMove, { passive: false });
    
    window.addEventListener('mouseup', dragEnd);
    window.addEventListener('touchend', dragEnd);
    window.addEventListener('blur', dragEnd);
    
    // Redimensionamento da Tela
    let resizeTimer = null;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            updateLayoutCache();
            const currentSetWidth = getSetWidth();
            currentTranslate = -currentSetWidth * repeatCount;
            targetTranslate = currentTranslate;
            prevTranslate = currentTranslate;
            updateTrackPosition();
            updateParallax();
        }, 100);
    });

    function dragStart(e) {
        // Permite arrastar apenas se o clique/toque for em cima de um card
        const card = e.target.closest('.service-card');
        if (!card) return;

        isDragging = true;
        isScrolling = false;
        isDragStarted = false;
        startX = getPositionX(e);
        startY = getPositionY(e);
        lastX = startX;
        velocity = 0;
        startAnimation();
    }

    function dragMove(e) {
        if (!isDragging) return;
        
        const currentX = getPositionX(e);
        const currentY = getPositionY(e);
        
        const diffX = currentX - startX;
        const diffY = currentY - startY;
        
        // Determina se é um scroll vertical ou arraste lateral nos primeiros pixels de movimento
        if (!isDragStarted && !isScrolling) {
            const absX = Math.abs(diffX);
            const absY = Math.abs(diffY);
            
            if (absY > absX && absY > 5) {
                isScrolling = true;
                isDragging = false;
                return;
            } else if (absX > absY && absX > 5) {
                isDragStarted = true;
            } else {
                return;
            }
        }
        
        if (isScrolling) {
            isDragging = false;
            return;
        }
        
        if (e.cancelable) {
            e.preventDefault();
        }
        
        const diff = currentX - startX;
        let target = prevTranslate + diff;
        
        // Efeito Elástico nos limites absolutos da lista estendida
        const minTrans = getMinTranslate();
        const maxTrans = getMaxTranslate();
        
        if (target > maxTrans) {
            const overflow = target - maxTrans;
            target = maxTrans + overflow * 0.35;
        } else if (target < minTrans) {
            const overflow = target - minTrans;
            target = minTrans + overflow * 0.35;
        }
        
        targetTranslate = target;
        
        // Calcula a velocidade do arraste
        velocity = currentX - lastX;
        lastX = currentX;
    }

    function dragEnd() {
        if (!isDragging) return;
        isDragging = false;
        
        // Adiciona inércia/glide baseada na velocidade do arraste
        targetTranslate += velocity * 8;
        
        // Garante os limites ao soltar
        const minTrans = getMinTranslate();
        const maxTrans = getMaxTranslate();
        if (targetTranslate > maxTrans) {
            targetTranslate = maxTrans;
        } else if (targetTranslate < minTrans) {
            targetTranslate = minTrans;
        }
        
        prevTranslate = targetTranslate;
    }

    function getPositionX(e) {
        return e.type.includes('mouse') ? e.clientX : e.touches[0].clientX;
    }

    function getPositionY(e) {
        return e.type.includes('mouse') ? e.clientY : e.touches[0].clientY;
    }
    
    function updateTrackPosition() {
        track.style.transform = `translate3d(${currentTranslate}px, 0, 0)`;
    }
    
    // Atualiza o efeito de Parallax Horizontal das imagens internas e aplica o deslocamento diagonal dos cards
    function updateParallax() {
        const viewportCenter = viewportLeft + viewportWidth / 2;
        const halfViewport = viewportWidth / 2 || 1;
        const stepSize = cardWidth + gap;
        const diagonalSlope = 0.055;
        
        for (let index = 0; index < cards.length; index++) {
            const cardEl = cards[index];
            const cardLeft = viewportLeft + paddingLeft + currentTranslate + index * stepSize;
            const cardCenter = cardLeft + cardWidth / 2;

            // Pula atualização de cards muito distantes fora da tela para economizar GPU/CPU
            if (cardLeft + cardWidth < viewportLeft - viewportWidth || cardLeft > viewportLeft + viewportWidth * 2) {
                continue;
            }
            
            let relativeDist = (cardCenter - viewportCenter) / halfViewport;
            if (relativeDist < -2.0) relativeDist = -2.0;
            else if (relativeDist > 2.0) relativeDist = 2.0;
            
            const parallaxOffset = -relativeDist * parallaxStrength;
            
            const img = cardEl.querySelector('.service-card-img');
            if (img) {
                img.style.transform = `translate3d(${parallaxOffset}px, 0, 0)`;
            }
            
            const distFromCenter = cardCenter - viewportCenter;
            const diagonalY = distFromCenter * diagonalSlope;
            cardEl.style.transform = `translate3d(0, ${diagonalY}px, 0)`;
        }
    }
    
    function startAnimation() {
        if (!rafId) {
            rafId = requestAnimationFrame(animate);
        }
    }

    // Loop de Animação sob demanda (para automaticamente quando o carrossel estabiliza)
    function animate() {
        const damping = isDragging ? 0.24 : 0.1;
        const diff = targetTranslate - currentTranslate;
        currentTranslate += diff * damping;
        
        if (!isDragging) {
            if (currentTranslate > maxTransCached) currentTranslate = maxTransCached;
            if (currentTranslate < minTransCached) currentTranslate = minTransCached;
        }
        
        updateTrackPosition();
        updateParallax();
        
        if (isDragging || Math.abs(targetTranslate - currentTranslate) > 0.15) {
            rafId = requestAnimationFrame(animate);
        } else {
            currentTranslate = targetTranslate;
            updateTrackPosition();
            updateParallax();
            rafId = null;
        }
    }
    
    // Posicionamento inicial único sem loop infinito ocioso
    updateTrackPosition();
    updateParallax();

    // Cria um IntersectionObserver dedicado para controlar a animação de entrada e saída repetitiva.
    // Sempre que o carrossel entra na tela, ativa as classes de reveal e remove após 2.2s.
    // Sempre que sai da tela, remove as classes para que a animação reinicie no próximo scroll.
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                container.classList.add('active');
                container.classList.remove('revealed');
                
                // Aguarda a conclusão da animação de entrada para liberar o hover
                setTimeout(() => {
                    if (container.classList.contains('active')) {
                        container.classList.add('revealed');
                    }
                }, 2200);
            } else {
                container.classList.remove('active');
                container.classList.remove('revealed');
            }
        });
    }, {
        root: null,
        threshold: 0.05, // Dispara com 5% de visibilidade
        rootMargin: "0px 0px -50px 0px"
    });
    
    revealObserver.observe(container);
}


/* --- Seção: manifesto --- */
// manifesto.js

document.addEventListener('DOMContentLoaded', () => {
    initManifestoParallax();
});

function initManifestoParallax() {
    const manifestoSection = document.getElementById('manifesto');
    if (!manifestoSection) return;
    
    const parallaxImages = manifestoSection.querySelectorAll('.manifesto-image-wrapper');
    
    let isTicking = false;
    
    const handleScroll = () => {
        if (!isTicking) {
            window.requestAnimationFrame(() => {
                applyParallax();
                isTicking = false;
            });
            isTicking = true;
        }
    };
    
    function applyParallax() {
        // Desativa parallax em telas mobile (991px ou menor)
        if (window.innerWidth < 992) {
            parallaxImages.forEach(img => {
                img.style.transform = '';
            });
            return;
        }
        
        const rect = manifestoSection.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        
        // Verifica se a seção está visível na tela
        if (rect.top < viewportHeight && rect.bottom > 0) {
            // Calcula o centro da seção e o centro da tela
            const sectionCenter = rect.top + rect.height / 2;
            const screenCenter = viewportHeight / 2;
            
            // Distância em pixels entre o centro da seção e o centro da tela
            const relativeOffset = sectionCenter - screenCenter;
            
            parallaxImages.forEach(img => {
                const speed = parseFloat(img.getAttribute('data-parallax-speed')) || 0;
                
                // Aplica a translação vertical baseada no scroll e na velocidade definida
                const yOffset = relativeOffset * speed;
                
                // Mantém o alinhamento da imagem e move no eixo Y
                img.style.transform = `translate3d(0, ${yOffset}px, 0)`;
            });
        }
    }
    
    // Só escuta scroll quando a seção está próxima/visível na tela
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                window.addEventListener('scroll', handleScroll, { passive: true });
                applyParallax();
            } else {
                window.removeEventListener('scroll', handleScroll);
            }
        });
    }, { rootMargin: '100px 0px' });

    observer.observe(manifestoSection);
    window.addEventListener('resize', applyParallax, { passive: true });
    
    // Executa uma vez no início
    applyParallax();
}


/* --- Seção: portfolio --- */
// portfolio.js

document.addEventListener('DOMContentLoaded', () => {
    initPortfolioSlider();
});

function initPortfolioSlider() {
    const sliderContainer = document.querySelector('.comparison-slider');
    if (!sliderContainer) return;
    
    const input = sliderContainer.querySelector('.slider-input');
    if (!input) return;
    
    let targetValue = 50;
    let currentValue = 50;
    const damping = 0.14; // Fator de amortecimento (menor = mais lento/elástico)
    let animationID = null;
    
    // Atualiza o valor alvo com base na rolagem/arraste do input
    input.addEventListener('input', (e) => {
        targetValue = parseFloat(e.target.value);
        
        // Garante que o loop de animação esteja rodando
        if (!animationID) {
            animate();
        }
    });

    // Função para tratar a posição do arraste e toque (usando cache de rect para evitar reflow)
    let cachedRect = null;
    function refreshRect() {
        cachedRect = sliderContainer.getBoundingClientRect();
    }
    window.addEventListener('resize', refreshRect, { passive: true });

    function handleMove(clientX) {
        if (!cachedRect) refreshRect();
        const positionX = clientX - cachedRect.left;
        let percent = (positionX / (cachedRect.width || 1)) * 100;
        
        if (percent < 0) percent = 0;
        if (percent > 100) percent = 100;
        
        targetValue = percent;
        input.value = percent; // Atualiza o input invisível por acessibilidade
        
        if (!animationID) {
            animate();
        }
    }

    // Eventos de toque diretos para iOS / Android
    sliderContainer.addEventListener('touchstart', (e) => {
        refreshRect();
        if (e.touches && e.touches[0]) {
            handleMove(e.touches[0].clientX);
        }
    }, { passive: true });

    sliderContainer.addEventListener('touchmove', (e) => {
        if (e.touches && e.touches[0]) {
            handleMove(e.touches[0].clientX);
            if (e.cancelable) {
                e.preventDefault();
            }
        }
    }, { passive: false });

    // Eventos de mouse diretos para melhor responsividade no desktop (opcional, mas complementa o input)
    let isDragging = false;
    
    sliderContainer.addEventListener('mousedown', (e) => {
        refreshRect();
        isDragging = true;
        handleMove(e.clientX);
    });

    window.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        handleMove(e.clientX);
    });

    window.addEventListener('mouseup', () => {
        isDragging = false;
    });
    
    function animate() {
        // Diferença entre o valor atual e o alvo
        const diff = targetValue - currentValue;
        
        // Se a diferença for minúscula, interrompe o loop para economizar CPU
        if (Math.abs(diff) < 0.01) {
            currentValue = targetValue;
            sliderContainer.style.setProperty('--value', `${currentValue}%`);
            animationID = null;
            return;
        }
        
        // Interpolação linear (LERP) para suavidade física analógica
        currentValue += diff * damping;
        
        // Atualiza a variável CSS no elemento
        sliderContainer.style.setProperty('--value', `${currentValue}%`);
        
        // Continua o loop de animação
        animationID = requestAnimationFrame(animate);
    }
    
    // Dispara a animação inicial para alinhar na posição 50%
    animate();
}


/* --- Seção: care --- */
// care.js

document.addEventListener('DOMContentLoaded', () => {
    initCareScrollEffect();
});

/**
 * Efeito dinâmico no mobile para fazer os cartões sumirem em fade-out e blur-in
 * quando passam por trás das escritas fixas da coluna esquerda.
 */
function initCareScrollEffect() {
    const careSection = document.getElementById('cuidados');
    if (!careSection) return;

    const leftCol = careSection.querySelector('.care-left-col');
    const cards = careSection.querySelectorAll('.care-card');
    
    if (!leftCol || cards.length === 0) return;

    let ticking = false;

    const onScroll = () => {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(() => {
                handleCareScroll();
                ticking = false;
            });
        }
    };

    // Ativa/desativa o scroll listener dependendo se a seção está visível na tela
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                window.addEventListener('scroll', onScroll, { passive: true });
                handleCareScroll();
            } else {
                window.removeEventListener('scroll', onScroll);
            }
        });
    }, { threshold: 0.05 });

    sectionObserver.observe(careSection);

    function handleCareScroll() {
        // Aplica o efeito somente em telas mobile (largura menor ou igual a 576px)
        if (window.innerWidth > 576) {
            cards.forEach(card => {
                card.style.opacity = '';
                card.style.transform = '';
            });
            return;
        }

        const leftRect = leftCol.getBoundingClientRect();
        const fadeStart = leftRect.bottom + 35; 
        const fadeDistance = 65;

        cards.forEach(card => {
            const cardRect = card.getBoundingClientRect();
            const distance = fadeStart - cardRect.top;

            if (distance > 0) {
                const ratio = Math.max(0, 1 - (distance / fadeDistance));
                card.style.opacity = ratio;
                card.style.transform = `scale(${0.96 + ratio * 0.04}) translate3d(0, ${-12 * (1 - ratio)}px, 0)`;
            } else {
                card.style.opacity = 1;
                card.style.transform = 'scale(1) translate3d(0, 0, 0)';
            }
        });
    }

    window.addEventListener('resize', onScroll, { passive: true });
}


/* --- Seção: booking --- */
// booking.js

const SUPABASE_URL = 'https://lmkmgyxeqkkicywahhfs.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imxta21neXhlcWtraWN5d2FoaGZzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc0OTE2MDcsImV4cCI6MjA5MzA2NzYwN30.MVk7zdKpBKmQ3Vgp9iyj6Yy9yK1k3q5xmhcvYSrmoRg';
const TENANT_SLUG = 'vora';

let supabaseClient = null;
let tenantId = null;
let timezone = 'America/Sao_Paulo';

// Estado do Agendamento Atual
const state = {
    currentPaneIndex: 0,
    selectedService: null,
    selectedStaffId: null, // ID do profissional ou 'any'
    selectedDate: '', // Format: YYYY-MM-DD
    selectedSlot: '',
    finalStaffId: null, // ID real do profissional que receberá a reserva no final
    viewDate: new Date(), // Para controle do calendário
    turnstileToken: '',
    turnstileRendered: false,
    slotsMap: {}, // Mapeia { '10:00': [staff_id1, staff_id2] }
    activeStaffList: [] // Lista de profissionais ativas qualificadas para o serviço atual
};

document.addEventListener('DOMContentLoaded', () => {
    initBookingWidget();
});

// Helper para sanitizar strings contra XSS
function escapeHTML(str) {
    if (!str) return '';
    return str.toString()
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// Helpers de Fuso Horário
function getNowInTimezoneParts(tz) {
    const now = new Date();
    const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: tz || 'America/Sao_Paulo',
        year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
    });
    const parts = formatter.formatToParts(now).reduce((acc, part) => {
        acc[part.type] = part.value;
        return acc;
    }, {});
    return {
        date: `${parts.year}-${parts.month}-${parts.day}`,
        time: `${parts.hour}:${parts.minute}`
    };
}

function convertToISOInTimezone(dateStr, timeStr, tz) {
    const local = new Date(`${dateStr}T${timeStr}`);
    const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: tz,
        year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
    });
    const parts = formatter.formatToParts(local).reduce((acc, part) => {
        acc[part.type] = part.value;
        return acc;
    }, {});
    const tzDate = new Date(`${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}:${parts.second}`);
    const diff = local.getTime() - tzDate.getTime();
    return new Date(local.getTime() + diff).toISOString();
}

// Carrega a biblioteca Supabase dinamicamente se necessário
async function loadSupabaseLib() {
    if (typeof supabase === 'undefined') {
        return new Promise((resolve) => {
            const script = document.createElement('script');
            script.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
            script.onload = resolve;
            document.head.appendChild(script);
        });
    }
}

// Carrega o script do Cloudflare Turnstile dinamicamente se necessário
function loadTurnstileLib() {
    if (!document.querySelector('script[src*="turnstile/v0/api.js"]')) {
        const turnstileScript = document.createElement('script');
        turnstileScript.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
        turnstileScript.async = true;
        turnstileScript.defer = true;
        document.head.appendChild(turnstileScript);
    }
}

async function initBookingWidget() {
    const widget = document.getElementById('booking-widget-container');
    if (!widget) return;

    // Elementos da Interface VÖRA
    const panes = widget.querySelectorAll('.widget-pane');
    const steps = widget.querySelectorAll('.widget-steps-indicator .step');
    const btnPane1Next = document.getElementById('btn-pane1-next');
    const btnPane2Next = document.getElementById('btn-pane2-next');
    const btnPane3Next = document.getElementById('btn-pane3-next');
    const submitBtn = document.getElementById('btn-finish-booking');
    const backBtns = widget.querySelectorAll('.btn-back-pane');
    
    const successModal = document.getElementById('success-modal');
    const closeModalBtn = document.getElementById('btn-close-success-modal');
    
    // Inputs
    const nameInput = document.getElementById('client-name');
    const whatsappInput = document.getElementById('client-whatsapp');
    const emailInput = document.getElementById('client-email');
    
    // Resumo do Modal
    const summaryTechnique = document.getElementById('summary-technique');
    const summaryDate = document.getElementById('summary-date');
    const summaryTime = document.getElementById('summary-time');

    // Helper para scroll suave nativo sem conflito com CSS scroll-behavior: smooth
    const smoothScrollToElement = (element, _duration = 900, offset = 0) => {
        if (!element) return;
        const targetPosition = Math.max(0, element.getBoundingClientRect().top + window.scrollY - offset);
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    };

    const updateStepStyles = () => {
        steps.forEach((step, index) => {
            let isEnabled = false;
            if (index === 0) {
                isEnabled = true;
            } else if (index === 1) {
                isEnabled = !!state.selectedService;
            } else if (index === 2) {
                isEnabled = !!state.selectedService && !!state.selectedStaffId;
            } else if (index === 3) {
                isEnabled = !!state.selectedService && !!state.selectedStaffId && !!state.selectedDate && !!state.selectedSlot;
            }
            step.classList.toggle('clickable', isEnabled);
        });
    };

    // Navegação entre painéis
    const showPane = (index) => {
        panes.forEach((pane, i) => {
            pane.classList.toggle('active', i === index);
        });
        steps.forEach((step, i) => {
            step.classList.toggle('active', i <= index);
        });
        state.currentPaneIndex = index;

        updateStepStyles();

        // Scroll suave automático para o topo do card (widget de agendamento)
        const widgetContainer = document.getElementById('booking-widget-container');
        if (widgetContainer) {
            smoothScrollToElement(widgetContainer, 400, 100); // 400ms de scroll com 100px de folga para o menu fixo
        }
    };

    steps.forEach((step, index) => {
        step.addEventListener('click', () => {
            let canNavigate = false;
            if (index === 0) {
                canNavigate = true;
            } else if (index === 1) {
                canNavigate = !!state.selectedService;
            } else if (index === 2) {
                canNavigate = !!state.selectedService && !!state.selectedStaffId;
            } else if (index === 3) {
                canNavigate = !!state.selectedService && !!state.selectedStaffId && !!state.selectedDate && !!state.selectedSlot;
            }

            if (canNavigate) {
                showPane(index);
                if (index === 1) {
                    loadStaff();
                } else if (index === 2) {
                    renderCalendar();
                } else if (index === 3) {
                    initTurnstile();
                }
            }
        });
    });

    updateStepStyles();

    backBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (state.currentPaneIndex > 0) {
                showPane(state.currentPaneIndex - 1);
            }
        });
    });

    btnPane1Next.addEventListener('click', () => {
        if (state.selectedService) {
            showPane(1);
            loadStaff();
        }
    });

    btnPane2Next.addEventListener('click', () => {
        if (state.selectedStaffId) {
            showPane(2);
            renderCalendar();
        }
    });

    btnPane3Next.addEventListener('click', () => {
        if (state.selectedDate && state.selectedSlot) {
            showPane(3);
            initTurnstile();
        }
    });

    // --- Inicialização do Supabase ---
    try {
        await loadSupabaseLib();
        loadTurnstileLib();

        supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
        
        // Buscar dados do Tenant
        const { data: tenantData, error: tenantError } = await supabaseClient
            .from('tenants')
            .select('id, timezone')
            .eq('slug', TENANT_SLUG)
            .single();

        if (tenantError || !tenantData) {
            console.error("Erro ao carregar tenant no Supabase da Slotty:", tenantError);
            return;
        }

        tenantId = tenantData.id;
        timezone = tenantData.timezone || 'America/Sao_Paulo';

        // Carregar os serviços reais da Slotty
        await loadServices();
    } catch (err) {
        console.error("Erro durante a inicialização do widget Slotty:", err);
    }

    async function loadServices() {
        const container = document.getElementById('technique-options-container');
        if (!container) return;

        const { data: services, error: servicesError } = await supabaseClient
            .from('services')
            .select('*')
            .eq('tenant_id', tenantId)
            .eq('is_active', true)
            .is('deleted_at', null)
            .order('name', { ascending: true });

        if (servicesError) {
            container.innerHTML = `<div style="text-align:center; padding:30px; color:#ff6b6b;">${window.voraT('booking.pane1.error')}</div>`;
            return;
        }

        if (!services || services.length === 0) {
            container.innerHTML = `<div style="text-align:center; padding:30px; color:rgba(31, 31, 31, 0.5);">${window.voraT('booking.pane1.empty')}</div>`;
            return;
        }

        container.innerHTML = '';
        services.forEach(svc => {
            const label = document.createElement('label');
            label.className = 'technique-option-card';
            
            const hrs = Math.floor(svc.duration_minutes / 60);
            const mins = svc.duration_minutes % 60;
            const durationText = hrs > 0 ? `${hrs}h${mins > 0 ? ` ${mins}min` : ''}` : `${mins}min`;

            label.innerHTML = `
                <input type="radio" name="booking-technique" value="${svc.id}">
                <span class="option-custom-radio"></span>
                <div class="option-info">
                    <span class="option-name">${escapeHTML(svc.name)}</span>
                    <span class="option-meta">${durationText} • R$ ${svc.price.toFixed(2)}</span>
                </div>
            `;

            label.addEventListener('click', () => {
                state.selectedService = svc;
                // Reseta escolhas subsequentes
                state.selectedStaffId = null;
                state.selectedDate = '';
                state.selectedSlot = '';
                state.finalStaffId = null;
                btnPane2Next.disabled = true;
                btnPane3Next.disabled = true;

                container.querySelectorAll('.technique-option-card').forEach(card => card.classList.remove('active-card'));
                label.classList.add('active-card');

                const radio = label.querySelector('input[type="radio"]');
                if (radio) radio.checked = true;

                btnPane1Next.disabled = false;

                // Avanço automático com delay curtíssimo (80ms)
                setTimeout(() => {
                    showPane(1);
                    loadStaff();
                }, 80);
            });

            container.appendChild(label);
        });
    }

    // --- Carregamento Dinâmico de Profissionais ---
    async function loadStaff() {
        const container = document.getElementById('staff-options-container');
        if (!container) return;

        container.innerHTML = `<div style="text-align:center; padding:30px; color:rgba(31, 31, 31, 0.5); font-family:var(--font-body); font-size:0.95rem;">${window.voraT('booking.pane2.loading')}</div>`;

        try {
            // Buscar profissionais vinculadas ao serviço selecionado
            const { data: staffServices, error: staffSvcError } = await supabaseClient
                .from('staff_services')
                .select('staff:staff_id ( id, name, avatar_url, is_active, deleted_at )')
                .eq('service_id', state.selectedService.id)
                .eq('tenant_id', tenantId);

            if (staffSvcError) throw staffSvcError;

            state.activeStaffList = staffServices
                .map(item => item.staff)
                .filter(s => s && s.is_active && !s.deleted_at);

            if (state.activeStaffList.length === 0) {
                container.innerHTML = `<div style="text-align:center; padding:30px; color:rgba(31, 31, 31, 0.5);">${window.voraT('booking.pane2.empty')}</div>`;
                return;
            }

            container.innerHTML = '';

            // Adicionar cada profissional individual
            state.activeStaffList.forEach(stf => {
                const label = document.createElement('label');
                label.className = 'technique-option-card';

                const avatarHtml = stf.avatar_url 
                    ? `<img src="${stf.avatar_url}" style="width:40px; height:40px; border-radius:50%; object-fit:cover; margin-right:1.2rem; flex-shrink:0;">`
                    : `<div style="width:40px; height:40px; border-radius:50%; background:rgba(187,163,135,0.12); color:var(--color-primary); display:flex; align-items:center; justify-content:center; font-weight:700; margin-right:1.2rem; flex-shrink:0;">${escapeHTML(stf.name).charAt(0)}</div>`;

                label.innerHTML = `
                    <input type="radio" name="booking-staff" value="${stf.id}">
                    <span class="option-custom-radio"></span>
                    ${avatarHtml}
                    <div class="option-info">
                        <span class="option-name">${escapeHTML(stf.name)}</span>
                        <span class="option-meta" data-i18n="booking.staffRole">${window.voraT('booking.staffRole')}</span>
                    </div>
                `;

                label.addEventListener('click', () => {
                    state.selectedStaffId = stf.id;
                    state.selectedDate = '';
                    state.selectedSlot = '';
                    btnPane3Next.disabled = true;

                    container.querySelectorAll('.technique-option-card').forEach(card => card.classList.remove('active-card'));
                    label.classList.add('active-card');

                    const radio = label.querySelector('input[type="radio"]');
                    if (radio) radio.checked = true;

                    btnPane2Next.disabled = false;

                    // Avanço automático com delay curtíssimo (80ms)
                    setTimeout(() => {
                        showPane(2);
                        renderCalendar();
                    }, 80);
                });

                container.appendChild(label);
            });

        } catch (err) {
            console.error(err);
            container.innerHTML = `<div style="text-align:center; padding:30px; color:#ff6b6b;">${window.voraT('booking.pane2.error')}</div>`;
        }
    }

    // --- Renderização Dinâmica do Calendário ---
    function renderCalendar() {
        const grid = document.getElementById('calendar-dates-grid');
        const monthYearSpan = document.getElementById('calendar-month-year');
        const daysHeader = document.getElementById('calendar-days-header');
        if (!grid || !monthYearSpan) return;

        if (daysHeader && window.VORA_I18N) {
            const shortDays = window.VORA_I18N.getArray('daysShort');
            daysHeader.innerHTML = shortDays.map(d => `<span>${d}</span>`).join('');
        }

        const month = state.viewDate.getMonth();
        const year = state.viewDate.getFullYear();
        const monthNames = window.VORA_I18N ? window.VORA_I18N.getArray('months') : [
            "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
            "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
        ];

        monthYearSpan.textContent = `${monthNames[month]} ${year}`;

        const firstDayIndex = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        const nowParts = getNowInTimezoneParts(timezone);
        const todayStr = nowParts.date;

        let html = '';

        const prevMonthDays = new Date(year, month, 0).getDate();
        for (let i = firstDayIndex - 1; i >= 0; i--) {
            html += `<span class="day disabled">${prevMonthDays - i}</span>`;
        }

        for (let day = 1; day <= daysInMonth; day++) {
            const dStr = `${year}-${(month + 1).toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
            const isPast = dStr < todayStr;
            const isSelected = dStr === state.selectedDate;
            const isToday = dStr === todayStr;

            const classes = [];
            if (isPast) classes.push('disabled');
            if (isSelected) classes.push('active');
            if (isToday && !isSelected) classes.push('today');

            html += `<span class="day ${classes.join(' ')}" data-date="${dStr}">${day}</span>`;
        }

        grid.innerHTML = html;

        grid.querySelectorAll('.day:not(.disabled)').forEach(dayEl => {
            dayEl.addEventListener('click', () => {
                grid.querySelectorAll('.day').forEach(el => el.classList.remove('active'));
                dayEl.classList.add('active');
                
                const clickedDate = dayEl.getAttribute('data-date');
                selectDate(clickedDate);
            });
        });
    }

    document.getElementById('cal-prev').onclick = (e) => {
        e.preventDefault();
        const now = new Date();
        const minDate = new Date(now.getFullYear(), now.getMonth(), 1);
        const targetDate = new Date(state.viewDate.getFullYear(), state.viewDate.getMonth() - 1, 1);
        if (targetDate >= minDate) {
            state.viewDate.setMonth(state.viewDate.getMonth() - 1);
            renderCalendar();
        }
    };

    document.getElementById('cal-next').onclick = (e) => {
        e.preventDefault();
        state.viewDate.setMonth(state.viewDate.getMonth() + 1);
        renderCalendar();
    };

    function updateSelectedDateHeader() {
        const slotHeader = document.getElementById('timeslots-header');
        if (!slotHeader) return;
        if (!state.selectedDate) {
            slotHeader.textContent = window.voraT('booking.selectDate');
            return;
        }
        const dateObj = new Date(`${state.selectedDate}T00:00:00`);
        const dayNames = window.VORA_I18N ? window.VORA_I18N.getArray('daysLong') : ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
        const dayName = dayNames[dateObj.getDay()];
        const formattedDate = state.selectedDate.split('-').reverse().slice(0, 2).join('/');
        slotHeader.textContent = window.voraT('booking.availableSlots', { day: dayName, date: formattedDate });
    }

    async function selectDate(dStr) {
        state.selectedDate = dStr;
        state.selectedSlot = '';
        state.finalStaffId = null;
        btnPane3Next.disabled = true;

        updateSelectedDateHeader();

        await updateAvailableSlots();
    }

    // --- Cálculo e Renderização dos Slots ---
    async function updateAvailableSlots() {
        const grid = document.getElementById('timeslots-grid');
        if (!grid) return;

        if (!state.selectedDate || !state.selectedService || !state.selectedStaffId) {
            grid.innerHTML = `<div style="text-align:center; padding:20px; color:rgba(31, 31, 31, 0.4);">${window.voraT('booking.selectDateCalendar')}</div>`;
            return;
        }

        grid.innerHTML = '<div style="grid-column:1/-1; text-align:center; padding:20px;"><div style="display:inline-block; width:20px; height:20px; border:2px solid rgba(187,163,135,0.2); border-top-color:var(--color-primary); border-radius:50%; animation:spin 0.8s linear infinite;"></div></div>';

        try {
            const dateObj = new Date(`${state.selectedDate}T00:00:00`);
            const dayOfWeek = dateObj.getDay();
            const duration = state.selectedService.duration_minutes;

            // 1. Filtrar lista de profissionais de acordo com a seleção da cliente
            const staffToQuery = state.activeStaffList.filter(s => s.id === state.selectedStaffId);

            if (staffToQuery.length === 0) {
                grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:20px; color:rgba(31, 31, 31, 0.5);">${window.voraT('booking.staffUnavailable')}</div>`;
                return;
            }

            // 2. Buscar horas de funcionamento
            const { data: bh, error: bhError } = await supabaseClient
                .from('business_hours')
                .select('*')
                .eq('tenant_id', tenantId)
                .eq('day_of_week', dayOfWeek)
                .single();

            if (bhError || !bh || bh.is_closed) {
                grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:20px; color:var(--color-primary);">${window.voraT('booking.closedDay')}</div>`;
                return;
            }

            // 3. Obter slots por profissional
            const staffSlotsPromises = staffToQuery.map(async (stf) => {
                const [shRes, appRes] = await Promise.all([
                    supabaseClient.from('staff_working_hours').select('*').eq('tenant_id', tenantId).eq('staff_id', stf.id).eq('day_of_week', dayOfWeek).maybeSingle(),
                    supabaseClient.from('appointments').select('start_time, end_time, status').eq('tenant_id', tenantId).eq('staff_id', stf.id).gte('start_time', `${state.selectedDate}T00:00:00`).lte('start_time', `${state.selectedDate}T23:59:59`).is('deleted_at', null)
                ]);

                const sh = shRes.data;
                const appointments = (appRes.data || []).filter(app => app.status !== 'cancelled');

                if (sh && sh.is_closed) {
                    return { staffId: stf.id, slots: [], isClosed: true };
                }

                let openTime = bh.open_time || '09:00';
                let closeTime = bh.close_time || '18:00';
                if (sh) {
                    if (sh.open_time > openTime) openTime = sh.open_time;
                    if (sh.close_time < closeTime) closeTime = sh.close_time;
                }

                const nowParts = getNowInTimezoneParts(timezone);
                const isToday = state.selectedDate === nowParts.date;
                const currentTimeStr = nowParts.time;

                const slots = [];
                let current = new Date(`${state.selectedDate}T${openTime}`);
                const endLimit = new Date(`${state.selectedDate}T${closeTime}`);

                while (current < endLimit) {
                    const sStart = current.toTimeString().substring(0, 5);
                    const sEnd = new Date(current.getTime() + duration * 60000);
                    const sEndStr = sEnd.toTimeString().substring(0, 5);

                    if (sEnd <= endLimit) {
                        if (isToday && sStart <= currentTimeStr) {
                            current = new Date(current.getTime() + 30 * 60000);
                            continue;
                        }

                        const isBusy = appointments.some(app => {
                            const aStart = new Date(app.start_time).toTimeString().substring(0, 5);
                            const aEnd = new Date(app.end_time).toTimeString().substring(0, 5);
                            return (sStart < aEnd && sEndStr > aStart);
                        });

                        const isBreak = [...(bh.breaks || []), ...(sh?.breaks || [])].some(brk => (sStart < brk.end.substring(0, 5) && sEndStr > brk.start.substring(0, 5)));

                        if (!isBusy && !isBreak) {
                            slots.push(sStart);
                        }
                    }
                    current = new Date(current.getTime() + 30 * 60000);
                }
                return { staffId: stf.id, slots, isClosed: false };
            });

            const staffSlotsResults = await Promise.all(staffSlotsPromises);

            // 4. Consolidar os slots livres
            state.slotsMap = {};
            let isStaffClosed = false;
            staffSlotsResults.forEach(res => {
                if (!res) return;
                if (res.isClosed) {
                    isStaffClosed = true;
                }
                if (!res.slots) return;
                res.slots.forEach(slot => {
                    if (!state.slotsMap[slot]) state.slotsMap[slot] = [];
                    state.slotsMap[slot].push(res.staffId);
                });
            });

            const availableSlots = Object.keys(state.slotsMap).sort();

            grid.innerHTML = '';
            if (isStaffClosed) {
                grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:20px; color:var(--color-primary);">${window.voraT('booking.staffClosedDay')}</div>`;
            } else if (availableSlots.length === 0) {
                grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:20px; color:rgba(31, 31, 31, 0.5);">${window.voraT('booking.noSlots')}</div>`;
            } else {
                availableSlots.forEach(slot => {
                    const btn = document.createElement('button');
                    btn.type = 'button';
                    btn.className = `timeslot ${state.selectedSlot === slot ? 'active' : ''}`;
                    btn.textContent = slot;

                    btn.onclick = () => {
                        state.selectedSlot = slot;
                        // Habilitar a primeira profissional livre para este horário
                        state.finalStaffId = state.slotsMap[slot][0];

                        grid.querySelectorAll('.timeslot').forEach(b => b.classList.remove('active'));
                        btn.classList.add('active');

                        btnPane3Next.disabled = false;

                        // Avanço automático com delay curtíssimo (80ms)
                        setTimeout(() => {
                            showPane(3);
                            initTurnstile();
                        }, 80);
                    };

                    grid.appendChild(btn);
                });
            }

        } catch (e) {
            console.error(e);
            grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:20px; color:#ff6b6b;">${window.voraT('booking.slotsError')}</div>`;
        }
    }

    // --- Formulário & Validação Reativa ---
    const validateField = (input) => {
        const wrapper = input.closest('.input-wrapper');
        if (!wrapper) return false;

        const val = input.value.trim();
        let isValid = false;

        if (input.id === 'client-name') {
            const nameParts = val.split(/\s+/).filter(part => part.length >= 2);
            isValid = nameParts.length >= 2;
        } else if (input.id === 'client-whatsapp') {
            const digits = val.replace(/\D/g, '');
            isValid = digits.length === 10 || digits.length === 11;
        } else if (input.id === 'client-email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            isValid = emailRegex.test(val);
        }

        const errorEl = wrapper.parentElement.querySelector('.error-message');

        if (isValid) {
            wrapper.classList.add('success');
            wrapper.classList.remove('error');
            if (errorEl) errorEl.style.display = 'none';
        } else {
            wrapper.classList.remove('success');
            if (val.length > 0) {
                wrapper.classList.add('error');
                if (errorEl) errorEl.style.display = 'block';
            } else {
                wrapper.classList.remove('error');
                if (errorEl) errorEl.style.display = 'none';
            }
        }
        return isValid;
    };

    const validateForm = () => {
        const isNameVal = validateField(nameInput);
        const isWhatsappVal = validateField(whatsappInput);
        const isEmailVal = validateField(emailInput);
        const hasTurnstile = !!state.turnstileToken;

        submitBtn.disabled = !(isNameVal && isWhatsappVal && isEmailVal && hasTurnstile);
    };

    [nameInput, whatsappInput, emailInput].forEach(input => {
        if (!input) return;
        input.addEventListener('input', () => {
            validateField(input);
            validateForm();
        });
        input.addEventListener('blur', () => {
            validateField(input);
            validateForm();
        });
    });

    // Máscara de telefone
    if (whatsappInput) {
        whatsappInput.addEventListener('keypress', (e) => {
            if (e.key !== 'Enter' && isNaN(e.key)) {
                e.preventDefault();
            }
        });
        whatsappInput.addEventListener('input', (e) => {
            let x = e.target.value.replace(/\D/g, '').match(/(\d{0,2})(\d{0,5})(\d{0,4})/);
            e.target.value = !x[2] ? x[1] : '(' + x[1] + ') ' + x[2] + (x[3] ? '-' + x[3] : '');
        });
    }

    // --- Cloudflare Turnstile ---
    function initTurnstile() {
        if (state.turnstileRendered) return;

        setTimeout(() => {
            if (window.turnstile && document.getElementById('cf-turnstile-container')) {
                const isLocal = !window.location.hostname || 
                                window.location.hostname === 'localhost' || 
                                window.location.hostname === '127.0.0.1';
                const sitekey = isLocal ? '1x00000000000000000000AA' : '0x4AAAAAADQxpMsRW9zFdvyn';

                window.turnstile.render('#cf-turnstile-container', {
                    sitekey: sitekey,
                    callback: function(token) {
                        state.turnstileToken = token;
                        validateForm();
                    },
                    'error-callback': function() {
                        state.turnstileToken = '';
                        validateForm();
                    },
                    'expired-callback': function() {
                        state.turnstileToken = '';
                        validateForm();
                    }
                });
                state.turnstileRendered = true;
            }
        }, 200);
    }

    // --- Envio Final ---
    if (submitBtn) {
        submitBtn.addEventListener('click', async (e) => {
            e.preventDefault();

            const isNameVal = validateField(nameInput);
            const isWhatsappVal = validateField(whatsappInput);
            const isEmailVal = validateField(emailInput);
            if (!isNameVal || !isWhatsappVal || !isEmailVal || !state.turnstileToken) {
                alert(window.voraT('booking.form.alertInvalid'));
                return;
            }

            const origText = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = `<span class="btn-text-magnetic">${window.voraT('booking.form.processing')}</span>`;

            try {
                const startISO = convertToISOInTimezone(state.selectedDate, state.selectedSlot, timezone);
                const startDate = new Date(startISO);
                const endDate = new Date(startDate.getTime() + state.selectedService.duration_minutes * 60000);
                const endISO = endDate.toISOString();

                const fullName = nameInput.value.trim();
                const nameParts = fullName.split(' ');
                const fname = nameParts[0] || '';
                const lname = nameParts.slice(1).join(' ') || 'Lash';

                const rawWhatsapp = whatsappInput.value.replace(/\D/g, '');

                const response = await fetch(`${SUPABASE_URL}/functions/v1/submit-booking`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`
                    },
                    body: JSON.stringify({
                        tenant_slug: TENANT_SLUG,
                        staff_id: state.finalStaffId,
                        date: state.selectedDate,
                        start_time: startISO,
                        end_time: endISO,
                        service_ids: [state.selectedService.id],
                        customer_name: `${fname} ${lname}`,
                        customer_email: emailInput.value.trim().toLowerCase(),
                        customer_phone: rawWhatsapp,
                        turnstile_token: state.turnstileToken
                    })
                });

                const result = await response.json();
                if (!response.ok) {
                    throw new Error(result.error || 'Erro na resposta do servidor.');
                }

                if (summaryTechnique) summaryTechnique.textContent = state.selectedService.name;
                
                const dateObj = new Date(`${state.selectedDate}T00:00:00`);
                const dayNames = window.VORA_I18N ? window.VORA_I18N.getArray('daysLong') : ["Domingo", "Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"];
                const monthNames = window.VORA_I18N ? window.VORA_I18N.getArray('months') : ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
                const dayNum = dateObj.getDate();
                const monthName = monthNames[dateObj.getMonth()];
                if (summaryDate) {
                    const ofWord = window.voraT('booking.dateOf');
                    summaryDate.textContent = ofWord
                        ? `${dayNames[dateObj.getDay()]}, ${dayNum.toString().padStart(2, '0')} ${ofWord} ${monthName}`
                        : `${dayNames[dateObj.getDay()]}, ${monthName} ${dayNum.toString().padStart(2, '0')}`;
                }
                
                if (summaryTime) summaryTime.textContent = state.selectedSlot;

                if (successModal) {
                    successModal.classList.add('open');
                    document.body.style.overflow = 'hidden';
                }

            } catch (err) {
                console.error("Falha ao salvar agendamento:", err);
                alert(window.voraT('booking.form.alertError', { msg: err.message || 'Erro' }));
            } finally {
                submitBtn.innerHTML = origText;
                submitBtn.disabled = false;
            }
        });
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            if (successModal) {
                successModal.classList.remove('open');
                document.body.style.overflow = '';
            }

            const form = document.getElementById('booking-form');
            if (form) form.reset();

            const wrappers = widget.querySelectorAll('.input-wrapper');
            wrappers.forEach(w => w.classList.remove('success'));

            // Resetar estados
            state.selectedService = null;
            state.selectedStaffId = null;
            state.selectedDate = '';
            state.selectedSlot = '';
            state.finalStaffId = null;
            state.turnstileToken = '';
            
            btnPane1Next.disabled = true;
            btnPane2Next.disabled = true;
            btnPane3Next.disabled = true;
            
            widget.querySelectorAll('.technique-option-card').forEach(card => card.classList.remove('active-card'));
            
            const turnstileContainer = document.getElementById('cf-turnstile-container');
            if (turnstileContainer) turnstileContainer.innerHTML = '';
            state.turnstileRendered = false;

            showPane(0);
        });
    }

    // --- Lógica do Modal de Meus Agendamentos ---
    const showMyBookingsBtn = document.getElementById('btn-show-my-bookings');
    const myBookingsModal = document.getElementById('my-bookings-modal');
    const closeBookingsModalBtn = document.getElementById('btn-close-bookings-modal');
    const submitSearchBtn = document.getElementById('btn-submit-search');
    const searchInput = document.getElementById('search-identifier');
    const searchLoader = document.getElementById('search-loader');
    const myBookingsList = document.getElementById('my-bookings-list');
    const searchForm = document.getElementById('booking-search-form');
    const searchResetContainer = document.getElementById('search-reset-container');
    const resetSearchBtn = document.getElementById('btn-reset-search');
    
    // Função para resetar e mostrar o formulário de busca
    const showSearchForm = () => {
        if (searchForm) searchForm.style.display = 'block';
        if (searchResetContainer) searchResetContainer.style.display = 'none';
        if (myBookingsList) {
            myBookingsList.style.display = 'none';
            myBookingsList.innerHTML = '';
        }
        if (searchLoader) searchLoader.style.display = 'none';
        if (searchInput) {
            searchInput.value = '';
            const wrapper = searchInput.closest('.input-wrapper');
            if (wrapper) wrapper.classList.remove('success');
            searchInput.focus();
        }
        if (submitSearchBtn) {
            submitSearchBtn.disabled = true;
        }
    };

    const validateSearchInput = () => {
        if (!searchInput) return false;
        const val = searchInput.value.trim();
        const wrapper = searchInput.closest('.input-wrapper');
        if (!wrapper) return false;

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const isValid = emailRegex.test(val);

        if (isValid) {
            wrapper.classList.add('success');
        } else {
            wrapper.classList.remove('success');
        }
        
        if (submitSearchBtn) {
            submitSearchBtn.disabled = !isValid;
        }
        return isValid;
    };

    if (searchInput) {
        searchInput.addEventListener('input', validateSearchInput);
        searchInput.addEventListener('blur', validateSearchInput);
    }

    if (showMyBookingsBtn && myBookingsModal) {
        showMyBookingsBtn.addEventListener('click', () => {
            myBookingsModal.classList.add('open');
            document.body.style.overflow = 'hidden';
            showSearchForm();
        });
    }

    if (closeBookingsModalBtn && myBookingsModal) {
        closeBookingsModalBtn.addEventListener('click', () => {
            myBookingsModal.classList.remove('open');
            document.body.style.overflow = '';
        });
    }

    // Fechar ao clicar fora
    if (myBookingsModal) {
        myBookingsModal.addEventListener('click', (e) => {
            if (e.target === myBookingsModal) {
                myBookingsModal.classList.remove('open');
                document.body.style.overflow = '';
            }
        });
    }

    if (resetSearchBtn) {
        resetSearchBtn.addEventListener('click', showSearchForm);
    }

    if (submitSearchBtn && searchInput) {
        const handleSearch = async () => {
            const val = searchInput.value.trim();
            if (!val) {
                alert(window.voraT('booking.search.alertEmpty'));
                return;
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(val)) {
                alert(window.voraT('booking.search.alertInvalid'));
                return;
            }

            // Oculta o formulário de busca e mostra o loader
            if (searchForm) searchForm.style.display = 'none';
            if (searchLoader) searchLoader.style.display = 'block';
            if (myBookingsList) {
                myBookingsList.style.display = 'none';
                myBookingsList.innerHTML = '';
            }
            submitSearchBtn.disabled = true;

            try {
                let query = supabaseClient
                    .from('appointments')
                    .select(`
                        id,
                        start_time,
                        status,
                        customer_name,
                        staff:staff_id ( name ),
                        appointment_services (
                            service:service_id ( name, price )
                        )
                    `)
                    .eq('tenant_id', tenantId)
                    .is('deleted_at', null)
                    .eq('customer_email', val.toLowerCase());

                const { data: appointments, error } = await query.order('start_time', { ascending: false });

                if (error) throw error;

                if (searchLoader) searchLoader.style.display = 'none';
                if (searchResetContainer) searchResetContainer.style.display = 'block';
                
                if (myBookingsList) {
                    myBookingsList.style.display = 'block';
                    if (!appointments || appointments.length === 0) {
                        myBookingsList.innerHTML = `<div class="no-bookings-message" style="text-align: center; color: rgba(31,31,31,0.5); font-family: var(--font-body); padding: 1rem 0;">${window.voraT('booking.search.empty')}</div>`;
                    } else {
                        appointments.forEach(app => {
                            const dateObj = new Date(app.start_time);
                            
                            // Formatação no fuso horário do estúdio ou local
                            const dayNames = window.VORA_I18N ? window.VORA_I18N.getArray('daysLong') : ["Domingo", "Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"];
                            const monthNames = window.VORA_I18N ? window.VORA_I18N.getArray('months') : ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
                            
                            const dayName = dayNames[dateObj.getDay()];
                            const dayNum = dateObj.getDate().toString().padStart(2, '0');
                            const monthName = monthNames[dateObj.getMonth()];
                            const hours = dateObj.getHours().toString().padStart(2, '0');
                            const minutes = dateObj.getMinutes().toString().padStart(2, '0');
                            
                            const ofWord = window.voraT('booking.dateOf');
                            const atWord = window.voraT('booking.dateAt');
                            const formattedDate = ofWord
                                ? `${dayName}, ${dayNum} ${ofWord} ${monthName} ${atWord} ${hours}:${minutes}`
                                : `${dayName}, ${monthName} ${dayNum} ${atWord} ${hours}:${minutes}`;

                            const svcName = app.appointment_services?.[0]?.service?.name || window.voraT('booking.search.defaultSvc');
                            const staffName = app.staff?.name || window.voraT('booking.search.defaultStaff');
                            
                            let statusClass = 'status-pending';
                            let statusText = window.voraT('booking.status.pending');
                            if (app.status === 'confirmed') {
                                statusClass = 'status-confirmed';
                                statusText = window.voraT('booking.status.confirmed');
                            } else if (app.status === 'cancelled') {
                                statusClass = 'status-cancelled';
                                statusText = window.voraT('booking.status.cancelled');
                            }

                            const card = document.createElement('div');
                            card.className = 'booking-item-card';
                            card.innerHTML = `
                                <div class="booking-item-header">
                                    <span class="booking-item-title">${escapeHTML(svcName)}</span>
                                    <span class="status-badge ${statusClass}">${statusText}</span>
                                </div>
                                <div class="booking-item-details">
                                    <div class="booking-item-detail-row">
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                                        <span>${formattedDate}</span>
                                    </div>
                                    <div class="booking-item-detail-row">
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                                        <span>${window.voraT('booking.search.staffPrefix')} ${escapeHTML(staffName)}</span>
                                    </div>
                                </div>
                            `;
                            myBookingsList.appendChild(card);
                        });
                    }
                }
            } catch (err) {
                console.error("Erro ao carregar agendamentos:", err);
                if (searchLoader) searchLoader.style.display = 'none';
                if (searchResetContainer) searchResetContainer.style.display = 'block';
                if (myBookingsList) {
                    myBookingsList.style.display = 'block';
                    myBookingsList.innerHTML = `<div style="text-align:center; padding:20px; color:#ff6b6b;">${window.voraT('booking.search.error')}</div>`;
                }
            } finally {
                submitSearchBtn.disabled = false;
            }
        };

        submitSearchBtn.addEventListener('click', handleSearch);
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                handleSearch();
            }
        });
    }

    // Reage à mudança de idioma para atualizar calendário e textos dinâmicos
    window.addEventListener('vora:langchange', () => {
        renderCalendar();
        updateSelectedDateHeader();
    });
}


/* --- Seção: faq --- */
// faq.js

document.addEventListener('DOMContentLoaded', () => {
    initFaqAccordion();
});

function initFaqAccordion() {
    const faqItems = document.querySelectorAll('[data-faq-item]');
    
    faqItems.forEach(item => {
        const trigger = item.querySelector('.faq-trigger');
        const body = item.querySelector('.faq-body');
        
        if (!trigger || !body) return;
        
        trigger.addEventListener('click', () => {
            const isOpen = item.classList.contains('open');
            
            // 1. Fechar todos os outros acordeões (Comportamento Exclusivo)
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('open')) {
                    otherItem.classList.remove('open');
                    const otherBody = otherItem.querySelector('.faq-body');
                    const otherTrigger = otherItem.querySelector('.faq-trigger');
                    if (otherBody) otherBody.style.height = '0px';
                    if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
                }
            });
            
            // 2. Alternar o estado do item atual
            if (isOpen) {
                item.classList.remove('open');
                body.style.height = '0px';
                trigger.setAttribute('aria-expanded', 'false');
            } else {
                item.classList.add('open');
                // Define a altura igual à altura real do conteúdo interno (scrollHeight)
                body.style.height = body.scrollHeight + 'px';
                trigger.setAttribute('aria-expanded', 'true');
            }
        });
    });
    
    // Recalcula a altura dos acordeões abertos caso a tela mude de tamanho
    window.addEventListener('resize', () => {
        faqItems.forEach(item => {
            if (item.classList.contains('open')) {
                const body = item.querySelector('.faq-body');
                if (body) {
                    body.style.height = body.scrollHeight + 'px';
                }
            }
        });
    });
}


/* --- Seção: footer --- */
// footer.js

document.addEventListener('DOMContentLoaded', () => {
    initFooterYear();
    window.addEventListener('vora:langchange', initFooterYear);
});

function initFooterYear() {
    const copyrightEl = document.querySelector('.main-footer-section .copyright');
    if (copyrightEl) {
        const currentYear = new Date().getFullYear();
        if (window.voraT) {
            copyrightEl.textContent = window.voraT('footer.copyright', { year: currentYear });
        } else {
            copyrightEl.innerHTML = `&copy; ${currentYear} VÖRA Lash Design. Todos los derechos reservados.`;
        }
    }
}

