
// Magic show functionality
    const nameInput = document.getElementById('nameInput');
    const magicOutput = document.getElementById('magicOutput');


function showMagic() {
    if (nameInput.value === 'Taseen' || nameInput.value === 'Taseen Ahmed' || nameInput.value === 'taseen ahmed' || nameInput.value === 'taseen') {
        magicOutput.textContent = `Are your trying to play Fucking game with my Owner  ${nameInput.value}`
    }
    else if (nameInput.value !== '') {
    magicOutput.textContent = `You are the greatest MotherFucker I have seen today  ${nameInput.value}!`;
    }
    
    else {
        magicOutput.textContent = 'Enter your name AssHole🍑!'
    }
    
}

document.getElementById('magicBtn').onclick = showMagic;