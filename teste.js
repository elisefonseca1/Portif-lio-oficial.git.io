 // Monta o texto da mensagem com quebras de linha
        let texto = `Olá! Meu nome é ${nome}.`;
        if (email) {
          texto += ` Meu e-mail é ${email}.`;
        }
        texto += `\n\n${mensagem}`;
        
        // Codifica para URL (trata acentos, espaços, etc.)
        const textoEncoded = encodeURIComponent(texto);
        
        const numero = "555192950957";  // Seu número do WhatsApp
        const link = `https://wa.me/${numero}?text=${textoEncoded}`;
        
        console.log('Link gerado para WhatsApp:', link);  // Para debug no console
        
        // Abre o WhatsApp em nova aba/janela
        window.open(link, '_blank');
      ;
   