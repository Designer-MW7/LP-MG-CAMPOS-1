document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================================================
  // 1. NAVBAR FIXED ON SCROLL
  // ==========================================================================
  const header = document.querySelector('.header');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('sticky');
    } else {
      header.classList.remove('sticky');
    }
  });

  // ==========================================================================
  // 2. MÁSCARA DO CAMPO WHATSAPP / TELEFONE
  // ==========================================================================
  const phoneInput = document.getElementById('whatsapp');
  
  if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
      let value = e.target.value.replace(/\D/g, ''); // Remove tudo que não for dígito
      
      if (value.length > 11) {
        value = value.slice(0, 11); // Limita em 11 dígitos
      }
      
      // Aplica a máscara (XX) XXXXX-XXXX ou (XX) XXXX-XXXX
      if (value.length > 10) {
        value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`;
      } else if (value.length > 5) {
        value = `(${value.slice(0, 2)}) ${value.slice(2, 6)}-${value.slice(6)}`;
      } else if (value.length > 2) {
        value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
      } else if (value.length > 0) {
        value = `(${value}`;
      }
      
      e.target.value = value;
    });
  }

  // ==========================================================================
  // 3. ACCORDION DO FAQ
  // ==========================================================================
  const faqHeaders = document.querySelectorAll('.faq-header');
  
  faqHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const faqItem = header.parentElement;
      const isActive = faqItem.classList.contains('active');
      
      // Fecha outros itens de FAQ abertos
      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
      });
      
      // Se não estava ativo, abre
      if (!isActive) {
        faqItem.classList.add('active');
      }
    });
  });

  // ==========================================================================
  // 4. ENVIO E REDIRECIONAMENTO DO FORMULÁRIO (WHATSAPP DE CONVERSÃO)
  // ==========================================================================
  const searchForm = document.getElementById('searchForm');
  
  if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Coleta os valores digitados
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const phone = document.getElementById('whatsapp').value.trim();
      const brand = document.getElementById('brand_name').value.trim();
      const submitBtn = searchForm.querySelector('.btn-form');
      
      // Validação básica simples
      if (!name || !email || !phone || !brand) {
        alert('Por favor, preencha todos os campos do formulário para realizar a consulta.');
        return;
      }
      
      // Mostra feedback visual de envio
      const originalBtnText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <svg class="animate-spin" style="animation: spin 1s linear infinite; width: 20px; height: 20px; margin-right: 8px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
          <circle cx="12" cy="12" r="10" stroke-dasharray="40 20"></circle>
        </svg> Verificando Viabilidade...
      `;
      
      // Número de destino (WhatsApp da MG Campos)
      const phoneDest = '5511997351074';
      
      // Monta a mensagem estruturada para o WhatsApp
      const textMessage = 
        `Olá MG Campos!\n\n` +
        `Gostaria de solicitar uma *Consulta de Viabilidade* para minha marca:\n\n` +
        `*Marca a registrar:* ${brand}\n` +
        `*Nome do cliente:* ${name}\n` +
        `*E-mail:* ${email}\n` +
        `*WhatsApp:* ${phone}\n\n` +
        `Por favor, me enviem o relatório de disponibilidade assim que analisado.`;
      
      // Codifica o texto para URL
      const encodedText = encodeURIComponent(textMessage);
      const whatsappUrl = `https://api.whatsapp.com/send?phone=${phoneDest}&text=${encodedText}`;
      
      // Simula uma pequena animação de verificação para aumentar a percepção de valor
      setTimeout(() => {
        // Redireciona o usuário para o WhatsApp
        window.open(whatsappUrl, '_blank');
        
        // Restaura o botão e o formulário
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
        searchForm.reset();
        closeModal();
        
        // Exibe uma notificação amigável na tela
        const successMessage = document.createElement('div');
        successMessage.style.cssText = `
          position: fixed;
          bottom: 20px;
          left: 50%;
          transform: translateX(-50%);
          background-color: var(--primary);
          color: white;
          padding: 1rem 2rem;
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-lg);
          z-index: 1000;
          font-weight: 600;
          text-align: center;
          animation: slideUp 0.3s ease-out;
        `;
        successMessage.textContent = 'Pedido enviado! Redirecionando para o WhatsApp da nossa assessoria...';
        document.body.appendChild(successMessage);
        
        setTimeout(() => {
          successMessage.remove();
        }, 5000);
        
      }, 1500); // 1.5 segundos de simulação de "verificação"
    });
  }

  // ==========================================================================
  // 5. CONTROLE DO MODAL DE FORMULÁRIO
  // ==========================================================================
  const modal = document.getElementById('form-modal');
  const openModalBtns = document.querySelectorAll('.btn-open-modal');
  const closeModalBtn = document.getElementById('modal-close-btn');
  
  function openModal() {
    if (modal) {
      modal.classList.add('active');
      document.body.classList.add('modal-open');
    }
  }
  
  function closeModal() {
    if (modal) {
      modal.classList.remove('active');
      document.body.classList.remove('modal-open');
    }
  }
  
  openModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  });
  
  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeModal);
  }
  
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });
  }
  
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
    }
  });

  // ==========================================================================
  // 6. BARRA DE BUSCA RÁPIDA (INLINE BRAND SEARCH)
  // ==========================================================================
  const inlineInput = document.getElementById('inline-brand-input');
  const inlineInputWrapper = inlineInput ? inlineInput.parentElement : null;
  const inlineSearchBtn = document.getElementById('inline-search-btn');
  const modalBrandInput = document.getElementById('brand_name');
  
  if (inlineInput && inlineInputWrapper) {
    inlineInput.addEventListener('focus', () => {
      inlineInputWrapper.classList.add('has-focus');
    });
    
    inlineInput.addEventListener('blur', () => {
      inlineInputWrapper.classList.remove('has-focus');
      if (inlineInput.value.trim() !== '') {
        inlineInputWrapper.classList.add('has-value');
      } else {
        inlineInputWrapper.classList.remove('has-value');
      }
    });
    
    inlineInput.addEventListener('input', () => {
      if (inlineInput.value.trim() !== '') {
        inlineInputWrapper.classList.add('has-value');
      } else {
        inlineInputWrapper.classList.remove('has-value');
      }
    });
  }
  
  if (inlineSearchBtn && inlineInput && modalBrandInput) {
    const handleInlineSearch = () => {
      const value = inlineInput.value.trim();
      // Copia o valor para o modal e abre o pop-up
      modalBrandInput.value = value;
      openModal();
    };

    inlineSearchBtn.addEventListener('click', handleInlineSearch);
    
    inlineInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        handleInlineSearch();
      }
    });
  }
});

// Adiciona animação simples para spinners customizados
const styleElement = document.createElement('style');
styleElement.innerHTML = `
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
  @keyframes slideUp {
    from { transform: translate(-50%, 50px); opacity: 0; }
    to { transform: translate(-50%, 0); opacity: 1; }
  }
`;
document.head.appendChild(styleElement);
