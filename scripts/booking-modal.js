/**
 * Trial Session Booking & Membership Enquiry Modal Module
 */
function initBookingModal() {
  const modalOverlay = document.getElementById('booking-modal');
  const openModalBtns = document.querySelectorAll('[data-open-modal="trial"]');
  const closeModalBtn = modalOverlay ? modalOverlay.querySelector('.modal-close') : null;
  const bookingForm = document.getElementById('trial-booking-form');
  const successMsg = document.getElementById('booking-success');

  if (!modalOverlay) return;

  function openModal() {
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
    setTimeout(() => {
      if (bookingForm) {
        bookingForm.reset();
        bookingForm.style.display = 'block';
      }
      if (successMsg) successMsg.style.display = 'none';
    }, 300);
  }

  openModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  });

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeModal);
  }

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  // Handle Trial Booking Form Submission
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const phoneInput = bookingForm.querySelector('input[name="phone"]');
      const nameInput = bookingForm.querySelector('input[name="name"]');

      if (!phoneInput || !phoneInput.value.trim() || !nameInput || !nameInput.value.trim()) {
        alert('Please fill out your name and phone number.');
        return;
      }

      // Hide form & show animated success message
      bookingForm.style.display = 'none';
      if (successMsg) {
        successMsg.style.display = 'block';
      }
    });
  }

  // Handle Inline Enquiry Forms (Contact page & Membership section)
  const contactForms = document.querySelectorAll('.client-enquiry-form');
  contactForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const successDiv = form.parentNode.querySelector('.form-inline-success');
      form.style.display = 'none';
      if (successDiv) {
        successDiv.style.display = 'block';
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', initBookingModal);
