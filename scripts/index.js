const qrButton = document.querySelector(".nav__qr-btn");
const qrModal = document.querySelector("#qr-modal");
const qrCloseButton = qrModal.querySelector(".modal__close-btn");

function openModal(modal) {
  modal.classList.add("modal_is-opened");
}

function closeModal(modal) {
  modal.classList.remove("modal_is-opened");
}

qrButton.addEventListener("click", function () {
  openModal(qrModal);
});

qrCloseButton.addEventListener("click", function () {
  closeModal(qrModal);
});
