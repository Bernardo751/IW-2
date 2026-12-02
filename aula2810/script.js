const formulario = document.getElementById('formTorneio');

formulario.addEventListener('submit', function(evento) {
    evento.preventDefault();

    // Captura os dados e transforma em objeto
    const dadosFormulario = new FormData(formulario);
    const objetoJogador = Object.fromEntries(dadosFormulario.entries());

    // Mostra no console
    console.log("Objeto gerado:", objetoJogador);

    // Mostra na tela
    const caixaResultado = document.getElementById('resultado');
    const saidaTexto = document.getElementById('saidaObjeto');
    
    saidaTexto.textContent = JSON.stringify(objetoJogador, null, 4);
    caixaResultado.classList.remove('oculto');
});