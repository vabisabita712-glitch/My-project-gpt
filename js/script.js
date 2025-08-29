const menuBtn = document.getElementById('menu-btn');
const menu = document.getElementById('menu');

menuBtn.addEventListener('click', () => {
    menu.classList.toggle('hidden');
});

// Purchase Notification Logic
document.addEventListener('DOMContentLoaded', () => {
    const notification = document.getElementById('purchase-notification');
    const nameElement = document.getElementById('notification-name');
    const locationElement = document.getElementById('notification-location');

    const names = ["John D.", "Jane S.", "Mike P.", "Sarah L.", "Chris B.", "Amanda C."];
    const locations = ["New York, NY", "Los Angeles, CA", "Chicago, IL", "Houston, TX", "Phoenix, AZ", "Miami, FL"];

    function showNotification() {
        const randomName = names[Math.floor(Math.random() * names.length)];
        const randomLocation = locations[Math.floor(Math.random() * locations.length)];

        nameElement.textContent = randomName;
        locationElement.textContent = randomLocation;

        notification.classList.remove('hidden');
        notification.classList.add('fade-in');

        setTimeout(() => {
            notification.classList.remove('fade-in');
            notification.classList.add('fade-out');
            setTimeout(() => {
                notification.classList.add('hidden');
                notification.classList.remove('fade-out');
            }, 500);
        }, 5000);
    }

    setInterval(showNotification, 8000);
});
