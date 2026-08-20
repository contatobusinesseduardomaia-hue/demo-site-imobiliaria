/* ==========================================================================
   DADOS DO SITE — é aqui que você personaliza tudo.
   Nenhuma outra parte do site precisa ser editada para trocar de imobiliária.
   ========================================================================== */

/* --------------------------------------------------------------------------
   1) DADOS DA IMOBILIÁRIA
   Troque os valores abaixo pelos dados reais do cliente.
   -------------------------------------------------------------------------- */
const CONFIG = {
  nome: "SUA IMOBILIÁRIA",       // aparece no cabeçalho, rodapé e título da aba
  sigla: "SI",                    // 2 letras usadas no símbolo do logo
  cidade: "Sua Cidade",
  uf: "UF",

  // Formato internacional, só números: 55 + DDD + número. Ex.: "5595991234567"
  whatsapp: "5500000000000",
  telefoneExibicao: "(00) 0000-0000",
  telefoneLink: "+550000000000",

  email: "contato@suaimobiliaria.com.br",
  endereco: "Av. Exemplo, 1000 — Centro",
  horario: "Segunda a sexta, 8h às 18h · Sábado, 8h às 12h",

  // Obrigatório por lei (Lei 6.530/78) em todo material de divulgação
  creci: "CRECI 00000-J",

  instagram: "#",
  facebook: "#",

  // Cores da marca. Mude estas três e o site inteiro acompanha.
  cores: {
    tinta: "#16130f",     // texto e seções escuras
    creme: "#faf8f4",     // fundo claro
    latao: "#a37e4c",     // acento (detalhes, destaques)
  },
};

/* --------------------------------------------------------------------------
   2) IMÓVEIS
   Para adicionar: copie um bloco inteiro e mude os valores.
   Para remover: apague o bloco.
   As seções de busca e de regiões se atualizam sozinhas a partir daqui.

   finalidade → "venda" ou "aluguel"
   tipo       → "apartamento", "casa", "terreno" ou "comercial"
   cena       → desenho gerado para o imóvel:
                "apartamento", "casa", "terreno", "comercial"
   preco      → só o número, sem R$ nem pontuação
   destaque   → true coloca o imóvel em tamanho maior na vitrine
   -------------------------------------------------------------------------- */
