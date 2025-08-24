// 705.484.450-52 070.987.720-03
/*
7x  0x 5x 4x 8x 4x 4x 5x 0x
10  9  8  7  6  5  4  3  2
70  0  40 28 48 20 16 15 0 = 237

11 - (237 % 11) = 5 (Primeiro dígito)
Se o número digito for maior que 9, consideramos 0.

7x  0x 5x 4x 8x 4x 4x 5x 0x 5x
11 10  9  8  7  6  5  4  3  2
77  0  45 32 56 24 20 20 0  10 = 284

11 - (284 % 11) = 2 (Primeiro dígito)
Se o número digito for maior que 9, consideramos 0.
*/
// Lógica de validação do CPF como uma função simples
function validaCPF(cpfEnviado) {
  if (typeof cpfEnviado !== 'string') return false;

  const cpfLimpo = cpfEnviado.replace(/\D+/g, '');
  if (cpfLimpo.length !== 11) return false;
  if (isSequencia(cpfLimpo)) return false;

  const cpfParcial = cpfLimpo.slice(0, -2);
  const digito1 = criaDigito(cpfParcial);
  const digito2 = criaDigito(cpfParcial + digito1);

  const novoCpf = cpfParcial + digito1 + digito2;
  return novoCpf === cpfLimpo;
}

// Funções auxiliares (deixadas dentro do módulo)
function criaDigito(cpfParcial) {
  const cpfArray = Array.from(cpfParcial);
  let regressivo = cpfArray.length + 1;
  const total = cpfArray.reduce((ac, val) => {
    ac += (regressivo * Number(val));
    regressivo--;
    return ac;
  }, 0);
  
  const digito = 11 - (total % 11);
  return digito > 9 ? '0' : String(digito);
}

function isSequencia(cpfLimpo) {
  const sequencia = cpfLimpo[0].repeat(cpfLimpo.length);
  return sequencia === cpfLimpo;
}

// Exporta a função principal para ser usada em outros módulos
export { validaCPF };