// Modular Verification Component
const showVerificationNote = (message) => {
    const overlay = document.createElement('div');
    overlay.style = `
        position: fixed; top: 0; left: 0; width: 100%; height: 100%;
        background: rgba(0,0,0,0.8); backdrop-filter: blur(8px);
        display: flex; align-items: center; justify-content: center; z-index: 1000;
    `;

    const popup = document.createElement('div');
    popup.style = `
        background: #111827; border: 1px solid rgba(255,255,255,0.1);
        padding: 40px; border-radius: 24px; max-width: 400px; text-align: center;
        box-shadow: 0 20px 50px rgba(0,0,0,0.5);
    `;

    popup.innerHTML = `
        <h2 style="color: #fff; margin-bottom: 15px;">Official Notice</h2>
        <p style="color: #94a3b8; line-height: 1.6; margin-bottom: 25px;">${message}</p>
        <button id="closePopup" style="background: #fff; color: #000; border: none; padding: 12px 30px; border-radius: 12px; font-weight: 700; cursor: pointer;">Acknowledge</button>
    `;

    overlay.appendChild(popup);
    document.body.appendChild(overlay);

    document.getElementById('closePopup').onclick = () => overlay.remove();
};

// Auto-trigger for "Under Development" notice when clicking Handover
document.querySelector('.btn-primary').addEventListener('click', (e) => {
    e.preventDefault();
    showVerificationNote("Handover is currently undergoing internal beta testing. The public portal is scheduled for release in Q2 2026.");
});