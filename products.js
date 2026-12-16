// ===== CATÁLOGO =====  Para adicionar, editar ou excluir produtos, altere esta lista.
// foto: coloque o arquivo em images/produtos/ e informe o caminho. estoque: true/false.
// demo: true marca o item como demonstrativo (remova ao cadastrar o produto real).
const PRODUTOS = [
  {id:1, nome:"Filtro de óleo (modelo demonstrativo)", categoria:"Filtros", preco:"R$ 00,00", foto:"images/produtos/filtro.svg", estoque:true, demo:true,
   resumo:"Item demonstrativo para teste do catálogo.", descricao:"Produto de exemplo. Substitua pelos dados reais: marca, aplicação e compatibilidade.", utilidade:"Retém impurezas do óleo e protege o motor contra desgaste."},
  {id:2, nome:"Vela de ignição (modelo demonstrativo)", categoria:"Ignição", preco:"R$ 00,00", foto:"images/produtos/vela.svg", estoque:true, demo:true,
   resumo:"Item demonstrativo para teste do catálogo.", descricao:"Produto de exemplo. Substitua pelos dados reais do produto.", utilidade:"Gera a faísca que inicia a combustão e ajuda no desempenho e na economia."},
  {id:3, nome:"Pastilha de freio (modelo demonstrativo)", categoria:"Freios", preco:"R$ 00,00", foto:"images/produtos/pastilha.svg", estoque:false, demo:true,
   resumo:"Item demonstrativo para teste do catálogo.", descricao:"Produto de exemplo. Substitua pelos dados reais do produto.", utilidade:"Atrita com o disco para frear o veículo com segurança."},
  {id:4, nome:"Sensor automotivo (modelo demonstrativo)", categoria:"Injeção eletrônica", preco:"R$ 00,00", foto:"images/produtos/sensor.svg", estoque:true, demo:true,
   resumo:"Item demonstrativo para teste do catálogo.", descricao:"Produto de exemplo. Substitua pelos dados reais do produto.", utilidade:"Envia dados à central de injeção para manter a mistura e o funcionamento corretos."}
];
