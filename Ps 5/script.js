document.getElementById('cadastroForm').addEventListener('submit', function(e) {
  e.preventDefault(); // impede o envio automático
  const cpf = document.getElementById('cpf').value.trim();
  const dataNascimento = document.getElementById('dataNascimento').value;
  const telefone = document.getElementById('telefone').value.trim();
  const mensagem = document.getElementById('mensagem');

  // Validação de CPF (11 dígitos numéricos)
  const cpfValido = /^[0-9]{11}$/.test(cpf);

  // Validação de telefone (10 ou 11 dígitos numéricos)
  const telefoneValido = /^[0-9]{10,11}$/.test(telefone);

  // Verifica idade (maior de 18 anos)
  const hoje = new Date();
  const nascimento = new Date(dataNascimento);
  let idade = hoje.getFullYear() - nascimento.getFullYear();
  const mes = hoje.getMonth() - nascimento.getMonth();
  if (mes < 0 || (mes === 0 && hoje.getDate() < nascimento.getDate())) {
    idade--;
  }
  const maiorDeIdade = idade >= 18;

  if (!cpfValido) {
    mensagem.textContent = "❌ CPF inválido. Deve conter 11 dígitos numéricos.";
    mensagem.style.color = "red";
  } else if (!maiorDeIdade) {
    mensagem.textContent = "❌ É necessário ter 18 anos ou mais.";
    mensagem.style.color = "red";
  } else if (!telefoneValido) {
    mensagem.textContent = "❌ Telefone inválido. Deve conter 10 ou 11 dígitos.";
    mensagem.style.color = "red";
  } else {
    mensagem.textContent = "✅ Dados válidos! Formulário enviado com sucesso.";
    mensagem.style.color = "green";
    this.reset(); // limpa os campos após validação bem-sucedida
  }
});
