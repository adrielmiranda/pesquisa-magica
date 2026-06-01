document.addEventListener('DOMContentLoaded', function () {
  const form = document.querySelector('.form-group');
  const description = document.getElementById('description');
  const htmlCode = document.getElementById('html-code');
  const cssCode = document.getElementById('css-code');
  const preview = document.getElementById('preview-section');

  function setLoading(isLoading) {
    const button = document.getElementById('generate-btn');
    if (isLoading) {
      button.textContent = 'Gerando Background...';
    } else {
      button.textContent = 'Gerar Background Mágico';
    }
  }

  function applyGeneratePreview(html, css) {
    htmlCode.textContent = html;
    cssCode.textContent = css;

    preview.style.display = 'block';
    preview.innerHTML = html;

    const existingStyle = document.getElementById('dynamic-style');
    if (existingStyle) {
      existingStyle.remove();
    }

    if (css) {
      const style = document.createElement('style');
      style.id = 'dynamic-style';
      style.textContent = css;
      document.head.appendChild(style);
    }
  }

  form.addEventListener('submit', async function (event) {
    event.preventDefault();

    const descriptionValue = description.value.trim();

    if (!descriptionValue) {
      return;
    }

    setLoading(true);

    //Fazer uma requisição HTTP(POST) para a API do n8n, enviando o texto do formulario no corpo da requisição em formato JSON
    try {
      //se a requisição for bem sucedida, o n8n irá processar o texto e retornar um link para a imagem gerada. O código deve então atualizar a interface do usuário para exibir a imagem gerada usando o link retornado pelo n8n.
      const response = await fetch(
        'https://adrielmiranda979.app.n8n.cloud/webhook/3ba634de-049b-4844-a4ef-04a7f420dab1',
        {
          //substitua "link do n8n" pelo link real da API do n8n
          method: 'POST', //método HTTP para enviar os dados
          headers: { 'Content-Type': 'application/json' }, //definir o tipo de conteúdo como JSON
          body: JSON.stringify({ descriptionValue }), //converter o texto do formulário em uma string JSON para enviar no corpo da requisição.
        },
      );

      const data = await response.json();

      const html = data.html || 'Nenhum código HTML retornado.';
      const css = data.css || 'Nenhum código CSS retornado.';

      applyGeneratePreview(html, css);
    } catch (error) {
      console.error('Erro ao gerar o background:', error);
      htmlCode.textContent = 'Erro ao gerar HTML';
      cssCode.textContent = 'Erro ao gerar CSS';
      preview.innerHTML = '';
    } finally {
      setLoading(false);
    }
  });
});

//crie uma animação de background gradiente que muda do azul claro para o azul escuro
