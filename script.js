// Selecionando os elementos do DOM
const postForm = document.getElementById('post-form');
const inputTitle = document.getElementById('input-title');
const inputBody = document.getElementById('input-body');
const responsePost = document.getElementById('response-post');

const btnGet = document.getElementById('btn-get');
const postList = document.getElementById('post-list');

postForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const dados = {
        title: inputTitle.value,
        body: inputBody.value,
        userId: 1
    };

    fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        headers: {
            'Content-type': 'application/json; charset=UTF-8',
        },
        body: JSON.stringify(dados)
    })
    .then(response => response.json())
    .then(json => {
        responsePost.innerText = JSON.stringify(json, null, 2);
        
        postForm.reset();
        
        console.log('Sucesso no POST:', json);
    })
    .catch(error => console.error('Erro no POST:', error));
});

btnGet.addEventListener('click', function() {
    fetch('https://jsonplaceholder.typicode.com/posts?_limit=5')
    .then(response => response.json())
    .then(posts => {

        postList.innerHTML = '';

        posts.forEach(post => {
            const li = document.createElement('li');
            li.innerHTML = `<strong>${post.title}</strong><br>${post.body}<br><br>`;
            postList.appendChild(li);
        });
        
        console.log('Sucesso no GET:', posts);
    })
    .catch(error => console.error('Erro no GET:', error));
});