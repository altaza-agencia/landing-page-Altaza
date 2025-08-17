// Configurações da Altaza - Personalize aqui
const AltazaConfig = {
    // Informações de contato
    contact: {
        phone: '(11) 99999-9999',
        email: 'agencia.altaza@gmail.com',
        whatsapp: '5511999999999', // Código do país + DDD + número
        address: 'São Paulo, SP' // Opcional
    },
    
    // Redes sociais
    social: {
        instagram: 'https://instagram.com/altazamarketing',
        facebook: 'https://facebook.com/altazamarketing',
        linkedin: 'https://linkedin.com/company/altaza',
        youtube: 'https://youtube.com/@altaza'
    },
    
    // Google Analytics (opcional)
    analytics: {
        gtag: '', // Coloque seu ID do Google Analytics aqui
        fbPixel: '' // Coloque seu ID do Facebook Pixel aqui
    },
    
    // Configurações do formulário
    form: {
        action: '', // URL do backend para processar formulário
        method: 'POST'
    },
    
    // Textos personalizáveis
    texts: {
        heroTitle: 'Transformamos ideias em sites e soluções digitais de alto impacto',
        heroSubtitle: 'Agência digital completa especializada em desenvolvimento web, SEO, marketing digital e branding. Criamos experiências que conectam sua marca ao seu público.',
        companyDescription: 'A Altaza nasceu da paixão por conectar marcas ao seu público através de soluções digitais inovadoras. Com anos de experiência no mercado, somos uma agência full service que combina criatividade, tecnologia e estratégia para entregar resultados reais.'
    },
    
    // Cores (se quiser personalizar via JS)
    colors: {
        primary: '#0A3D62',
        secondary: '#E67E22',
        dark: '#2F3542',
        light: '#DDE0E4',
        white: '#FFFFFF'
    }
};

// Função para aplicar configurações automaticamente
function applyConfig() {
    // Aplicar contatos
    document.querySelectorAll('[data-phone]').forEach(el => {
        el.textContent = AltazaConfig.contact.phone;
        if (el.tagName === 'A') {
            el.href = `tel:${AltazaConfig.contact.phone.replace(/\D/g, '')}`;
        }
    });
    
    document.querySelectorAll('[data-email]').forEach(el => {
        el.textContent = AltazaConfig.contact.email;
        if (el.tagName === 'A') {
            el.href = `mailto:${AltazaConfig.contact.email}`;
        }
    });
    
    document.querySelectorAll('[data-whatsapp]').forEach(el => {
        if (el.tagName === 'A') {
            el.href = `https://wa.me/${AltazaConfig.contact.whatsapp}`;
        }
    });
    
    // Aplicar redes sociais
    Object.keys(AltazaConfig.social).forEach(platform => {
        const links = document.querySelectorAll(`[data-social="${platform}"]`);
        links.forEach(link => {
            link.href = AltazaConfig.social[platform];
        });
    });
    
    // Google Analytics
    if (AltazaConfig.analytics.gtag) {
        const script = document.createElement('script');
        script.async = true;
        script.src = `https://www.googletagmanager.com/gtag/js?id=${AltazaConfig.analytics.gtag}`;
        document.head.appendChild(script);
        
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', AltazaConfig.analytics.gtag);
    }
}

// Aplicar configurações quando o DOM estiver pronto
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyConfig);
} else {
    applyConfig();
}