const IMOVEIS = [
  {
    codigo: "AP1042",
    finalidade: "venda",
    tipo: "apartamento",
    cena: "apartamento",
    titulo: "Apartamento alto com varanda gourmet",
    bairro: "Jardim Europa",
    ruaAproximada: "Rua das Acácias",
    preco: 545000,
    condominio: 480,
    iptu: 1180,
    quartos: 3,
    suites: 1,
    banheiros: 2,
    vagas: 2,
    area: 92,
    destaque: true,
    descricao:
      "Unidade de andar alto com vista livre, sala integrada à varanda gourmet e ventilação cruzada. Cozinha planejada, área de serviço separada e três dormitórios, sendo um suíte com closet. Condomínio com portaria 24 horas.",
    comodidades: ["Varanda gourmet", "Portaria 24h", "Academia", "Salão de festas", "Elevador", "Área de serviço"],
  },
  {
    codigo: "CA2087",
    finalidade: "venda",
    tipo: "casa",
    cena: "casa",
    titulo: "Casa térrea com quintal amplo",
    bairro: "Morada do Sol",
    ruaAproximada: "Rua dos Ipês",
    preco: 720000,
    iptu: 1640,
    quartos: 4,
    suites: 2,
    banheiros: 3,
    vagas: 3,
    area: 210,
    destaque: true,
    descricao:
      "Casa térrea em terreno plano, com quatro dormitórios e amplo quintal nos fundos. Sala em dois ambientes, cozinha com copa e churrasqueira coberta. Garagem para três carros, sendo duas vagas cobertas.",
    comodidades: ["Quintal amplo", "Churrasqueira", "Garagem coberta", "Cozinha com copa", "Portão eletrônico"],
  },
  {
    codigo: "AP1120",
    finalidade: "aluguel",
    tipo: "apartamento",
    cena: "apartamento",
    titulo: "Apartamento compacto mobiliado",
    bairro: "Centro",
    ruaAproximada: "Avenida Central",
    preco: 1850,
    condominio: 390,
    iptu: 620,
    quartos: 2,
    suites: 0,
    banheiros: 1,
    vagas: 1,
    area: 54,
    descricao:
      "Apartamento mobiliado a poucos minutos do comércio central. Dois dormitórios, sala com varanda e cozinha equipada. Ideal para quem trabalha na região e quer reduzir deslocamento.",
    comodidades: ["Mobiliado", "Elevador", "Interfone", "Próximo ao comércio"],
  },
  {
    codigo: "CA2140",
    finalidade: "aluguel",
    tipo: "casa",
    cena: "casa",
    titulo: "Casa em condomínio fechado",
    bairro: "Parque das Águas",
    ruaAproximada: "Alameda das Palmeiras",
    preco: 3400,
    iptu: 980,
    quartos: 3,
    suites: 1,
    banheiros: 2,
    vagas: 2,
    area: 148,
    descricao:
      "Casa em condomínio com segurança na entrada e área de lazer compartilhada. Três dormitórios, sendo um suíte, sala ampla e cozinha americana. Quintal nos fundos com espaço para pequena horta.",
    comodidades: ["Condomínio fechado", "Segurança na entrada", "Área de lazer", "Cozinha americana", "Quintal"],
  },
  {
    codigo: "TE3015",
    finalidade: "venda",
    tipo: "terreno",
    cena: "terreno",
    titulo: "Terreno plano pronto para construir",
    bairro: "Alto da Colina",
    ruaAproximada: "Rua Projetada B",
    preco: 185000,
    iptu: 420,
    quartos: 0,
    suites: 0,
    banheiros: 0,
    vagas: 0,
    area: 360,
    descricao:
      "Terreno plano de 12x30, em rua asfaltada e com toda a infraestrutura de água, esgoto e energia disponível. Documentação regularizada e pronto para início de obra.",
    comodidades: ["Rua asfaltada", "Água e esgoto", "Energia elétrica", "Documentação regular", "Terreno plano"],
  },
  {
    codigo: "CO4008",
    finalidade: "aluguel",
    tipo: "comercial",
    cena: "comercial",
    titulo: "Sala comercial de esquina",
    bairro: "Centro",
    ruaAproximada: "Rua do Comércio",
    preco: 2600,
    condominio: 520,
    iptu: 890,
    quartos: 0,
    suites: 0,
    banheiros: 2,
    vagas: 1,
    area: 68,
    descricao:
      "Sala comercial em esquina de grande circulação, com fachada de vidro e boa visibilidade. Ambiente amplo que comporta recepção e duas divisórias, além de copa e dois banheiros.",
    comodidades: ["Fachada de vidro", "Esquina movimentada", "Copa", "Dois banheiros", "Ar-condicionado"],
  },
  {
    codigo: "AP1198",
    finalidade: "venda",
    tipo: "apartamento",
    cena: "apartamento",
    titulo: "Cobertura duplex com terraço",
    bairro: "Jardim Europa",
    ruaAproximada: "Rua das Acácias",
    preco: 1250000,
    condominio: 890,
    iptu: 2870,
    quartos: 4,
    suites: 2,
    banheiros: 4,
    vagas: 3,
    area: 218,
    destaque: true,
    descricao:
      "Cobertura duplex com terraço privativo, piscina e vista aberta. Pavimento inferior com living em três ambientes e lavabo; superior com quatro dormitórios, sendo duas suítes. Três vagas cobertas.",
    comodidades: ["Terraço privativo", "Piscina", "Lavabo", "Três vagas cobertas", "Vista aberta", "Portaria 24h"],
  },
  {
    codigo: "CA2210",
    finalidade: "venda",
    tipo: "casa",
    cena: "casa",
    titulo: "Sobrado reformado com edícula",
    bairro: "Vila Nova",
    ruaAproximada: "Rua Sete de Abril",
    preco: 468000,
    iptu: 1240,
    quartos: 3,
    suites: 1,
    banheiros: 2,
    vagas: 2,
    area: 156,
    descricao:
      "Sobrado recém-reformado, com piso novo, instalação elétrica revisada e pintura recente. Três dormitórios no pavimento superior e edícula independente nos fundos, com banheiro próprio.",
    comodidades: ["Reformado", "Edícula independente", "Instalação revisada", "Área de serviço coberta"],
  },
  {
    codigo: "CO4021",
    finalidade: "venda",
    tipo: "comercial",
    cena: "comercial",
    titulo: "Ponto comercial com mezanino",
    bairro: "Bairro Alto",
    ruaAproximada: "Avenida das Indústrias",
    preco: 640000,
    iptu: 1980,
    quartos: 0,
    suites: 0,
    banheiros: 2,
    vagas: 4,
    area: 190,
    descricao:
      "Ponto comercial em avenida de fluxo intenso, com salão principal, mezanino e estacionamento próprio para quatro veículos. Estrutura adequada para loja, escritório ou clínica.",
    comodidades: ["Mezanino", "Estacionamento próprio", "Avenida de fluxo", "Dois banheiros", "Depósito"],
  },
  {
    codigo: "AP1233",
    finalidade: "aluguel",
    tipo: "apartamento",
    cena: "apartamento",
    titulo: "Apartamento com suíte e lazer completo",
    bairro: "Recanto Verde",
    ruaAproximada: "Rua das Hortênsias",
    preco: 2400,
    condominio: 610,
    iptu: 740,
    quartos: 3,
    suites: 1,
    banheiros: 2,
    vagas: 2,
    area: 78,
    descricao:
      "Apartamento em condomínio com lazer completo: piscina, quadra e espaço kids. Três dormitórios com armários, sala com varanda e duas vagas de garagem lado a lado.",
    comodidades: ["Piscina", "Quadra poliesportiva", "Espaço kids", "Armários planejados", "Duas vagas"],
  },
  {
    codigo: "TE3042",
    finalidade: "venda",
    tipo: "terreno",
    cena: "terreno",
    titulo: "Terreno de esquina em área em expansão",
    bairro: "Parque das Águas",
    ruaAproximada: "Rua Projetada 14",
    preco: 298000,
    iptu: 560,
    quartos: 0,
    suites: 0,
    banheiros: 0,
    vagas: 0,
    area: 480,
    descricao:
      "Terreno de esquina com 480 m² em região de crescimento, próximo a novos empreendimentos residenciais. Duas frentes, o que permite projeto com acesso independente.",
    comodidades: ["Esquina com duas frentes", "Região em expansão", "Infraestrutura completa", "Documentação regular"],
  },
  {
    codigo: "CA2265",
    finalidade: "aluguel",
    tipo: "casa",
    cena: "casa",
    titulo: "Casa térrea próxima a escolas",
    bairro: "Vila Nova",
    ruaAproximada: "Rua dos Girassóis",
    preco: 1950,
    iptu: 680,
    quartos: 2,
    suites: 0,
    banheiros: 1,
    vagas: 1,
    area: 88,
    descricao:
      "Casa térrea em rua tranquila, a poucos quarteirões de escolas e mercado. Dois dormitórios, sala, cozinha com área de serviço e vaga coberta na frente.",
    comodidades: ["Rua tranquila", "Próximo a escolas", "Vaga coberta", "Área de serviço"],
  },
];
