if('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js')
    .then(registration => {
        console.log('Service Worker registrado');
    })
    .catch(error => {
        console.error('Error registering service worker:', error);
    });
}

document.getElementById('btn').addEventListener('click', () => {
    fetch('/datos')
    .then(response => response.json())
    .then(data => {
        document.getElementById('resultado').innerHTML = `
        <h2>${data.nombre}</h2>
        <p>${data.carrera}</p>
        `;
    });
});
