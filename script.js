// ==========================================
// 1. MOTOR DO FORMULÁRIO DE CADASTRO E QR CODE
// ==========================================
document.getElementById("form-cadastro").addEventListener("submit", function(evento) {
    
    // Travamos o HTML para a página não recarregar correndo
    evento.preventDefault();

    // Capturamos os dados que o usuário digitou nos campos
    let nomeDono = document.getElementById("nome-dono").value;
    let telefone = document.getElementById("telefone-dono").value;
    let nomePet = document.getElementById("nome-pet").value;
    let porte = document.getElementById("porte-pet").value;

    // Limpamos a área do QR Code caso já existisse um QR Code antigo lá
    let areaQRCode = document.getElementById("area-qrcode");
    areaQRCode.innerHTML = "";

    // Criamos o texto/link secreto que vai ficar guardado dentro do QR Code
    let caminho = window.location.pathname;
    
    if (caminho.endsWith("index.html")) {
        caminho = caminho.replace("index.html", "");
    }
    if (!caminho.endsWith("/")) {
        caminho += "/";
    }
    
    let urlBase = window.location.origin + caminho + "perfil-pet.html";
    let linkResgate = `${urlBase}?pet=${nomePet}&porte=${porte}&dono=${nomeDono}&tel=${telefone}`;

    // Chamamos a biblioteca para desenhar o QR Code dentro da nossa div
    new QRCode(areaQRCode, {
        text: linkResgate,
        width: 180, 
        height: 180, 
        colorDark: "#ffffff", 
        colorLight: "#161620" 
    });

    // Como o pet acabou de ser cadastrado com sucesso, garantimos que o alerta comece desativado
    localStorage.setItem("pet_desaparecido", "nao");

    alert(`Sucesso! A medalha do ${nomePet} foi gerada com sucesso. Escaneie o QR Code na tela!`);
});


// ==========================================
// 2. MOTOR DO BOTÃO DE ALERTA DE DESAPARECIMENTO
// ==========================================
document.getElementById("btn-alerta").addEventListener("click", function(evento) {
    // Garante que o botão não recarregue a página de forma alguma
    evento.preventDefault();

    // Captura o nome do pet digitado no formulário de alerta
    let nomePetAlerta = document.getElementById("id-medalha").value.trim();
    let localSumiu = document.getElementById("local-sumiu").value.trim();

    // Validação simples: se o usuário não digitou o nome do pet ou local, avisa
    if (nomePetAlerta === "" || localSumiu === "") {
        alert("Por favor, preencha o nome do pet e o último local visto antes de ativar o alerta!");
        return; 
    }

    // A MÁGICA: Salva no navegador que o pet está sumido!
    localStorage.setItem("pet_desaparecido", "sim");

    // Mudança visual no botão para dar impacto no seu Pitch do SEBRAE!
    this.style.backgroundColor = "#ff3333";
    this.style.color = "#ffffff";
    this.innerText = "🚨 ALERTA ATIVADO COM SUCESSO!";
    
    alert(`ALERTA MÁXIMO! O sistema registrou o desaparecimento do pet "${nomePetAlerta}". Quem escanear a medalha dele agora terá acesso ao botão de localização via GPS.`);
});