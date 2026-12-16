// Trava a rolagem da página enquanto houver alguma janela aberta.
// Um contador evita o bug de duas janelas abertas ao mesmo tempo (por exemplo,
// detalhes fechando com animação enquanto Editar abre): cada uma guardava o
// estado da outra e a página ficava travada depois de fechar tudo.
let count = 0;

export function lockScroll() {
  if (count++ === 0) document.body.style.overflow = "hidden";
  let released = false;
  return () => {
    if (released) return;
    released = true;
    if (--count === 0) document.body.style.overflow = "";
  };
}
