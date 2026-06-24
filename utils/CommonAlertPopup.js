let toastCounter = 0;

 
function getOrCreateToastContainer() {
    let container = document.getElementById('toast-container');    
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        document.body.appendChild(container);
    }
    return container;
}

function showToast(type, title, message,id) 
{     
     
    $("#"+id).focus();
    const toastContainer = getOrCreateToastContainer();  
    toastCounter++;
    const toastId = `toast-${toastCounter}`;    

    const toast = document.createElement('div');
    toast.id = toastId;
    toast.className = `toast-message ${type}`;

    let iconHtml = '';
    switch (type) {
        case 'success':
            iconHtml = '<span class="toast-icon">&#10004;</span>'; // Checkmark
            break;
        case 'error':
            iconHtml = '<span class="toast-icon">&#10006;</span>'; // X mark
            break;
        case 'info':
            iconHtml = '<span class="toast-icon">&#8505;</span>'; // Info circle
            break;
        case 'warning':
            iconHtml = '<span class="toast-icon">&#9888;</span>'; // Warning sign
            break;
        default:
            iconHtml = '';
    }
   
    toast.innerHTML = `
        ${iconHtml}
        <div class="toast-content">
            <strong>${title}</strong>
            <span>${message}</span>
        </div>
        <button class="toast-close-button" onclick="dismissToast('${toastId}')">&times;</button>
    `;
     
    toastContainer.prepend(toast);

    // This forces a reflow, ensuring the 'show' class transition works correctly
    void toast.offsetWidth;

    toast.classList.add('show');     
     
        setTimeout(() => {
            dismissToast(toastId);
        }, 5000);     
}

function dismissToast(toastId) {
    const toast = document.getElementById(toastId);
    if (toast) {
        toast.classList.remove('show');
        toast.classList.add('hide');

        toast.addEventListener('transitionend', function handler() {
            if (this.classList.contains('hide')) {
                this.removeEventListener('transitionend', handler);
                this.remove();
            }
        });
    }
}