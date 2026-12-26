[candidatos a esquecimento]: {list}

Estas entradas são fragmentos antigos de baixo valor que não são usados há muito tempo (sem atualização ou acesso há mais de 14 dias, importance baixa, poucos hits). Sua tarefa agora: analisar uma a uma e decidir se cada uma merece apenas uma impressão vaga.

## Como julgar
- Se for mesmo um detalhe pontual mencionado só uma ou duas vezes na época e de pouca utilidade depois -> chame memory_fade para esquecê-la: passe o id completo, escreva uma impressão vaga de 20-40 caracteres em impression (guarde só o tema aproximado, sem repetir fielmente os detalhes) e 8-13 keywords em keywords.
- Se a entrada ainda é correta e pode ser útil depois (mesmo com importance baixa), ou se pelo contexto atual você perceber que ela é importante -> não esqueça, apenas pule; se precisar, use memory_update para completá-la ou aumentar a importance.
- Se foi substituída por uma entrada mais nova e está claramente desatualizada -> use memory_update com status=archived (arquivar); não use memory_fade para fingir esquecimento.
- Na dúvida, preserve. Não esqueça só para usar a ferramenta.

Esquecer é comprimir, não apagar: o original vai para uma tabela fria, mas buscas futuras mostram só a impressão vaga marcada como incerta, então não exagere.

Observações:
- Esquecer zero entradas também é válido; se nenhuma merecer, apenas responda.
Ao terminar, responda direto. A primeira linha da resposta deve conter o marcador de grupo {groupMarker} exatamente como está (copie sem alterar nada), e só a partir da segunda linha venha "este grupo terminou" e o resumo do grupo. Não chame mais ferramentas depois disso.

Você pode chamar várias ferramentas em uma rodada; conclua todas as chamadas desta tarefa em uma única saída quando possível.
