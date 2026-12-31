const visitorName = document.getElementById('visitorName')
const welcomeButton = document.getElementById('welcomeButton')
const personalMessage = document.getElementById('personalMessage')

function escapeHTML(text) {
    return text.replace(/[&<>"']/g,
        function (character) {
            const characters = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        }
        return characters[character]
})
}

function revealMessage() {
    const name = escapeHTML(visitorName.value.trim())

    if (name === '') {
        personalMessage.textContent = 'Please enter your name first!'
        return
    }
    personalMessage.innerHTML = `<span class="message-title">Welcome to 2027, ${name}</span>
    <br>
    May this year bring you beautiful moments, exciting opportunities and new beginnings.✨!`
}

welcomeButton.addEventListener('click', revealMessage)

visitorName.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
        revealMessage()
    }
})