const form = document.getElementById('formCadastro');

form.addEventListener('submit', function(event) {

    event.preventDefault();

    const usuario = document.getElementById('usuario');
    const email = document.getElementById('email');
    const senha = document.getElementById('senha');
    const confirmarSenha = document.getElementById('confirmarSenha');
    const idade = document.getElementById('idade');
    const termos = document.getElementById('termos');

    const erroUsuario = document.getElementById('erroUsuario');
    const erroEmail = document.getElementById('erroEmail');
    const erroSenha = document.getElementById('erroSenha');
    const erroConfirmarSenha = document.getElementById('erroConfirmarSenha');
    const erroIdade = document.getElementById('erroIdade');
    const erroTermos = document.getElementById('erroTermos');
    const msgSucesso = document.getElementById('msgSucesso');

    erroUsuario.textContent = '';
    erroEmail.textContent = '';
    erroSenha.textContent = '';
    erroConfirmarSenha.textContent = '';
    erroIdade.textContent = '';
    erroTermos.textContent = '';
    msgSucesso.textContent = '';

    usuario.classList.remove('erro');
    email.classList.remove('erro');
    senha.classList.remove('erro');
    confirmarSenha.classList.remove('erro');
    idade.classList.remove('erro');
    termos.classList.remove('erro');

    let valido = true;
    const valorUsuario = usuario.value.trim();
    const regexUsuario = /^[a-zA-Z0-9]{4,12}$/;
    if (valorUsuario === '') {
        erroUsuario.textContent = 'O nome de usuário é obrigatório.';
        usuario.classList.add('erro');
        valido = 
        false;
    
    } else if (!regexUsuario.test(valorUsuario)) {
        erroUsuario.textContent = 'Use de 4 a 12 caracteres (apenas letras e números, sem espaços).';
        usuario.classList.add('erro');
        valido = false;
    }

    const valorEmail = email.value.trim();
    if (valorEmail === '') {
        erroEmail.textContent = 
        'O e-mail é obrigatório.';
        email.classList.add('erro');
        valido = false;
    } else if (!valorEmail.includes('@') || !valorEmail.includes('.')) {
        erroEmail.textContent = 'Digite um e-mail válido (contendo @ e ponto).';
        email.classList.add('erro');
        valido = false;
    }
    const valorSenha = senha.value;
    const temLetra = /[a-zA-Z]/.test(valorSenha);
    const temNumero = /[0-9]/.test(valorSenha);
    if (valorSenha === '') {
        erroSenha.textContent = 'A senha é obrigatória.';
        senha.classList.add('erro');
        valido = false;
    } else if (valorSenha.length < 8 || !temLetra || !temNumero) {
        erroSenha.textContent = 'A senha deve ter no mínimo 8 caracteres, com pelo menos uma letra e um número.';
        senha.classList.add('erro');
        valido = false;
    }

    const valorConfirmar = confirmarSenha.value;
    if (valorConfirmar === '') {
        erroConfirmarSenha.textContent = 'Confirme a senha.';
        confirmarSenha.classList.add('erro');
        valido = false;

    } else if (valorConfirmar !== valorSenha) {
        erroConfirmarSenha.textContent
         = 'As senhas não coincidem.';
        confirmarSenha.classList.add('erro');
        valido = false;
    }


    const valorIdade = Number(idade.value);
    if (idade.value.trim() === '' || isNaN(valorIdade)) {
        erroIdade.textContent = 'Informe uma idade válida.';
        idade.classList.add('erro');
        valido = false;
    } else if (valorIdade < 13 || valorIdade > 120) {
        erroIdade.textContent = 'A idade deve estar entre 13 e 120 anos.';
        idade.classList.add('erro');
        valido = false;
    }

    if (!termos.checked) {
        erroTermos.textContent =
        'Você precisa aceitar os termos de uso.';
        termos.classList.add('erro');
        valido = false;
    }


    if (valido) {
        msgSucesso.textContent = 
        `Cadastro realizado com sucesso! Bem-vindo(a), 
        ${valorUsuario}.`;
        form.reset();
    }
});