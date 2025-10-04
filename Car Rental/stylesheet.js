function handleBooking() {
    const isLoggedIn = localStorage.getItem('token'); // or sessionStorage
    if (!isLoggedIn) {
      window.location.href = '/login.html'; // adjust path as needed
    } else {
      window.location.href = '/booking.html'; // or car detail page
    }
}
